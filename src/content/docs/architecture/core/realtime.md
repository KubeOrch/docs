---
title: Observation and Streaming
description: Redacted Agent snapshots and explicit legacy stream limits.
---

The current workspace inventory reads persisted outbound Agent snapshots.
Kubernetes discovery/list/watch stays inside the namespace/resource grant.
Complete snapshots reconcile deletions; bounded overflow becomes unavailable
rather than pretending partial data is complete.

Core reads current registration/session capability and namespace grants before
disclosing source/resource summaries. Session expiry produces explicit stale
historical state; revocation/replacement/removal withholds removed observations.
Application mapping requires canonical workspace/environment/application labels.
A refresh does not force a Kubernetes relist.

Scoped [Observe alerts](/guides/workspace-alerts/) evaluate current persisted
failure facts and maintain immutable UID-deduplicated events. The UI reads bounded
scoped lists; it does not subscribe to the old global alert stream. Optional
channel attempts use durable source/authority locks and permanent delivery records.

Legacy direct resource/log streams, personal workflow streams/producers and
background direct monitors are retired in all modes. Personal workflow and
pod-log broker keys cannot subscribe or publish. Community direct inventory uses
explicit manual GETs without watches or cached snapshots. Scoped workflow live
streams and execution remain unavailable.
General cross-instance stream/job migration remains an open gate.

UI consumers cancel/discard responses on logout or selection changes. A bounded
in-flight HTTP request is not a linearizable revocation barrier; subsequent
requests load current grants. New Agent log/event/exec assistant contracts are
unavailable.

Direct terminals are retired. The generic single-use server-ticket primitive
does not advertise an Agent exec tool. See [data flow](/architecture/data-flow/).
