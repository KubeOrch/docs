---
title: Core Overview
description: Core's scoped source responsibilities and guarded compatibility paths.
---

Core is a Go 1.25+ Gin service with Mongo persistence. `main.go` loads configuration,
connects Mongo, prepares indexes/templates, constructs the router and optionally
starts the dedicated mTLS Agent listener. The HTTP API defaults to port 3000.

| Source area | Responsibility |
| --- | --- |
| `routes`, `middleware` | Closed route policy, current authentication/tenancy/scopes |
| `handlers` | Bounded request parsing, DTOs and audited operations |
| `services` | Definition, observation, context, credential and handoff contracts |
| `repositories` | Canonical Mongo filters, CAS/replay/leases |
| `models` | Persistence and public schema types |
| `pkg/agenttransport` | Verified certificate transport boundary |
| `templates` | Managed manifest assets included in the runtime image |
| `docs/openapi.yaml` | Public operation/schema contract |

Unsafe global direct routes/services/jobs are retired in all modes; Community
direct inventory has separate workspace/namespace ownership. Native confined build startup
requires operator configuration, daemon/buildx preflight and indexes. The stock
image contains neither build driver nor Docker socket.

Core serves redacted context and deterministic evidence rules; it does not
configure a model provider. Release/Plan persistence does not execute deployments.

Use [configuration](/reference/configuration/), [API/auth](/architecture/core/api-and-auth/)
and [workflow/handoff boundaries](/architecture/core/workflow-engine/).
