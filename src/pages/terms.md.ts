import type { APIRoute } from 'astro';
import { generateTermsMarkdown } from '../lib/generators';

export const GET: APIRoute = () =>
  new Response(generateTermsMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
