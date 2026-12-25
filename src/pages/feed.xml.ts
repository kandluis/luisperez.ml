import type { APIRoute } from 'astro';
import { getSortedPublications, getSortedTeaching } from '../lib/content';
import { generateAtomFeed } from '../lib/generators';

export const GET: APIRoute = async () => {
  const [publications, teaching] = await Promise.all([
    getSortedPublications(),
    getSortedTeaching(),
  ]);
  return new Response(generateAtomFeed(publications, teaching), {
    headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
  });
};
