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

Workflow list/editor/history/compare captures explicit workspace, workflow,
environment/namespace, current role/grants and account epoch. Old personal
collection fallback and workflow SSE connection maps are retired. Mutations use
current parent revisions and stable UUID receipts; an uncertain action retains
its exact retry rather than silently starting a different operation. Role/grant
changes and 403/404 access failures remove the old editor/history population.

Agent-backed Pod/Job inventory offers manual finite event reads; opted-in Pods
also offer structured log facts. Requests bind the current resource UID, account,
workspace, namespace and environment, carry real abort signals, and use a fixed
five-minute window for pagination. Closing, switching resource/kind, logout or
access loss removes the old population. Missing history remains unavailable.
These reads do not start a live stream. See [Agent evidence](/guides/agent-evidence/).
