import type { StarlightRouteData } from '@astrojs/starlight/route-data';

export function isBlogPost(route: StarlightRouteData): boolean {
  return (
    route.entry.id.startsWith('blog/') &&
    (route.entry.data as { date?: unknown }).date !== undefined
  );
}

export function isDocsPage(route: StarlightRouteData): boolean {
  if (isBlogPost(route)) return false;
  return route.hasSidebar || Boolean(route.toc);
}
