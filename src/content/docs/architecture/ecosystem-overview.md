---
title: Ecosystem Overview
description: Scoped intent, outbound observation, read-only evidence and immutable review.
---

Core, UI, Agent, CLI and skill share scoped contracts rather than one deployment
authority. The active flow is:

```text
UI/session -> Core workspace API -> Mongo saved definitions
Kubernetes API -> namespace-bounded Agent -> outbound mTLS Core -> observed projection
UI/MCP -> audited Core context -> redacted evidence and deterministic insights
Native confined build -> registry verified digest -> immutable revision/Artifact/Release/proposed Plan
```

## Boundaries

The route workspace and current active membership establish tenant identity.
Tokens intersect environment/namespace grants. Desired Application data is saved
intent; Agent observations are separately persisted facts. Names alone do not
establish ownership. Canonical labels connect authorized observations.

Core owns schemas, grants, durable audit and immutable review. UI displays actual
API state and discards old-tenant responses. Agent only performs allowed
namespaced discovery/list/watch and fixed private-cost transport. CLI orchestrates
Community runtime and exposes closed read-only stdio MCP. Skill consumes evidence
and makes local review artifacts.

## Execution limits

Scoped workflow execution and approved deployment remain unavailable. Global
legacy direct-cluster/resource streams and default/shared execution are retired.
Community [direct inventory](/guides/direct-inventory/) performs bounded manual
namespace reads through a separate explicitly owned connection; hosted reports unavailable.
Native Community builds require operator confinement; stock images and hosted
mode report unavailable.

Current [data flow](/architecture/data-flow/), [API conventions](/reference/rest-api/)
and [release status](/reference/changelog/) replace historical diagrams depicting
Nixpacks or JWT query-string terminals.
