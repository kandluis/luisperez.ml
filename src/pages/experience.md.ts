import type { APIRoute } from 'astro';
import { getSortedPublications, getSortedTeaching } from '../lib/content';
import { generateExperienceMarkdown } from '../lib/generators';

export const GET: APIRoute = async () => {
  const [publications, teaching] = await Promise.all([
    getSortedPublications(),
    getSortedTeaching(),
  ]);
  return new Response(generateExperienceMarkdown(publications, teaching), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
