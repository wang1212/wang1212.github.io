export interface Project {
  name: string;
  description: string;
  href: string;
}

export const projects: Project[] = [
  {
    name: 'Agent Skills',
    description: '面向全栈 Builder 与 AI 原生知识工作的 Agent Skills。',
    href: 'https://github.com/wang1212/skills',
  },
  {
    name: 'Awesome Favorites List',
    description: '收藏列表，整理开源项目、网站、书籍与软件。',
    href: 'https://wang1212.github.io/awesome-favorites-list/',
  },
  {
    name: 'Apache ECharts APIs Guide',
    description: 'Apache ECharts API 速查文档。',
    href: 'https://wang1212.github.io/echarts-api-docs/',
  },
  {
    name: 'ReactiveZRender',
    description: '基于 ZRender 的声明式设计绘图库。',
    href: 'https://github.com/wang1212/reactive-zrender',
  },
  {
    name: 'Awesome Template',
    description: '各种框架、库的配置与开发环境模板。',
    href: 'https://github.com/wang1212/awesome-template',
  },
  {
    name: 'User Script',
    description: '日常使用的浏览器用户脚本工具。',
    href: 'https://github.com/wang1212/user-script',
  },
  {
    name: 'Node Packages',
    description: '发布在 npm 上的 Node 包集合。',
    href: 'https://www.npmjs.com/~wang1212',
  },
  {
    name: 'The Book of Ruby',
    description: 'Ruby 入门书中文翻译。',
    href: 'https://wang1212.github.io/the-book-of-ruby/',
  },
  {
    name: 'V8 中文',
    description: 'V8 官方博客中文翻译。',
    href: 'https://v8.js.cn/',
  },
];
