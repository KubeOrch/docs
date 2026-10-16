---
title: Release Manifest Verification
description: Verify explicitly trusted local compatibility manifests and declared binary files.
---

The CLI provides local release-manifest signing and verification. This source
capability does not publish a release or make a bundled key trustworthy. Obtain
the manifest, detached signature and trusted public key through your established
release process, and keep the trust decision independent of the manifest.

```text
orchcli release verify --manifest manifest.json --signature manifest.sig --public-key trusted.pem
```

Supply `--artifact ID=LOCAL_PATH` for every declared file artifact and optionally
`--expect-release vMAJOR.MINOR.PATCH`. Verification reads bounded local files,
authenticates the full canonical manifest using an explicitly supplied Ed25519
key and verifies each declared file's SHA-256. It does not download, execute,
install, fetch an image or change runtime settings. Image digests are authenticated
metadata, rather than proof of downloaded image content.

Schema version1 pins all nine repository identities to exact commits/component
versions. The finite artifact catalog supports the six existing CLI OS/architecture
binary identities plus Core/UI Linux amd64 image references. Each artifact version
must match its owning component. A declared subset states only what is covered;
it does not claim support or acceptance for omitted platforms or components.

Unknown/duplicate fields, unsupported schemas/platform identities, unpinned images,
duplicate artifacts, inconsistent versions, altered signatures and wrong trusted
keys fail verification. General JSON Schema validation alone is insufficient:
the CLI also applies strict parsing, identity, cryptographic and local-file checks.

For an authorized release signer with an existing local key:

```text
orchcli release sign --manifest manifest.json --private-key signer.pem
```

The command emits only a detached signature. It does not generate a signing key,
verify binaries, distribute trust or publish an artifact. Reviewed production key
custody, signed published compatible artifacts, promotion/rollback smoke gates
and physical platform acceptance remain separate release requirements.
