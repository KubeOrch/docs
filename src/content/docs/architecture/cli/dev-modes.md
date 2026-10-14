---
title: Development Modes
description: Compose/source responsibilities and consistent browser-visible API configuration.
---

The selected CLI source has four modes. Use matching reviewed checkouts/images;
default version pins are not evidence of the current candidate.

| Mode | Init selection | Containers | Native processes |
| --- | --- | --- | --- |
| All-image candidate | No source flags | Mongo, Core, UI | None |
| Full source | Both existing paths | Mongo | Core and UI |
| UI source | Existing UI path | Mongo, Core | UI |
| Core source | Existing Core path | Mongo, Core via source/Air, UI | None |

`--ui-path` and `--core-path` avoid unverified automatic cloning.
Prepare `npm ci`/`go mod download` before choosing `--skip-deps`.
Native processes still need matching generated configuration.

All-image/UI-source modes can select `KUBEORCH_CORE_IMAGE`;
all-image/Core-source modes can select `KUBEORCH_UI_IMAGE`.
Host ports use `KUBEORCH_CORE_PORT`, `KUBEORCH_UI_PORT`,
`KUBEORCH_MONGO_PORT`. Review exact generated Compose/native config when selecting
custom ports; a host override does not magically reconfigure your separate
native process.

The browser Core URL is `http://localhost:<core-port>/v1/api`;
Core CORS must include `http://localhost:<ui-port>`. Docker `core` DNS works
inside containers only. UI runtime configuration must report the host address.

Production UI image runtime, password login and restart persistence require real
acceptance. A passing Compose render or source unit test alone cannot prove them.
Follow the [quickstart](/guides/quickstart/) and retain database volumes on normal stop.
