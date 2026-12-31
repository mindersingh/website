// /site-menu.js: the menu for a page that isn't built by Astro. See src/menu/index.ts.
import { siteMenu } from '../menu';

export const GET = () => new Response(siteMenu, { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
