# 禾玉米（Gordon）的个人主页与项目展厅

基于 **Astro** 构建的四层解耦个人网站骨架：**内容与布局分离、默认深色极客风、前端视觉组件可热插拔**。

---

## 本地运行（Windows PowerShell 注意）

> 如果系统 PowerShell 禁止运行 `.ps1` 脚本，请使用 `npm.cmd` 替代 `npm`：

```powershell
# 启动本地开发预览
npm.cmd run dev

# 构建静态站点（输出至 dist/）
npm.cmd run build
```

---

## 四层解耦结构

| 层级 | 目录 | 职责与修改成本 |
| :--- | :--- | :--- |
| **1. 内容资产层** | `content/` | 个人名片（`content/profile.json`）、项目 Markdown（`content/projects/*.md`）、未来笔记（`content/notes/`）。**永久资产，换前端框架也不需要重写。** |
| **2. 数据适配层** | `src/content.config.ts`<br>`src/lib/` | 定义数据结构与读取接口（`getProfile` / `getProjects` / `getLiveTelemetry`）。以后接入腾讯云函数或 GitHub API 只改这里。 |
| **3. 可替换模板层** | `src/themes/antfu/` | 当前启用对齐 `antfu.me` 克制气质的纯黑零圆角模板。 |
| **4. 视觉插槽与图表** | `src/widgets/`<br>`content/diagrams/` | `D2DiagramSlot`（由 `@terrastruct/d2` 编译 `.d2` 生成无损 SVG）、`HeroAmbientSlot`、`LiveTelemetrySlot`。 |

---

## 常见扩展方式

1. **更新个人名片与链接**：直接编辑 `content/profile.json`（替换 GitHub / Email 占位链接）。
2. **新增或更新项目**：在 `content/projects/` 新建或编辑 `.md` 文件，改一下 `status`（`stable` / `active` / `planning`）即可。
3. **接入腾讯云函数数据中心**：在 `src/lib/content.ts` 的 `getLiveTelemetry()` 里请求你的云函数接口，主页会自动激活 `LiveTelemetrySlot` 状态条。
4. **写文章与网页后台**：`content/notes/` 已接入 `/notes` 与 `/notes/<id>`；访问 `/admin/` 可通过 Sveltia CMS 在本地或 GitHub 在线编辑文章。
5. **部署到 Cloudflare Pages（免备案）**：关联 GitHub 仓库，构建命令填 `npm run build`，输出目录填 `dist`，仓库已带 `.node-version`（`24`）。
