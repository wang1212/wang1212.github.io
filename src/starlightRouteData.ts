import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(async (context, next) => {
  await next();
  const route = context.locals.starlightRoute;
  route.sidebar = [];
  route.hasSidebar = false;

  const isPost = (route.entry.data as { date?: unknown }).date !== undefined;
  const hasTocHeadings = route.headings.some((heading) => heading.depth >= 2 && heading.depth <= 3);
  if (!isPost || !hasTocHeadings) route.toc = undefined;
});
