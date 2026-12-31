# mindersingh.com

My personal site — portfolio, projects, and blog. Built with [Astro](https://astro.build) and hosted free on [Cloudflare Pages](https://pages.cloudflare.com).

- **Home** → `/`
- **Projects** → `/projects`
- **Blog** → `/blog` (posts at `/blog/<post-name>`)
- **About** → `/about`
- Plus an RSS feed at `/rss.xml` and an auto-generated sitemap.

---

## The look of the site

[DESIGN.md](DESIGN.md) is the design system: the type, sizes, spacing, bar and menu that every page uses, taken from the 9-Letter Words page. Read it before making or changing a page. A new page starts from `src/layouts/Page.astro`.

---

## First-time setup on your Mac

This folder was scaffolded in a Linux sandbox, so a `node_modules/` and `dist/` folder may already be here with the wrong (Linux) binaries. Delete them and install fresh:

```bash
cd ~/Desktop/mindersingh.com
rm -rf node_modules dist
npm install
```

Then start the local dev server:

```bash
npm run dev
```

Open http://localhost:4321 — the site reloads as you edit.

Useful commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the built site locally |

---

## Editing the site

**The menu** is one list, `ALL` in `public/index.html`, the homepage. Every other page's menu is made from it.

**Site name, description, and social links** live in `src/consts.ts`. Start there — update the GitHub / X / LinkedIn URLs (they're placeholders) or delete any you don't use.

**Home page** → `public/index.html`.

**About page** → `src/pages/about.astro`. Replace the placeholder bio.

**Projects** → `src/pages/projects.astro`. Edit the `PROJECTS` array near the top — each entry has a `title`, `year`, `description`, optional `href`, and `tags`.

### Adding a blog post

Create a new Markdown file in `src/content/blog/`. The filename becomes the URL, so `my-first-post.md` publishes at `/blog/my-first-post`.

Each post starts with a frontmatter block:

```markdown
---
title: 'Your post title'
description: 'A one-line summary shown in listings and search results.'
pubDate: 2026-07-17
# updatedDate: 2026-08-01   # optional
# draft: true               # optional — hides the post until you remove this
---

Write your post here in **Markdown**. Headings, lists, links, images,
`inline code`, and code blocks all work out of the box.
```

That's it — no other file to touch. The post automatically appears on the blog index and the RSS feed.

---

## Project structure

```
mindersingh.com/
├── astro.config.mjs        # Astro config (your site URL lives here)
├── src/
│   ├── consts.ts           # Site title, description, social links
│   ├── content.config.ts   # Blog collection schema
│   ├── content/blog/       # ← Your blog posts (Markdown)
│   ├── components/          # TopBar (bar + menu), TitlePage, PenLine, Rights, BaseHead
│   ├── layouts/             # Page (every page), BaseLayout (pages of text), BlogPost
│   ├── pages/               # Each file = a route
│   │   ├── about.astro         → /about
│   │   ├── projects.astro      → /projects
│   │   ├── blog/index.astro    → /blog
│   │   ├── blog/[...slug].astro → /blog/<post>
│   │   └── rss.xml.js          → /rss.xml
│   └── styles/system.css   # The design system (DESIGN.md)
└── public/                 # Static files served as-is, and index.html, the homepage
```

---

## Deploying

### 1. Push to GitHub

If you haven't linked this folder to your repo yet:

```bash
cd ~/Desktop/mindersingh.com
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(Find the exact `origin` URL under the green **Code** button on your repo's GitHub page.)

### 2. Connect Cloudflare Pages

1. Go to the [Cloudflare dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → **Pages** → **Import an existing Git repository**.
2. Authorize GitHub and select your repo.
3. In **Build settings**, pick **Astro** as the Framework preset. That auto-fills:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. The first build takes ~1 minute, then your site is live at `https://<project-name>.pages.dev`.

Every future `git push` to `main` automatically triggers a new deploy.

### 3. Point mindersingh.com at it

The smoothest path is to manage the domain's DNS on Cloudflare:

1. In the Cloudflare dashboard, **Add a site** → enter `mindersingh.com` and follow the prompts.
2. Cloudflare gives you two nameservers. Log in to wherever you registered the domain and replace its nameservers with those two. (Propagation is usually quick but can take a few hours.)
3. Back in your Pages project, go to **Custom domains** → **Set up a custom domain** → enter `mindersingh.com`. Because the domain is now on Cloudflare, it creates the DNS records for you automatically and provisions HTTPS.
4. Repeat for `www.mindersingh.com` if you want the `www` version to work too.

> **Keeping DNS with your current provider instead?** In Pages → Custom domains, add `mindersingh.com`, and Cloudflare will show you the exact DNS record to create at your provider (a `CNAME` to your `<project-name>.pages.dev` — use a `CNAME`/`ALIAS` at the root if your provider supports it). SSL is still handled for you.

---

## Notes

- The production URL is set in `astro.config.mjs` (`site: 'https://mindersingh.com'`). It's already correct — it powers canonical links, the sitemap, and RSS.
- Light and dark themes are automatic based on the visitor's system preference. The colors are at the top of `src/styles/system.css`.
