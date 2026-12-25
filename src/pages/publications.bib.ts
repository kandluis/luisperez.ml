import type { APIRoute } from 'astro';
import { getSortedPublications } from '../lib/content';
import { generatePublicationsBib } from '../lib/generators';

export const GET: APIRoute = async () => {
  const publications = await getSortedPublications();
  return new Response(generatePublicationsBib(publications), {
    headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' },
  });
};
