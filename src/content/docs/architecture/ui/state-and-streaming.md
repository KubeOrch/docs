---
title: State and Request Lifecycles
description: Current runtime API configuration and selection/logout fences.
---

The browser API client obtains its base from runtime configuration, injects
current auth and coordinates JWT refresh. A routine refreshed JWT for the same
identity must not discard unsaved definition state.

Workspace/application/component changes, logout and unmount cancel requests or
discard delayed results. Pending build navigation, credential mutations, cost
responses and evidence cannot restore an old tenant's data. Account identity
and selection are part of the request fence.

Scoped inventory and build consumers read actual persisted snapshots/job states.
The workspace Alerts page reads scoped rules/events and fences workspace/session
changes. Its event history is separate from personal in-app read state.
The [workspace inbox](/guides/workspace-inbox/) and bell share scoped snapshots,
bounded visible polling and current account/epoch selection fences. Old personal
inbox stores and SSE consumers are retired. Read actions use revision/snapshot
checks and server counts rather than optimistic unread decrements.
Build progress uses structured codes, not raw subprocess streams.
Unavailable/unknown amounts are not zero and missing observations are not healthy.

Direct connections use explicit manual inventory reads, write-only credential
forms and account/epoch/workspace/grant request fences. The old global cluster
selection/default store, resource/log streams and terminal consumers are retired.
Unavailable families stay quiet. General legacy cross-instance cache/stream/job
migration is not inferred from these client request fences. No session JWT belongs
in a query string.
