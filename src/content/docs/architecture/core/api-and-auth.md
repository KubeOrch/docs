---
title: API and Authorization
description: Current membership, namespace grants, token intersection and revision fences.
---

Password/OAuth login yields an interactive session identity. Scoped API tokens
use a closed grant catalog and cannot impersonate interactive sessions. New
workspace routes resolve current active membership before role/resource/token
checks. The route workspace is canonical.

## Resource scope

Optional membership `accessScope` selects explicit environment/namespace grants.
Null/absent preserves unrestricted compatibility; an explicit empty environment
set grants nothing. Owner/admin management remains unrestricted.
Changing grants requires monotonic `accessScopeRevision` CAS. Token namespace/
environment selections can narrow current membership, never expand it.

Application authorization checks supported desired-state shape and every relevant
namespace. A monotonic `authorizationRevision` fences subsequent repository
read/write against a concurrent unrestricted writer. Inventory joins current
registration/session/source grants and canonical labels.

Restricted callers cannot access workflow/immutable evidence/provider aggregates
whose schemas lack complete attribution. There is no permission cache that
overrides current Mongo membership/token state.

## Audit and responses

New scoped mutations and context disclosures use durable bounded audit events.
Read auditing fails closed. Error responses use safe request IDs and do not
enumerate foreign resources or return credentials. Cursor lists expose only
authorized continuation.

Details and current role/scope catalogs are in the selected Core OpenAPI and
[REST reference](/reference/rest-api/). Legacy operation metadata alone is not
evidence that all old handlers support scoped tokens.
