---
title: Deployment Rollout Evidence
description: Current controller state with explicit UID, revision lineage and watch coverage.
---

Select an observed Deployment in **Cluster inventory**, then choose **Show
rollout evidence**. Refresh performs another finite read; Close cancels the
request and removes its population. The selected UID, account, workspace,
environment, namespace and current grants fence every response.

## Enablement

Agent `rollouts_enabled` (or Helm `rollouts.enabled`) defaults false. Enable
Observe and explicitly request apps/v1 deployments and replicasets. Registration
and current session must grant `observe` and `rollouts.read` for both resource
types in the selected namespace. Old agents or incomplete watch coverage report
unavailable/unknown. Adding local preferences never expands server grants.

The Agent sends only typed generation/revision/count/condition summaries and
ReplicaSet controller owner identity. Unknown condition reasons become a fixed
Unknown code. Specs, pod templates, images, environment values, arbitrary labels,
annotations and condition messages are absent. Generic inventory/context DTOs
retain their earlier shape.

## Meaning and limits

`kubeorch.rollout.v1` is one current snapshot, at most32 owned ReplicaSets and
64KiB. It has no history, cursor or live follow. Current session/UID/grants,
complete Deployment and ReplicaSet watches and a snapshot no older than two
minutes are required. Joins use controller UID/name/namespace and unique current
revision; shared labels or highest revision cannot establish ownership.

The assessment is complete, progressing, failed, paused, terminating or unknown.
Completion requires current generations, explicit revision lineage, controller
conditions, matching desired/updated/ready/available counts and no old replicas.
Missing or ambiguous facts remain unknown. A progress deadline failure is a
controller observation, not an inferred cause. Scale-to-zero is explicitly
qualified. Controller completion does not prove application health, image identity,
saved desired state or release equivalence.

## API and MCP

```text
GET /v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/rollouts/deployments/{resourceId}
```

Required queries: environmentId, namespace and resourceUid. All current read
roles can read within their grants. API tokens additionally need the explicit
`agents:rollouts:read` scope. Revoked credentials and changed source/membership
cannot reuse old evidence. Current claims remain held through completion audit
and response release. Corrupt/oversized storage refuses the whole response.

OrchCLI exposes `kubeorch_deployment_rollout` as the fifteenth read-only MCP
tool. It requires workspaceId, registrationId, environmentId, namespace,
resourceId and resourceUid, admits the closed schema and checks controller facts
before returning claims. No write, apply or execution control follows from it.
