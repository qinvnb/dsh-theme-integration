# 🎨 DSH Theme Integration (`dsh-theme-integration`)

DeepSeek Harness（DSH）主题与界面增强插件：提供重构后的四栏主题设置与命令式模型选择器菜单、多品牌视觉与强调色联动、完整全局字体替换，以及内置渐变与本地/网络自定义背景。

## 功能

- **重构菜单体验**：
  - 设置页采用 4 分区标签导航（品牌与欢迎语 / 全局字体 / 自定义背景 / 模型选择器），配有顶部状态摘要、品牌实时预览卡片与现代滑动开关。
  - 模型选择器采用三段式命令面板，支持厂商快捷筛选胶囊、搜索自动聚焦与清空、`↑`/`↓`/`Enter`/`Esc` 全键盘导航、推理能力徽章与分段式推理等级滑块。
- **品牌标题、图标与强调色联动**：一键切换 **Claude**、**ChatGPT**、**Codex**、**Antigravity**、**Cursor** 或自定义标题与新对话欢迎语，同步窗口标题栏与专属强调色（`--ti-accent`）。
- **完整全局字体替换与精细排版**：
  - 内置 9 套离线 SIL OFL 可变字体（`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Inter`、`Noto Serif`、`JetBrains Mono`），提供 10 套中英混排精选方案与顶部实时预览。
  - 支持独立调节**代码块字体**、**正文字号（12–20px）**、**正文行高（1.30–2.10）**与**正文字重**。
  - 支持直接**上传本机字体文件**（`.woff2` / `.ttf` / `.otf`）或一键选用本机已安装中文字体，完整覆盖全界面、侧边栏、弹窗、Markdown 与代码块（保留 KaTeX 公式与 SVG 图标）。
- **自定义背景、可调蒙版与局部生效区域**：
  - 内置 6 套浅/深色自适应弥散渐变背景，同时支持本地图片上传（PNG / JPEG / WebP / GIF / AVIF，最大 20 MB，持久保存于本机 DSH 数据目录）与网络图片链接。
  - 支持**多选生效区域**（主对话区 / 左侧边栏 / 右侧面板 / 卡片与浮层，可一键切换仅主对话区或仅侧边栏）。
  - 支持独立调节**背景蒙版色调**（跟随主题 / 深色暗幕 / 浅色柔雾 / 品牌色调 / 自定义取色）与**蒙版浓度（0–95%）**，以及填充方式、可见度与模糊度。

## 安装

需要 Node.js **24.9 或以上**。

1. 从 [GitHub Releases](https://github.com/qinvnb/dsh-theme-integration/releases/latest) 下载 `dsh-theme-integration-<version>.tgz` 安装包，并在 DSH 插件管理器中填写本机绝对路径安装。
2. 在 DSH 的 **设置 → 主题集成**（英文界面为 **Settings → Theme Integration**）中切换品牌预设、自定义标题/欢迎语、字体风格或模型选择器开关，所有配置均实时生效。

## 开发

```sh
npm install
npm run check
npm pack
```

变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

## 许可

- 插件源码与图标资产采用 **MIT License**（见 [LICENSE](./LICENSE)）。
- 内置字体（`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Noto Serif`、`Inter`、`JetBrains Mono`）均遵循 **SIL Open Font License 1.1**（见 [assets/fonts/OFL.txt](./assets/fonts/OFL.txt)）。
