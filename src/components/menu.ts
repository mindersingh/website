// The pages in the site's menu. There is one list, and it is the homepage's: ALL, in public/index.html.
// Add a page there, and it is in the menu of every other page too. This reads that list when the site is built.
import { readFileSync } from 'node:fs';

const list = readFileSync('public/index.html', 'utf8').match(/var ALL=\[([\s\S]*?)\n\];/)?.[1] ?? '';

export const PAGES = [...list.matchAll(/\['([^']+)','([^']+)'\]/g)].map(([, title, href]) => ({ title, href }));

if (!PAGES.length) throw new Error('src/components/menu.ts finds no pages: it looks for "var ALL=[", one [\'Title\',\'/address/\'] to a line, in public/index.html');
