import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    authors: z.array(z.string()).min(1),
    etAl: z.boolean().default(false),
    date: z.coerce.date(),
    venue: z.string(),
    venueFull: z.string().optional(),
    venueType: z.enum(['conference', 'journal', 'preprint', 'report']),
    featured: z.boolean().default(false),
    impactNote: z.string().optional(),
    tags: z.array(z.string()).min(1),
    excerpt: z.string(),
    paperUrl: z.url().optional(),
    pdfUrl: z.string().optional(),
    codeUrl: z.url().optional(),
    dblpUrl: z.url().optional(),
    doi: z.string().optional(),
    arxivId: z.string().optional(),
    citation: z.string(),
    bibtexKey: z.string(),
    bibtex: z.string(),
  }),
});

const teaching = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teaching' }),
  schema: z.object({
    slug: z.string(),
    legacyPermalink: z.string().optional(),
    title: z.string(),
    courseCode: z.string(),
    courseType: z.string(),
    institution: z.string(),
    department: z.string(),
    term: z.string(),
    date: z.coerce.date(),
    location: z.string(),
    instructor: z.string(),
    schedule: z.string(),
    prerequisites: z.string(),
    courseUrl: z.url(),
    legacyCourseUrl: z.url().optional(),
    youtubePlaylistUrl: z.url().optional(),
    piazzaUrl: z.url().optional(),
    staffEmail: z.email().optional(),
    excerpt: z.string(),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    ),
  }),
});

export const collections = { publications, teaching };
