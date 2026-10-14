---
title: Personal Workspace Inbox
description: Follow supported Observe rules and track your own authorized unread occurrences.
---

The source candidate has a personal inbox within the selected workspace. Explicitly
follow a supported [Observe alert rule](/guides/workspace-alerts/) to see new failed
Pod or Job occurrences. The bell and Notifications page share that workspace and
your current account. No follow is enabled automatically.

## Following and visibility

Every current member, including a viewer, can follow and manage their own read
state for rules in an authorized environment/namespace. These actions do not grant
workspace alert-management authority. The API requires an interactive session;
API tokens cannot use this family. Another user's read state stays separate.

Following starts at a Mongo server-time boundary. Existing occurrences are not
backfilled. Disabling a follow hides its source from the inbox. Enabling it again
starts a fresh boundary; occurrences through the disabled gap are not replayed.
Personal read IDs remain durable. Source history remains separately available
in the workspace Alerts page.

Each inbox item derives from immutable canonical alert evidence. It includes
finite condition/severity, resource identity and observed/received/occurrence
timestamps. It omits raw manifests, custom source text, annotations, environment
values, arbitrary notification messages/links and outbound delivery credentials.
No copied notification payload or background fanout queue supplies this view.

Current membership and namespace grants govern every snapshot, count and action.
Removal or narrowing denies later reads or filters the permitted population.
Agent revocation or rule archive does not erase legitimate historical evidence
that remains within your current grants. Missing/corrupt evidence is unavailable;
it is not an invented zero unread count or a healthy workload claim.

## Reading and refreshing

The UI refreshes through bounded authenticated snapshots, including a visible
30-second first-page poll and an explicit Refresh action. It uses no personal
SSE stream. Workspace/account/logout changes cancel requests and discard delayed
results; the bell and page cannot restore an old account's or tenant's items.

Marking an item read changes only your own state. It does not acknowledge or
resolve the shared alert, alter Kubernetes resources, prove recovery, or send
a channel message. The client constructs a scoped View alert history link from
canonical identifiers; it does not navigate arbitrary stored links.

Mark all read uses a short-lived server-issued snapshot tied to the current
account/workspace, grants, personal-state revision, filters and exact eligible
event population. A newly inserted pre-cutoff event, changed state or changed
authority returns conflict instead of silently marking unseen items read.
Later post-cutoff events remain unread. Reload and review before a new action.

Mutations require revision checks and a stable operation key. When a response is
lost or uncertain, retry the same request/key; do not assume an unread count
changed. Counts always come from verified current server state.

## Finite limits and pause

Personal state is bounded to 32 lifetime distinct rule follows, 4,096 permanent
read event IDs, 512 permanent mutation receipts and 256 KiB per account/workspace.
Disabling does not free a lifetime follow slot. Limits refuse further work rather
than silently evict replay protection or read history.

The final management receipt is reserved for Pause inbox, which disables every
follow in that personal workspace state. Pause is terminal for that state; it
cannot be enabled again. Source alert rules and other members' preferences stay
unchanged. Review the confirmation before pausing.

## Old personal notifications

Current unrestricted members can inspect bounded ID/date/read/revision metadata
for their own unassigned legacy notices and archive them. Restricted memberships
cannot read records with unknown namespace attribution. Old title/message/link/
reference content is not rendered or interpreted as current workspace evidence.
Archive removes the old raw content and keeps a permanent original-owner receipt;
it does not assign a workspace or migrate an old deployment claim.

Old global inbox/list/count/read/mark-all/SSE routes and legacy workflow producers
are retired. Scoped workflow execution remains unavailable; the new inbox does
not invent workflow-deployed messages. Outbound alert-channel delivery creates no
personal inbox entry. Current source/runtime acceptance is separate from a
published release or a deployed hosted service.
