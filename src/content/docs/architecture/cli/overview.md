---
title: orchcli Overview
description: Go 1.25 source CLI, Community orchestration and closed read-only stdio MCP.
---

orchcli is a Go 1.25+ Cobra CLI. Build the selected source with
`go build -o orchcli .` (`orchcli.exe` on Windows). Source capability does not
assert that a public installer/npm package contains the same commit.

Project initialization writes local runtime state, protected Core/UI configuration
and Compose selection. Commands run from the initialized project directory.
Existing checkout flags avoid cloning a lagging public main. Per-project
runtime mode depends on available configured source paths.

Four Compose modes cover all-image candidate runtime, both native sources,
UI-only source and Core-only source. Candidate image/port overrides must match
the browser-visible Core API and CORS origin. See [quickstart](/guides/quickstart/)
and [development modes](/architecture/cli/dev-modes/).

`orchcli mcp` uses the official MCP Go SDK pinned at 1.8.0. Its twelve tools
make closed authorized Core GET requests with bounded/redacted result validators.
It starts stdio, not a public HTTP MCP server. Current token files are reread per
call. There is no write/deploy/exec/build proxy tool.

[Commands](/architecture/cli/commands/) and
[assistant configuration](/guides/readonly-assistants/) cover the current source.
Published architecture/install verification remains a release gate.
