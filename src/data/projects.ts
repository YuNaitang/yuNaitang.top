export interface Project {
  name: string;
  description: string;
  url?: string;
  github?: string;
  tags: string[];
  status: 'active' | 'archived';
}

export const projects: Project[] = [
  {
    name: 'yuNaitang.top',
    description: '个人主页站点，从 PHP 迁移到 Astro 静态构建，采用 Catppuccin Mocha 深色主题。',
    url: 'https://www.yunaitang.top',
    github: 'https://github.com/YuNaitang',
    tags: ['Astro', 'TypeScript', 'Catppuccin'],
    status: 'active',
  },
  {
    name: '奶糖服',
    description: 'Minecraft 原版生存插件服，Java + Bedrock 双协议，版本 1.20.4，支持宠物管理、经济系统、特色商城等功能。',
    url: 'https://mc.yunaitang.top',
    tags: ['Minecraft', 'Java', 'Bedrock', '1.20.4'],
    status: 'active',
  },
  {
    name: '深海观测站',
    description: '个人博客，记录技术探索、ACGN 兴趣与日常随想。基于 Astro Firefly 主题。',
    url: 'https://blog.yunaitang.top',
    tags: ['Astro', 'Blog', 'Firefly'],
    status: 'active',
  },
];
