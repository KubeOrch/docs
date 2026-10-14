---
title: UI Overview
description: Workspace applications, current evidence and capability-gated Community forms.
---

UI uses Next.js 16, React Flow, Zustand and typed API clients. It follows Core's
current workspace roles, grants and runtime capabilities.

Workspace application list/detail supports environment selection, definitions,
read-only component canvas, labeled export, observed cost summaries and
Explain/Diagnose. Inventory lists namespace-bound Observe sources and redacted
resources. Owner/admin settings manage grants, token lifecycle, installation
preview and scoped encrypted provider credentials.

Build pages call actual application build endpoints and expose structured
progress, cancellation and immutable review IDs. The source form requires current
unrestricted owner/admin authority and Core's available native Community driver.
Hosted and stock-image build forms remain unavailable.

The UI loads its browser-visible Core base from `/runtime-config.js`; invalid
configuration fails. API calls inject current credentials and handle refresh.
Selection/authentication/logout changes fence delayed data and pending navigation.

A canvas definition, Diagnose finding, completed build or approved Plan is not
rendered as proof of deployment success. See [canvas](/architecture/ui/canvas/)
and [state handling](/architecture/ui/state-and-streaming/).
