---
title: Importing Compose Definitions
description: Bounded workspace analysis, original-owner reanalysis and reviewed Application drafts.
---

The matching Core/UI source candidate supports **Compose file uploads** inside an
explicit workspace, environment and namespace. It analyzes data and creates a
new Application draft only after review. It does not execute source, build images,
install resources, append nodes to an existing workflow or deploy an Application.
Public installers and images may lag this candidate; use compatible checkouts.

## Supported input

Upload one UTF-8 `.yml` or `.yaml` file, at most 256 KiB. The finite schema allows
an optional Compose `version`/`name` and a `services` map with at most 32 services.
Each service needs an image and may specify container target ports, a simple
`depends_on` sequence, and `deploy.replicas` between 1 and 10.
Filenames use ASCII letters/digits/dots/underscores/hyphens, begin with a letter
or digit, contain no `..`, and are at most 128 characters. UTF-8 BOM and control
characters other than tab/newline/carriage return are unsupported.
Service names start with a lowercase letter and contain only lowercase letters,
digits and hyphens, with at most 63 characters and an alphanumeric final character.

```yaml
services:
  api:
    image: registry.k8s.io/pause:3.10
    ports: ["8080/tcp"]
    depends_on: [worker]
    deploy:
      replicas: 2
  worker:
    image: registry.k8s.io/pause:3.10
```

Ports may be container numbers, `number/tcp` or `number/udp`, or a closed
`{target: number, protocol: tcp}` object. Host port publication such as
`8080:80` is unsupported. Ports produce ClusterIP Service targets; they do not
expose a host or create ingress. Dependencies must name distinct existing
services without cycles; Kubernetes startup ordering is not carried over.

Environment variables, `env_file`, secrets, configs, mounts/volumes, commands,
entrypoints, builds, health checks, privileges, networking customization,
includes and unknown fields are rejected. YAML aliases, anchors, merge keys,
duplicate keys, custom tags, interpolation and multiple documents are rejected.
Depth, node/scalar counts, ports and dependencies are bounded. Errors use fixed
safe codes and do not echo uploaded values or parser error text.

Image references are normalized. Tags remain mutable; a syntactically immutable
digest does not establish registry verification, scan results or provenance.
Review the explicit warnings. The analyzer creates only supported Deployment
and ClusterIP Service manifests, with no source-derived environment or secrets.

## Analyze and review

Open **Compose imports** and select a workspace, active environment and namespace.
Current unrestricted owner/admin interactive sessions may start, cancel, migrate
or create drafts. Current members may read jobs within their environment and
namespace grants. API tokens cannot use these import endpoints.

```text
GET /v1/api/workspaces/{workspaceId}/imports
POST /v1/api/workspaces/{workspaceId}/imports
GET /v1/api/workspaces/{workspaceId}/imports/{importId}
POST /v1/api/workspaces/{workspaceId}/imports/{importId}/cancel
POST /v1/api/workspaces/{workspaceId}/imports/{importId}/draft
```

Start sends `environmentId`, `namespace`, `fileName` and raw UTF-8 `fileContent`
with a fresh UUID `Idempotency-Key`. Submitted input is encrypted and bound to the
canonical job identities while queued/running, and removed at a terminal outcome;
API responses never return that raw input.
Status is persisted as queued, running, completed, failed or cancelled. Progress
uses safe structured stages rather than raw source or subprocess logs.

The service permits one active job per workspace and at most four running jobs
per Core instance. Claims use a 30-second database lease with two-second renewal;
analysis has a 60-second deadline. Cancellation is durable across Core instances.
Queued jobs can continue after restart; an expired running lease fails explicitly
and does not automatically repeat uncertain work. Current membership/grants are
rechecked before result disclosure and publication.

Review completed analysis and its immutable `digest`, services, warnings and draft
manifests. Draft creation sends only `name`, `description`, and `analysisDigest`,
with the reviewed current job revision in `If-Match` and an idempotency key.
The server uses its stored validated result, not client-supplied nodes or analysis.
It creates one new canonical Application and records the job's draft receipt.
Saving and [exporting manifests](/guides/workflow-lifecycle/) performs no apply.
The job retains its original import creator; the Application records the first
publication actor. An identical draft replay returns the existing Application's
current state, which may later have been edited or archived.

For an uncertain mutation, retry the same body, key and revision. Changed input
or stale revisions conflict. Reload current state after reconciling a replay.
The UI bounds automatic polling and offers an explicit refresh afterwards;
stopping polling does not mean the job failed.

## Original-owner legacy reanalysis

```text
GET /v1/api/workspaces/{workspaceId}/imports/legacy
POST /v1/api/workspaces/{workspaceId}/imports/migrate
```

Legacy discovery returns only bounded original-owner metadata. Migration requires
explicit `legacyId`, fresh supported file input, canonical environment/namespace,
the old revision and a new operation key. It atomically replaces the original
record, claims it for one workspace, erases legacy URL/branch/raw analysis/error
fields, and analyzes the new supplied input. Foreign or already assigned records
cannot be claimed. Old analysis and raw suggested nodes are never trusted or copied.

Stop old Core import workers before upgrading. Concurrent old-code writers and
downgrade to the unscoped import implementation are unsupported. All old `/import`
analysis/upload/apply/create-workflow/session/stream consumers are retired; the
new UI has no global import SSE or automatic placeholder/build redirection.

Git URL/branch import, shared registry credentials and Nixpacks are unavailable in
this finite slice. [Confined builds](/guides/community-builds/) use a separate
explicit operator-enabled contract with a saved application, pinned source and
stored registry reference. Import success is not source-build authority.
