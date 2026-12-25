import type { APIRoute } from 'astro';
import { getSortedPublications, getSortedTeaching } from '../lib/content';
import { generateLlmsFullTxt } from '../lib/generators';

export const GET: APIRoute = async () => {
  const [publications, teaching] = await Promise.all([
    getSortedPublications(),
    getSortedTeaching(),
  ]);
  return new Response(generateLlmsFullTxt(publications, teaching), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
