import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        summary: z.string(),
        cover: image(),
        order: z.number(),
        color: z.string(),
        menu: z.string().optional(), // a shorter title for the menu
        // How the page signs off, with one capital in brackets: "all [C]aught up"
        ending: z.string().regex(/^[^[\]]*\[[A-Z]\][^[\]]*$/).optional(),
        stack: z.array(z.string()).default([]),
        results: z
          .object({
            caption: z.string(),
            before: z.string(),
            after: z.string(),
            rows: z.array(z.object({ label: z.string(), before: z.number(), after: z.number() })),
          })
          .optional(),
        links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      }),
  }),
};
