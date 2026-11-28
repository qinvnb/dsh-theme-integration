# 🎨 DSH Theme Integration (`dsh-theme-integration`)

DeepSeek Harness（DSH）主题与界面增强插件：支持多品牌视觉与强调色联动切换、内置对应工具可变字体、新对话欢迎语自定义、中英文界面自适应与支持键盘导航的 Claude 风格模型选择器。

## 功能

- **品牌标题、图标与强调色联动**：一键将左上角侧边栏与新建对话页品牌替换为 **Claude**、**ChatGPT**、**Codex**、**Antigravity**、**Cursor** 或任意自定义标题，同步窗口标题栏并自动联动专属强调色（`--ti-accent`）。
- **新对话欢迎语替换**：按品牌预设自动替换空白页「探索未至之境」并隐藏「预览版」角标，支持自定义欢迎语及随时一键还原。
- **内置离线字体**：内置 `Noto Serif Variable`、`Inter Variable`、`JetBrains Mono Variable` 字体并通过 DSH `webServer` 异步缓存提供，支持按所选品牌工具自动适配或手动切换。
- **Claude 风格模型选择器**：为下拉列表与触发器补充各家厂商彩色矢量图标（涵盖 Claude、OpenAI、Gemini、DeepSeek、Grok、Kimi、GLM、Qwen、Llama、Mistral、MiniMax、Doubao、Cursor、Antigravity 等），自动清洗路由前缀，支持搜索自动聚焦、`↑`/`↓`/`Enter` 键盘导航、分段式推理等级滑块及中英文界面自适应。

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
- 内置字体（`Noto Serif Variable`、`Inter Variable`、`JetBrains Mono Variable`）遵循 **SIL Open Font License 1.1**（见 [assets/fonts/OFL.txt](./assets/fonts/OFL.txt)）。
