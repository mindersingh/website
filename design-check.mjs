// @ts-check
// Runs at the end of every build. It stops one that has a page without the site's bar and menu or its copyright line,
// so a new page can't go live outside the design system (DESIGN.md) by accident. While it stops, the site stays as it was.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// full-screen works with a look of their own. add a page here only when Minder asks for one that stands outside the system
const APART = ['ocean-archive'];

/** @returns {import('astro').AstroIntegration} */
export const designSystem = () => ({
  name: 'design-system',
  hooks: {
    'astro:build:done': async ({ dir, pages, logger }) => {
      const wrong = [];
      for (const { pathname } of pages) {
        const page = pathname.replace(/\/$/, '');
        if (page.startsWith('old') || APART.includes(page)) continue;
        const file = page === '404' || !page ? `${page || 'index'}.html` : `${page}/index.html`;
        const html = await readFile(fileURLToPath(new URL(file, dir)), 'utf8').catch(() => '');
        if (!html) continue; // not a page, like the feed
        const missing = [
          !/<header class="top[ "]/.test(html) && 'the bar and menu (TopBar.astro)',
          !/<footer class="rights[ "]/.test(html) && 'the copyright line (Rights.astro)',
        ].filter(Boolean);
        if (missing.length) wrong.push(`/${page} has no ${missing.join(' and no ')}`);
      }
      // Until the homepage uses /site-menu.js it has a list of its own: say so when the two differ.
      const own = (await readFile('public/index.html', 'utf8')).match(/var ALL=\[([\s\S]*?)\n\];/)?.[1];
      const names = JSON.parse(await readFile('src/menu/pages.json', 'utf8')).map((page) => page.title).join();
      if (own && [...own.matchAll(/\['([^']+)','/g)].map((m) => m[1]).join() !== names)
        logger.warn('the homepage lists other pages in its menu than src/menu/pages.json');
      if (wrong.length) throw new Error(`${wrong.join('; ')}. Start the page from src/layouts/Page.astro: see DESIGN.md.`);
      logger.info(`${pages.length} pages follow DESIGN.md`);
    },
  },
});
