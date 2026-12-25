import type { APIRoute } from 'astro';
import { siteConfig } from '../data/profile';
import {
  absoluteUrl,
  escapeXml,
  formatIsoDate,
  getSortedPublications,
  getSortedTeaching,
  publicationUrl,
  teachingUrl,
} from '../lib/content';

export const GET: APIRoute = async () => {
  const [publications, teaching] = await Promise.all([
    getSortedPublications(),
    getSortedTeaching(),
  ]);

  const urls = [
    { loc: `${siteConfig.url}/`, lastmod: siteConfig.lastUpdated },
    { loc: `${siteConfig.url}/experience/`, lastmod: siteConfig.lastUpdated },
    { loc: `${siteConfig.url}/publications/`, lastmod: siteConfig.lastUpdated },
    { loc: `${siteConfig.url}/teaching/`, lastmod: siteConfig.lastUpdated },
    { loc: `${siteConfig.url}/terms/`, lastmod: siteConfig.lastUpdated },
    { loc: `${siteConfig.url}/sitemap/`, lastmod: siteConfig.lastUpdated },
    ...publications.map((p) => ({
      loc: absoluteUrl(publicationUrl(p.data.slug)),
      lastmod: formatIsoDate(p.data.date),
    })),
    ...teaching.map((c) => ({
      loc: absoluteUrl(teachingUrl(c.data.slug)),
      lastmod: formatIsoDate(c.data.date),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
