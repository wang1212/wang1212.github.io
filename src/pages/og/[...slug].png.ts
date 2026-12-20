import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, type BlogPost } from '../../lib/posts';
import { renderArticleOgPng } from '../../lib/og-image';

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: BlogPost };
  const png = await renderArticleOgPng(post);
  return new Response(png, {
    headers: { 'Content-Type': 'image/png' },
  });
};
