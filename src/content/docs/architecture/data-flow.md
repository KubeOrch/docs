---
title: Data Flow
description: Actual Stage 1 identity, evidence and immutable handoff flows.
---

## Definition read/write

An interactive user or permitted token calls the workspace route. Core resolves
current membership, role and token intersection, validates environment/namespace
attribution, and fences application revision. A saved draft is returned without
contacting Kubernetes. Export stamps canonical labels and performs no apply.

## Observation

The operator provisions registration/certificate trust. Agent enrolls or resumes
over verified mTLS, receives finite grants, and starts authorized namespaced
Kubernetes list/watch. Complete redacted snapshots are persisted with source/session
identity and freshness. Revocation and narrowing bound later reads and watches.
Inventory refresh retrieves stored evidence, not a command channel.

## Explain/Diagnose

Core gathers a revision-consistent positive context, validates evidence joins and
freshness, durably audits the read, then returns bounded context/insight DTOs.
Audit failure closes disclosure. Provider reasoning is unavailable; deterministic
rules can cite observed failure phases/replica deficits without claiming a cause.
Customer text remains untrusted data through UI, MCP and skill.

## Build publication

Unrestricted owner/admin starts a pinned-source application build using a stored
registry credential reference. The native confined driver builds without secrets
or network, pushes under a credential lease and verifies the registry manifest
digest. Durable publication creates immutable records and a proposed Plan.
Cancellation/revision/lease/replay fences protect current authority.
Live Application/Workflow/Kubernetes state is unchanged.

## Legacy terminal compatibility

Community legacy terminals use a short-lived single-use Mongo-backed ticket
issued through authenticated HTTP, then consumed on WebSocket upgrade. Session
JWTs in query strings are rejected. Hosted issuance/execution remains disabled.
This path is not an Agent exec tool or scoped deployment surface.
