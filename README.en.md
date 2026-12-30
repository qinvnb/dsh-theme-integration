# DSH Theme Integration (`dsh-theme-integration`)

[中文](./README.md) | English

[![npm version](https://img.shields.io/npm/v/dsh-theme-integration)](https://www.npmjs.com/package/dsh-theme-integration)

Customize the theme, fonts, and background in DeepSeek Harness (DSH), and add a keyboard-driven model picker and actions for past messages. Appearance settings apply immediately.

[Install](#installation) · [Updates and migration](#updates-and-migration) · [Offline installation](#offline-installation) · [Model picker](#4-command-style-model-picker--reasoning-effort-slider) · [Turn actions](#5-historical-message-editing--turn-actions)

After installing, open **Settings → Theme Integration**. Try a brand preset and background, preview your CJK, Latin, and code fonts, then enable the model picker and turn actions as needed.

## Features

### 1. Brand Identity & Independent Accent Color
- Includes 6 brand presets (**DeepSeek (Default)**, **Claude**, **ChatGPT**, **Codex**, **Antigravity**, **Cursor**) that update the sidebar brand mark/wordmark, empty-chat hero icon and greeting, and window title bar.
- Supports custom titles, custom new-chat greetings, and an independent **global accent color** (`--ti-accent`, with Match Brand, 6 curated presets, and a custom color picker).

### 2. Differentiated CJK + Latin Global Typography
- Ships **9 offline SIL OFL variable font files** (8 Latin families: `Geist`, `Plus Jakarta Sans`, `Outfit`, `Lora`, `Fira Code`, `Inter`, `Noto Serif`, and `JetBrains Mono` regular/italic).
- Offers **11 font style options** (`Match Brand`, `DSH Native`, and 9 presets pairing distinct Latin and CJK typefaces: `Noto Sans SC`, `DengXian`, `STXihei`, `Microsoft YaHei UI`, `Noto Serif SC`, `STZhongsong`, `STFangsong`, `STKaiti` / `LXGW WenKai`, and `Fira Code`), accompanied by a live bilingual and code preview card.
- Fine-tune **code font** (5 options), **body font size (12–20px)**, **line height (1.30–2.10)**, and **font weight** independently.
- Supports uploading local font files (`.woff2` / `.ttf` / `.otf`, up to `35 MB`) or selecting installed system fonts (with Canvas-based local availability detection and a one-click override clear banner). Applies across UI controls, sidebars, dialogs, Markdown prose, and code blocks while preserving KaTeX math and SVG icons.

### 3. Custom Backgrounds, Card Surfaces & Opaque Popover Protection
- Includes **9 light/dark-adaptive ambient gradients** (`Aurora Glow`, `Warm Sunset`, `Deep Ocean`, `Soft Mist`, `Midnight Indigo`, `Warm Paper`, `Misty Sage`, `Golden Dawn`, `Graphite Slate`), plus local image uploads (PNG / JPEG / WebP / GIF / AVIF, up to `20 MB`) and `http(s)://` image URLs.
- Multi-select **4 target regions** (`Main Chat`, `Left Sidebar`, `Right Panel`, `Settings & Cards`); unchecked regions retain native opaque DSH surfaces. Adjust **background visibility (10%–100%)**, **background blur (0–24px)**, **overlay mask tint & opacity (0%–95%)**, **image fit**, **card opacity (40%–100%)**, and **card frosted blur (0–24px)**.
- Keeps floating overlays (`[popover]`, `.ti-popup-panel`, `.ci-popup-panel`, `[role="menu"]`, `[role="listbox"]`) opaque when card translucency is enabled so underlying chat text never bleeds through.

### 4. Command-Style Model Picker & Reasoning Effort Slider
- Replaces the composer model menu with vendor icons, wrapped vendor filter pills, auto-focused search with quick clear, full keyboard navigation (`↑`/`↓`/`Home`/`End`/`Enter`/`Esc`), reasoning badges, and a segmented reasoning effort slider.
- Configurable popup surface (**Solid Opaque** / **Soft Frosted Glass**), vendor pill bar visibility, and model description subtitles, with a live preview in settings. Disabling the toggle immediately restores the native DSH model selector.

### 5. Historical Message Editing & Turn Actions
- **Inline Edit & Resend**: Click Edit under any historical user message to edit inline (IME-safe: `Enter` saves & sends, `Shift+Enter` newline, `Esc` cancels), branching cleanly before that turn via native DSH session fork and resending.
- **Retract to Composer**: Branches before the turn and restores the original prompt into the composer so you can refine it or add attachments.
- **Rerun / Delete Turn**: Adds Rerun Turn and Delete Turn buttons on completed replies while keeping the original session intact in history, with automatic guards for active turns and attachment messages.
- **Model & Reasoning Effort Inheritance**: Automatically carries over the source session's currently selected model and reasoning effort (including switches made right before saving) to the forked or fresh child session before submitting.

## Installation

Requires **Node.js 24.9 or later**.

### Install from npm (recommended)

In DSH, open **Plugins → Add plugin**, enter [`dsh-theme-integration`](https://www.npmjs.com/package/dsh-theme-integration), then install and enable the plugin. Open **Settings → Theme Integration** or the plugin details page to customize the appearance. Changes take effect immediately.

If you prefer the command line, choose the command for your environment.

**Desktop**

Launch the app once to initialize its profile. Use the `dsh` command bundled with Desktop. You can install or repair it from **Manage dsh Command…** in the app menu. Quit the app completely before running the command, then reopen it.

```sh
dsh plugin --profile desktop add dsh-theme-integration
```

**Web**

```sh
dsh plugin --profile web add dsh-theme-integration
```

### Updates and migration

Run the `@latest` command for the profile where you installed the plugin. This updates it to the latest npm release. If you installed a local `.tgz`, the same command switches the plugin to npm without an uninstall. Keep the old file until you verify the new version in DSH’s plugin list.

**Desktop** (quit the app first)

```sh
dsh plugin --profile desktop add dsh-theme-integration@latest
```

**Web**

```sh
dsh plugin --profile web add dsh-theme-integration@latest
```

### Offline installation

Download `dsh-theme-integration-<version>.tgz` from **Assets** on the [latest GitHub release](https://github.com/qinvnb/dsh-theme-integration/releases/latest). Save it in a permanent location on the target machine. Enter its absolute path in **Plugins → Add plugin** and keep the file in place after installation.

For Web, you can also use the CLI. Replace the example path with the absolute path to the downloaded file.

```sh
dsh plugin --profile web add "/absolute/path/to/dsh-theme-integration-<version>.tgz"
```

### Install from source

For a Web installation from GitHub, run `dsh plugin --profile web add github:qinvnb/dsh-theme-integration`.

## Data & Privacy

- Uploaded background images and local font files are stored under `$DSH_HOME/storages/dsh-theme-integration/` (`backgrounds/` and `fonts/`). All font and background endpoints require DSH host authentication. Upload and delete routes also enforce same-origin checks.
- The plugin does not read account credentials, API keys, or conversation content, and makes no outbound network requests unless you configure a remote background image URL.

## Development

```sh
npm install
npm run check
npm pack
```

See [CHANGELOG.md](./CHANGELOG.md) for release history.

## License

- Plugin source code and icons are licensed under the [MIT License](./LICENSE).
- Bundled fonts (`Geist`, `Plus Jakarta Sans`, `Outfit`, `Lora`, `Fira Code`, `Noto Serif`, `Inter`, `JetBrains Mono`) are licensed under the **SIL Open Font License 1.1** (see [assets/fonts/OFL.txt](./assets/fonts/OFL.txt)).
