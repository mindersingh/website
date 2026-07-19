import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// The blog collection. Each Markdown file in src/content/blog becomes a post,
// available at /blog/<filename>. Add a new post by dropping in a new .md file.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Set draft: true to keep a post out of the site until you're ready.
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { blog };
