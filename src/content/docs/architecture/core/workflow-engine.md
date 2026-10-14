---
title: Definitions and Review Handoff
description: Scoped versioned definitions, export and immutable publication without automatic deployment.
---

Stage 1 separates application definitions, scoped workflow history and proposed
changes. Application save/export performs no Kubernetes write. Template rendering
uses saved canonical component values and stamps stable ownership/Pod labels.

Workspace workflows support CRUD, bounded versions/restore and run-history reads.
Their run/live/diagnostic/fix paths return unavailable until execution ownership
exists. Explicit original-owner migration removes the active legacy cluster link
without deleting resources. Mongo revision and operation/read leases fence
migration and concurrent legacy activity.

Native confined Community builds have separate current application/member authority.
Only a pinned source and supported Dockerfile can produce a registry-verified digest.
Publication creates a saved immutable desired revision, Artifact, Release and
proposed Plan, with durable partial-stage recovery. The selected snapshot image
changes; the live Application and Workflow do not.

Plans are immutable proposals. Approval requests/decisions are durable and forbid
creator self-approval, but no Plan executor is exposed here. Unknown validation/
policy and unavailable cost are retained, not synthesized.

Legacy Community executor code remains a compatibility surface. It is not the
scoped workflow runtime or hosted permission path. See [lifecycle](/guides/workflow-lifecycle/)
and [build confinement](/guides/community-builds/).
