import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const categories = [
  'AI automation',
  'Built with AI',
  'Workflow improvement',
  'Training',
  'Change management',
  'Communications',
  'UX design',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    categories: z.array(z.enum(categories)).min(1),
    role: z.string(),
    year: z.string(),
    tools: z.array(z.string()).default([]),
    // Short, concrete results, e.g. "Cut report prep from 6 hours to 30 minutes".
    outcomes: z.array(z.string()).default([]),
    // Optional big number shown on the project card, e.g. '8 hrs', with a short label.
    stat: z.string().optional(),
    statLabel: z.string().optional(),
    // Optional picture shown when someone hovers the project in "Selected work",
    // e.g. '/images/wallace.jpg' (the file goes in /public). Without one, a colored
    // tile with the headline number stands in.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    // Lower numbers show first.
    order: z.number().default(100),
    // Drafts are hidden from the site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
