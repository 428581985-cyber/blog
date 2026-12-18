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
    summary: z.string().optional().default(''),
    tags: z.array(z.string()).default([]),
    architecture: z.string().optional().default(''),
    repoUrl: z.string().optional().default(''),
    demoUrl: z.string().optional().default(''),
    cover: z.string().optional().default(''),
    icon: z
      .enum(['', 'dashboard', 'keyboard', 'ledger', 'vocab', 'terminal', 'cube'])
      .optional()
      .default(''),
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
    cover: z.string().optional().default(''),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({
    name: z.string(),
    englishName: z.string().optional().default(''),
    tagline: z.string().optional().default(''),
    showNow: z.boolean().optional().default(false),
    nowLabel: z.string().optional().default('近况'),
    nowText: z.string().optional().default(''),
    showToolkit: z.boolean().optional().default(false),
    toolkitTitle: z.string().optional().default('常用工具与方向'),
    toolkit: z
      .array(
        z.object({
          group: z.string(),
          items: z.array(z.string()).default([]),
        })
      )
      .optional()
      .default([]),
    showLinks: z.boolean().optional().default(true),
    linksTitle: z.string().optional().default('Find me at'),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .optional()
      .default([]),
  }),
});

export const collections = {
  projects,
  notes,
  pages,
};
