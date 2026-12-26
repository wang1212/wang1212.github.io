# AGENTS.md

## Project Overview

"不如怀念" (https://wang1212.dev) is a personal site built with Astro + Starlight, covering the blog, mini tools, and tech commentary. Project sites are also deployed under subpaths of the same domain.

## Tech Stack

- Astro + Starlight
- Pagefind
- starlight-llms-txt
- astro-mermaid
- starlight-image-zoom
- @astrojs/rss
- @astrojs/sitemap

## Local Development

Use Node 24, matching CI (package.json requires `>=22.23.4`).

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Project Structure

- `src/content/docs/blog/`: blog posts
- `src/pages/`: standalone pages and routes
- `src/components/`: shared Astro components
- `src/styles/`: global theme and component styles
- `src/data/`: site data and curated lists
- `src/lib/`: post, routing, and SEO helpers
- `public/`: static assets, icons, and site files

## Blog Structure

- New posts MUST be placed under `src/content/docs/blog/<category>/`.
- Use existing category directories only.
- Adding or renaming a category requires confirmation.
- Keep the existing URL generation rules unchanged (see `src/content.config.ts`).

## Blog Post Front Matter

Each blog post contains front matter with the following fields:
- `title`: The title of the post
- `date`: The creation date in YYYY-MM-DD HH:mm:ss format
- `update`: The last update date in YYYY-MM-DD HH:mm:ss format (must be updated when content changes)
- `lastUpdated`: Same value as `update`; used by Starlight to display the last update time
- `authors`: Author identifier, e.g. `wang1212`
- `tags`: Array of tags for categorization
- `description`: Brief description of the post
- `excerpt`: Summary shown in blog lists (usually same as `description`)
- `draft`: Optional, set to `true` to exclude from production builds

**Important**: When updating blog post content, the `update` and `lastUpdated` fields must be updated to reflect the modification time.

## SEO & Content Rules

- Meta descriptions MUST be one natural sentence describing the page; do NOT use keyword lists, repeated site names, article counts, or filler phrases.
- The homepage description MUST NOT be limited to a fixed topic list or future subpath contents.
- Only canonical, indexable pages belong in `/sitemap.xml`; MUST exclude tag pages, `/record/`, redirects, 404, and pagination pages.
- Tag pages MUST output `noindex, follow`; `/record/` MUST output `noindex`. Do NOT block these pages in `robots.txt`.
- Sitemap `lastmod` MUST come from actual content dates (post `update` / `date`); omit it when no reliable date exists. NEVER use build time.
- Keep structured data consistent: `Person` / `WebSite` / `Blog` globally, `BlogPosting` + `BreadcrumbList` on posts, `CollectionPage` + `ItemList` on archive, `ProfilePage` on `/whoami/` and `/whoami/en/`.
- `/whoami/` and `/whoami/en/` MUST keep reciprocal `hreflang` links including `x-default`.
- When adding key pages, update the `/llms.txt` links accordingly.

## Git Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) and `npm run commit` (commitizen + `cz-conventional-changelog`). Commit messages MUST be written in English.

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site and publishes `dist` to the `gh-pages` branch for GitHub Pages. NEVER edit `gh-pages` directly.

## License

Content is licensed under CC BY-SA 4.0; keep `README.md`, the site footer, and `LICENSE` consistent.

---

*Last updated: 2026-12-26*
