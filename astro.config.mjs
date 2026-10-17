// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://docs.kubeorch.dev',
    integrations: [starlight({
        title: 'KubeOrch Docs',
        components: {
            Head: './src/components/Head.astro',
            Footer: './src/components/Footer.astro',
        },
        favicon: '/favicon.ico',
        customCss: ['./src/styles/custom.css'],
        social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/KubeOrch' }],
        head: [
            { tag: 'meta', attrs: { property: 'og:site_name', content: 'KubeOrch Docs' } },
            { tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.kubeorch.dev/og-image.png' } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
            { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.kubeorch.dev/og-image.png' } },
        ],
        sidebar: [
            {
                label: 'Getting Started',
                items: [
                    { label: 'Introduction', slug: 'guides/introduction' },
                    { label: 'Quick Start', slug: 'guides/quickstart' },
                ],
            },
            {
                label: 'Architecture',
                items: [
                    { label: 'Ecosystem Overview', slug: 'architecture/ecosystem-overview' },
                    { label: 'Data Flow', slug: 'architecture/data-flow' },
                    {
                        label: 'Core Backend',
                        items: [
                            { label: 'Overview', slug: 'architecture/core/overview' },
                            { label: 'API, Auth & Data Model', slug: 'architecture/core/api-and-auth' },
                            { label: 'Workflow Engine', slug: 'architecture/core/workflow-engine' },
                            { label: 'Real-Time & Monitoring', slug: 'architecture/core/realtime' },
                        ],
                    },
                    {
                        label: 'UI Frontend',
                        items: [
                            { label: 'Overview', slug: 'architecture/ui/overview' },
                            { label: 'Workflow Canvas', slug: 'architecture/ui/canvas' },
                            { label: 'State & Streaming', slug: 'architecture/ui/state-and-streaming' },
                        ],
                    },
                    {
                        label: 'CLI (orchcli)',
                        items: [
                            { label: 'Overview', slug: 'architecture/cli/overview' },
                            { label: 'Commands', slug: 'architecture/cli/commands' },
                            { label: 'Development Modes', slug: 'architecture/cli/dev-modes' },
                        ],
                    },
                ],
            },
            {
                label: 'Guides',
                items: [
                    { label: 'Cluster Authentication', slug: 'guides/cluster-authentication' },
                    { label: 'Agent Events and Structured Logs', slug: 'guides/agent-evidence' },
                    { label: 'Deployment Rollouts', slug: 'guides/deployment-rollouts' },
                    { label: 'Local Backup and Clean Restore', slug: 'guides/operator-recovery' },
                    { label: 'Workspace Admission Usage', slug: 'guides/workspace-usage' },
                    { label: 'Operating and Onboarding Evidence', slug: 'guides/operating-evidence' },
                    { label: 'Community Direct Inventory', slug: 'guides/direct-inventory' },
                    { label: 'Workspace Observe Alerts', slug: 'guides/workspace-alerts' },
                    { label: 'Personal Workspace Inbox', slug: 'guides/workspace-inbox' },
                    { label: 'Workspace Credentials', slug: 'guides/workspace-credentials' },
                    { label: 'Account Security Evidence', slug: 'guides/security-evidence' },
                    { label: 'Release Verification', slug: 'guides/release-verification' },
                    { label: 'Read-only Assistants', slug: 'guides/readonly-assistants' },
                    { label: 'Community Builds', slug: 'guides/community-builds' },
                    { label: 'Workflow Lifecycle', slug: 'guides/workflow-lifecycle' },
                    { label: 'Importing Projects', slug: 'guides/importing-projects' },
                    { label: 'Production Deployment', slug: 'guides/production-deployment' },
                    { label: 'Troubleshooting', slug: 'guides/troubleshooting' },
                    { label: 'Plugin Development', slug: 'guides/plugin-development' },
                ],
            },
            {
                label: 'API Reference',
                items: [
                    { label: 'REST API', slug: 'reference/rest-api' },
                    { label: 'Data Models', slug: 'reference/data-models' },
                    { label: 'Configuration', slug: 'reference/configuration' },
                    { label: 'Changelog', slug: 'reference/changelog' },
                ],
            },
        ],
		}), sitemap()],
});
