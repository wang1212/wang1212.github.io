import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { isBlogPost } from './lib/route';

export const onRequest = defineRouteMiddleware(async (context, next) => {
  await next();
  const route = context.locals.starlightRoute;

  if (isBlogPost(route)) {
    route.sidebar = [];
    route.hasSidebar = false;
  }

  const hasTocHeadings = route.headings.some((heading) => heading.depth >= 2 && heading.depth <= 3);
  if (!hasTocHeadings) route.toc = undefined;
});
