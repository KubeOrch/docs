# KubeOrch Docs

Documentation for KubeOrch's Stage 1 workspace, outbound Observe, application definition and review workflows. Source changes do not imply that installers, images or releases have been published.

The canonical site address is [docs.kubeorch.dev](https://docs.kubeorch.dev). Local acceptance does not verify the deployed site's contents.

## Development

Requires Node.js 22.19+ and npm 9.6.5+.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

For editing, use `npm run dev`. Keep development and preview servers on loopback.

## Verification

```sh
npm audit
npm run check:site
npm run check:external
npm run check:contracts -- --core ../core --cli ../cli --ui ../ui --agent ../Agent
```

Contract verification requires matching source checkouts; pass absolute paths for isolated worktrees. It checks documented routes against Core OpenAPI, actual built CLI help, configuration source and frontend scripts.

The external link check runs daily via GitHub Actions and reports broken links without blocking PRs. Run `npm run check:external` locally to verify external links; known exceptions (placeholder URLs like `https://your-core.example` and localhost URLs) are skipped.

Known exceptions are configured in `scripts/external-links-ignore.json` with a reason for each entry. To add a new exception, edit that file and include the URL and a brief reason.

[The local API example](examples/README.md) creates only saved metadata and reads redacted context using an explicitly selected loopback Core and private test credential. It never deploys or runs builds.

## Related sources

| Repository | Responsibility |
| --- | --- |
| [Core](https://github.com/KubeOrch/core) | Scoped API, authorization, evidence and immutable handoff |
| [UI](https://github.com/KubeOrch/ui) | Workspace canvas and read-only evidence |
| [CLI](https://github.com/KubeOrch/cli) | Community orchestration and read-only stdio MCP |
| [Agent](https://github.com/KubeOrch/agent) | Outbound mTLS Observe and Helm chart |
| [skill](https://github.com/KubeOrch/skill) | Versioned read-only assistant skill source |

[Apache-2.0](LICENSE).
