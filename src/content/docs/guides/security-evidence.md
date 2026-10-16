---
title: Account Security Evidence
description: Separate account and platform audit boundaries with durable private-free evidence.
---

Account authentication and platform settings use a separate evidence stream from
workspace operations. A workspace owner/admin role does not grant platform
administration or another account's evidence.

```text
GET /v1/api/account/security-events
GET /v1/api/platform/security-events
```

The first endpoint returns only the current active account's trusted actor/subject
events. Platform queries additionally require the current database platform-admin
role; an old JWT claim or workspace owner/admin role is insufficient. Both require
interactive sessions.

Pages default to20 and allow at most50 events. Supported filters are fixed action,
outcome and RFC3339 time bounds. Signed five-minute cursors bind account, current
role, boundary, filters and page size. Unknown, duplicate or empty query parameters
fail explicitly. Evidence expires after90 days and expired rows are excluded before
asynchronous cleanup.

Events contain only trusted IDs, timestamps, correlation and fixed action/outcome/
reason labels. Failed unknown-email/password attempts remain anonymous. Email,
password, invite, token, OAuth code/state, provider errors, addresses and request/
response bodies are never recorded.

An attempted event persists before security effects, and completion persists before
JWTs, invite material, cookies or redirects are released. Admission/storage failure
returns503 before starting the action. Completion failure returns503 and withholds
credentials/redirects; the underlying mutation may already have happened. Read
current state or restart an uncertain OAuth flow before retrying.

Durable hourly admission reserves both event slots:4096 anonymous operations,
16384 authenticated operations and128 per account. Pools are independent and
exhaustion fails closed. Existing rate limiting remains separate. This contract
adds no account mutation or session-revocation API.
