---
title: Application and Workflow Lifecycle
description: Saved definitions, scoped history and immutable review without implicit execution.
---

Saved desired state, observed evidence and proposed changes have separate identities.

## Application definitions

Create a workspace, then an environment and application through the UI or scoped API:

```text
POST /v1/api/workspaces
POST /v1/api/workspaces/{workspaceId}/environments
POST /v1/api/workspaces/{workspaceId}/applications
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}/manifests
```

Creates require an `Idempotency-Key`. An application starts as `draft` and keeps
an authorization revision. Definitions reject inline credential/Secret values;
store references instead. Manifest export stamps canonical workspace/environment/
application/component labels. Exporting performs no Kubernetes write.

Environment names are unique within a workspace after normalization. Application
archive is non-destructive; list requests omit archived records unless selected.
[API conventions](/reference/rest-api/) describe cursor and error contracts.

## Context and observed evidence

Connect an authorized [Observe source](/guides/cluster-authentication/).
Application context joins canonical labels and current namespace grants, not
resource names guessed from desired state. Missing labels, stale sources and
missing observations remain explicit. Explain/Diagnose reads current redacted
evidence; see [assistant boundaries](/guides/readonly-assistants/).

## Workspace workflows

The canvas also retains workspace workflow definitions at:

```text
GET /v1/api/workspaces/{workspaceId}/workflow-definitions
POST /v1/api/workspaces/{workspaceId}/workflow-definitions
GET /v1/api/workspaces/{workspaceId}/workflow-definitions/{id}/versions
POST /v1/api/workspaces/{workspaceId}/workflow-definitions/{id}/versions/{version}/restore
```

This is the explicit hardened definition contract. The previous workspace
`/workflows` operations and personal `/workflows` family return retirement
responses; they do not redirect or assign older graphs automatically. Browser
page URLs remain under `/dashboard/workflow`. Upgrade Core and UI together.

Each supported workflow has one explicit immutable `environmentId` and namespace.
Creation requires both, a UUID `Idempotency-Key` and numeric `If-Match: 0`.
Every node and historical snapshot must match that binding. The UI captures the
selected workspace, environment, namespace, account and current grants; it does
not infer a default cluster or namespace. Saving intent does not require that a
Kubernetes resource already exists.

These routes require interactive sessions; scoped API tokens remain unsupported.
Current viewers can read permitted definitions and history; existing writer roles
can edit within their current environment/namespace grants. Core checks the parent
and every historical snapshot before returning version metadata, comparison or
restore data. Narrowed membership applies to later reads and mutations. The UI
clears inaccessible graphs/history and offers an explicit membership refresh.

Lists return metadata and `pageInfo`, with `limit` from 1 to 50 and an opaque
cursor bound to the caller's current authority. A detail GET returns the saved
graph. The existing workflow graph DTO keeps its snake_case properties and adds
`environmentId`, `namespace` and public `revision`; it is not an Application DTO.

Every mutation requires the current numeric `If-Match` revision and a UUID
`Idempotency-Key`. Retry an uncertain result with the same key and normalized
payload. A stale revision, changed replay payload or exhausted history conflicts;
reload current state before reviewing a new action. Version operations return the
updated parent revision as well as the affected snapshot.

There are 128 lifetime definitions per workspace, including archived records,
512 permanent mutation receipts per definition with the final slot reserved for
archive, at most 100 snapshots and a 12 MiB aggregate storage budget. Archive is
terminal for new mutations; permanent receipts remain available for exact retries.
Shared Mongo-backed current-membership claims fence bounded operations across
Core instances. No process cache supplies workflow authority.

### Supported saved graphs

The supported canvas contains the twelve built-in namespaced resource types:
Deployment, Service, Ingress, ConfigMap, Secret key declarations, PVC, StatefulSet,
Job, CronJob, DaemonSet, HPA and NetworkPolicy. Graphs have at most 128 nodes and
256 edges. Positive typed fields retain authored configuration, resource settings,
annotations and selectors. ConfigMap values are authored private definitions,
not observed evidence or automatically redacted cluster data.

Literal environment/Secret values, raw manifests, unknown or plugin fields and
cluster-scoped node kinds are unsupported. Key declarations and references are
supported. Known runtime/join caches are omitted at their defined schema locations;
authored map keys are preserved. Unsupported author fields are rejected explicitly.
Enabling a workspace extension does not grant an unsupported workflow schema.

Saving, publishing, cloning or restoring a definition does not deploy it. A
published definition is saved intent. Run history, execution, runtime streams,
diagnostics, fixes, logs and exec remain unavailable; no legacy run output is
returned as current workflow evidence. Direct connections and Observe registrations
are separate sources and do not become execution bindings for this canvas.

### Older definitions and leases

Unassigned or previously assigned workflows without proven environment/namespace
ownership expose only original-owner ID/date/revision metadata through the legacy
list. They do not open as current graphs. A current unrestricted workspace member
may archive their own legacy record; namespace-restricted membership cannot prove
that old record's attribution. Names, descriptions, graph/configuration, runtime
output and old version bodies are not included in that metadata.

Fresh replacement additionally requires the original owner and unrestricted
owner/admin authority in the target workspace. Explicitly provide a new supported
name, environment, namespace and graph. The same workflow ID is retained, its
primary record is replaced and version history restarts. The UI creates an empty
supported graph for this transition. Old separate version/run records remain
inaccessible; they are not copied into current evidence. Records already assigned
to another workspace cannot be moved through this path.

Pending migrations, foreign child attribution, running legacy children and
persistent operation/read leases remain quarantined. Elapsed time alone does not
prove an old operation stopped; Core does not silently clear those leases. Stop
older Core instances before this upgrade so retired producers cannot keep writing
personal state. Global personal workflow CRUD/history/SSE, dashboard/search
projections and unused direct log helpers are retired in both deployment modes.

## Build and Plan handoff

A confined Community build can create an immutable Artifact, desired revision,
Release and proposed Plan. It leaves the live Application and legacy Workflow
unchanged. A Plan may progress from `proposed` to `approval-requested` to
`approved` or `rejected`; the creator cannot approve their own proposal.
Approval is a persisted review decision, not a deployment command.

See [Community builds](/guides/community-builds/) and the
[data models](/reference/data-models/).
