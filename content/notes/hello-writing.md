---
title: "开始在这里写东西"
date: "2026-12-06"
topic: "建站"
tags: ["博客", "写作"]
summary: "打通文章目录与网页后台后的第一篇手稿，记录这套轻量写作流。"
draft: false
---

这篇文章放在 `content/notes/` 目录下，也是这个博客文章系统的第一篇示例。

## 怎么写

1. **在本地直接写**：用 VS Code 或 Obsidian 打开 `content/notes/`，新建或修改 `.md` 文件即可，写完提交到 GitHub 会自动构建上线。
2. **在网页后台写**：访问 `/admin/` 进入 Sveltia CMS。
   - 在本地预览时（`localhost`），可以用浏览器选择本地目录直接读写硬盘上的 Markdown。
   - 部署上线后，用 GitHub 账号登录即可在任意设备的新建/编辑文章，保存后自动提交 commit 触发构建。
3. **文章页快捷编辑**：在站长模式（本地 `localhost`、已在 `/admin/` 登录，或访问链接带 `?admin=1`）下，文章页右上角会出现「编辑此文」入口，也可以直接按 `Shift + E` 跳转编辑。
