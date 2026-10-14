---
title: Importing Projects
description: Legacy import boundaries and safe preparation of scoped definitions.
---

Community retains legacy Docker Compose/Git import code. Hosted mode disables
the legacy import family. Import output is not evidence of workspace ownership,
a safe source build or a deployment.

## Scoped preparation

For the Stage 1 application path, prepare a saved definition explicitly inside
the chosen workspace/environment. Review resource kinds, namespaces, canonical
labels and external secret references. Do not paste credentials, kubeconfigs,
environment secrets or raw Secret values into desired state.

Saving and [exporting manifests](/guides/workflow-lifecycle/) performs no apply.
Preserve an original input snapshot outside the platform before converting a
project. Unknown or ambiguous desired-state shapes can remain unavailable under
restricted namespace authorization.

## Legacy import compatibility

Legacy uploads/Git analysis can populate unassigned owner workflows. Assigned
workspace workflows cannot be mutated through legacy indirect import paths.
Automatic migration is unsupported. Complete legacy runs and close streams
before any explicit original-owner workspace migration.

Legacy repository/branch import fields are not accepted source-build authority.
Current [confined builds](/guides/community-builds/) require a saved application,
full pinned commit, approved public HTTPS origin and stored registry reference.
Nixpacks, custom build arguments and network package installation are unavailable.

There is no documented hosted Git-clone example here because that operation is
closed. Use [API contracts](/reference/rest-api/) for the selected source.
