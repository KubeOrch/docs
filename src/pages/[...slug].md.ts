import type { APIRoute, GetStaticPaths } from 'astro';
import { getAiDocs, type AiDoc } from '../lib/llms';

export const getStaticPaths = (async () => {
  const docs = await getAiDocs();
  return docs.map((doc) => ({
    params: { slug: doc.slug },
    props: { doc },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { doc } = props as { doc: AiDoc };
  return new Response(doc.markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
