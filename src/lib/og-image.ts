import sharp from 'sharp';
import { author } from '../data/author';
import type { BlogPost } from './posts';

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING_X = 80;
const CONTENT_WIDTH = WIDTH - PADDING_X * 2;
const SANS_FONT =
  "'Noto Sans CJK SC', 'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
const MONO_FONT =
  "'Noto Sans Mono CJK SC', 'DejaVu Sans Mono', ui-monospace, Menlo, Consolas, 'PingFang SC', 'Microsoft YaHei', monospace";

const palette = {
  bg: '#17181c',
  text: '#ffffff',
  muted: '#888c96',
  subtle: '#5c6370',
  accent: '#7ee787',
  dot: 'rgba(240, 246, 252, 0.09)',
  hairline: 'rgba(240, 246, 252, 0.12)',
};

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function charUnits(char: string): number {
  const code = char.codePointAt(0) ?? 0;
  if (code > 0x2e7f) return 1;
  if (char === ' ') return 0.3;
  if (/[A-Z]/.test(char)) return 0.68;
  return 0.56;
}

function wrapText(text: string, fontSize: number, maxLines: number): string[] {
  const maxUnits = CONTENT_WIDTH / fontSize;
  const chars = [...text.replace(/\s+/g, ' ').trim()];
  const lines: string[] = [];
  let current = '';
  let units = 0;
  let index = 0;

  for (; index < chars.length; index += 1) {
    const char = chars[index]!;
    const nextUnits = charUnits(char);
    if (units + nextUnits > maxUnits && current) {
      lines.push(current.trimEnd());
      current = '';
      units = 0;
      if (lines.length === maxLines) break;
    }
    current += char;
    units += nextUnits;
  }

  const truncated = index < chars.length;
  if (lines.length < maxLines && current) lines.push(current.trimEnd());
  if (truncated && lines.length) {
    let last = [...lines[lines.length - 1]!];
    let lastUnits = last.reduce((total, char) => total + charUnits(char), 0);
    while (last.length && lastUnits + charUnits('…') > maxUnits) {
      const removed = last.pop()!;
      lastUnits -= charUnits(removed);
    }
    lines[lines.length - 1] = `${last.join('').trimEnd()}…`;
  }
  return lines;
}

interface OgCardOptions {
  title: string;
  description?: string;
  date?: string;
}

function renderOgSvg({ title, description, date }: OgCardOptions): string {
  const titleLines = wrapText(title, 48, 3);
  const titleLineHeight = 64;
  const titleStartY = 210;
  const titleEndY = titleStartY + (titleLines.length - 1) * titleLineHeight;

  const descLines = description ? wrapText(description, 24, 2) : [];
  const descLineHeight = 36;
  const descStartY = titleEndY + 68;

  const titleMarkup = titleLines
    .map(
      (line, index) =>
        `<text x="${PADDING_X}" y="${titleStartY + index * titleLineHeight}" font-family="${SANS_FONT}" font-size="48" font-weight="700" fill="${palette.text}">${escapeXml(line)}</text>`
    )
    .join('\n    ');

  const descMarkup = descLines
    .map(
      (line, index) =>
        `<text x="${PADDING_X}" y="${descStartY + index * descLineHeight}" font-family="${SANS_FONT}" font-size="24" fill="${palette.muted}">${escapeXml(line)}</text>`
    )
    .join('\n    ');

  const brand = `${author.name} · ${author.title}`;
  const dateMarkup = date
    ? `<text x="${WIDTH - PADDING_X}" y="570" text-anchor="end" font-family="${MONO_FONT}" font-size="20" fill="${palette.muted}">${escapeXml(date)}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="dot-grid" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="${palette.dot}" />
    </pattern>
    <radialGradient id="accent-glow" gradientUnits="userSpaceOnUse" cx="1040" cy="-60" r="520">
      <stop offset="0" stop-color="${palette.accent}" stop-opacity="0.18" />
      <stop offset="1" stop-color="${palette.accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${palette.bg}" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#dot-grid)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#accent-glow)" />
  <g transform="translate(${PADDING_X} 56) scale(0.72)">
    <rect width="64" height="64" rx="14" fill="#17181c"/>
    <rect x="0.5" y="0.5" width="63" height="63" rx="13.5" fill="none" stroke="rgba(240,246,252,0.18)"/>
    <path d="M14 21 L23 44 L32 28 L41 44 L50 21" fill="none" stroke="${palette.accent}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="50" cy="21" r="3.4" fill="#ffffff"/>
  </g>
  <text x="${PADDING_X + 56}" y="100" font-family="${MONO_FONT}" font-size="26" fill="${palette.muted}">${escapeXml(author.name)}</text>
  <text x="${WIDTH - PADDING_X}" y="100" text-anchor="end" font-family="${MONO_FONT}" font-size="22" fill="${palette.accent}">${escapeXml(author.site)}</text>
  ${titleMarkup}
  ${descMarkup}
  <line x1="${PADDING_X}" y1="520" x2="${WIDTH - PADDING_X}" y2="520" stroke="${palette.hairline}" />
  <text x="${PADDING_X}" y="570" font-family="${MONO_FONT}" font-size="20" fill="${palette.muted}">${escapeXml(brand)}</text>
  ${dateMarkup}
</svg>`;
}

function formatDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function renderDefaultOgPng(): Promise<Buffer> {
  const svg = renderOgSvg({
    title: author.name,
    description: `${author.title}，${author.bio}`,
  });
  return sharp(Buffer.from(svg), { density: 72 })
    .png({ compressionLevel: 6, effort: 4 })
    .toBuffer();
}

export function renderArticleOgPng(
  post: Pick<BlogPost, 'title' | 'description' | 'excerpt' | 'date'>
): Promise<Buffer> {
  const svg = renderOgSvg({
    title: post.title,
    description: post.description || post.excerpt,
    date: formatDate(post.date),
  });
  return sharp(Buffer.from(svg), { density: 72 })
    .png({ compressionLevel: 6, effort: 4 })
    .toBuffer();
}
