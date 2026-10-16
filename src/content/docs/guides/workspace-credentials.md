---
title: Workspace Credentials
description: Write-only registry credentials and notification destinations with current workspace authority.
---

Select a workspace in the integrations page to manage registry credentials and
notification destinations. Current unrestricted owners/admins can read metadata,
create, replace, test and revoke. Restricted memberships and API tokens cannot
manage these records. Management works in Community and Hosted; Hosted still
does not run local builds.

## Create and replace

Registry providers are Docker Hub, GHCR and approved custom Basic authentication.
Notification types are Slack, Discord, Telegram, PagerDuty, Teams and generic
webhook. Enter complete fresh credentials/configuration when creating or replacing
a record. Saved secrets are write-only: reopening a form never reveals them.
Creation and replacement do not automatically contact a provider.

Custom registry and notification destinations need operator approval through
`REGISTRY_ALLOWED_ORIGINS` and `NOTIFICATION_ALLOWED_ORIGINS`. Private origins
and HTTP require exact approval; tenants cannot change that policy. Connections
retain checked DNS, normal TLS verification, bounded responses and no redirects
or ambient proxy.

```text
GET /v1/api/workspaces/{workspaceId}/registry-credentials
POST /v1/api/workspaces/{workspaceId}/registry-credentials
GET /v1/api/workspaces/{workspaceId}/notification-destinations
POST /v1/api/workspaces/{workspaceId}/notification-destinations
```

Creation uses `If-Match: 0`; other mutations use the current numeric revision.
Every mutation also requires a nonzero UUID `Idempotency-Key`. A retry preserves
the exact key, revision and input. Current authority is checked again on replay.
Changing the input with the same key conflicts.

## Explicit tests and uncertain results

Confirm a test before sending credentials to its approved destination. Registry
tests prove provider authentication, rather than just reachability. Notification
tests send a fixed message containing no resource content. Each attempt consumes
a revision and a permanent receipt before outbound work.

The result is `succeeded`, `failed` or `unknown`. Retrying the exact action returns
its saved result and never repeats the provider call. An unknown result can mean
that the provider received the request even though Core could not prove the
outcome. It retains its operation claim for reconciliation; it does not silently
become safe to send again after a timeout.

Revocation removes the stored secret and retains terminal metadata and receipts.
Active or uncertain use claims prevent replacement/revocation. Lists default to20
and allow at most50 metadata rows per page. Limits retain128 lifetime records per
family/workspace, including revoked records, and256 permanent operation receipts
per record; the final receipt is reserved for terminal revoke/archive.

## Older records

An unrestricted current member can see minimal ID/date/revision/status metadata
for records they originally owned and can archive them. Fresh same-ID replacement
also requires current unrestricted target owner/admin authority and complete new
credentials. It advances the old revision and copies no old secrets/configuration.
Foreign workspace records cannot be reassigned; ambiguous old use claims remain
quarantined for reconciliation.

Personal/global credential routes and historical workspace `/registries` and
`/notification-channels` aliases are retired. The workspace aliases return410
before credential access; Hosted retains its outer unavailable response for
global legacy routes. These APIs do not redirect or guess a workspace.

## Existing builds and alerts

Builds and Observe alerts keep explicit credential IDs and captured revisions.
Replacing credentials advances the revision, so an existing reference must be
reviewed and updated before use. Correctly encrypted, explicitly attributed older
workspace records remain usable only through their current internal authority
and use-claim checks. No personal/default/plaintext fallback is available.
See [Community builds](/guides/community-builds/) and
[Observe alerts](/guides/workspace-alerts/). This management contract does not add
execution, deployment, logs or exec.
