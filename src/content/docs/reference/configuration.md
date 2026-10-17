---
title: Configuration Reference
description: Exact Core, UI, Agent, MCP and operator build configuration names.
---

Core loads `config.yaml` from its working directory through Viper. Flat YAML
keys use a **KUBEORCH_ process environment prefix**. For example, YAML
`MONGO_URI` maps to `KUBEORCH_MONGO_URI`, not unprefixed `MONGO_URI`.
Use structured YAML for nested `AUTH` provider configuration rather than
assuming arbitrary nested environment names.

## Core flat settings

| YAML key | Environment override | Default / meaning |
| --- | --- | --- |
| `PORT` | `KUBEORCH_PORT` | 3000 |
| `GIN_MODE` | `KUBEORCH_GIN_MODE` | debug; select release for candidate runtime |
| `LOG_LEVEL` | `KUBEORCH_LOG_LEVEL` | info |
| `MONGO_URI` | `KUBEORCH_MONGO_URI` | Local kubeorch DB by default |
| `JWT_SECRET` | `KUBEORCH_JWT_SECRET` | Private persistent signing key |
| `ENCRYPTION_KEY` | `KUBEORCH_ENCRYPTION_KEY` | Private persistent encryption input |
| `DEPLOYMENT_MODE` | `KUBEORCH_DEPLOYMENT_MODE` | community; hosted closes unsafe legacy surfaces |
| `CORS_ALLOWED_ORIGINS` | `KUBEORCH_CORS_ALLOWED_ORIGINS` | Exact browser origins; localhost:3001 default |
| `BASE_URL` | `KUBEORCH_BASE_URL` | External Core origin for auth callbacks |
| `FRONTEND_URL` | `KUBEORCH_FRONTEND_URL` | External browser UI origin |
| `INVITE_CODE` | `KUBEORCH_INVITE_CODE` | Operator-managed later-user invite |
| `REGENERATE_INVITE_AFTER_SIGNUP` | `KUBEORCH_REGENERATE_INVITE_AFTER_SIGNUP` | Non-admin signup rotation option |
| `TOKEN_REFRESH_MAX_AGE_DAYS` | `KUBEORCH_TOKEN_REFRESH_MAX_AGE_DAYS` | 7 |
| `TEMPLATES_DIR` | `KUBEORCH_TEMPLATES_DIR` | ./templates |
| `CLUSTER_LOG_TTL_HOURS` | `KUBEORCH_CLUSTER_LOG_TTL_HOURS` | 24 |
| `WORKSPACE_LIMITS_JSON` | `KUBEORCH_WORKSPACE_LIMITS_JSON` | Closed lower-only metadata admission profile; see usage guide |

Generate random keys privately and persist them across restarts. Bootstrap may
write ignored config; a read-only/missing config cannot be treated as durable
automatic key provisioning. Missing encryption closes scoped credential writes.
Changing an encryption key requires a data/credential migration, not a blind edit.

Scoped import jobs use the persistent encryption key for pending uploaded input.
Missing encryption or failed job indexes makes imports unavailable; plaintext uploads
are not persisted or exposed as a fallback. Keep matching Core/UI revisions and
stop legacy import workers before the scoped schema upgrade. Supported imports
analyze Compose uploads only; no Git or registry credentials are needed.

## Built-in and provider authentication

```yaml
AUTH:
  BUILTIN:
    ENABLED: true
    SIGNUP_ENABLED: true
    ALLOWED_DOMAINS: ["your-company.example"]
  PROVIDERS: []
```

Provider entries use `NAME`, `DISPLAY_NAME`, `TYPE`, `ENABLED`,
`CLIENT_ID`, `CLIENT_SECRET` and either `ISSUER_URL` for OIDC or explicit
`AUTHORIZATION_URL`, `TOKEN_URL`, `USERINFO_URL` for OAuth2.
Store actual secrets outside version control. At least one auth method must be
enabled. External provider login requires its own live acceptance.

## Deliberately unprefixed settings

The dedicated Agent listener reads `AGENT_TLS_ADDR`,
`AGENT_TLS_CERT_FILE`, `AGENT_TLS_KEY_FILE`, `AGENT_TLS_CLIENT_CA_FILE`
directly from the process. See [Agent trust](/guides/cluster-authentication/).

Provider egress policies such as `NOTIFICATION_ALLOWED_ORIGINS` are likewise
feature-specific direct process settings. Allow exact approved destinations;
never use a customer-provided URL as an operator allowlist decision.
Native builder settings are prefixed and listed in [build setup](/guides/community-builds/).

`DIRECT_CLUSTER_ALLOWED_ORIGINS` is an unprefixed comma-separated list of exact
canonical literal-IP HTTPS origins. It defaults to none; any malformed entry
closes the entire direct policy. Community direct inventory also requires the
persistent encryption key. The policy is checked before each read; see
[direct inventory](/guides/direct-inventory/). This does not enable hosted access
or legacy direct execution.

## UI and Community runtime

`NEXT_PUBLIC_API_URL` must be the **browser-visible** Core API base, such as
`http://localhost:3000/v1/api`. The current UI serves runtime configuration at
`/runtime-config.js`; missing/malformed configuration fails rather than inventing
a Core address. A Compose service hostname is not a browser hostname.
CORS must include the exact UI origin, including its custom port.

UI source scripts: `npm ci`, `npm run dev` (3001),
`npm run type-check`, `npm run test:run`, `npm run build`,
`npm run start` (3001). The standalone image listens internally on 3000.

CLI Compose overrides are `KUBEORCH_CORE_IMAGE`, `KUBEORCH_UI_IMAGE`,
`KUBEORCH_CORE_PORT`, `KUBEORCH_UI_PORT`, `KUBEORCH_MONGO_PORT`.
They choose candidate images/host ports, not an automatic release promotion.

## Read-only MCP

`KUBEORCH_CORE_URL` selects an HTTPS origin (loopback HTTP for development).
Exactly one of `KUBEORCH_API_TOKEN_FILE` and `KUBEORCH_API_TOKEN` supplies the
credential. See [MCP setup](/guides/readonly-assistants/). These variables configure
the CLI subprocess, not the Core server.

The current source and its example configuration are authoritative. Record the
selected revision; public main and default image pins may lag this candidate.
