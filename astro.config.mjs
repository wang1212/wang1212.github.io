import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLlmsTxt from 'starlight-llms-txt';
import { readdirSync, readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';

const blogContentDir = new URL('./src/content/docs/blog/', import.meta.url);

function toBlogPath(relativePath) {
  const parts = relativePath.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '').split('/');
  if (parts.at(-1) === 'index') {
    parts.pop();
  } else {
    const match = parts.at(-1).match(/^\d{4}-\d{2}-\d{2}-(.+)$/);
    if (match) parts[parts.length - 1] = match[1];
  }
  return `/blog/${parts.join('/')}/`;
}

function readFrontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!match) return undefined;
  return match[1].trim().replace(/^['"]|['"]$/g, '') || undefined;
}

function parseLastmod(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function collectLastmods() {
  const lastmods = new Map();
  for (const relativePath of readdirSync(blogContentDir, { recursive: true })) {
    if (typeof relativePath !== 'string' || !/\.(md|mdx)$/.test(relativePath)) continue;
    const source = readFileSync(new URL(relativePath.replace(/\\/g, '/'), blogContentDir), 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!frontmatter) continue;
    const lastmod = parseLastmod(
      readFrontmatterValue(frontmatter, 'update') ?? readFrontmatterValue(frontmatter, 'date')
    );
    if (lastmod) lastmods.set(toBlogPath(relativePath), lastmod);
  }
  const latestPostLastmod = [...lastmods.values()].sort((a, b) => b - a)[0];
  if (latestPostLastmod) {
    lastmods.set('/', latestPostLastmod);
    lastmods.set('/archive/', latestPostLastmod);
  }
  return lastmods;
}

const lastmodByPath = collectLastmods();
const excludedSitemapPaths = [
  /^\/record\/?$/,
  /^\/blog\/?$/,
  /^\/blog\/tags(?:\/|$)/,
  /^\/404\/?$/,
];

const sitemapAlias = {
  name: 'sitemap-alias',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      try {
        const index = await readFile(new URL('sitemap-index.xml', dir), 'utf8');
        await writeFile(new URL('sitemap.xml', dir), index);
      } catch {
        // sitemap 索引未生成时跳过
      }
    },
  },
};

export default defineConfig({
  site: 'https://wang1212.dev',
  redirects: {
    '/blog': '/archive/',
  },
  integrations: [
    mermaid({
      theme: 'dark',
      autoTheme: true,
      enableLog: false,
      mermaidConfig: {
        themeCSS: `
          svg {
            font-family: var(--sl-font-mono) !important;
          }
          .node rect, .node polygon, .node circle, .node ellipse, .node path {
            fill: var(--sl-color-gray-6) !important;
            stroke: var(--sl-color-hairline) !important;
          }
          .nodeLabel, .nodeLabel p, .nodeLabel span, .node text, .label text {
            color: var(--sl-color-text) !important;
            fill: var(--sl-color-text) !important;
          }
          .cluster rect {
            fill: var(--sl-color-bg) !important;
            stroke: var(--sl-color-hairline) !important;
          }
          .cluster-label, .cluster-label span, .cluster-label text {
            color: var(--sl-color-gray-3) !important;
            fill: var(--sl-color-gray-3) !important;
          }
          .edgePath .path, .flowchart-link {
            stroke: var(--sl-color-gray-4) !important;
          }
          .marker, marker path, .arrowheadPath {
            fill: var(--sl-color-gray-4) !important;
            stroke: var(--sl-color-gray-4) !important;
          }
          .edgeLabel, .edgeLabel rect, .edgeLabel .labelBkg, .edgeLabel .label rect {
            background-color: var(--sl-color-bg-nav) !important;
            fill: var(--sl-color-bg-nav) !important;
          }
          .edgeLabel span, .edgeLabel text {
            color: var(--sl-color-gray-2) !important;
            fill: var(--sl-color-gray-2) !important;
          }
          .titleText, .title {
            fill: var(--sl-color-white) !important;
            color: var(--sl-color-white) !important;
          }
        `,
      },
    }),
    starlight({
      title: '不如怀念',
      description: '全栈 Builder，探索 AI-native 工作流、独立开发与一人公司实践。',
      favicon: '/img/favicon.ico?v=3',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: '不如怀念',
      },
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/wang1212' },
      ],
      editLink: {
        baseUrl:
          'https://github.com/wang1212/wang1212.github.io/edit/master/src/content/docs/',
      },
      sidebar: [],
      pagination: false,
      disable404Route: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      routeMiddleware: ['./src/starlightRouteData.ts'],
      customCss: [
        './src/styles/theme.css',
        './src/styles/base.css',
        './src/styles/layout.css',
        './src/styles/components.css',
      ],
      components: {
        Head: './src/components/Head.astro',
        PageFrame: './src/components/PageFrame.astro',
        TwoColumnContent: './src/components/TwoColumnContent.astro',
        ContentPanel: './src/components/ContentPanel.astro',
        Header: './src/components/Header.astro',
        Footer: './src/components/NoopFooter.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/PageTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      plugins: [
        starlightImageZoom(),
        starlightLlmsTxt({
          projectName: '不如怀念',
          description: '全栈 Builder，探索 AI-native 工作流、独立开发与一人公司实践。',
          details:
            '个人技术博客，内容以中文为主，覆盖 AI 与 Agent 工程、Web 前端、数据可视化、工具实践和个人记录。',
          optionalLinks: [
            { label: '首页', url: 'https://wang1212.dev/', description: '个人名片、在做产品、项目与最新文章' },
            { label: '归档', url: 'https://wang1212.dev/archive/', description: '全部文章索引，支持标签筛选与搜索' },
            { label: '名片', url: 'https://wang1212.dev/whoami/', description: '个人名片页，支持下载 PNG 与获取嵌入代码' },
            { label: '品牌', url: 'https://wang1212.dev/brand/', description: '品牌 Logo、favicon 与素材下载' },
          ],
        }),
      ],
    }),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !excludedSitemapPaths.some((pattern) => pattern.test(pathname));
      },
      serialize: (item) => {
        const pathname = decodeURIComponent(new URL(item.url).pathname);
        const lastmod = lastmodByPath.get(pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    sitemapAlias,
  ],
});
