import type { APIRoute, GetStaticPaths } from 'astro';
import { renderProfileCardSvg, type ProfileCardTheme } from '../../../lib/profile-card';

const themes: ProfileCardTheme[] = ['light', 'dark'];

export const getStaticPaths = (() =>
  themes.map((theme) => ({ params: { theme } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const theme: ProfileCardTheme = params.theme === 'light' ? 'light' : 'dark';
  return new Response(renderProfileCardSvg(theme, 'en'), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
};
