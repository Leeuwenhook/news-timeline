# 新闻剪报时间线

公开站点：https://leeuwenhook.github.io/news-timeline/ 。剪报原稿只保存在 Obsidian vault；仓库的 `content/clips/` 是公开发布副本。

## 添加剪报

1. 在 vault 的 `PROJECT-有明确目标的项目/新闻剪报时间线/剪报/` 复制 `_模板.md`，改名（不要以 `_` 开头）并填写日期、标题、媒体、原文 URL、标签、为什么重要和正文。只同步该目录顶层的 `.md` 文件；以 `_` 开头的文件被忽略。
2. 在本仓库运行 `npm run sync`。该命令会使发布副本与 vault 的剪报一致，删除发布副本中已从 vault 删除的 Markdown；不会修改 vault。
3. 用 `git diff` 检查即将公开的内容，再运行 `git add content/clips && git commit -m "更新剪报" && git push origin HEAD:main`。推送 main 后 GitHub Actions 自动构建并部署。

剪报正文使用 Markdown；Obsidian 双链显示为文字，不会链接到私人笔记。原文必须是 HTTP(S) 链接；提交前请确认剪报内容适合公开。

## 本地预览

安装 Node.js 22 或更新版本，运行 `npm ci`，再运行 `npm run dev` 并打开终端显示的地址。`npm run build` 输出到 `_site/`。可将 `examples/` 的示例临时复制到 `content/clips/` 预览；不要提交示例到发布目录。

## 目录

- `content/clips/`：同步后的公开剪报。
- `examples/`：不参与构建的虚构示例。
- `scripts/sync-from-vault.cjs`：从 vault 同步剪报。
- `src/`：Eleventy 页面、数据读取和样式。
- `.github/workflows/pages.yml`：GitHub Pages 部署。
