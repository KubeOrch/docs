---
title: Confined Community Builds
description: Operator-enabled pinned-source builds and immutable artifact handoff.
---

Workspace builds are available only through an explicitly enabled **native
Community Core** with an installed Docker/buildx driver. Hosted execution and
the stock Core container report builds unavailable.

## Operator setup

Use a dedicated local builder/daemon with resource/storage quotas. Configure:

| Process variable | Purpose |
| --- | --- |
| `KUBEORCH_BUILD_ENABLED` | Explicit `true` opt-in |
| `KUBEORCH_BUILD_SOURCE_ALLOWED_ORIGINS` | Exact approved HTTPS source origins |
| `KUBEORCH_BUILD_SOURCE_CA_FILE` | Optional trusted source CA file |
| `KUBEORCH_BUILD_DOCKER_HOST` | Trusted local Unix socket or named pipe |
| `KUBEORCH_BUILD_GIT_BINARY` | Optional trusted absolute Git executable |
| `KUBEORCH_BUILD_DOCKER_BINARY` | Optional trusted absolute Docker executable |
| `KUBEORCH_BUILD_BASE_IMAGE_ALLOWED_ORIGINS` | Approved immutable base-image registries |

Startup daemon/buildx/index preflight must pass. `GET /v1/api/runtime-capabilities`
reports `workspaceBuildsAvailable`; the UI follows this server capability.
Installing Docker on your laptop alone does not enable a stock Core container.
Do not mount a shared host Docker socket into the stock image as a shortcut.

## Registry ownership

An unrestricted workspace owner/admin interactive session manages encrypted,
write-only registry credentials under:

```text
GET /v1/api/workspaces/{workspaceId}/registry-credentials
POST /v1/api/workspaces/{workspaceId}/registry-credentials
```

Fresh legacy replacement requires the original owner and explicit new credentials.
It advances the old revision, so captured references require review. Historical
workspace and global registry routes are retired. See
[Workspace Credentials](/guides/workspace-credentials/) for permanent retries,
explicit test outcomes and original-owner metadata/archive.
Connection testing performs provider authentication; a 401 is not success.
Build submission uses a stored ID/revision reference, never a password body.

## Supported build input

The selected saved application must contain an image-bearing Deployment,
StatefulSet, DaemonSet, Job or CronJob component. Start requires current
unrestricted owner/admin membership, the current application authorization
revision and an `Idempotency-Key`:

```text
POST /v1/api/workspaces/{workspaceId}/applications/{applicationId}/builds
```

The JSON fields are `componentId`, `expectedApplicationRevision`,
`sourceUrl`, full lowercase 40/64-character `sourceCommit`, relative
`contextPath`/`dockerfilePath`, relative `imageRepository`, and
`registryCredential: {kind: "registry", id, revision}`.

Only operator-approved public HTTPS sources and pinned commits are supported.
No source credentials, branches/tags, custom build arguments or Nixpacks.
Git redirects, hooks, helpers, submodules, traversal/links and external protocols
are rejected. Dockerfile parsing rejects unsupported frontends, ADD, ARG,
ONBUILD, RUN flags and external COPY. FROM must be scratch or an approved
digest-pinned image. Build RUN has network disabled and receives no credentials.

A Dockerfile that downloads packages during RUN therefore cannot succeed here.
Supply an already prepared digest-pinned base or checked-in dependencies that
fit the supported Dockerfile rules. Do not interpret package failure as a reason
to relax isolation.

## Read, cancel and publication

```text
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}/builds/{buildId}
POST /v1/api/workspaces/{workspaceId}/applications/{applicationId}/builds/{buildId}/cancel
POST /v1/api/workspaces/{workspaceId}/applications/{applicationId}/builds/{buildId}/publish
```

Cancel/publication retry uses an empty body and current numeric `If-Match`.
API tokens cannot use build routes. Read sessions must pass current application
environment/namespace grants. Progress exposes structured stages/codes, not
untrusted subprocess output.

A completed push is independently checked for the registry manifest digest.
Publication creates an Artifact, immutable desired revision, Release and
**proposed Plan**. It changes only the selected snapshot's image to its digest;
it never edits the live application or applies resources. Partial publication
can resume from durable receipts without rebuilding or repeating an uncertain
push. Unknown validation/policy and unavailable cost remain explicit; no SBOM,
scan or provenance evidence is synthesized.

Shared Docker storage/kernel isolation, signed published artifacts and production
builder operations remain operator/release gates. Current details are in
`docs/CONFINED_BUILDS.md` inside the matching local Core checkout. That candidate
document is not yet on public main; the [Core repository](https://github.com/KubeOrch/core)
is a discovery location, not a published copy of this build implementation.
