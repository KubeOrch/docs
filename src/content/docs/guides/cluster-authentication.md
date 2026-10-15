---
title: Connect an Observe Agent
description: Provision explicit mTLS trust and narrow namespace/resource observation.
---

The Stage 1 workspace path is an outbound Observe Agent. One registration/release
observes one environment and namespace. It does not grant cluster-wide access,
apply resources, execute commands or provide log-tail tools.

## Prepare trust

Enable Core's dedicated agent listener with these **unprefixed** process
variables: `AGENT_TLS_ADDR`, `AGENT_TLS_CERT_FILE`, `AGENT_TLS_KEY_FILE` and
`AGENT_TLS_CLIENT_CA_FILE`. This listener terminates TLS 1.3 in Core and requires
verified client certificates; forwarded certificate headers are insufficient.

As a workspace owner/admin, use **Install Observe Agent** to choose the environment,
namespace and closed resource list. The create route is:

```text
POST /v1/api/workspaces/{workspaceId}/agent-registrations
```

Save its show-once enrollment secret privately. Provision a clientAuth certificate
with exactly `spiffe://kubeorch/agent/<registrationId>` as the certificate URI.
Core must trust its issuer; the Agent must trust Core's CA and endpoint DNS name.
Certificate signing and production trust distribution remain operator tasks.

## Existing Secrets and immutable image

Use a matching Agent source checkout and your own reviewed image repository/digest.
The candidate does not establish a signed published Agent image.

Create existing Secrets from protected files with your secret manager or
`kubectl create secret generic --from-file`. The TLS Secret needs `ca.crt`,
`tls.crt`, `tls.key`; enrollment needs `enrollment-token`. Helm values contain
references only. Never paste private keys or tokens into values, command arguments
or chat. The chart does not create Secret objects.

Request the installation preview:

```text
POST /v1/api/workspaces/{workspaceId}/agent-registrations/{registrationId}/installation-preview
```

Save its `helmValues` as `install-values.json` in the Agent checkout and review
the returned namespace Role/RoleBinding, selected resources and commands:

```sh
helm lint charts/kubeorch-agent -f install-values.json
helm template kubeorch charts/kubeorch-agent -n kubeorch-agent -f install-values.json
```

After reviewing the rendered permissions, use the exact release/namespace from
the generated installation command. The observation namespace must already exist.
The chart installs namespaced `get/list/watch` permissions for selected supported
types; it does not require a cluster-admin binding.

NetworkPolicy enforcement depends on your CNI. Configure exact Core TLS and
Kubernetes API destination CIDRs/ports, accounting for address translation.
Do not copy placeholder CIDRs into a production deployment.

## Runtime and lifecycle

The endpoint can use `https://YOUR_AGENT_ENDPOINT/v1`. The Agent makes outbound
enrollment, heartbeat, snapshot and supported private-cost requests.
Its health listener is loopback-only: `/healthz` means liveness and `/readyz`
means connector readiness. Chart probes use the Agent's exec probe command,
not an inbound health Service.

A verified active registration certificate supports restart resume with a fresh
bearer and current grants. The consumed enrollment Secret can be removed after
enrollment. Revocation stops later resume, heartbeat and observation requests;
reconnect requires a new registration/certificate.

Inventory shows positive identity/status summaries and freshness. Secret values,
raw specs, environment values, arbitrary annotations and free-form messages are
omitted. Refresh reads the latest persisted snapshot; it does not command a relist.

## Legacy direct connections

Global direct adapters are retired in all modes. Their personal/shared/default
identities cannot be converted by guessing a workspace. Community has a separate
[bounded direct inventory](/guides/direct-inventory/) path using an explicit
workspace, environment, namespace, approved literal-IP HTTPS origin and fresh
static bearer/inline CA credentials. Hosted direct infrastructure remains unavailable.

The matching local Agent checkout's `docs/helm-installation.md` contains chart
details. That candidate document is not yet on public main. The
[Agent repository](https://github.com/KubeOrch/agent) is a discovery location;
obtain the reviewed checkout/revision before following its chart instructions.
