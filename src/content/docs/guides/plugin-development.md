---
title: Templates and Legacy Plugins
description: Template export support and explicit limits of legacy CRD plugins.
---

Core's source contains Kubernetes templates and legacy plugin/CRD code. A plugin
catalog entry does not establish namespaced Observe support, hosted execution or
a deployment capability.

## Managed template definitions

Templates live under Core's `templates` directory. A template contains metadata
and a rendered Kubernetes manifest. Saved canonical component data uses
`templateValues` with capitalized fields such as `Namespace` and `Image`.
Use the actual selected template schema; arbitrary casing aliases are not
authority.

Application export stamps workspace/environment/application/component labels
on resource and Pod metadata. Review the generated YAML. Secrets must remain
external references; export is not a credential store or an apply operation.

## Scope limits

The Observe grant uses a closed supported namespaced resource list. It cannot
expand to cluster-scoped, RBAC or arbitrary CRD resources through a client
configuration or plugin. Unknown desired-state kinds/shapes can fail closed
for restricted readers.

Legacy plugin endpoints retain their historical Community identity model and
are not advertised as a scoped deployment extension. A future plugin/CRD
integration needs explicit ownership, schemas, RBAC, redaction and operation
authorization before hosted use.

Use matching Core template source and [scoped data contracts](/reference/data-models/)
when proposing an extension. Do not copy an arbitrary `:latest` image into an
immutable build handoff.
