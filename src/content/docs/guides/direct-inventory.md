---
title: Community Direct Inventory
description: Explicit workspace-owned connections for bounded manual namespace reads.
---

Community Core can read a Kubernetes namespace through an explicitly configured
direct connection. Use **Direct connections** in the dashboard with a selected
workspace. This is a separate source from [Observe Agent inventory](/guides/cluster-authentication/).
Hosted direct connections remain unavailable.

## Operator configuration

Configure a persistent Core encryption key and the **unprefixed** process setting
`DIRECT_CLUSTER_ALLOWED_ORIGINS`. Its comma-separated values are exact canonical
HTTPS origins containing literal IP addresses and optional ports, for example
`https://127.0.0.1:6443`. DNS names, paths, user information, queries, fragments,
link-local/metadata destinations and insecure TLS are unsupported. One malformed
entry invalidates the entire policy; an absent policy permits no connections.

The runtime capability `workspaceDirectClustersAvailable` also requires Community
mode and encryption. The UI keeps the form unavailable when that capability is
false. Operator approval is independent of a user's submitted origin. Configure
only destinations that Core can reach and whose server certificate verifies
against the supplied CA for that exact IP address.

Use matching reviewed Core/UI revisions. Stop older Core instances and their
legacy direct monitors before enabling this family or replacing legacy records;
an older binary does not enforce the new ownership and operation claims.

## Create and manage a source

A current unrestricted workspace owner/admin can save a name, environment, one
namespace, an approved origin, a static bearer token and inline PEM CA certificate
data. Provision a Kubernetes ServiceAccount with namespaced `get,list` access to
Pods, Services, Deployments and Jobs. The selected namespace must already exist.

Credentials are write-only and encrypted with the connection identity and revision.
The API returns credential-presence metadata, never the token or CA input. It
does not accept kubeconfig, certificate/client-key auth, OIDC/provider plugins,
local/default files, proxy settings or skipped certificate verification.

Workspace, environment, namespace and origin are immutable. Rename, rotate fresh
credentials or revoke with the current numeric `If-Match` revision and a fresh
UUID `Idempotency-Key`. Retrying the exact request with the same key replays its
receipt; changed input or a stale revision conflicts. Revoke clears credential
ciphertext and preserves metadata and the permanent receipt. There are 32 lifetime
connections per workspace and 512 management receipts per connection; the final
receipt is reserved for revocation. Revoked connections still consume their slot.

## Read current inventory

Current members with access to the connection's environment and namespace can
read metadata and choose **Read resources**, then **Refresh resources**. All direct routes require an
interactive session; scoped API tokens are unsupported. Restricted memberships
see only connections permitted by their current namespace grants.

Each successful refresh reads four namespaced Kubernetes GET lists: Pods, Services,
Deployments and Jobs. The read has a ten-second total bound, a 2 MiB response bound
per type and at most 128 objects per type, 512 total. A continued, oversized,
invalid or failed list makes the whole refresh unavailable; no partial result is
reported as complete. Returned objects contain positive identity, timestamps,
Pod phase and supported numeric status facts. Raw specs, environment/data values,
labels, annotations and upstream errors are omitted. Conflicting managed workspace
or environment labels exclude an object before redaction.

Core checks current membership and source revision under shared Mongo-backed
operation claims. Rotation, revocation and membership changes cannot silently race
a successful refresh across Core instances. An operation already in progress can
temporarily return 409; reload current state before retrying.

Direct inventory is not persisted observation history. There are no background
probes, watches, SSE, default/shared-cluster fallback, Kubernetes writes, logs,
terminal or exec tools. These connections do not participate in Agent alerts,
application context/costs or deployment execution. A missing status fact is unknown.

## Unassigned legacy records

The original owner with a current unrestricted membership can list only legacy
connection/resource IDs, dates and revisions, then explicitly archive a record.
Names, old origins, credentials, sharing/default flags and raw cached resource
content are not disclosed or assigned a guessed workspace.

An unrestricted workspace owner/admin who also owns an old connection can replace
it with fresh supported inputs. This retains the old connection ID while replacing
its primary record and erasing the old configuration. It does not import raw
resource caches or establish current observation evidence. Archive replaces the
primary legacy record with minimal metadata and a permanent replay receipt.
Resource tombstones use an internal name derived only from their ID so retained
legacy unique indexes permit multiple archives without preserving old names.
Inaccessible legacy auxiliary records are not treated as current inventory.

Global legacy cluster/resource/metrics, direct diagnostics/log/terminal handlers,
background direct monitors and default/shared workflow execution are retired in
both Community and hosted modes. Existing scoped Agent inventory remains separate.
