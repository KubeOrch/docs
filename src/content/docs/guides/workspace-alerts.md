---
title: Workspace Observe Alerts
description: Rules and immutable failure occurrences from current scoped Agent observations.
---

The source candidate supports workspace alert rules over fresh outbound Agent
observations. It records **Pod phase Failed** and **Job failed count greater than
zero**. The Alerts page uses the selected workspace; unsupported infrastructure,
workflow and arbitrary metric conditions remain unavailable.

## Source and authority

A rule identifies one enrolled Observe registration, environment and namespace.
These identifiers and the condition stay fixed after creation. Current unrestricted
workspace owners/admins create and manage rules. Current members can read only
the environments/namespaces permitted by their grants. Alert endpoints require
an interactive session; API tokens cannot manage or read this family.

Automatic evaluation also requires the rule creator's current unrestricted
owner/admin authority and the source's current active Observe/session grants.
Demotion, removal, revocation, session replacement and stale evidence make
evaluation unavailable. Editing metadata does not transfer rule ownership.
Source revocation/session rotation can briefly return `409 agent_source_busy`
with `Retry-After: 1` while a bounded evaluation/delivery holds the source fence.
Retry the operation; a conflict is not successful revocation.
Use matching reviewed Core and Agent checkouts. The matching Agent retries a
temporarily fenced certificate-resume operation and recovers after restart
without replaying a consumed or uncertain enrollment secret.

## Occurrences and history

An occurrence is recorded once per rule and Kubernetes object UID. Disabling and
reenabling a rule, editing its name/severity, deleting the object or receiving a
healthy observation does not rearm that occurrence. Create a new rule to monitor
the same UID again. A recreated Kubernetes object has a new UID.

Events retain finite failure facts and source timestamps. They omit raw manifests,
environment values, labels, annotations and free-form source error messages.
Owners/admins explicitly acknowledge or resolve an event with revision checks;
resolution records a manual decision and does not prove Kubernetes recovery.
Missing or stale observations never automatically resolve historical events.
The `not_firing` rule status means the fresh projection contains no supported
failure matching that rule; it does not establish general workload health.

Lists are bounded and use scoped opaque cursors. History and permanent mutation
receipts have finite quotas; events are ordered by firing time with a stable ID
tie break, and cursors bind the current actor and scope. A limit refuses further
work rather than silently discarding evidence or replay protection. Conflicts
require reloading and review.
Limits are 32 lifetime rules per workspace (including archived rules), 128
occurrences per rule and 128 permanent management receipts per rule. Owners/admins
can disable or archive a rule after its source/channel becomes unavailable;
enabling it again requires reviewing current supported references.
The final management receipt is reserved for disabling or archiving; ordinary
enabled updates stop after 127 receipts. Exhausted histories are retained.

## Optional channel delivery

Rules default to no delivery. Owners/admins can select up to two enabled workspace
channels with encrypted, write-only credentials. A rule stores each channel ID
and configuration revision. A credential/configuration change requires explicitly
reviewing and updating that reference; the worker does not adopt new credentials
automatically. The [workspace credential manager](/guides/workspace-credentials/)
uses the explicit notification-destinations family. Tests consume a revision and
permanent attempt; exact retries never resend, including unknown outcomes.

Each event/channel/revision has a durable attempt record consumed before HTTP.
The worker uses current authority/source fences and the channel's configured
egress policy. Separate Core instances cannot send the same occurrence twice.
The same UID must still match the finite failure condition before sending. A
changed/disabled rule, manually acknowledged/resolved event, unavailable source
or lost creator authority suppresses a pending delivery permanently; it is not
queued for a later automatic retry.
Provider failure is a finite outcome. A crash or uncertain completion is reported
as unknown and is never automatically retried; an HTTP success records transport
acceptance, not that a person received or read a message.

Only finite positive evidence is assembled for delivery. Rule descriptions and
untrusted source text are not interpolated into provider messages. These outbound
channel outcomes are separate from the personal in-app notification inbox. This
worker does not create personal inbox entries. Users can independently choose
[personal inbox follows](/guides/workspace-inbox/) of canonical alert occurrences.

## Legacy migration

An original owner can inspect bounded metadata for their unassigned old rules and
explicitly replace one with a fresh supported definition in an authorized
workspace. The existing row ID is retained, but old targets, conditions, channel
references, counters and raw details are discarded. Historical user-only events
are not converted into workspace evidence.

Old global alert CRUD, history, templates/test-fire and evaluator producers are
retired. The separate personal notification family does not acquire workspace
ownership through this migration. The personal inbox has its own explicit
follow/read contract and legacy metadata/archive handling. Other ownership/stream families and
hosted operational monitoring remain separate acceptance work.

See [cluster enrollment](/guides/cluster-authentication/) and the matching
[REST conventions](/reference/rest-api/). Local source/runtime acceptance does
not establish a published release or deployed hosted service.
