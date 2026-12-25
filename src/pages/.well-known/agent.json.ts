import type { APIRoute } from 'astro';
import { generateAgentCardJson } from '../../lib/generators';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(generateAgentCardJson(), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
