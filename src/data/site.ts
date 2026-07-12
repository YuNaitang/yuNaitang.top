export interface SocialLink {
  name: string;
  url: string;
}

export interface NavLink {
  name: string;
  url: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  nickname: string;
  email: string;
  tagline: string;
  description: string;
  bio: string[];
  avatar: string;
  serverAddress: string;
  icp: {
    number: string;
    link?: string;
  };
  publicSecurity?: {
    number: string;
    link: string;
    icon: string;
  };
  socialLinks: SocialLink[];
  friendIntro: string[];
  mcServer: {
    name: string;
    address: string;
    type: string;
    version: string;
    protocol: string;
    description: string[];
    website: string;
    commands: string[];
  };
}

export const site: SiteConfig = {
  name: 'YuNaitang',
  nickname: '鱼鼐棠',
  email: 'ynt@yunaitang.top',
  tagline: '大学生 · 计算机爱好者 · MC 服主',
  description: '这里是鼐棠。',
  bio: [
    '你好呀~这里是鱼鼐棠（YuNaitang），一个河南大学生，计算机爱好者。喜欢以编程为手段完成许多有意思的事，也在努力学习中。',
    '同时也是原神玩家、动漫爱好者（萌系可爱治愈向），以及一个 Minecraft 服务器的服主。秉承早期互联网精神，如果你也是友善的人，或许可以成为朋友。',
  ],
  avatar: '/uploads/avatar.png',
  serverAddress: 'mcs.yunaitang.top:35555',
  icp: {
    number: '豫ICP备2026020486号',
    link: 'https://beian.miit.gov.cn/',
  },
  publicSecurity: {
    number: '豫公网安备41072502000240号',
    link: 'https://beian.mps.gov.cn/#/query/webSearch?code=41072502000240',
    icon: '/备案图标.png',
  },
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/YuNaitang' },
    { name: '博客', url: 'https://blog.yunaitang.top' },
    { name: 'QQ 群', url: 'https://qm.qq.com/q/A4PTIzjPVe' },
    { name: 'KOOK', url: 'https://kook.vip/nwatR3' },
  ],
  friendIntro: [
    '这里是我在网络上的朋友们。如果你也想和我交换友情链接，欢迎联系我~',
    '交换要求：你的站点内容健康、合法，能长期稳定访问。先在你的站点加上我的链接（YuNaitang — https://www.yunaitang.top），然后将站点名称和地址发给我（QQ / KOOK 均可），我会在确认后加到列表里。',
  ],
  mcServer: {
    name: '奶糖服',
    address: 'mcs.yunaitang.top:35555',
    type: 'Java 插件服',
    version: '1.20.4',
    protocol: 'Java / Bedrock',
    description: [
      'Minecraft 原版生存服务器，支持 Java 版和基岩版双协议接入。服务器提供宠物管理（MyPets）、经济系统、商城等特色功能，并持续根据玩家反馈调整游戏平衡性。',
      '欢迎各位玩家前来探索，与我们一起在方块世界中冒险。游戏内输入 /help 或 /cd 可随时查看帮助。',
    ],
    website: 'https://mc.yunaitang.top',
    commands: ['/help', '/cd'],
  },
};

export const navLinks: NavLink[] = [
  { name: '首页', url: '/' },
  { name: '关于', url: '/#about' },
  { name: '动态', url: '/updates/' },
  { name: '博客', url: '/#blog' },
  { name: '项目', url: '/#projects' },
  { name: '相册', url: '/#gallery' },
  { name: '服务器', url: '/#servers' },
  { name: '友链', url: '/#friends' },
  { name: '博客站', url: 'https://blog.yunaitang.top', external: true },
];
