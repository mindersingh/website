// The site's menu, in one piece: the list of pages (pages.json), its letters, its look (drawer.css) and its behavior (drawer.js).
// TopBar.astro writes it into every page. A page that isn't built by Astro, like the homepage, loads the same as /site-menu.js.
import { word } from '../components/letters';
import css from './drawer.css?raw';
import js from './drawer.js?raw';
import list from './pages.json';

const pages = list.map((page) => {
  const w = word(page.title);
  return { ...page, w: +w.w, d: w.letters.map((l) => l.d).join('') };
});

export const siteMenu = `const siteMenu = (() => {
const PAGES = ${JSON.stringify(pages)};
const CSS = ${JSON.stringify(css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' '))};
${js}
siteMenu.pages = PAGES; // the homepage puts a link to each in its drawing
return siteMenu;
})();
`;
