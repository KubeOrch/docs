---
title: Implementation and Release Status
description: Reviewed Stage 1 source candidates and remaining external acceptance gates.
---

This page records **source capability**, not a published release announcement.
Public branches, installers, npm packages and image digests may lag local
development. Use matching reviewed checkouts and record their full commit IDs.

## Stage 1 source baseline ? October 14, 2026

The implementation baseline is Core `d42b10a`, UI `f37838b`,
CLI `e27983b`, Agent `180a877`, skill `e1b5c89`.
Later mechanical Action pins do not change their application contracts.
Current Community runtime fixes may require the later CLI candidate; use the
selected runtime candidate as a set rather than mixing old default images.

Implemented locally: scoped workspaces and roles, namespace/token authorization,
outbound mTLS Observe and installation preview, read-only inventory/context,
deterministic Explain/Diagnose, encrypted notification/registry management,
native confined Community builds and immutable artifact/revision/Release/Plan
handoff. CLI has twelve read-only stdio MCP tools. Skill source version 0.1.0
has finite local consumers and contract/adversarial fixtures.

Local evidence includes actual Core/UI and Mongo runtime, disposable kind/Agent
observation, authenticated HTTP/browser workflows, controlled native builds,
registry manifest verification and source test/build checks. These checks do
not certify a published binary, every architecture, every CNI or a hosted service.

## Agent evidence source slice

Opt-in Agent producers now collect positive Pod/Job state events and annotated
structured Pod log facts. Core stores bounded, session/UID-bound evidence and
serves explicit scoped finite reads. Inventory offers manual reads and orchcli
adds two read-only MCP tools. These additions require matching reviewed source;
raw logs, live follow and mutations remain unavailable. See
[Agent evidence](/guides/agent-evidence/).

## Remaining gates

Account/platform security evidence now has separate self/current-platform-admin
query boundaries, bounded durable attempt/completion records and private-free
labels. Existing workspace audit remains distinct. Local CLI release manifests
can be verified against an explicitly trusted key and declared local binaries;
production signing/publication and promotion gates remain external. See
[Account Security Evidence](/guides/security-evidence/) and
[Release Verification](/guides/release-verification/).

The credential ownership source slice adds current unrestricted owner/admin
management under explicit registry-credentials and notification-destinations
families, write-only replacement, finite metadata and permanent operation/test
receipts. Personal/global credential handlers, helpers and historical workspace
aliases retire; original owners retain minimal metadata/archive or explicit fresh
replacement. See [Workspace Credentials](/guides/workspace-credentials/).

The later workflow definition/history source slice adds explicit immutable
environment/namespace binding, current scope proof for every historical graph,
finite metadata lists, public revisions/permanent replay and explicit fresh
original-owner replacement or minimal archive. It retires personal CRUD/history/
SSE, global dashboard/search and direct pod-log compatibility. See
[Application and Workflow Lifecycle](/guides/workflow-lifecycle/). This adds saved
intent and history authority, without execution, deployment or Agent log tools.

The later Community direct-inventory slice adds explicitly owned workspace/
environment/namespace connections, write-only static bearer/inline CA credentials,
operator-approved literal-IP HTTPS origins and finite manual resource reads.
It retires global direct handlers, monitors and default/shared execution, and
offers fresh original-owner replacement or metadata/archive for legacy records.
See [Community Direct Inventory](/guides/direct-inventory/). Hosted direct access,
deployment execution and Agent context/alert joins are not added by this slice.

The later personal workspace-inbox source slice replaces global notices/streams
with explicit self follows of canonical Observe rules, bounded current-authority
snapshots and durable personal read state. Legacy records expose only original-owner
metadata/archive without invented tenant provenance. See
[Personal Workspace Inbox](/guides/workspace-inbox/). This adds no deployment
execution or external channel side effects.

The later workspace Observe-alert source slice adds finite failed Pod/Job rules,
immutable UID-deduplicated events, current authority/source fencing and optional
encrypted channel delivery with permanent attempt records. It retires old global
alert consumers and supports explicit original-owner fresh rule replacement.
See [Workspace Observe Alerts](/guides/workspace-alerts/). Personal in-app
notifications and other legacy ownership families remain separate work.

The later scoped Compose-upload source slice adds persisted workspace/environment/
namespace import jobs, safe positive analysis, cancellation and explicitly reviewed
new Application drafts. Original-owner migration replaces old inputs with fresh
bounded reanalysis. Git/Nixpacks and existing-workflow import mutation are unavailable.
See [Importing Compose Definitions](/guides/importing-projects/). This does not close
other legacy ownership families or establish a published release/deployment.

The later workspace-extension source slice replaces personal catalog preferences
with explicit workspace status/revisions and original-owner migration. The
component picker uses the workflow's canonical workspace. See
[Workspace Extensions](/guides/plugin-development/). This controls editor
discovery and does not install CRDs or authorize cluster execution. Remaining
legacy families below are not closed by this one migration.

- Signed release identities and verified public installers/images.
- Production CA issuance/rotation and operational trust distribution.
- Approved deployment execution and hosted source execution.
- General legacy object/stream/job migration.
- Agent event/log/exec assistant tools.
- Provider-backed model generation and broad model quality assessment.
- Live OpenCost reconciliation rather than fixtures.
- Hosted migration/backup/restore and partner acceptance.

The stock Core image reports source builds unavailable. A native build's success
does not establish stock-container support. An approved Plan does not deploy.

## Release locations

[Core releases](https://github.com/KubeOrch/core/releases),
[UI releases](https://github.com/KubeOrch/ui/releases) and
[CLI releases](https://github.com/KubeOrch/cli/releases) are discovery locations.
Their existence is not proof that they contain this candidate. Verify the
selected publisher identity, digest, evidence and architecture before promotion.

## Rollout and operator recovery source slice

Opt-in current Deployment controller rollout evidence adds explicit revision/UID
lineage and watch coverage, a manual inventory read and a fifteenth read-only MCP
tool. Local operator cold Mongo/config backup, authenticated private bundles,
clean restore preparation and external one-shot scheduling are available in the
matching CLI source. The new Cloud contract validates/renders signed-artifact
hosted Kubernetes configuration. Publication/deployment and hosted recovery are
separate operating evidence. See [rollouts](/guides/deployment-rollouts/) and
[local recovery](/guides/operator-recovery/).

## Metadata admission and operating evidence source slice

Durable per-workspace metadata admission now covers14 previously accumulating
families and internal writers; current owner/admin usage is available manually
in Settings. Pending/unknown admissions remain charged. Fixed CLI operating probes
record private current status and local transitions, while closed Core telemetry
removes raw request/panic text from the new operational family. Offline Cloud
onboarding/status exports bind signed metadata and explicit evidence without
deployment or outside messaging. C05/C06/C07 retain broader operating gates.
See [usage](/guides/workspace-usage/) and
[operating evidence](/guides/operating-evidence/).
