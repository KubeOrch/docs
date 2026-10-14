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
GET /v1/api/workspaces/{workspaceId}/workflows
POST /v1/api/workspaces/{workspaceId}/workflows
GET /v1/api/workspaces/{workspaceId}/workflows/{id}/versions
POST /v1/api/workspaces/{workspaceId}/workflows/{id}/versions/{version}/restore
```

These operations currently require interactive sessions; API tokens cannot
attribute a workflow environment. Viewers can read, while writers can manage
definitions and versions under current policy. Saving/publishing/cloning/restoring
definitions does not deploy. Concurrent stale writes return a conflict.

Scoped run, runtime stream, diagnostics and fix routes return
`workspace_cluster_migration_required`. A published definition is not a deployed
workload. Version history is bounded; reload on conflict and retain backups.

Explicit legacy migration requires the original owner and an owner/admin
membership in the target workspace. Finish existing runs and close streams first.
The migration moves owned definitions/history and clears the live legacy cluster
link; it does not delete cluster resources. Automatic reassignment and removal of
a live operation lease are unsupported.

## Build and Plan handoff

A confined Community build can create an immutable Artifact, desired revision,
Release and proposed Plan. It leaves the live Application and legacy Workflow
unchanged. A Plan may progress from `proposed` to `approval-requested` to
`approved` or `rejected`; the creator cannot approve their own proposal.
Approval is a persisted review decision, not a deployment command.

See [Community builds](/guides/community-builds/) and the
[data models](/reference/data-models/).
