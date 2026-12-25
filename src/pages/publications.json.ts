import type { APIRoute } from 'astro';
import { getSortedPublications } from '../lib/content';
import { generatePublicationsJson } from '../lib/generators';

export const GET: APIRoute = async () => {
  const publications = await getSortedPublications();
  return new Response(JSON.stringify(generatePublicationsJson(publications), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
