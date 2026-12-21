import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.string(),
    dse_module: z.string().optional(),
    difficulty: z.string().default('實戰進階 ★★☆'),
    is_protected: z.boolean().default(false),
    summary: z.string().optional(),
  }),
});

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    show_in_nav: z.boolean().default(true),
    nav_order: z.number().default(10),
    is_protected: z.boolean().default(false),
  }),
});

export const collections = { articles, pages };
