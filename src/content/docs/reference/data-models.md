---
title: Data Models
description: Desired definitions, observed evidence and immutable review identities.
---

New Platform API DTOs expose opaque IDs, lowerCamelCase properties and UTC
timestamps. Public schemas are in the matching Core OpenAPI source; database
documents and legacy snake_case workflow DTOs are not interchangeable.

| Identity | Meaning |
| --- | --- |
| Workspace | Tenant boundary with active memberships and at least one owner |
| Membership | Role, status, optional environment/namespace accessScope, monotonic accessScopeRevision |
| Environment | Workspace-owned normalized name |
| Application | Environment, saved desiredState, draft/archived status and authorizationRevision |
| Agent registration | Workspace/environment/namespace, closed capability/resource grant, status |
| Agent session | Registration-bound expiring mTLS bearer lease and increasing heartbeat sequence |
| Observation | Redacted source snapshot with canonical labels and freshness |
| Agent evidence | Current session/resource UID positive state or structured Pod logs; shared 128-batch bound and 15-minute retention |
| IntegrationConnection | Encrypted provider connection, lifecycle/revision and safe metadata |
| Registry credential | Explicit workspace metadata, write-only bound secret, revision and permanent receipts |
| Notification destination | Explicit workspace metadata, write-only provider config, revision and finite use claims |
| Artifact | Immutable OCI repository/digest, pinned source and optional evidence references |
| Release | Immutable application revision and Artifact set |
| Plan | Immutable desired revision/diff/evidence proposal with review state |
| Workspace build | Current application authority, pinned source, stages/revision and immutable publication IDs |
| Audit event | Bounded actor/resource/action/outcome identities, never customer payload or secrets |
| Security audit event | Separate account/platform evidence, trusted IDs and fixed labels,90-day retention |

## Desired and observed state

Application `desiredState` is saved intent; it rejects embedded credentials.
An empty object is a valid draft, not an observed healthy application.
Manifest export stamps canonical IDs on resource/Pod metadata. Observe joins
those labels under current namespace grants and preserves unavailable/stale states.

Positive context uses `kubeorch.context.v1`; insights use
`kubeorch.insights.v1`. Customer strings have explicit untrusted labels.
Neither contract contains raw manifests, images or secret values.

## Immutable handoff

Artifacts require an immutable OCI digest and pinned source. Optional HTTPS
SBOM/provenance/scan references are stored, not fetched or generated.
Release creation is a binding, not a build or deployment.
Plan approval persists a decision, not execution. Changed proposal content needs
a new Plan. Current self-approval policy forbids the creator's approval.

Build publication adds a separate immutable desired revision and proposed Plan;
the live Application's saved image remains unchanged. See
[build handoff](/guides/community-builds/).

## Legacy compatibility

Credential management uses schema2 workspace parents and positive metadata;
provider configuration and secrets never enter responses. Same-ID fresh legacy
replacement advances the old revision, copying no old credentials/configuration.
Unknown outbound test results retain a permanent consumed attempt and claim;
exact replay does not resend. See [Workspace Credentials](/guides/workspace-credentials/).

Supported workflows retain the documented snake_case graph DTO with explicit
`environmentId`, namespace and revision. The current graph and every embedded
snapshot have the same immutable workspace/environment/namespace identity.
Public metadata lists omit graphs; current detail/history validates the complete
parent. Authored definitions are distinct from observed resources and run output.

Unattributed older workflows require explicit original-owner fresh replacement
under the same ID, resetting history, or minimal metadata/archive. Old separate
version/run rows are inaccessible. Pending migration and old durable operation/
read leases are not automatically discarded.
Global legacy cluster/resource handlers, streams and direct monitors are retired
in both modes. Community direct connections have separate explicit workspace/
environment/namespace ownership and fresh credentials; their inventory is not
persisted legacy history. See [direct inventory](/guides/direct-inventory/).
