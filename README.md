# personal-website

Editorial personal site — engineering work, resume, poetry, photography, and other creative projects with **one** soft visual system (Next.js, TypeScript, Tailwind CSS v4, shadcn/ui).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn/ui](https://ui.shadcn.com) (base-nova)
- Typography: [Baskervville](https://fonts.google.com/specimen/Baskervville)
- Palette: ink `#373832`, sage `#CFD186`, coral `#E3655B`, plum `#52414C` (see `globals.css`)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

| Path | Purpose |
|------|---------|
| `src/app/` | Routes: home, work, writing, gallery, about |
| `src/components/` | Site chrome + shadcn UI primitives |
| `src/lib/site.ts` | Site name, nav, metadata copy |
| `content/` | MDX collections: `projects/`, `writing/`, `gallery/` |

## Adding content (MDX)

Create a `.mdx` file in the right folder. YAML frontmatter becomes `metadata` at build time:

```mdx
---
title: My project
date: 2025-06-01
summary: One line for index pages and SEO.
tags:
  - TypeScript
featured: true
pinned: true
links:
  live: https://example.com
  github: https://github.com/you/repo
coverImage: /gallery/album/cover.jpg
---

## Section heading

Body markdown and **MDX** as usual.
```

| Folder | Route |
|--------|--------|
| `content/projects/` | `/work` and `/work/[slug]` |
| `content/writing/` | `/writing` and `/writing/[slug]` |
| `content/gallery/` | `/gallery` and `/gallery/[slug]` |

Filename without `.mdx` is the URL slug (e.g. `ballotbrief.mdx` → `/work/ballotbrief`).

### Poetry (`tags: [poem]`)

Poems are **not** compiled as MDX body text — the file content after frontmatter is shown with `white-space: pre-wrap`, so what you type is what you see:

| What you want | How |
|---------------|-----|
| **New line** | Press Enter (every line break is the same visual gap). |
| **Blank line / stanza pause** | Leave an empty line in the file. |
| **Indent** | Spaces or tabs at the start of a line (avoid leading `---` or YAML in the body). |
| **Pin to top of `/writing`** | `pinned: true` in frontmatter (pinned items first, then by date). |
| **Sneak peek on `/writing`** | First poem line is shown automatically on the index (stanza numbers like `1.` are skipped). |

Essays without the `poem` tag still use normal MDX/Markdown.

## Customize

Edit `src/lib/site.ts` for your name, tagline, and nav labels. Theme tokens live in `src/app/globals.css` (`:root`).
