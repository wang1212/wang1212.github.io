export interface Product {
  name: string;
  description: string;
  href: string;
}

export const products: Product[] = [
  {
    name: 'AntV',
    description: '蚂蚁集团开源的数据可视化解决方案。',
    href: 'https://antv.antgroup.com/',
  },
  {
    name: 'WeaveFox',
    description: '蚂蚁集团 AI 前端智能研发平台，支持设计图与自然语言生成应用。',
    href: 'https://www.weavefox.cn/',
  },
];
