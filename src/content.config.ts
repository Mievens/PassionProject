// Content collections: tells Astro where the Markdown content lives
// and which frontmatter fields each file must have.
// Docs: https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Diary posts: src/content/blog/YYYY-MM-DD-short-title.md
// The file name (without .md) becomes the URL: /blog/2026-12-14-short-title
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      number: z.number().int().positive(),
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      // Optional. A path relative to the post, e.g. "./images/fern.jpg".
      // An empty string ("") counts as "no hero image".
      heroImage: z.union([image(), z.literal('')]).optional(),
      heroAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
    }),
});

// Single pages written in Markdown: src/content/pages/<name>.md
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
    // Only used by the research question page
    question: z.string().optional(),
  }),
});

export const collections = { blog, pages };
