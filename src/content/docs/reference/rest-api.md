---
title: REST API Reference
description: Scoped Stage 1 routes, authorization and safe request conventions.
---

Core's public API prefix is `/v1/api`. The matching
[Core OpenAPI source](https://github.com/KubeOrch/core/blob/main/docs/openapi.yaml)
is authoritative; paths in that file start with `/api` under the `/v1` server.
Public main may lag a local candidate, so use the selected source revision.
The running source exposes the specification at `/v1/api-docs` when packaged.

## Authentication and boundaries

Use `Authorization: Bearer <credential>`. Password login returns a session JWT.
Scoped API tokens require explicit grants and current active workspace membership.
Session-only endpoints reject API tokens even if a token contains similar scopes.

The canonical workspace comes from the route, never a body/header/query override.
Environment/namespace grants intersect token grants. Membership removal, revocation
and narrowing apply on later requests. Restricted callers are denied aggregates
and immutable evidence that cannot prove complete namespace attribution.

## Conventions

New scoped responses use lowerCamelCase properties, opaque IDs, UTC RFC3339
timestamps and `Cache-Control: no-store`. Lists use endpoint-specific opaque
`cursor`/`limit`, returning `items` and `pageInfo`; do not apply legacy
page-number parameters to every route.

Creates and replay-sensitive mutations require `Idempotency-Key`. Retry the same
normalized payload with the same key; changing input returns 409. Revision-bearing
mutations use their documented numeric `If-Match` or body `expectedRevision`.
After 409, reload and review rather than silently overwriting a concurrent change.

New routes return `application/problem+json` with stable `code` and a safe
`X-Request-Id`. Legacy auth errors may retain `{"error":"..."}`.
Common statuses: 400 malformed input, 401 missing/invalid credential, 403 forbidden,
404 missing/inaccessible identity, 409 stale/replay conflict, 413 body limit,
503 unavailable evidence/audit/provider. Cross-workspace misses do not enumerate data.

## Authentication routes

| Method | Path |
| --- | --- |
| POST | `/v1/api/auth/register` |
| POST | `/v1/api/auth/login` |
| POST | `/v1/api/auth/refresh` |
| GET | `/v1/api/auth/methods` |

Registration accepts `email`, `password`, `name` and `inviteCode` for later
users. The first account on an empty DB becomes instance admin. Bootstrap can
regenerate an ignored invite code; do not expose the first-registration endpoint
before your intended admin owns the local instance.

For executable private-credential examples, use `examples/local-metadata.py`
in this docs checkout, described in [quickstart](/guides/quickstart/).
It prints no JWT, password or customer response body.

## Core resource routes

| Method | Path | Behavior |
| --- | --- | --- |
| POST | `/v1/api/workspaces` | Session-only workspace/owner bootstrap |
| GET | `/v1/api/workspaces` | Session-only discovery |
| GET | `/v1/api/workspaces/{workspaceId}` | Authorized workspace |
| GET | `/v1/api/workspaces/{workspaceId}/usage` | Session-only unrestricted owner/admin metadata counts |
| GET | `/v1/api/workspaces/{workspaceId}/members` | Memberships |
| PATCH | `/v1/api/workspaces/{workspaceId}/members/{memberId}/access-scope` | Owner/admin session grant CAS |
| GET | `/v1/api/workspaces/{workspaceId}/environments` | Authorized cursor list |
| POST | `/v1/api/workspaces/{workspaceId}/environments` | Saved environment |
| GET | `/v1/api/workspaces/{workspaceId}/applications` | Authorized cursor list |
| POST | `/v1/api/workspaces/{workspaceId}/applications` | Draft saved definition |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}` | Current authorized definition |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/manifests` | Labeled export; no apply |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/context` | Audited positive context |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/explain` | Deterministic evidence |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/diagnose` | Supported current failure facts |
| GET | `/v1/api/workspaces/{workspaceId}/clusters` | Scoped Observe registrations |
| GET | `/v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/rollouts/deployments/{resourceId}` | Current UID-bound controller evidence; `agents:rollouts:read` |
| GET | `/v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/events` | Finite current-UID state facts; `agents:events:read` |
| GET | `/v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/logs` | Opted-in finite structured Pod log facts; `agents:logs:read` |
| GET | `/v1/api/workspaces/{workspaceId}/clusters/{clusterId}/resources` | Redacted inventory |
| GET | `/v1/api/workspaces/{workspaceId}/direct-clusters` | Session-only Community connection metadata |
| POST | `/v1/api/workspaces/{workspaceId}/direct-clusters` | Unrestricted owner/admin fresh connection |
| GET | `/v1/api/workspaces/{workspaceId}/direct-clusters/{clusterId}/resources` | Manual finite namespace inventory |
| GET | `/v1/api/workspaces/{workspaceId}/workflow-definitions` | Session-only authorized definition metadata |
| POST | `/v1/api/workspaces/{workspaceId}/workflow-definitions` | Explicit environment/namespace saved definition |
| GET | `/v1/api/workspaces/{workspaceId}/workflow-definitions/{id}/versions` | Current authorized bounded history |
| POST | `/v1/api/workspaces/{workspaceId}/agent-registrations` | Owner/admin enrollment creation |
| GET | `/v1/api/workspaces/{workspaceId}/alerts/rules` | Session-only scoped Observe rules |
| POST | `/v1/api/workspaces/{workspaceId}/alerts/rules` | Unrestricted owner/admin rule creation |
| GET | `/v1/api/workspaces/{workspaceId}/alerts/events` | Session-only authorized failure occurrences |
| GET | `/v1/api/workspaces/{workspaceId}/inbox/items` | Session-only current personal snapshot/counts |
| GET | `/v1/api/workspaces/{workspaceId}/inbox/follows` | Own permitted Observe-rule follows |
| GET | `/v1/api/workspaces/{workspaceId}/api-tokens` | Session token metadata |
| GET | `/v1/api/workspaces/{workspaceId}/audit-events` | Owner/admin audit |
| GET | `/v1/api/account/security-events` | Current account's trusted security evidence |
| GET | `/v1/api/platform/security-events` | Current database platform-admin evidence |
| GET | `/v1/api/workspaces/{workspaceId}/integrations` | Integration metadata |
| GET | `/v1/api/workspaces/{workspaceId}/registry-credentials` | Current unrestricted owner/admin credential metadata |
| POST | `/v1/api/workspaces/{workspaceId}/registry-credentials` | Fresh write-only registry configuration with UUID/revision |
| GET | `/v1/api/workspaces/{workspaceId}/notification-destinations` | Current unrestricted owner/admin destination metadata |
| POST | `/v1/api/workspaces/{workspaceId}/notification-destinations` | Fresh write-only notification configuration with UUID/revision |
| GET | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/costs` | Authorized observed costs |
| POST | `/v1/api/workspaces/{workspaceId}/artifacts` | Immutable evidence registration |
| POST | `/v1/api/workspaces/{workspaceId}/applications/{applicationId}/releases` | Immutable binding |
| POST | `/v1/api/workspaces/{workspaceId}/plans` | Proposed change; no apply |

