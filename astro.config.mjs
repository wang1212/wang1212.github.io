import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLlmsTxt from 'starlight-llms-txt';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';

export default defineConfig({
  site: 'https://wang1212.dev',
  integrations: [
    mermaid({
      theme: 'dark',
      autoTheme: true,
    }),
    starlight({
      title: '不如怀念',
      description: '记录 分享 交流 思考',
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
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      routeMiddleware: ['./src/starlightRouteData.ts'],
      customCss: [
        './src/styles/theme.css',
        './src/styles/base.css',
        './src/styles/layout.css',
        './src/styles/components.css',
      ],
      components: {
        PageFrame: './src/components/PageFrame.astro',
        Header: './src/components/Header.astro',
        Footer: './src/components/NoopFooter.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/PageTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      plugins: [
        starlightBlog({
          title: '博客',
          prefix: 'blog',
          navigation: 'none',
          postCount: 10,
          recentPostCount: 10,
          metrics: { readingTime: true },
          authors: {
            wang1212: {
              name: '不如怀念',
              title: 'Web 前端工程师 (Web Front-end Engineer)',
              picture: '/img/authors/wang1212.png',
              url: 'https://github.com/wang1212',
            },
          },
        }),
        starlightImageZoom(),
        starlightLlmsTxt({
          projectName: '不如怀念',
          description: '个人技术博客，记录 分享 交流 思考。',
        }),
      ],
    }),
    sitemap({
      filter: (page) => !/\/record\/?$/.test(page),
    }),
  ],
});
