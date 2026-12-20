export interface AuthorSocial {
  label: string;
  href: string;
  icon: 'github' | 'x' | 'reddit' | 'xiaohongshu';
}

export const author = {
  name: '不如怀念',
  handle: '@wang1212',
  title: '全栈 Builder',
  bio: '探索 AI-native 工作流、独立开发与一人公司实践。',
  site: 'wang1212.dev',
  picture: '/img/authors/wang1212.jpg',
  url: 'https://github.com/wang1212',
  socials: [
    { label: 'GitHub', href: 'https://github.com/wang1212', icon: 'github' },
    { label: 'X', href: 'https://x.com/wang1212x', icon: 'x' },
    { label: 'Reddit', href: 'https://www.reddit.com/user/Warm_Salt_2251', icon: 'reddit' },
    {
      label: '小红书',
      href: 'https://www.xiaohongshu.com/user/profile/5e4130cb00000000010023fd',
      icon: 'xiaohongshu',
    },
  ] satisfies AuthorSocial[],
};
