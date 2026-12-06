import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    status: z.enum(['stable', 'active', 'planning']),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    architecture: z.string(),
    repoUrl: z.string().optional().default(''),
    demoUrl: z.string().optional().default(''),
    cover: z.string().optional().default(''),
    diagramGroup: z.string().optional().default(''),
    why: z.array(z.string()).optional().default([]),
    updatedAt: z.string(),
  }),
});

const dateField = z
  .union([z.string(), z.date()])
  .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v));

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/notes' }),
  schema: z.object({
    title: z.string(),
    date: dateField,
    updatedAt: dateField.optional(),
    summary: z.string().optional().default(''),
    topic: z.string().optional().default(''),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  projects,
  notes,
};
