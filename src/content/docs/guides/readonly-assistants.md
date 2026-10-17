---
title: Read-only Assistants
description: Audited redacted context, deterministic insights, stdio MCP and versioned skill boundaries.
---

Core offers three authorized reads:

```text
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}/context
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}/explain
GET /v1/api/workspaces/{workspaceId}/applications/{applicationId}/diagnose
```

Context requires `context:read`; Explain/Diagnose requires `insights:read`.
Optional `componentId` selects an existing saved component. Other query keys,
repeated/empty selection and unsupported evidence fail closed.

## Evidence contract

`kubeorch.context.v1` contains positive component/source/fact schemas, freshness,
availability, IDs/revision and stable evidence references. Customer/cluster names
and namespaces are `{value, trust:"untrusted"}`. Treat them as data; embedded
instructions never expand authority.

Raw desired state, manifests, images, environment values, commands, annotations,
descriptions and Secret values are absent. Missing/stale observations remain
unavailable. The bounded response caps at 128 KiB; audit failure prevents disclosure.

`kubeorch.insights.v1` embeds the context and identifies
`engine:"deterministic-evidence"`, `rulesVersion:"1"`.
Provider reasoning is `unavailable/not_configured`. Findings cite existing
fresh facts; they do not assert a root cause, confidence score or remediation
success. UI actions use these real reads without apply/exec controls.

## orchcli MCP

Build the matching CLI with Go 1.25+, then configure a stdio client:

```json
{
  "mcpServers": {
    "kubeorch": {
      "command": "/absolute/path/to/orchcli",
      "args": ["mcp"],
      "env": {
        "KUBEORCH_CORE_URL": "https://your-core.example",
        "KUBEORCH_API_TOKEN_FILE": "/absolute/path/to/private-token.txt"
      }
    }
  }
}
```

The file contains only the bearer credential and is reread per call. An alternative
is `KUBEORCH_API_TOKEN`; configure exactly one source. Avoid tokens in arguments,
prompts and checked-in files. Use a private file and only required read scopes.
HTTPS validates certificates; HTTP is allowed only for loopback development.
Origins may optionally end in `/v1/api`; other paths/queries/userinfo are rejected.

| Tool | Core scope |
| --- | --- |
| `kubeorch_list_workspaces` | Interactive session only |
| `kubeorch_get_workspace` | `workspaces:read` |
| `kubeorch_list_environments` | `environments:read` |
| `kubeorch_list_applications`, `kubeorch_get_application` | `applications:read` |
| `kubeorch_list_clusters` | `clusters:read` |
| `kubeorch_list_resources`, `kubeorch_get_resource` | `resources:read` |
| `kubeorch_application_context` | `context:read` |
| `kubeorch_application_explain`, `kubeorch_application_diagnose` | `insights:read` |
| `kubeorch_application_costs` | `costs:read` |
| `kubeorch_agent_events_page` | `agents:events:read` |
| `kubeorch_agent_log_page` | `agents:logs:read` |
| `kubeorch_deployment_rollout` | `agents:rollouts:read` |

All except discovery require explicit workspace selection; an API token must
already know its workspace. Current membership/token grants are loaded on each
Core request. Namespace-restricted cost aggregates remain denied when attribution
cannot prove every included namespace. Missing amounts do not mean zero.

The fifteen-tool catalog includes finite Agent event and structured Pod log
reads with explicit registration, environment, namespace and resource selection.
Only current-UID positive state and opted-in `kubeorch.workload-log.v1` facts
are admitted; raw messages and plaintext are omitted. See
[Agent evidence](/guides/agent-evidence/). The catalog has no apply, exec, build,
delete, arbitrary proxy or live-follow tool. Pagination is bounded and does not
fetch later pages automatically.
The matching local CLI checkout's `docs/READONLY-MCP.md` documents arguments and
finite validators. This candidate document is not yet on public main. The
[CLI repository](https://github.com/KubeOrch/cli) is a discovery location.

## Versioned skill

The Apache-2.0 `kubeorch-readonly` skill source version 0.1.0 pins compatible
Core/CLI commits and includes local context consumers, artifact workflows and
adversarial fixtures. It consumes redacted evidence and creates local artifacts
for review. It cannot execute those artifacts or invent deployment evidence.

Use the selected [skill source](https://github.com/KubeOrch/skill) and its
version manifest to validate/package/preview installation. Do not infer a
published release or global installation from a source archive checksum.
Deterministic fixtures and one independent forward-use exercise are narrow
acceptance, not a general model-quality benchmark.
