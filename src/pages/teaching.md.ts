import type { APIRoute } from 'astro';
import { getSortedTeaching } from '../lib/content';
import { generateTeachingIndexMarkdown } from '../lib/generators';

export const GET: APIRoute = async () => {
  const courses = await getSortedTeaching();
  return new Response(generateTeachingIndexMarkdown(courses), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
