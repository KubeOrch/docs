import type { APIRoute } from 'astro';
import { getAiDocs, gettingStartedRank, sectionFor, siteUrl, type AiDoc } from '../lib/llms';

const sectionOrder = ['Getting Started', 'Architecture', 'Guides', 'API Reference'];

function summarize(): string {
  return [
    '# KubeOrch Docs',
    '',
    '> Official documentation for KubeOrch, an open-source (Apache-2.0) workspace for designing, validating, and operating applications on Kubernetes.',
    '',
    'KubeOrch separates saved application intent from observed Kubernetes evidence and reviewed change proposals. These docs cover the Core API, UI, orchcli, Observe Agent, and deployment guides. Every page below is generated from the docs source and is available as Markdown at its linked URL.',
    '',
  ].join('\n');
}

export const GET: APIRoute = async () => {
  const docs = await getAiDocs();
  const groups = new Map<string, AiDoc[]>();
  for (const doc of docs) {
    const section = sectionFor(doc.id);
    const list = groups.get(section) ?? [];
    list.push(doc);
    groups.set(section, list);
  }

  const sections = [
    ...sectionOrder.filter((name) => groups.has(name)),
    ...[...groups.keys()].filter((name) => !sectionOrder.includes(name)).sort(),
  ];

  const lines = [summarize().trimEnd(), ''];
  for (const section of sections) {
    lines.push(`## ${section}`, '');
    const entries = [...(groups.get(section) ?? [])].sort((a, b) => {
      const rank = gettingStartedRank(a.id) - gettingStartedRank(b.id);
      return rank === 0 ? a.id.localeCompare(b.id) : rank;
    });
    for (const doc of entries) {
      const description = doc.description ? `: ${doc.description}` : '';
      lines.push(`- [${doc.title}](${siteUrl}/${doc.slug}.md)${description}`);
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
