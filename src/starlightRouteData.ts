import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(async (context, next) => {
  await next();
  const route = context.locals.starlightRoute;
  route.sidebar = [];
  route.hasSidebar = false;

  const hasTocHeadings = route.headings.some((heading) => heading.depth >= 2 && heading.depth <= 3);
  if (!hasTocHeadings) route.toc = undefined;
});
