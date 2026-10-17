---
title: Local Backup and Clean Restore
description: Explicit encrypted cold standalone Mongo and protected configuration recovery.
---

The CLI `cold-standalone-volume-v1` profile captures an explicitly selected,
clean-stopped official standalone Mongo8.0 source and every explicitly listed
protected runtime input. It never stops/starts services or discovers a default
project/database. Managed, replica-set, sharded, online and encrypted-storage
backup profiles are unavailable. Production scheduling and disaster recovery
require separate operating acceptance.

Use matching reviewed source and read `cli/docs/RECOVERY.md` for the strict
source/schedule JSON formats and exact flags. A source descriptor binds the
local Docker pipe/socket, full container/image/digest/version identities,
dedicated data/config volumes, read UID/GID and clean-shutdown attestation.
`core.env` is mandatory and preserves JWT/encryption/invite keys. List all
additional configuration/TLS/provider inputs explicitly. Protect every file,
descriptor, bundle and key; no private values are printed.

```sh
orchcli backup create --source /private/source.json --key-file /private/backup.key --output /private/new-snapshot.kob
orchcli backup verify --input /private/new-snapshot.kob --key-file /private/backup.key
orchcli restore prepare --input /private/new-snapshot.kob --key-file /private/backup.key --target /private/absent-preview --target-id NEW_NONZERO_UUID --expect-mongo-image sha256:EXACT_SOURCE_IMAGE_ID --docker-host unix:///var/run/docker.sock
```

The separate backup key is raw32 random bytes, held outside the bundle.
Authenticated encrypted chunks and a closed manifest bind every member's hash,
size and source identity. The entire bundle and safe archive paths/types validate
before fresh target writes. Restore creates new labelled volumes and protected
config files, using the exact source Mongo image. It never overwrites an existing
target, drops a database, rewrites URI/keys or starts a service. Failed preparation
retains owned evidence for inspection and requires an explicit new target.

Start the separate target with the stock official Mongo entrypoint, which performs
its normal restored-volume ownership initialization. Use matching Core/UI and
recovered keys with explicit isolated endpoints. Prove password login, current
scope denial, canonical IDs, audit/history/approved decisions, permanent replay
receipts, credential decryptability and restart. A successful extraction or
signature check alone is not recovery proof.

`backup schedule validate/run-once --schedule /private/schedule.json` supports
disabled-by-default external scheduling plans with exclusive admission and durable
slot receipts. It installs no OS task. Retention operates only on this schedule's
verified managed files. Unknown outcomes retain their receipt and never silently
resend. Hosted scheduler/storage retention, offsite custody, recovery objectives
and clean production restore remain explicit gates.
