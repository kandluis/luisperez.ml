import type { APIRoute } from 'astro';
import { siteConfig } from '../data/profile';

export const GET: APIRoute = () => {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting to ${siteConfig.title}</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${siteConfig.url}/" />
    <meta http-equiv="refresh" content="0;url=/" />
    <script>window.location.replace('/');</script>
  </head>
  <body>
    <p>Redirecting to <a href="/">${siteConfig.url}/</a>…</p>
  </body>
</html>
`;
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};
