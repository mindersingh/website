// @ts-check
// Runs at the end of every build. It stops one that has a page without the site's bar and menu, its copyright line,
// or the signature under its intro note, so a new page can't go live outside the design system (DESIGN.md) by accident. While it stops, the site stays as it was.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// full-screen works with a look of their own. add a page here only when Minder asks for one that stands outside the system
const APART = ['ocean-archive'];
// where the line under the title needs no signature: a blog post has only its date there, and Projects and Blog, two pages outside the
// menu, aren't signed yet. a new page never goes here
const UNSIGNED = /^(projects|blog)(\/|$)/;

/** @returns {import('astro').AstroIntegration} */
export const designSystem = () => ({
  name: 'design-system',
  hooks: {
    'astro:build:done': async ({ dir, pages, logger }) => {
      const wrong = [];
      for (const { pathname } of pages) {
        const page = pathname.replace(/\/$/, '');
        if (APART.includes(page)) continue;
        const file = page === '404' || !page ? `${page || 'index'}.html` : `${page}/index.html`;
        const html = await readFile(fileURLToPath(new URL(file, dir)), 'utf8').catch(() => '');
        if (!html) continue; // not a page, like the feed
        const missing = [
          !/<header class="top[ "]/.test(html) && 'the bar and menu (TopBar.astro)',
          !/<footer class="rights[ "]/.test(html) && 'the copyright line (Rights.astro)',
          /<div class="note[ "]/.test(html) && !/<p class="signed[ "]/.test(html) && !UNSIGNED.test(page) && 'signature under its note (<p class="signed">)',
        ].filter(Boolean);
        if (missing.length) wrong.push(`/${page} has no ${missing.join(' and no ')}`);
      }
      if (wrong.length) throw new Error(`${wrong.join('; ')}. Start the page from src/layouts/Page.astro: see DESIGN.md.`);
      logger.info(`${pages.length} pages follow DESIGN.md`);
    },
  },
});
