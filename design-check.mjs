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
// December 31, 2026, or 31 December 2026
const DAY = /\b\d{1,2}(st|nd|rd|th)?,?\s+(\d{4}|[A-Z][a-z]+\.?,?\s+\d{4})\b/;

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
        // the date in a signature is a month and a year, like December 2026
        const signature = html.match(/<p class="signed[ "][\s\S]*?<\/p>/)?.[0] ?? '';
        if (DAY.test(signature)) wrong.push(`/${page} has a day in its signature, which is signed with just the month and year`);
      }
      // the homepage takes its links from the menu's list as it loads, and keeps a copy for when that file doesn't come
      const copy = (await readFile('public/index.html', 'utf8')).match(/var PAGES=\[\n([\s\S]*?)\n\];/)?.[1] ?? '';
      const list = JSON.parse(await readFile('src/menu/pages.json', 'utf8')).map((page) => `${page.title} ${page.href}`).join();
      if ([...copy.matchAll(/\['(.+?)','(.+?)'\]/g)].map((m) => `${m[1]} ${m[2]}`).join() !== list)
        logger.warn("the homepage's copy of the menu (var PAGES in public/index.html) differs from src/menu/pages.json");
      if (wrong.length) throw new Error(`${wrong.join('; ')}. Start the page from src/layouts/Page.astro: see DESIGN.md.`);
      logger.info(`${pages.length} pages follow DESIGN.md`);
    },
  },
});
