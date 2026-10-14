---
title: Templates and Workspace Extensions
description: Workspace catalog preferences, explicit legacy migration and CRD execution limits.
---

Core's source contains Kubernetes templates and a shared extension catalog.
Workspace extension preferences control which editor node definitions appear in
that workspace's workflow component picker. Enabling a catalog entry does not
install a CRD/controller, expand Observe grants or authorize deployment.

This contract requires the matching reviewed Core/UI source candidate. Older
published binaries and images may retain the personal preference behavior.

## Managed template definitions

Templates live under Core's `templates` directory. A template contains metadata
and a rendered Kubernetes manifest. Saved canonical component data uses
`templateValues` with capitalized fields such as `Namespace` and `Image`.
Use the actual selected template schema; arbitrary casing aliases are not
authority.

Application export stamps workspace/environment/application/component labels
on resource and Pod metadata. Review the generated YAML. Secrets must remain
external references; export is not a credential store or an apply operation.

## Workspace preferences and migration

Use the Workspace Extensions page with an explicitly selected workspace.
Unrestricted current members can read its catalog and preferences; only current
unrestricted owner/admin interactive sessions can change or migrate preferences.
API tokens and environment/namespace-restricted memberships cannot use these
workspace-wide settings.

```text
GET /v1/api/workspaces/{workspaceId}/extensions
PUT /v1/api/workspaces/{workspaceId}/extensions/{pluginId}
GET /v1/api/workspaces/{workspaceId}/extensions/legacy
POST /v1/api/workspaces/{workspaceId}/extensions/migrate
GET /v1/api/workspaces/{workspaceId}/templates
```

Status changes send only `{"enabled":true}` or `{"enabled":false}`, the current
numeric `If-Match` revision and a fresh UUID `Idempotency-Key`. A missing preference
has revision 0. Retry an uncertain operation with the original body, revision and
key. An identical replay returns its historical receipt; reload the catalog to
read current state. Changed input or stale revisions conflict.

Migration is explicit: select one original personal preference and one target
workspace. The request contains `legacyId` and `pluginId`, with its current
revision and an idempotency key. Only the original user, currently an unrestricted
owner/admin of the target, can assign it. The original row is claimed once;
enabled and disabled states are preserved. Already assigned records cannot be
copied to another workspace or read through legacy preference routes.

Each binding retains 128 status-operation receipts permanently. At that bound,
new changes return `extension_history_full`; refreshing cannot clear this limit.
Existing identical operations remain replayable. Migration retains a separate
permanent receipt. This source candidate has no history-compaction operation.

Personal `/plugins` detail/enabled/enable/disable endpoints now return 410 in
both deployment modes. The deprecated authenticated `GET /plugins` alias returns
only the shared static catalog, with no personal enabled state. Global
`/templates` returns built-in templates only. Scoped template discovery includes
only the selected workspace's enabled extension definitions. Old Core preference
writers and downgrade against the upgraded DB are unsupported; select compatible
Core/UI revisions together.

## Scope and execution limits

The Observe grant uses a closed supported namespaced resource list. It cannot
expand to cluster-scoped, RBAC or arbitrary CRD resources through a client
configuration or plugin. Unknown desired-state kinds/shapes can fail closed
for restricted readers.

Legacy CRD execution remains a separate Community path. Its static plugin lookup
does not treat a workspace preference as execution permission. A future scoped
CRD operation still needs explicit schemas, RBAC, redaction and authorization.
Enabling a template is not evidence that an operator or CRD exists in a cluster.

Use matching Core template source and [scoped data contracts](/reference/data-models/)
when proposing an extension. Do not copy an arbitrary `:latest` image into an
immutable build handoff.
