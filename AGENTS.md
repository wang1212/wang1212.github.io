# AGENTS.md

This is a personal blog project built with Astro + Starlight, named "不如怀念".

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

---

*Last updated: 2026-12-20*
