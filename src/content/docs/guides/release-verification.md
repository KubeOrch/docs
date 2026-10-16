---
title: Release Manifest Verification
description: Verify explicitly trusted local compatibility manifests and declared binary files.
---

`orchcli release verify` checks a local compatibility manifest, detached Ed25519
signature, explicitly trusted public key and each declared local file artifact.
It reads bounded local files only: no download, execution, installation or trust
discovery occurs.

```sh
orchcli release verify \
  --manifest candidate.json \
  --signature candidate.sig \
  --public-key /trusted/location/release-public.pem \
  --expect-release v0.0.5 \
  --artifact orchcli_linux_amd64=./orchcli_linux_amd64
```

Schema version1 pins all nine repository identities to exact commits and component
versions. The finite catalog covers six CLI binary identities plus Core/UI Linux
amd64 image metadata. A declared subset reports only that subset; omitted
platforms gain no support or verification claim. Every file artifact must match
its signed SHA-256 and size. Images are authenticated metadata; layers are not
fetched.

Unknown/duplicate fields, duplicate identities, unsupported versions/platforms,
unpinned image references, altered signatures, wrong trusted keys and reused
local files fail closed. Symlinks, hardlinks, special files, URLs and UNC paths
are rejected. JSON, key and artifact bounds are finite.

With an existing authorized local key, `orchcli release sign --manifest ...
--private-key ...` emits a detached signature. It does not generate keys,
publish releases or establish trust. Production key custody, signed compatible
artifacts, promotion/rollback and physical platform acceptance remain separate
release gates.
