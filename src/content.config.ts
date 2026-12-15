import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: z.coerce.date(),
      // Obsidian saves an emptied property as null, so the optional ones allow it.
      tags: z.array(z.string()).nullish(),
      coverImage: image().nullish(),
      coverImageAlt: z.string().nullish(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
