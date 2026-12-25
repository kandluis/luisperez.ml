import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../data/profile';

export type PublicationEntry = CollectionEntry<'publications'>;
export type TeachingEntry = CollectionEntry<'teaching'>;

export async function getSortedPublications(): Promise<PublicationEntry[]> {
  const entries = await getCollection('publications');
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getSortedTeaching(): Promise<TeachingEntry[]> {
  const entries = await getCollection('teaching');
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function publicationUrl(slug: string): string {
  return `/publication/${slug}`;
}

export function publicationMarkdownUrl(slug: string): string {
  return `/publication/${slug}.md`;
}

export function teachingUrl(slug: string): string {
  return `/teaching/${slug}/`;
}

export function teachingMarkdownUrl(slug: string): string {
  return `/teaching/${slug}.md`;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}

export function formatAuthors(authors: string[], etAl = false): string {
  const base = authors.join(', ');
  return etAl ? `${base}, et al.` : base;
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
