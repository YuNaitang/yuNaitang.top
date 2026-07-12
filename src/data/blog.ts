export interface BlogPost {
  title: string;
  url: string;
  date: string;
  description: string;
}

/**
 * 博客精选列表
 *
 * 手动维护最近博文摘要，用于首页展示。
 * 如要自动从 RSS 拉取，运行 node scripts/fetch-blog.mjs
 * 并将输出贴到这个数组。
 */
export const blogPosts: BlogPost[] = [
  {
    title: '提示词工程-01-写给所有人的提示词指南',
    url: 'https://blog.yunaitang.top/posts/yvette/prompt-engineering/01-%E7%A7%91%E6%99%AE%E5%8D%9A%E5%AE%A2-%E5%86%99%E7%BB%99%E6%89%80%E6%9C%89%E4%BA%BA%E7%9A%84%E6%8F%90%E7%A4%BA%E8%AF%8D%E6%8C%87%E5%8D%97/',
    date: '2026-06-08',
    description: '跟AI对话的正确姿势：写给所有人的提示词工程入门指南。不讲黑话，不搞玄学，每个技巧配真实对比。',
  },
  {
    title: '提示词工程-02-提示词工程深度手册',
    url: 'https://blog.yunaitang.top/posts/yvette/prompt-engineering/02-%E6%8A%80%E6%9C%AF%E5%8D%9A%E5%AE%A2-%E6%8F%90%E7%A4%BA%E8%AF%8D%E5%B7%A5%E7%A8%8B%E6%B7%B1%E5%BA%A6%E6%89%8B%E5%86%8C/',
    date: '2026-06-08',
    description: '进阶提示词工程技术：结构化输出、思维链、Few-Shot 策略、自动化评估。',
  },
  {
    title: '提示词工程-03-衍生问题与前沿方向',
    url: 'https://blog.yunaitang.top/posts/yvette/prompt-engineering/03-%E8%A1%8D%E7%94%9F%E9%97%AE%E9%A2%98%E4%B8%8E%E5%89%8D%E6%B2%BF%E6%96%B9%E5%90%91/',
    date: '2026-06-08',
    description: '提示词注入攻击、多轮对话管理、Agent 编排、模型微调对比等前沿话题探讨。',
  },
  {
    title: '鱼鼐棠',
    url: 'https://blog.yunaitang.top/posts/yunaitang/',
    date: '2026-05-21',
    description: '观测报告：关于鱼鼐棠的自我介绍 —— 一个在互联网深海默默观察的底栖类生命。',
  },
];
