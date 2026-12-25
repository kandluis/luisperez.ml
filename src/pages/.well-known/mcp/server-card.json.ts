import type { APIRoute } from 'astro';
import { generateMcpServerCardJson } from '../../../lib/generators';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(generateMcpServerCardJson(), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
