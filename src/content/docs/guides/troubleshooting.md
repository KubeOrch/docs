---
title: Troubleshooting
description: Diagnose runtime URLs, current grants and explicit unavailable capabilities.
---

Start by recording selected source/image revisions, deployment mode and actual
ports. Keep credentials, private keys, customer logs and response bodies out of
bug reports.

## Community runtime

Run `orchcli status` and `orchcli logs --tail 50 core` from the initialized
project directory. Check unused host ports before startup. Default browser
addresses are UI 3001 and Core API 3000/`v1/api`; custom overrides must match.

If the UI is reachable but authenticated calls fail, inspect
`/runtime-config.js` and the browser network destination. A Docker `core`
hostname is not browser-resolvable. Verify Core's exact CORS UI origin.
Missing configuration should fail rather than silently choose a default API.

Use `orchcli stop` to preserve volumes. Do not use `--volumes`, delete a
database or clean a global npm cache as a routine connectivity fix.

## Login and permissions

The first account on a fresh database becomes instance admin. Workspace owner
is a separate membership. Later signups require the current invite.
Bootstrap may regenerate ignored config. A token must be current, unrevoked
and authorized for the exact route; session-only operations reject API tokens.

Reload after a 409 revision conflict. Membership environment/namespace
restrictions intersect token grants. An inaccessible or foreign ID may return
the same 404 as an unknown object.

## Observe and evidence

Agent `/healthz` is liveness; `/readyz` is readiness. Verify endpoint DNS/CA,
clientAuth certificate URI/registration binding, unexpired trust, exact namespace
RBAC and CNI egress. No inbound Agent control listener is required.

Refresh inventory reads the latest stored snapshot. Check source/session freshness
rather than assuming refresh initiated a Kubernetes relist. Missing canonical
labels cannot map resources to an application by name.

Explain/Diagnose uses deterministic rules; unavailable provider reasoning is
expected. Stale/missing facts cannot prove a root cause or successful rollout.

## Builds and review

Stock images and hosted mode report builds unavailable. Native Community execution
needs explicit operator setup and successful Docker/buildx/index preflight.
Package downloads in RUN fail because build networking is disabled. Nixpacks,
branches/tags, raw credentials and custom arguments are unsupported.

Read structured job stages/codes. Do not expose subprocess output as a workaround.
A verified push can retry publication under current revision/grants; uncertain
pushes are not blindly repeated. A proposed or approved Plan does not deploy.

## Bug report

Provide source/image identities, exact safe route template, request ID/status,
expected behavior and a minimal credential-free reproduction. Use the
[project source issues](https://github.com/KubeOrch/core/issues) for Core reports.
External support channels and response guarantees are not asserted here.
