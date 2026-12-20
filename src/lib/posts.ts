import { getCollection } from 'astro:content';

export interface BlogPost {
  id: string;
  slug: string;
  url: string;
  title: string;
  description: string;
  excerpt: string;
  date: Date;
  update: Date;
  tags: string[];
  draft: boolean;
  authors: string[];
}

function toDate(value: unknown, fallback: Date): Date {
  if (value instanceof Date) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return fallback;
}

export async function getPosts(): Promise<BlogPost[]> {
  const entries = await getCollection('docs', (entry) => {
    if (!entry.id.startsWith('blog/')) return false;
    if (import.meta.env.PROD && entry.data.draft) return false;
    return true;
  });

  return entries
    .map((entry) => {
      const slug = entry.id.replace(/^blog\//, '');
      const date = toDate(entry.data.date, new Date(0));
      const update = toDate(entry.data.update, date);
      const description = entry.data.description ?? '';
      const authors = Array.isArray(entry.data.authors)
        ? entry.data.authors.map((a) => (typeof a === 'string' ? a : a.name))
        : typeof entry.data.authors === 'string'
          ? [entry.data.authors]
          : [];
      return {
        id: entry.id,
        slug,
        url: `/blog/${slug}/`,
        title: entry.data.title ?? '',
        description,
        excerpt: entry.data.excerpt ?? description,
        date,
        update,
        tags: (entry.data.tags ?? []).map(String),
        draft: Boolean(entry.data.draft),
        authors,
      } satisfies BlogPost;
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title));
}

export interface TagGroup {
  slug: string;
  label: string;
  posts: BlogPost[];
}

export function getTagGroups(posts: BlogPost[]): TagGroup[] {
  const groups = new Map<string, TagGroup>();
  for (const post of posts) {
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      const existing = groups.get(slug);
      if (existing) existing.posts.push(post);
      else groups.set(slug, { slug, label: tag, posts: [post] });
    }
  }
  for (const group of groups.values()) {
    group.posts.sort(
      (a, b) => b.update.getTime() - a.update.getTime() || a.title.localeCompare(b.title)
    );
  }
  return [...groups.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.label.localeCompare(b.label)
  );
}

export function getTagCounts(posts: BlogPost[]): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function formatDate(date: Date, withTime = false): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  if (!withTime) return `${y}-${m}-${d}`;
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

export function tagSlug(tag: string): string {
  const slug = tag
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}_-]/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || encodeURIComponent(tag);
}
