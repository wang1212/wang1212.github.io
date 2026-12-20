import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

function postId(rel: string) {
  const clean = rel.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '');
  const parts = clean.split('/');
  if (parts[parts.length - 1] === 'index') {
    parts.pop();
  } else {
    const m = parts[parts.length - 1].match(/^\d{4}-\d{2}-\d{2}-(.+)$/);
    if (m) parts[parts.length - 1] = m[1];
  }
  return parts.join('/');
}

export const collections = {
  docs: defineCollection({
    loader: docsLoader({
      generateId: ({ entry }) => {
        const clean = entry.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '');
        if (!clean.startsWith('blog/')) return clean;
        return `blog/${postId(clean.slice('blog/'.length))}`;
      },
    }),
    schema: docsSchema({
      extend: () =>
        z.object({
          date: z.coerce.date().optional(),
          update: z.union([z.string(), z.date()]).optional(),
          authors: z.union([z.string(), z.array(z.string())]).optional(),
          tags: z.array(z.string()).default([]),
          excerpt: z.string().optional(),
        }),
    }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
