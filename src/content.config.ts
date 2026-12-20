import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { blogSchema } from 'starlight-blog/schema';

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
        const clean = entry.replace(/^blog\//, '');
        return `blog/${postId(clean)}`;
      },
    }),
    schema: docsSchema({
      extend: (context) =>
        blogSchema(context).extend({
          update: z.union([z.string(), z.date()]).optional(),
        }),
    }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
