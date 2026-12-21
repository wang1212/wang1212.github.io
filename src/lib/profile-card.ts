import fs from 'node:fs';
import path from 'node:path';
import { author, getProfileCopy, type ProfileLocale } from '../data/author';
import { socialIcons } from './social-icons';

export type ProfileCardTheme = 'light' | 'dark';

interface CardPalette {
  bg: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  glowColor: string;
  glowOpacity: string;
  dot: string;
  icon: string;
  avatarBorder: string;
}

const CARD_WIDTH = 720;
const CARD_HEIGHT = 280;
const FONT_STACK =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

const palettes: Record<ProfileCardTheme, CardPalette> = {
  light: {
    bg: '#ffffff',
    border: '#d8dee4',
    text: '#17181c',
    muted: '#555962',
    accent: '#12863a',
    glowColor: '#7ee787',
    glowOpacity: '0.35',
    dot: 'rgba(23, 24, 28, 0.08)',
    icon: '#555962',
    avatarBorder: '#d8dee4',
  },
  dark: {
    bg: '#17181c',
    border: 'rgba(240, 246, 252, 0.14)',
    text: '#ffffff',
    muted: '#888c96',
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

export function renderProfileCardSvg(
  theme: ProfileCardTheme,
  locale: ProfileLocale = 'zh'
): string {
  const c = palettes[theme];
  const avatar = getAvatarDataUri();
  const socialIconsMarkup = author.socials
    .map((social, index) => {
      const definition = socialIcons[social.icon];
      const body = definition.body.replaceAll('currentColor', c.icon);
      const x = 278 + index * 32;
      return `<g transform="translate(${x} 152) scale(0.75)">${body}</g>`;
    })
    .join('');
  const copy = getProfileCopy(locale);
  const cardLabel = locale === 'en' ? `${author.name} profile card` : `${author.name} 名片`;
  const bioLinesMarkup = copy.cardBioLines
    .map(
      (line, index) =>
        `<text x="180" y="${202 + index * 24}" font-family="${FONT_STACK}" font-size="14" fill="${c.muted}">${escapeXml(line)}</text>`
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}" role="img" aria-label="${escapeXml(`${author.name} ${author.handle} ${cardLabel}`)}">
  <title>${escapeXml(`${author.name} ${author.handle}`)}</title>
  <defs>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="16" />
    </clipPath>
    <clipPath id="avatar-clip">
      <circle cx="100" cy="152" r="56" />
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
    <text x="44" y="58" font-family="${FONT_STACK}" font-size="13" fill="${c.muted}"><tspan fill="${c.accent}">$</tspan> whoami</text>
    <a href="${escapeXml(author.siteUrl)}" target="_blank" rel="noopener noreferrer">
      <text x="676" y="58" text-anchor="end" font-family="${FONT_STACK}" font-size="13" fill="${c.accent}">${escapeXml(author.site)}</text>
    </a>
    <image href="${avatar}" x="44" y="96" width="112" height="112" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatar-clip)" />
    <circle cx="100" cy="152" r="56" fill="none" stroke="${c.avatarBorder}" />
    <text x="180" y="132" font-family="${FONT_STACK}" font-size="40" font-weight="700" fill="${c.text}" letter-spacing="-0.5">${escapeXml(author.name)}</text>
    <text x="180" y="166" font-family="${FONT_STACK}" font-size="15" fill="${c.accent}">${escapeXml(author.handle)}</text>
    ${socialIconsMarkup}
    ${bioLinesMarkup}
  </g>
  <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="16" fill="none" stroke="${c.border}" />
</svg>`;
}
