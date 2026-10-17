---
title: Workspace Admission Usage
description: Durable metadata limits, pending capacity and current aggregate authority.
---

Open Settings in the selected workspace and choose **Show workspace usage**.
Only current unrestricted workspace owners/admins can read the whole-workspace
aggregate. Viewers, operators, restricted memberships and API tokens receive no
counts. Refresh captures a new finite snapshot; Close cancels and clears it.
Access/account/workspace changes fence late responses and remove old counts.

## Covered metadata

The fixed fourteen families are members, environments, applications, API tokens,
Agent registrations, integrations, artifacts, releases, Plans, build/import job
history, build publications, desired revisions and inbox recipients. Existing
workflow/credential/direct/alert/extension parent/history bounds still apply.
Creation of new workspaces additionally has a durable sixteen-per-creator cap.

The new ledger captures currently assigned records at activation, including
archived/revoked/assigned legacy data. It cannot reconstruct history deleted
before activation and never guesses ownership of unassigned rows. Lifetime
admissions thereafter stay charged. Archiving/deleting/revoking does not erase
admission history or reuse an uncertain slot. Existing over-limit resources stay
readable/revocable under their ordinary authorization; no eviction occurs.

Each row reports limit, committed, pending, remaining and overLimit. Pending
capacity is durable: cancellation, a lost reply or a timeout never releases it.
Only the original immutable operation/digest can recover its canonical identity.
An exact successful creation retry works at capacity without another charge.
Changed input conflicts. Internal build publication/import-draft and legacy
import migration obey the repository admission boundary too.

## Configuration and operational limits

`KUBEORCH_WORKSPACE_LIMITS_JSON` is an optional closed JSON object of lower
integer limits, at most8192 bytes. Unknown/duplicate/null/string/fractional or
above-default values fail startup. Members require at least one mandatory owner;
other families may be set to zero. Defaults/hard maxima: members128,
environments32, applications128, api_tokens128, agent_registrations32,
integrations32, artifacts512, releases512, plans512, build_jobs128,
import_jobs128, build_publications128, desired_revisions128, inbox_recipients128.

All Core instances must use the same captured profile. Persisted profile drift,
corrupt/oversized ledgers or unverifiable storage return unavailable. Profile
changes or a failed initializing baseline require explicit reviewed operator
reconciliation with affected writers stopped. Never blindly delete/reset a
ledger, expire a pending reservation, edit counters or rerun an uncertain
external operation to make capacity appear available. Preserve backup and
immutable receipts before any reconciliation; no automatic repair is provided.

New metadata at a family limit returns409 `workspace_quota_exceeded` with a safe
fixed family/limit explanation. Unknown admission/storage returns503. Shared
execution fairness, rate/Agent-session budgets, audit retention, total storage
and hostile workload isolation remain separate C06 operating work. Namespace
ResourceQuota is not a logical per-workspace admission budget.

```text
GET /v1/api/workspaces/{workspaceId}/usage
```

This session-only read accepts no filter or pagination. It returns
`kubeorch.workspace-usage.v1`, fixed family counts, profile hash/revision and
capture/activation timestamps, under held current workspace/ledger authority
through completion audit and disclosure. No customer/resource names, tokens or
provider payloads are returned. `usage:read` is a route policy and cannot be
delegated through the API-token catalog.
