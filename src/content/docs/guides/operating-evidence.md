---
title: Operating Probes and Onboarding Evidence
description: Fixed local probes, actionable transitions and explicit manual acceptance.
---

The matching CLI offers `orchcli ops probe validate` and a one-shot
`orchcli ops probe --plan FILE --state NEW_PRIVATE_DIR`. Read its
`docs/OPS-PROBE.md` for the closed `kubeorch.ops-probe.v1` plan. Every origin,
release/contract pin, trust pool, interval and threshold is explicit. No default
project, token, endpoint or scheduler is discovered or installed.

## Fixed current probes

The three GETs are Core `/v1` (canonical liveness, without a trailing slash),
Core `/v1/ready` and UI `/runtime-config.js`. HTTP is permitted only for the
explicit local-loopback profile; hosted inputs require canonical HTTPS and
normal hostname/certificate verification. Proxies/redirects are disabled.
Bodies cap at4KiB and only the closed supported JSON/runtime-config script is
parsed, without JavaScript evaluation. Raw responses, paths, credentials and
transport text never enter a report.

`kubeorch.ops-status.v1` contains three fixed checks with available/unavailable/
unknown, fixed codes and latency buckets. Missing/interrupted checks remain
unknown. A readiness failure while liveness/UI succeed is degraded. Thresholds
produce local firing/resolved transitions; no email/webhook/outside send occurs.
Private state has an exclusive lock, exact plan digest and UTC-slot receipts.
Same-slot completion returns its original timestamped report. Unknown attempts
cannot silently retry in the same slot; later side-effect-free slots can probe
again. Clock rollback, changed plans, malformed state and replaced private files
fail. Optional `STATE/metrics.prom` has fixed labels plus a freshness timestamp.
A stale value1 is not current health.

Core request telemetry now has bounded method/status/route labels and panic-safe
in-flight accounting. Closed operational logs exclude raw paths/query/header/
body/panic text; separate audit/security/legacy-provider log contracts still
apply. This does not provision an external error tracker or hosted on-call team.

## Explicit onboarding/status handoff

Cloud `operatorctl.py validate/report/export` works offline with an independently
trusted local release verifier, exact signed manifest/hosted contract pins, the
matching current probe report and an optional closed manual attestation. It
never creates/enrolls/applies/publishes/sends anything. See Cloud
`hosted/ONBOARDING.md`, `STATUS-AND-SUPPORT.md` and operator schemas.

Fixed manual checks cover sealed auth, persistent keys, current membership,
namespace denial, password login, Agent enrollment/current observation,
credential decryptability, clean restore and permanent receipt replay. Every
supplied record needs its exact protected evidence-file mapping/hash and bounded
observed/expiry time. Missing/stale/future/mismatched material remains unknown or
is rejected. Operator-attested evidence stays distinct from locally recorded
probes; file hashes do not prove a claim's truth or production provenance.

Responsible role assignments and an incident UUID/severity/owner/next-update
record provide a concrete local handoff. The tool chooses no person/provider.
Even `recorded_checks_complete` means only a complete local evidence record;
it does not approve deployment, establish customer health or prove staffed support.
Customer export includes only fixed statuses/reasons/trust/times, omitting
origins, selections, operator identities, paths and private hashes. Hosted
scheduling/alert delivery, public status and partner/support acceptance remain
separate C05/C07 gates.
