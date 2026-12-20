import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLlmsTxt from 'starlight-llms-txt';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';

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
      favicon: '/img/favicon.ico',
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
          description: '个人技术博客，记录 分享 交流 思考。',
        }),
      ],
    }),
    sitemap({
      filter: (page) => !/\/record\/?$/.test(page) && !/\/blog\/?$/.test(page),
    }),
  ],
});
