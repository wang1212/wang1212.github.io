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

Blog posts are located in the `src/content/docs/blog/` directory with the following categories:
- `awesome/`: Featured technical articles
- `business/`: Business-related content
- `computer-technology/`: Technology articles
- `finance-economics/`: Finance and economics content
- `life/`: Life records and experiences
- `tools/`: Tools and tutorials
- `weekly/`: Weekly reviews

Post URLs are generated from the file path under `src/content/docs/blog/`, with a leading `YYYY-MM-DD-` date prefix and trailing `index` removed (see `src/content.config.ts`).

## Blog Post Front Matter

Each blog post contains front matter with the following fields:
- `title`: The title of the post
- `date`: The creation date in YYYY-MM-DD HH:mm:ss format
- `update`: The last update date in YYYY-MM-DD HH:mm:ss format (must be updated when content changes)
- `lastUpdated`: Same value as `update`; used by Starlight to display the last update time
- `authors`: Author key defined in `astro.config.mjs`
- `tags`: Array of tags for categorization
- `description`: Brief description of the post
- `excerpt`: Summary shown in blog lists (usually same as `description`)
- `draft`: Optional, set to `true` to exclude from production builds

**Important**: When updating blog post content, the `update` and `lastUpdated` fields must be updated to reflect the modification time.

## SEO & Content Conventions

- Meta descriptions should be one natural sentence describing the page; avoid keyword lists, brand repetition, article counts, or filler phrases.
- Only canonical, indexable pages belong in `/sitemap.xml`; tag pages use `noindex, follow` and are excluded from the sitemap, as is `/record/`.
- Sitemap `lastmod` uses post `update` / `date`; pages without a reliable date omit it.
- Structured data: `Person` / `WebSite` / `Blog` globally, `BlogPosting` + `BreadcrumbList` on posts, `CollectionPage` + `ItemList` on archive, `ProfilePage` on `/whoami/`.
- `/whoami/` and `/whoami/en/` use reciprocal `hreflang` with `x-default`.
- Keep `/llms.txt` links updated when adding key pages.

## Git Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) and `npm run commit` (commitizen + commitlint). Commit messages are written in English.

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site and publishes `dist` to the `gh-pages` branch for GitHub Pages. Do not edit `gh-pages` directly.

## License

See `README.md`.

---

*Last updated: 2026-12-26*
