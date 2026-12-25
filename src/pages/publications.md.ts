import type { APIRoute } from 'astro';
import { getSortedPublications } from '../lib/content';
import { generatePublicationsMarkdown } from '../lib/generators';

export const GET: APIRoute = async () => {
  const publications = await getSortedPublications();
  return new Response(generatePublicationsMarkdown(publications), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