This is a navigation index, not an exhaustive copied schema. See dedicated
[Agent](/guides/cluster-authentication/), [build](/guides/community-builds/) and
[assistant](/guides/readonly-assistants/) contracts. All operations enforce their
own closed role/scope catalog.

The [workspace alert guide](/guides/workspace-alerts/) describes immutable source
identity, explicit event closure, fresh original-owner migration and optional
configuration-revision-bound channel delivery.
The [workspace credential guide](/guides/workspace-credentials/) covers current
management authority, finite metadata, permanent operation receipts and explicit
test outcomes. Historical workspace registry/channel aliases and personal/global
credential routes are retired; their old success schemas remain deprecated.
The [personal inbox guide](/guides/workspace-inbox/) covers self follows/read state,
snapshot mark-all and unassigned original-owner legacy metadata/archive.
The [direct inventory guide](/guides/direct-inventory/) covers Community-only
static credentials, operator-approved origins, current source/namespace fencing,
fresh legacy replacement and metadata/archive.
The [workflow lifecycle](/guides/workflow-lifecycle/) covers immutable environment/
namespace definitions, current historical scope, numeric parent revisions and
permanent UUID replay, finite lists/history and original-owner fresh replacement.

## Runtime capability and legacy routes

`GET /v1/api/runtime-capabilities` requires an authenticated interactive session
(the legacy auth middleware rejects scoped API tokens) and reports deployment mode and
unavailable surfaces. `workspaceDirectClustersAvailable` gates Community's new
explicit direct family. Global legacy direct infrastructure is retired in all modes.
Personal workflow CRUD/history/SSE, dashboard/search projections and legacy build
execution are retired in both modes. Scoped workflow run/live/diagnostic/fix and
run-history routes remain unavailable. A path appearing in old code is not
evidence of hosted support.
