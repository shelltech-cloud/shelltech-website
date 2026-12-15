# Shelltech website

Company website for Shelltech (www.shelltech.cloud): a portfolio of selected projects plus
contractor services in cloud and infrastructure engineering.

- **Stack:** Astro + Tailwind CSS + TypeScript
- **Hosting:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)
- **Production URL:** https://www.shelltech.cloud

## Commands

| Command | Action |
| :--- | :--- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Local dev server at `localhost:4321` |
| `pnpm build` | Production build to `./dist/` |
| `pnpm preview` | Preview the production build locally |

## Bilingual site (EN / PT-BR)

The site is fully bilingual. URLs carry the locale as a path prefix:
`/en/...` (default) and `/pt-br/...`. The domain root `/` shows a language
chooser that remembers an explicit choice and otherwise follows the browser
language (Portuguese → PT-BR, anything else → EN). Every page carries
`hreflang` alternates, and the header has an EN ⇄ PT toggle.

- **UI strings** (nav, footer, hero, 404, page metadata): `src/i18n/ui.ts`
- **Editable content** lives in `src/content/<type>/<locale>/`:
  - `src/content/services/en/`, `src/content/services/pt-br/`
  - `src/content/projects/en/`, `src/content/projects/pt-br/`
  - Add the same slug in both locales so pages stay in sync; the projects
    index only shows `status: live` entries in the visitor's language.
- **Pages**: `src/pages/[locale]/...` generates both locales from one file.

## Editing content (no code needed)

All editable content lives in `src/content/` as Markdown files with YAML frontmatter.

### Adding a project

Create `src/content/projects/<locale>/<slug>.md` (one per locale):

```md
---
title: Payment pipeline rebuild
summary: One-sentence result-oriented description for cards and SEO.
year: '2026'
role: Lead infrastructure engineer
tech: [Terraform, AWS, GitHub Actions]
featured: true        # show on the homepage (max 3 recommended)
status: live          # live | wip | archived
links:
  repo: https://github.com/...   # optional
  demo: https://...              # optional
---

## Problem
...
## Approach
...
## Outcome
...
```

### Editing a service

Files in `src/content/services/<locale>/` — `title`, `summary` (card text) and `order`
(display order) are in frontmatter; the Markdown body holds the details shown on `/services/`.
Add the same `order` value in both locales to keep the lists aligned.

### Pages

`src/pages/[locale]/` — one `.astro` file per route, generated for both locales.
Shared chrome and SEO meta live in `src/layouts/BaseLayout.astro`,
`src/components/Header.astro` and `src/components/Footer.astro`. Note: summaries containing a
colon must be quoted in YAML frontmatter (`summary: "text: more text"`).

## Deployment

Push to `main` → CI builds → Pages deploys automatically. Local changes are deployed by
committing and pushing; nothing is deployed from a laptop.

## Launch checklist

- [ ] Owner confirms contact email and adds real bio/projects
- [ ] Add `/public/og-image.png` (1200×630) and reference it in `BaseLayout.astro`
- [ ] Settings → Pages → Source: **GitHub Actions**
- [ ] DNS: `www` CNAME → `shelltech-cloud.github.io`
- [ ] Decide analytics (Cloudflare Web Analytics / Plausible / none) and privacy page if needed