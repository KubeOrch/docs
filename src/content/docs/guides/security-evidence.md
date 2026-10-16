---
title: Account Security Evidence
description: Separate account and platform audit boundaries with durable private-free evidence.
---

Account authentication and platform settings have a separate security evidence
stream from workspace operations. An account's workspace role does not grant
platform administration or access to another account's evidence.

```text
GET /v1/api/account/security-events
GET /v1/api/platform/security-events
```

The first endpoint returns only the current active account's trusted actor/subject
events. There is no account selector. Platform-wide queries additionally require
the account's current database platform-admin role; an old JWT claim or workspace
owner/admin role is insufficient. Both use interactive sessions in Community and
Hosted; scoped API tokens cannot access them.

Pages default to20 and allow at most50 events. Supported filters are fixed action,
outcome and RFC3339 from/to timestamps. Five-minute cursors bind account, current
platform role, boundary, filters and page size. Unknown/duplicate/empty query
parameters and invalid cursors fail explicitly. Records expire after90 days,
and expired evidence is excluded before asynchronous database cleanup.

The fixed action set covers registration/password login, token refresh, OAuth
authorize/callback/exchange, profile/name/password changes, invite read/rotation/
policy actions and evidence queries. Failed unknown-email/password attempts stay
anonymous; a submitted email never selects an account's stream. Events contain
only trusted IDs, timestamps, bounded correlation and fixed action/outcome/reason
labels. No email/hash, address, password, invite, token, provider error, request/
response body or arbitrary metadata is recorded.

An attempted event persists before security effects, and completion persists
before JWTs, invite material, cookies or redirect responses are released. Failure
before admission returns503 without starting the action. Completion failure returns
a distinct503 and withholds credentials/redirects; the underlying mutation or
single-use OAuth consumption may already have happened. Read current settings or
restart an uncertain OAuth flow before retrying. This is evidence recording,
rather than a cross-provider rollback or an idempotent authentication protocol.

Admission reserves both event slots before action. Separate hourly limits are
4096 anonymous operations,16384 authenticated operations and128 authenticated
operations per account. Existing request rate limiting remains separate. Capacity
or storage exhaustion fails closed; anonymous traffic cannot consume the
authenticated pool. An interrupted operation may retain an attempt without a
completion, which is incomplete evidence and never inferred success.

Platform settings check the current active database administrator before disclosing
or changing invite configuration. Responses use no-store caching. Production
external OAuth delivery, hosted backups and operational retention controls remain
separate acceptance requirements.
