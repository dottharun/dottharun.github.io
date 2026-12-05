# dottharun blog

Personal site and blog. Astro + MDX, forked from [LekoArts/astro-theme-minimal-blog](https://github.com/LekoArts/astro-theme-minimal-blog) (the same base [tkdodo.eu](https://github.com/TkDodo/blog) uses).

- Posts: `content/blog/<yyyy-mm-dd>--<slug>/index.mdx` (frontmatter schema in `src/content.config.ts`)
- Pages: home `src/assets/hero.mdx`, about `src/assets/about.mdx`, resume `src/assets/resume.mdx` + `public/resume.pdf`
- Site config, nav, tags: `src/constants.ts`
- Theme: gruvbox light (medium) / gruvbox dark (hard), tokens in `src/styles/global.css`, code in `ec.config.mjs`
- Search: Pagefind, built after `astro build`
- RSS: `/rss.xml`, sitemap: `/sitemap-index.xml`
- Mermaid: write a code fence with language `mermaid`, rendered client-side and re-themed on toggle
- Comments: giscus (GitHub Discussions). Without IDs a static demo thread renders (`src/data/demo-comments.ts`)

## Dev

```sh
pnpm install
pnpm dev          # http://localhost:4321 (search needs one `pnpm build` first)
pnpm build        # astro build + pagefind -> dist/
pnpm assistant    # scaffold a new post
```

## Deploy (GitHub Pages)

1. Push to a public repo named `dottharun.github.io` (so the site lives at the root, matching `SITE.url`).
2. Settings > Pages > Source: GitHub Actions. `.github/workflows/deploy.yml` builds on every push to `main`.

## Comments (giscus)

1. Settings > General > Features: enable Discussions, create a category `Comments` (Announcement type).
2. Install https://github.com/apps/giscus on the repo.
3. Get `repoId` and `categoryId` from https://giscus.app.
4. Add them as repo Actions variables: `PUBLIC_GISCUS_REPO`, `PUBLIC_GISCUS_REPO_ID`, `PUBLIC_GISCUS_CATEGORY`, `PUBLIC_GISCUS_CATEGORY_ID` (or `.env` locally, see `.env.example`).
5. Delete `src/data/demo-comments.ts` usage once live, if you like.

Upstream theme updates: `git fetch upstream && git merge upstream/main`.
