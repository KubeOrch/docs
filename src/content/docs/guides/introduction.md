---
title: Introduction
description: Stage 1 capabilities, execution boundaries and release status.
---

KubeOrch separates saved application intent from observed Kubernetes evidence and
reviewed change proposals. The Stage 1 source candidate supports designing
definitions and inspecting scoped evidence. Hosted deployment acceptance remains open.

## Current source capabilities

- Workspaces, roles, environments and application definitions with current
  membership and environment/namespace authorization.
- Canonically labeled manifest export and a component canvas.
- An outbound-only mTLS Agent with namespace/resource-bounded Kubernetes Observe.
- Redacted inventory and audited context. Explain/Diagnose reports
  `deterministic-evidence`; a model provider is not configured.
- Twelve read-only stdio MCP tools and versioned assistant skill source.
- Registry credential references and operator-enabled native Community builds
  producing immutable review records.
- Proposed Plans, approval requests and decisions. Approval does not apply changes.
- Encrypted notification channel management and explicit test delivery.
- Workspace Observe alert rules and failure history, with optional encrypted
  channel delivery. See [Workspace Observe Alerts](/guides/workspace-alerts/).
- A personal workspace inbox with explicit Observe-rule follows and durable
  own read state. See [Personal Workspace Inbox](/guides/workspace-inbox/).

## Separate gates

A draft, exported YAML, completed build or approved Plan does not prove that
resources exist in Kubernetes. Approved deployment execution, hosted builds,
Agent logs/exec tools, signed public releases, production CA provisioning, live
OpenCost reconciliation, hosted restore and partner onboarding need their own evidence.

Global legacy direct-cluster/workflow execution is retired in all modes.
Community supports separate [manual direct inventory](/guides/direct-inventory/)
with explicit ownership and operator-approved credentials. Scoped workflows
currently support definitions and history; their execution routes remain unavailable.

| Component | Responsibility |
| --- | --- |
| Core | Go/Gin/Mongo API, tenancy, evidence and immutable handoff |
| UI | Next.js 16, React Flow and Zustand; scoped read workflows |
| Agent | Go/client-go outbound mTLS Observe and namespaced RBAC |
| orchcli | Go 1.25+ Community orchestration and read-only MCP |
| Skill | Apache-2.0 read-only skill source version 0.1.0 |
| Docs | Static Astro/Starlight site |

Use the [quickstart](/guides/quickstart/) for matching sources.
[Release status](/reference/changelog/) distinguishes capabilities from published artifacts.
