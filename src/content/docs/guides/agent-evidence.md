---
title: Agent Resource Evidence
description: Finite current-resource state events and explicitly opted-in structured log facts.
---

Select a current Pod or Job in **Cluster inventory**, then choose **Show events**.
Pods also offer **Show structured logs**. Each action reads a finite page for the
selected resource UID. **Refresh evidence** starts a new window; **Next evidence
page** retains its window/cursor. No live follow or execution is active.

## Enablement and data policy

Both producers default off. Enable `events_enabled`/`logs_enabled` in Agent JSON
or `events.enabled`/`logs.enabled` in Helm. Observe must also be enabled for the
same resources and namespace. Registration/current session must explicitly grant
`events.read`/`logs.read`; existing capabilities never implicitly grant access.
Log enablement adds only namespaced GET on pods/log, with no exec or mutation.

Logs require one regular Pod container and the annotation:

```yaml
kubeorch.io/log-policy: kubeorch.workload-log.v1
```

Each accepted workload line is a closed JSON object:

```json
{"schemaVersion":"kubeorch.workload-log.v1","timestamp":"2026-10-17T00:00:00Z","level":"info","eventCode":"READY","count":1,"durationMs":10}
```

Use current UTC timestamps. Levels are debug/info/warn/error; codes are
STARTED/READY/RETRY/SUCCEEDED/FAILED/STOPPED. Count is integer0..1000000 and
durationMs0..300000. Plain text, messages, unknown or duplicate keys, nulls and
malformed records are omitted. No arbitrary text is forwarded; an untrusted
label is never proof of secret redaction. Fixed facts remain untrusted application
data and cannot authorize commands or establish health/recovery.

Events expose only positive Pod/Job phase, readiness and bounded numeric state.
Raw Kubernetes Event messages, specs, labels, annotations and Secret/environment
values are excluded. The Agent proves exact current Pod UID and grants before
and after each bounded no-follow log read.

## Current source and bounded history

Every read binds workspace/environment/namespace, registration/current session,
inventory key and immutable Kubernetes UID. A recreated Pod under the same name
does not expose the former UID's history. Revocation, grant narrowing, API-token
rotation and source-session changes apply on every request/page.

Pages default to20/max50 and64KiB. Windows are at most five minutes within
fifteen-minute history. Ingest batches cap at64 records/64KiB, with at most128
retained source batches shared across events and logs per current registration/session. Capacity refuses new work before append.
Exact payload-bound batch IDs/sequences prevent duplicate ingestion; changed
payloads conflict and new sessions cannot adopt old batches. Signed cursors bind
actor/current grants/token/source UID/window/limit/purpose and expire explicitly.

Missing history, stale sources and unavailable capabilities are distinct from an
authorized empty window. Current Observe snapshots must be fresh. The UI clears
previous data when access/account/workspace/selection/UID changes. There is no
raw fallback, automatic pagination, arbitrary endpoint, terminal or deployment.

## API and MCP

```text
GET /v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/events
GET /v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/logs
```

Required queries are environmentId/namespace/resourceId; optional inputs are
paired start/end, limit and cursor. Human sessions and allowlisted tokens use
current membership/source proof. Token scopes are agents:events:read and
agents:logs:read. OrchCLI exposes `kubeorch_agent_events_page` and
`kubeorch_agent_log_page` through read-only MCP stdio with matching explicit
source selection and positive DTO validation. See
[Read-only Assistants](/guides/readonly-assistants/).
