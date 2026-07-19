// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Your production URL. Used for canonical links, sitemap, and RSS.
  site: 'https://mindersingh.com',
  integrations: [sitemap()],
});
