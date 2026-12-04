# michaelhong.me

Personal homepage + blog. Built with [Astro](https://astro.build), hosted on GitHub Pages.

## Local development

```sh
npm install        # first time only
npm run dev        # http://localhost:4321 — live reloads as you edit
npm run build      # production build into ./dist
npm run preview    # serve ./dist locally
```

## Project layout

```
src/
  pages/          one file = one route (index.astro → /, about.astro → /about)
  content/blog/   blog posts — one .md / .mdx file per post
  components/     reusable pieces (Header, Footer, …)
  layouts/        page shells (BlogPost.astro)
  styles/         global.css
  consts.ts       site title + description
public/           static files served as-is (favicon, images, CNAME)
```

### Writing a post

Add `src/content/blog/my-post.md`:

```md
---
title: 'My post'
description: 'One-line summary'
pubDate: '2026-12-03'
---

Body in Markdown.
```

It appears at `/blog/my-post/`.

## Deploying

Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages. Progress: the repo's **Actions** tab.

- Custom domain is set by `public/CNAME` (keep this file).
- DNS lives at Squarespace (Domains → michaelhong.me → DNS):
  - `A @` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - `AAAA @` → 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
  - `CNAME www` → michaelzjhong.github.io
