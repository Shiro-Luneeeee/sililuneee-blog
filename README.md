# Sililuneee

Astro 静态博客，GitHub Pages 发布。

## 写文章

1. 复制 `src/content/posts/writing-template.md`，改成自己的文件名，例如 `a-day-in-nanjing.md`。文件名决定文章地址，发布后尽量保持不变。
2. 填写开头的标题、日期、简介和标签，在下方写 Markdown 正文。
3. 写完后设置 `draft: false`。草稿不会进入正式构建、文章列表或 RSS。
4. 图片放到 `public/images/posts/`，正文通过 `![说明](/images/posts/photo.jpg)` 引用。
5. 本地运行 `npm run dev` 预览。运行 `npm run build` 检查后提交并推送到 `master`。

```yaml
---
title: "我的第一篇文章"
date: 2026-12-01
description: "可选简介"
tags: [随笔, 游戏]
draft: false
---
```

## 发布

GitHub 仓库 Settings → Pages → Source 选择 GitHub Actions。推送到 `master` 后，现有 `.github/workflows/deploy.yml` 自动构建和部署。可以在 Actions 查看发布结果。域名在 Pages 设置中配置为 `sililuneee.nexus`。

也可以直接在 GitHub 网页中新增、编辑和提交 `src/content/posts/` 下的 Markdown 文件。无需修改页面代码。

本地命令 `npm run dev` 启动开发服务器，`npm run build` 构建到 `dist/`，`npm run preview` 预览正式构建。RSS 地址为 `/rss.xml`。

## 栏目和独立页面

文章开头可以添加 `section: writing`（文集）或 `section: lab`（实验）。省略时默认归入文集。归档按年份自动生成，主题按文章 `tags` 自动生成。

- 关于编辑 `src/content/pages/about.md`。
- 友链编辑 `src/content/pages/links.md`，用 Markdown 链接添加朋友的网站。
- 相册编辑 `src/content/pages/photos.md`，用 Markdown 图片语法添加照片。
- 图片均放在 `public/images/` 下，在正文中通过 `/images/...` 引用。

首页第一屏显示封面，向下滚动进入导航与文章列表。独立内容页面共享导航。
