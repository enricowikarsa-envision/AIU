import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Articles live in src/content/blog/en/*.md and src/content/blog/id/*.md.
// See WRITING.md in the repo root for how to add one.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('AIU'),
    tags: z.array(z.string()).default([]),
    // same value on the EN and ID version of one article, so they link to each other
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
    // optional cover image in public/blog/, e.g. "/blog/why-ai-pilots-stall.webp" (1600x900 recommended)
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { blog };
