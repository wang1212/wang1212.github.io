import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const site = context.site ?? 'https://wang1212.dev';
  return rss({
    title: '不如怀念 | 博客',
    description: '全栈 Builder，探索 AI-native 工作流、独立开发与一人公司实践。',
    site,
    customData: '<language>zh-CN</language>',
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.date,
      description: post.excerpt || post.description,
      link: new URL(post.url, site).toString(),
      categories: post.tags,
    })),
  });
}
