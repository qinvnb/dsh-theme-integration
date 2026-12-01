# 🎨 DSH Theme Integration (`dsh-theme-integration`)

DeepSeek Harness（DSH）主题与界面增强插件：提供重构后的四栏主题设置与命令式模型选择器菜单、多品牌视觉与强调色联动、完整全局字体替换，以及内置渐变与本地/网络自定义背景。

## 功能

- **重构菜单体验**：
  - 设置页采用 4 分区标签导航（品牌与强调色 / 全局字体 / 自定义背景 / 模型选择器），配有顶部状态摘要、品牌/字体/背景/弹窗实时预览、自定义高亮滑块、吸顶反馈提示与重置二次确认。
  - 模型选择器采用三段式命令面板，支持厂商快捷筛选胶囊、搜索自动聚焦与清空、`↑`/`↓`/`Enter`/`Esc` 全键盘导航、推理能力徽章、分段式推理等级滑块，以及纯实底 / 柔和毛玻璃材质和简介显示自定义。
- **品牌标题、图标与独立强调色**：一键切换 **Claude**、**ChatGPT**、**Codex**、**Antigravity**、**Cursor**，或自由自定义标题、新对话欢迎语与全局强调色（`--ti-accent`）。
- **差异化全局中英字体替换与精细排版**：
  - 内置 9 套离线 SIL OFL 可变西文字体（`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Inter`、`Noto Serif`、`JetBrains Mono`），搭配 11 套辨识度清晰的中文字体方案（思源黑体 / 等线 / 华文细黑 / 微软雅黑 / 思源宋体 / 华文中宋 / 华文仿宋 / 华文楷体 / Fira 等宽）与顶部实时预览。
  - 支持独立调节**代码块字体**、**正文字号（12–20px）**、**正文行高（1.30–2.10）**与**正文字重**。
  - 支持直接**上传本机字体文件**（`.woff2` / `.ttf` / `.otf`）或一键选用本机已安装中文字体（自动检测安装状态），并在存在覆盖时提供一键清除。
- **自定义背景、卡片材质与悬浮弹窗防透字**：
  - 内置 9 套浅/深色自适应弥散渐变背景（极光弥散、暖霞微光、深海青岚、清岚薄雾、星夜靛蓝、暖白宣纸、松烟青绿、晨曦暖金、极夜石墨），同时支持本地图片上传与网络图片链接。
  - 支持**多选生效区域**（主对话区 / 左侧边栏 / 右侧面板 / 设置与卡片）以及**卡片不透明度（40–100%）**与**卡片毛玻璃模糊（0–24px）**调节，同时自动保持所有弹出菜单与滑块面板清晰不透字。
  - 支持独立调节**背景蒙版色调**（跟随主题 / 深色暗幕 / 浅色柔雾 / 强调色调 / 自定义取色）与**蒙版浓度（0–95%）**，以及填充方式、可见度与模糊度。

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
