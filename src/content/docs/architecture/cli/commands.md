---
title: CLI Commands
description: Commands verified against the current built CLI rather than untested installer examples.
---

Build the matching source first, then use actual command help:

```sh
orchcli --help
orchcli init --help
orchcli start --help
orchcli stop --help
orchcli clean --help
orchcli mcp --help
```

| Command | Purpose |
| --- | --- |
| `orchcli init` | Initialize project/Compose configuration |
| `orchcli start -d` | Start selected container services |
| `orchcli status` | Report configured service state |
| `orchcli logs --tail 50 core` | Bounded Core logs; review privately |
| `orchcli stop` | Stop services while preserving volumes |
| `orchcli clean --force` | Remove project containers, networks and volumes without prompting |
| `orchcli restart` | Restart configured services |
| `orchcli debug` | Local connectivity diagnostics |
| `orchcli exec core sh` | Interactive operator container command |
| `orchcli mcp` | Read-only stdio MCP server |
| `orchcli --version` | Local binary version metadata |

Container `exec` is an operator CLI action; it is not an MCP or Agent exec tool.

## Init choices

`--ui-path`/`--core-path` select existing checkouts. They cannot be combined
with the corresponding `--fork-ui`/`--fork-core` clone choice.
`--skip-deps --auto-install=false` preserves an explicitly prepared toolchain.

Bare `--fork-ui`/`--fork-core` select official sources; `=username/repo`
selects a fork. Verify the resulting revision before using it as this candidate.
Automatic installation/cloning is not required by the documented acceptance path.

`orchcli stop --volumes` destroys the configured project volumes.
Use it only for intentional disposable-data removal. Do not present it as a
routine restart or database connectivity fix.

`orchcli clean` removes the containers, networks and volumes created by the
configured project's Compose file, including database data. It never deletes
local source checkouts, Docker images or build caches. In an interactive
terminal it asks for confirmation; `orchcli clean --force` skips the prompt, and
non-interactive runs require `--force`.

Current source help is authoritative. The docs contract check builds the CLI into
a temporary directory and checks these actual commands/flags; it does not
publish or globally install a binary.
