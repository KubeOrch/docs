import { getCollection, type CollectionEntry } from 'astro:content';

export const siteUrl = 'https://docs.kubeorch.dev';

export type AiDoc = {
  id: string;
  slug: string;
  title: string;
  description: string;
  markdown: string;
};

function slugFor(id: string): string {
  const trimmed = id.replace(/^\/+|\/+$/g, '');
  return trimmed === '' ? 'index' : trimmed;
}

function cleanText(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

function stripComponents(body: string): string {
  if (!body.includes('<TabItem') && !body.includes('<CardGrid') && !body.includes('@astrojs/starlight/components')) {
    return body;
  }
  return body
    .replace(/^\s*import .* from ['"]@astrojs\/starlight\/components['"];?\s*$/gm, '')
    .replace(/^\s*<Tabs>\s*$/gm, '')
    .replace(/^\s*<\/Tabs>\s*$/gm, '')
    .replace(/^\s*<TabItem label="([^"]+)">\s*$/gm, '### $1\n')
    .replace(/^\s*<\/TabItem>\s*$/gm, '')
    .replace(/^\s*<CardGrid[^>]*>\s*$/gm, '')
    .replace(/^\s*<\/CardGrid>\s*$/gm, '')
    .replace(/^\s*<Card title="([^"]+)"[^>]*>\s*$/gm, '### $1\n')
    .replace(/^\s*<\/Card>\s*$/gm, '')
    .replace(/^ {4}/gm, '')
    .replace(/\n{3,}/g, '\n\n');
}

function toAiDoc(entry: CollectionEntry<'docs'>): AiDoc {
  const description = cleanText(entry.data.description);
  const body = stripComponents(entry.body ?? '').trim();
  const title = cleanText(entry.data.title);
  const header = `# ${title}\n\n${description ? `> ${description}\n\n` : ''}`;
  return {
    id: entry.id,
    slug: slugFor(entry.id),
    title,
    description,
    markdown: `${header}${body}\n`,
  };
}

export async function getAiDocs(): Promise<AiDoc[]> {
  const entries = await getCollection('docs');
  return entries
    .filter((entry) => entry.id !== '404' && !entry.id.startsWith('404/') && entry.id !== '404.md')
    .map(toAiDoc)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function sectionFor(id: string): string {
  const normalized = id === '' ? 'index' : id.replace(/^\/+|\/+$/g, '');
  if (normalized === 'index' || normalized === 'guides/introduction' || normalized === 'guides/quickstart') {
    return 'Getting Started';
  }
  const top = normalized.split('/')[0];
  if (top === 'architecture') return 'Architecture';
  if (top === 'guides') return 'Guides';
  if (top === 'reference') return 'API Reference';
  return top.charAt(0).toUpperCase() + top.slice(1);
}

export function gettingStartedRank(id: string): number {
  const normalized = id === '' ? 'index' : id;
  return { index: 0, 'guides/introduction': 1, 'guides/quickstart': 2 }[normalized] ?? 99;
}
