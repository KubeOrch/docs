# Dependency security baseline — December 24, 2026

The previous lockfile reported 17 npm audit findings: 1 critical, 13 high,
2 moderate and 1 low. The updated exact direct versions are Astro 7.5.3,
Starlight 0.42.6, sitemap 3.7.4 and Sharp 0.35.5. A fresh full audit reports
zero findings. This is the registry advisory state at verification time, not
a promise that future advisories cannot appear.

Astro's [AVIF optimization advisory](https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2)
requires Astro 7.2.8 and Sharp 0.35.4 or later. Its
[host-header SSRF advisory](https://github.com/withastro/astro/security/advisories/GHSA-2pvr-wf23-7pc7)
and [slot-name XSS advisory](https://github.com/withastro/astro/security/advisories/GHSA-8hv8-536x-4wqp)
also affect the old major. A major update is necessary; the selected Starlight
peer supports Astro 7.2.10 or newer. Existing Starlight layout/CSS is retained.
See the [official Astro upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v7/).

The narrow `postcss-nested > postcss-selector-parser` override pins 7.1.8,
which includes the [publisher's patched selector parser](https://github.com/postcss/postcss-selector-parser/security/advisories/GHSA-rj75-hqrm-r3gf).
Starlight's Expressive Code chain otherwise requests the older 6.x parser.
The override crosses that transitive major, so the actual full site build,
code-block rendering, generated assets/links and search were verified. Reassess
the override when upstream moves to a patched compatible parser; do not remove
it merely to silence npm output.

SVGO 4.1.0, the latest release, still requests vulnerable `css-select`,
`css-what` and `domutils` versions. Overrides pin 7.0.0, 8.1.0 and 4.1.2. They
cross transitive majors, so SVG optimization with selectors and the full site
build were verified. Remove them once SVGO adopts patched versions.

Node 22.24.0 is the tested version; Astro 7.5.3 requires 22.23.4 or later. `package.json` and both workflows require this version. The lockfile was
regenerated and the site was built using Node 22.24.0.
Earlier installation on Node 22.17 emitted an engine warning; acceptance uses
the supported runtime. No global toolchain installation was performed.

PR/main workflows pin external Actions to full official-publisher commits,
build the static site, run full `npm audit`, then validate generated local
links. The audit is advisory on PRs and blocks deployment from main. The source-contract check is an explicit local acceptance requiring
matching Core/CLI/UI/Agent checkouts; CI does not clone unpublished candidate
commits or use publication credentials for source validation.

Local acceptance does not run the publishing workflow or establish a hosted
release. Dependency maintenance should repeat `npm ci`, `npm audit`,
`npm run build` and `npm run check:site` using the supported engine.
