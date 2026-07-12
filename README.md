# YuNaitang Homepage

[鱼鼐棠](https://www.yunaitang.top) 的个人主页站点。基于 Astro 构建的静态站点，部署展示个人简介、博客精选、Minecraft 服务器信息、项目作品集、相册画廊及友情链接。

## 特性

- **静态生成** — Astro SSG，构建产物为纯静态 HTML/CSS/JS，加载快速，部署简单
- **深色主题** — Catppuccin Mocha 配色，统一且舒适的暗色视觉体验
- **响应式布局** — 适配桌面端到移动端的各种屏幕尺寸
- **相册画廊** — 无限滚动画廊 + Lightbox 图片预览，支持 WebP 格式
- **MDX 内容管理** — 动态更新通过 Astro Content Collections 管理，Markdown/MDX 编写
- **SEO 优化** — Open Graph / Twitter Card 标签、自动生成 Sitemap
- **友链表单** — 集成 Web3Forms，访客可通过表单提交友链申请
- **性能与无障碍** — 焦点管理、Skip-link、ARIA 属性、CSP 安全策略

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | [Astro](https://astro.build) 7.x |
| 语言 | TypeScript, JavaScript, CSS |
| 样式 | 原生 CSS + Catppuccin Mocha 设计系统 |
| 图标 | astro-icon |
| 内容 | Astro Content Collections (.md / .mdx) |
| 图片处理 | sharp (构建时缩略图生成) |
| 测试 | Vitest |
| 包管理 | pnpm |
| CI/CD | GitHub Actions |

## 快速开始

### 前置要求

- Node.js >= 22
- pnpm

### 安装

```bash
git clone https://github.com/YuNaitang/yunaitang-homepage.git
cd yunaitang-homepage
pnpm install
```

### 配置环境变量

复制 `.env.example` 为 `.env` 并填充真实值：

```bash
cp .env.example .env
```

| 变量 | 说明 |
|------|------|
| `PUBLIC_WEB3FORMS_KEY` | Web3Forms 表单提交 API Key |

### 本地开发

```bash
pnpm dev
```

启动后访问 `http://localhost:4321`。

### 构建

```bash
pnpm build
```

产出在 `dist/` 目录。

### 预览构建结果

```bash
pnpm preview
```

### 运行测试

```bash
pnpm test
```

## 项目结构

```
yunaitang-homepage/
  public/                    # 静态资源（构建时会复制到 dist）
    uploads/                 # 上传文件
      avatar.png             # 个人头像
      gallery/               # 相册图片
        raw/                 # 原始图片（源文件）
        full/                # WebP 全尺寸
        thumbs/              # 缩略图 (png + webp)
    _headers                 # Cloudflare Pages 安全头
    _redirects               # 重定向规则
    favicon.png              # 网站图标
  src/
    components/              # UI 组件 (Astro)
      Hero.astro             # 首屏大标题
      About.astro            # 关于我
      Navbar.astro           # 导航栏
      Blog.astro             # 博客精选
      Projects.astro         # 项目展示
      Gallery.astro          # 相册画廊 + Lightbox
      Servers.astro          # MC 服务器信息
      Friends.astro          # 友情链接
      FriendApply.astro      # 友链申请表单
      Updates.astro          # 动态列表 (首页)
      Footer.astro           # 页脚
    content/
      updates/               # 动态内容 (Markdown/MDX)
    data/
      site.ts                # 站点全局配置
      blog.ts                # 博客数据
      projects.ts            # 项目数据
      gallery.ts             # 相册 (含缩略图生成逻辑)
      friends.json           # 友链列表
      updates.ts             # 动态获取逻辑 (共享)
      gallery.test.ts        # 相册工具函数测试
    layouts/
      BaseLayout.astro       # 基础 HTML 布局 (SEO meta, 字体, 分析)
    pages/
      index.astro            # 首页
      updates/index.astro    # 动态详情页
      404.astro              # 404 页面
    styles/
      global.css             # 全局样式 (Catppuccin 变量, 布局, 组件样式)
  scripts/
    fetch-friend-avatars.mjs # 友链头像抓取脚本
  .github/workflows/
    build.yml                # CI 构建配置
```

## 脚本

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm preview` | 本地预览构建结果 |
| `pnpm test` | 运行测试 |
| `pnpm avatars` | 拉取友链接头像缓存 |

## 自定义配置

站点基本信息在 `src/data/site.ts` 中管理，包括：

- 站点名称、昵称、简介
- 社交链接
- 服务器地址
- 备案信息
- 导航菜单
- MC 服务器信息

博客精选在 `src/data/blog.ts`，项目展示在 `src/data/projects.ts`。

## 部署

### GitHub Actions (推荐)

推送至 `main` 分支后，`.github/workflows/build.yml` 自动执行构建。可根据实际部署平台取消注释对应步骤：

- Cloudflare Pages
- VPS (rsync/ssh)
- 其他静态托管

### 环境变量 (CI)

在 GitHub 仓库 Settings > Secrets and variables > Actions 中添加：

- `PUBLIC_WEB3FORMS_KEY`

### 手动部署

```bash
pnpm build
# 将 dist/ 目录上传至你的静态托管服务
```

## 许可

MIT License

---

Built with [Astro](https://astro.build)
