---
title: Deployment Preparation
description: Candidate runtime configuration and separate production acceptance gates.
---

Stage 1 local acceptance does not establish a production hosted deployment.
The [quickstart](/guides/quickstart/) uses matching operator-built images.
Default image pins and public releases require independent verification.

## Candidate configuration

Core's HTTP listener defaults to 3000; UI's standalone image listens internally
on 3000 and is normally mapped to browser port 3001. The browser API base must
include `/v1/api` and use a browser-resolvable origin. Set exact Core CORS origins.

Core flat process variables are prefixed: `KUBEORCH_MONGO_URI`,
`KUBEORCH_JWT_SECRET`, `KUBEORCH_ENCRYPTION_KEY`, `KUBEORCH_PORT`,
`KUBEORCH_GIN_MODE`, `KUBEORCH_BASE_URL`, `KUBEORCH_FRONTEND_URL`.
Provide persistent keys through your protected configuration/secret system.
Changing encryption input without migration can make stored credentials unreadable.

Core's implemented liveness response is `GET /v1/`; do not invent `/health`.
UI `GET /runtime-config.js` must succeed with the exact configured browser API
base. Neither response by itself proves database recovery or cluster readiness.

For a reverse proxy, preserve `/v1/api` when forwarding to Core. Do not silently
rewrite it to `/api`. Agent mTLS uses a separate listener that terminates verified
TLS in Core; forwarding a certificate header cannot establish Agent identity.

## Mode and execution

`KUBEORCH_DEPLOYMENT_MODE=hosted` closes unsafe legacy infrastructure routes
and background execution. It does not provision a complete hosted deployment.
Hosted source builds remain unavailable. Stock Community Core images also lack
the native build driver. A proposed/approved Plan has no deployment executor.

Use immutable verified image digests for promotion, least-privilege Mongo and
namespace-bounded [Agent permissions](/guides/cluster-authentication/).
Production CA trust, certificates, CNI policy and provider endpoints require
operator-specific acceptance. No universal cluster-admin manifest is provided.

## Backup and restore gate

Before migration/promotion, back up the selected database, protected encryption/
signing inputs, immutable publication records and explicit ownership mappings.
Restore into a separate environment and prove current application reads, audit,
membership restrictions, credential decryptability, session/replay fencing and
retained Plan decisions. A copied directory or successful `mongodump` is not
a restore acceptance result.

Use Mongo's version-compatible backup tooling and your actual topology/security
configuration. Do not run a documented restore against a live database or clear
active legacy leases merely because time elapsed. Hosted migration/restore
acceptance remains open.

## Promotion record

Record full source/image identities, architecture, configuration schema, trust
material ownership, tested permissions, recovery evidence and rollback procedure.
No remote deployment or publication is performed by these docs. Review
[release status](/reference/changelog/) before treating a candidate as production.

## Reviewed hosted contract and local recovery tooling

The local Cloud source includes a strict hosted.v1 contract and `hostedctl.py`
validate/render commands. It authenticates explicit release metadata through a
trusted local CLI/key, then renders Core/UI with separate HTTP/mTLS services,
existing Secret references, default-deny policies, explicit egress and bounded
security/resources. It performs no apply/download. Only declared AMD64 Core/UI
artifacts are accepted by the current release catalog. See the matching Cloud
`hosted/OPERATING-MODEL.md`, bootstrap and runbook; source validation does not
prove image publication, a hosted runtime, CNI enforcement or production HA.

Core GET `/v1/ready` checks bounded Mongo/startup dependencies; use `/v1/` for
liveness. Readiness never proves recovered records. Signup must be disabled in
the actual nested AUTH.BUILTIN.SIGNUP_ENABLED configuration after provisioning.
Use read-only protected config/key mounts and current operator-owned trust.

[Local recovery](/guides/operator-recovery/) now has encrypted cold capture and
fresh target preparation tooling. Actual hosted backups, offsite storage,
scheduler execution, recovery objectives and provider operations retain gates.
Namespace ResourceQuota limits in the renderer do not implement per-workspace
logical API quotas; C06 remains separate.
