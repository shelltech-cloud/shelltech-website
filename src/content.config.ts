import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  tech: z.array(z.string()).default([]),
  year: z.string().optional(),
  role: z.string().optional(),
  links: z
    .object({
      repo: z.url().optional(),
      demo: z.url().optional(),
    })
    .default({}),
  featured: z.boolean().default(false),
  status: z.enum(['live', 'wip', 'archived']).default('live'),
});

const serviceSchema = z.object({
  title: z.string(),
  summary: z.string(),
  order: z.number().default(99),
});

// One collection per content type per locale (locale = path prefix).
export const collections = {
  'projects-en': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects/en' }),
    schema: projectSchema,
  }),
  'projects-pt-br': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects/pt-br' }),
    schema: projectSchema,
  }),
  'services-en': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services/en' }),
    schema: serviceSchema,
  }),
  'services-pt-br': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services/pt-br' }),
    schema: serviceSchema,
  }),
};