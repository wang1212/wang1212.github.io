export interface Product {
  name: string;
  description: string;
  href: string;
  domain: string;
  logo: string;
}

export const products: Product[] = [
  {
    name: 'AntV',
    description: '蚂蚁集团企业级 AI 数据可视化解决方案。',
    href: 'https://antv.antgroup.com/',
    domain: 'antv.antgroup.com',
    logo: '/img/products/antv.png',
  },
  {
    name: 'WeaveFox',
    description: '蚂蚁集团 AI 全栈应用创作平台，用自然语言创造并发布独立应用。',
    href: 'https://www.weavefox.cn/',
    domain: 'www.weavefox.cn',
    logo: '/img/products/weavefox.png',
  },
];
