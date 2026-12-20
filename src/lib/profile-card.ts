import fs from 'node:fs';
import path from 'node:path';
import { author } from '../data/author';
import { socialIcons } from './social-icons';

export type ProfileCardTheme = 'light' | 'dark';

interface CardPalette {
  bg: string;
  bar: string;
  border: string;
  hairline: string;
  text: string;
  muted: string;
  subtle: string;
  accent: string;
  glowColor: string;
  glowOpacity: string;
  dot: string;
  icon: string;
  avatarBorder: string;
}

const CARD_WIDTH = 720;
const CARD_HEIGHT = 360;
const FONT_STACK =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

const palettes: Record<ProfileCardTheme, CardPalette> = {
  light: {
    bg: '#ffffff',
    bar: '#f6f7fa',
    border: '#d8dee4',
    hairline: '#eaeef2',
    text: '#17181c',
    muted: '#555962',
    subtle: '#9aa0a6',
    accent: '#12863a',
    glowColor: '#7ee787',
    glowOpacity: '0.35',
    dot: 'rgba(23, 24, 28, 0.08)',
    icon: '#555962',
    avatarBorder: '#d8dee4',
  },
  dark: {
    bg: '#17181c',
    bar: '#1d2335',
    border: 'rgba(240, 246, 252, 0.14)',
    hairline: 'rgba(240, 246, 252, 0.10)',
    text: '#ffffff',
    muted: '#888c96',
    subtle: '#5c6370',
    accent: '#7ee787',
    glowColor: '#7ee787',
    glowOpacity: '0.18',
    dot: 'rgba(240, 246, 252, 0.09)',
    icon: '#888c96',
    avatarBorder: 'rgba(240, 246, 252, 0.18)',
  },
};

const AVATAR_PATH = path.join(process.cwd(), 'public', 'img', 'authors', 'wang1212.jpg');
let avatarDataUri: string | undefined;

function getAvatarDataUri(): string {
  avatarDataUri ??= `data:image/jpeg;base64,${fs.readFileSync(AVATAR_PATH).toString('base64')}`;
  return avatarDataUri;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function renderProfileCardSvg(theme: ProfileCardTheme): string {
  const c = palettes[theme];
  const avatar = getAvatarDataUri();
  const socialIconsMarkup = author.socials
    .map((social, index) => {
      const definition = socialIcons[social.icon];
      const body = definition.body.replaceAll('currentColor', c.icon);
      const x = 44 + index * 34;
      return `<g transform="translate(${x} 319) scale(0.75)">${body}</g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}" role="img" aria-label="${escapeXml(`${author.name} ${author.handle} 名片`)}">
  <title>${escapeXml(`${author.name} ${author.handle}`)}</title>
  <defs>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="16" />
    </clipPath>
    <clipPath id="avatar-clip">
      <circle cx="96" cy="164" r="52" />
    </clipPath>
    <pattern id="dot-grid" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${c.dot}" />
    </pattern>
    <radialGradient id="accent-glow" gradientUnits="userSpaceOnUse" cx="640" cy="-40" r="380">
      <stop offset="0" stop-color="${c.glowColor}" stop-opacity="${c.glowOpacity}" />
      <stop offset="1" stop-color="${c.glowColor}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <g clip-path="url(#card-clip)">
    <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="${c.bg}" />
    <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="url(#dot-grid)" />
    <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="url(#accent-glow)" />
    <rect width="${CARD_WIDTH}" height="44" fill="${c.bar}" />
    <line x1="0" y1="44.5" x2="${CARD_WIDTH}" y2="44.5" stroke="${c.hairline}" />
    <circle cx="24" cy="22" r="5" fill="#ff5f57" />
    <circle cx="42" cy="22" r="5" fill="#febc2e" />
    <circle cx="60" cy="22" r="5" fill="#28c840" />
    <text x="360" y="26" text-anchor="middle" font-family="${FONT_STACK}" font-size="12" fill="${c.muted}">~/wang1212</text>
    <image href="${avatar}" x="44" y="112" width="104" height="104" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatar-clip)" />
    <circle cx="96" cy="164" r="52" fill="none" stroke="${c.avatarBorder}" />
    <text x="172" y="112" font-family="${FONT_STACK}" font-size="13" fill="${c.muted}"><tspan fill="${c.accent}">$</tspan> whoami</text>
    <text x="172" y="156" font-family="${FONT_STACK}" font-size="36" font-weight="700" fill="${c.text}" letter-spacing="-0.5">${escapeXml(author.name)}</text>
    <text x="172" y="186" font-family="${FONT_STACK}" font-size="15"><tspan fill="${c.accent}">${escapeXml(author.handle)}</tspan><tspan fill="${c.subtle}"> / </tspan><tspan fill="${c.muted}">${escapeXml(author.title)}</tspan></text>
    <text x="172" y="220" font-family="${FONT_STACK}" font-size="14" fill="${c.muted}">${escapeXml(author.bio)}</text>
    <line x1="0" y1="296.5" x2="${CARD_WIDTH}" y2="296.5" stroke="${c.hairline}" />
    ${socialIconsMarkup}
    <text x="676" y="333" text-anchor="end" font-family="${FONT_STACK}" font-size="14" fill="${c.accent}">${escapeXml(author.site)}</text>
  </g>
  <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="16" fill="none" stroke="${c.border}" />
</svg>`;
}
