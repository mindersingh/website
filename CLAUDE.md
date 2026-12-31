# mindersingh.com

Read [DESIGN.md](DESIGN.md) before you make or change a page. It is the site's design system, and every page follows it.

- A new page starts from `src/layouts/Page.astro`. A page of text starts from `src/layouts/BaseLayout.astro`.
- Use what is in `src/styles/system.css` before you write a style. A page's own styles hold only what that page alone needs.
- The menu is one list, `ALL` in `public/index.html`. Every other page's menu is made from it.
- The build stops if a page has no bar and menu, or no copyright line (`design-check.mjs`).
- Where Minder asks for something on one page that differs from DESIGN.md, do what Minder asks, and write the difference down under "Where a page differs" in DESIGN.md.
- `main` goes live on every push. Try a change on a branch first: Cloudflare builds each branch at its own address.
