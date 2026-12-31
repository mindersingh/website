// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { designSystem } from './design-check.mjs';

// https://astro.build/config
export default defineConfig({
  // Your production URL. Used for canonical links, sitemap, and RSS.
  site: 'https://mindersingh.com',
  // The homepage is a static file (public/index.html), not an Astro route,
  // so the sitemap integration can't see it — list it by hand.
  integrations: [sitemap({ customPages: ['https://mindersingh.com/'] }), designSystem()],
});
