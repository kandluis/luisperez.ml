import type { APIRoute } from 'astro';
import { getSortedPublications } from '../../lib/content';
import { generatePublicationMarkdown } from '../../lib/generators';

export async function getStaticPaths() {
  const publications = await getSortedPublications();
  return publications.map((entry) => ({
    params: { slug: entry.data.slug },
    props: { entry },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const md = generatePublicationMarkdown(props.entry);
  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
