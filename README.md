# DSH Theme Integration (`dsh-theme-integration`)

中文 | [English](./README.en.md)

[![npm 版本](https://img.shields.io/npm/v/dsh-theme-integration)](https://www.npmjs.com/package/dsh-theme-integration)

为 DeepSeek Harness（DSH）自定义主题、字体和背景，并增强模型选择与历史消息操作。外观设置实时生效。

[安装](#安装) · [更新与迁移](#更新与迁移) · [离线安装](#离线安装) · [模型选择器](#4-命令式模型选择器与推理等级滑块) · [历史消息操作](#5-历史消息编辑与轮次操作)

安装后打开 **设置 → 主题集成**。可以先选一个品牌和背景，在设置页预览中文、西文和代码字体，再按需要启用增强模型选择器与历史消息操作。

## 核心功能

### 1. 品牌外观与独立强调色
- 内置 6 个品牌预设（**DeepSeek 默认**、**Claude**、**ChatGPT**、**Codex**、**Antigravity**、**Cursor**），同步替换侧边栏图标与品牌名、新对话居中大图标与欢迎语及窗口标题栏。
- 支持自由填写**自定义标题**、**新对话欢迎语**，并独立配置**全局强调色**（`--ti-accent`，含「跟随品牌」、6 个精选色及自定义取色器）。

### 2. 差异化中英全局字体与排版微调
- 内置 **9 个离线 SIL OFL 可变字体文件**（8 个西文字体家族：`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Inter`、`Noto Serif`、`JetBrains Mono` 正体与斜体）。
- 提供 **11 个字体选项**（`跟随品牌工具`、`DSH 原生` 及 9 套中英差异化预设：思源黑体 / 等线体 / 华文细黑 / 微软雅黑 / 思源宋体 / 华文中宋 / 华文仿宋 / 华文楷体 / Fira 等宽），附顶部实时中英混排与代码预览卡。
- 支持独立微调**代码块字体**（5 项）、**正文字号（12–20px）**、**正文行高（1.30–2.10）**与**正文字重**。
- 支持上传本地字体文件（`.woff2` / `.ttf` / `.otf`，最大 `35 MB`）或选用本机系统字体（自动通过 Canvas 实测检测本机安装状态，并在存在覆盖时提供一键清除）。完整覆盖界面、侧边栏、弹窗、Markdown 正文与代码块（保留 KaTeX 公式与 SVG 图标）。

### 3. 自定义背景、卡片材质与悬浮层防透字
- 内置 **9 套浅/深色自适应弥散渐变**（极光弥散、暖霞微光、深海青岚、清岚薄雾、星夜靛蓝、暖白宣纸、松烟青绿、晨曦暖金、极夜石墨），同时支持本地图片上传（PNG / JPEG / WebP / GIF / AVIF，最大 `20 MB`）与 `http(s)://` 网络图片链接。
- 支持多选 **4 个生效区域**（主对话区 / 左侧边栏 / 右侧面板 / 设置与卡片），未勾选区域保留 DSH 原生不透明底色；支持独立调节**背景可见度（10%–100%）**、**背景模糊度（0–24px）**、**蒙版色调与浓度（0%–95%）**、**填充方式**以及**卡片不透明度（40%–100%）**和**卡片毛玻璃模糊（0–24px）**。
- 启用背景与卡片透光度时，自动保护 `[popover]`、`.ti-popup-panel`、`.ci-popup-panel` 与原生菜单/列表浮层保持实底不透字。

### 4. 命令式模型选择器与推理等级滑块
- 替换输入框工具栏的模型选择器，提供厂商图标、多行自动换行的厂商快捷筛选胶囊、自动聚焦搜索框、`↑`/`↓`/`Home`/`End`/`Enter`/`Esc` 全键盘导航、推理能力标签与分段式推理等级滑块。
- 支持配置弹窗面板材质（**纯实底** / **柔和毛玻璃**）、是否显示厂商快捷筛选栏、是否显示模型简介副标题，并在设置页提供实时弹窗外观预览；关闭开关即可立即还原 DSH 原生选择器。

### 5. 历史消息编辑与轮次操作
- **原地编辑并重发**：点击历史用户消息下方的编辑图标原地修改内容（中文输入法防误触，`Enter` 保存发送、`Shift+Enter` 换行、`Esc` 取消），基于 DSH 原生会话分支从该轮之前分支并发送新提示词。
- **撤回至输入框**：一键从该轮之前分支并将原提问回填至输入框，便于补充附件或继续修改。
- **重新生成 / 删除此轮**：在已完成回复底部提供「重新生成」与「删除此轮」按钮；原会话始终完整保留在历史记录中，并自动保护正在生成中的对话与含附件消息。
- **自动继承当前模型与推理等级**：分支与新会话会在提交前自动继承源会话当前选中的模型与思考强度（包括发送前刚切换的新模型）。

## 安装

需要 **Node.js 24.9 或更高版本**。

### 通过 npm 安装（推荐）

在 DSH 的 **插件 → 添加插件** 中输入 [`dsh-theme-integration`](https://www.npmjs.com/package/dsh-theme-integration)，安装并启用。启用后打开 **设置 → 主题集成** 或插件详情页即可调整外观，修改实时生效。

如果使用命令行，请按运行环境选择下面的一条命令。

**桌面端**

先启动一次桌面应用以初始化配置。请使用桌面版自带的 `dsh` 命令，可在应用菜单的「管理 dsh 命令…」中安装或修复。执行命令前完全退出应用，完成后重新打开。

```sh
dsh plugin --profile desktop add dsh-theme-integration
```

**Web 端**

```sh
dsh plugin --profile web add dsh-theme-integration
```

### 更新与迁移

在原来的安装环境中运行对应的 `@latest` 命令，即可更新到 npm 最新版。如果之前通过本地 `.tgz` 安装，这条命令也会将安装来源切换到 npm，无需先卸载。确认 DSH 显示新版本且插件可用前，请保留旧安装包。

**桌面端**（先完全退出应用）

```sh
dsh plugin --profile desktop add dsh-theme-integration@latest
```

**Web 端**

```sh
dsh plugin --profile web add dsh-theme-integration@latest
```

### 离线安装

从 [最新 GitHub Release](https://github.com/qinvnb/dsh-theme-integration/releases/latest) 的 **Assets** 下载 `dsh-theme-integration-<version>.tgz`，将文件放到目标机器的固定位置。在 **插件 → 添加插件** 中输入文件的绝对路径，安装后保留该文件。

Web 端也可使用命令行，将示例路径替换为实际文件的绝对路径。

```sh
dsh plugin --profile web add "/absolute/path/to/dsh-theme-integration-<version>.tgz"
```

### 从源码安装

如需从 GitHub 安装源码，请在 Web 端运行 `dsh plugin --profile web add github:qinvnb/dsh-theme-integration`。

## 数据存储与边界

- 上传的自定义背景与本地字体保存在本机 `$DSH_HOME/storages/dsh-theme-integration/`（`backgrounds/` 与 `fonts/`）。字体和背景接口均经 DSH 宿主认证，上传和删除还会校验同源。
- 插件不读写账号凭据、会话内容或模型 API Key，不向外部服务器上报数据（仅当用户主动填写外链背景 URL 时由浏览器加载该图片）。

## 开发与测试

```sh
npm install
npm run check
npm pack
```

变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

## 许可

- 插件源码与图标资产采用 [MIT License](./LICENSE)。
- 内置字体（`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Noto Serif`、`Inter`、`JetBrains Mono`）均遵循 **SIL Open Font License 1.1**（见 [assets/fonts/OFL.txt](./assets/fonts/OFL.txt)）。
