# Changelog

## 0.2.0

### Highlights
- **Full zh/en UI Localization**: Settings panel, model picker, reasoning effort labels, and greeting previews now follow the active DSH UI language automatically.
- **Keyboard-Navigable Model Picker**: Auto-focuses the search box on open, supports `ArrowUp` / `ArrowDown` / `Home` / `End` / `Enter` selection, resets search state on close, and uses standard `combobox` / `listbox` / `option` ARIA roles.
- **Brand-Synced Accent Colors**: Introduces `--ti-accent` per brand preset (Claude, ChatGPT, Codex, Antigravity, Cursor) so picker checkmarks, reasoning effort highlights, focus rings, and settings controls match the chosen brand.
- **Expanded Vendor Icons & Name Formatting**: Adds vector brand icons and detection for **Llama (Meta)**, **Mistral**, **MiniMax**, and **Doubao / Seed**, plus automatic cleanup of router/aggregator `vendor/model` prefixes.

### Fixes & Engineering
- **Standalone Build & Test**: Removed hardcoded cross-repo relative imports from `scripts/build.mjs` and `theme-integration.test.mjs`, and added `prepack` so `npm pack` always ships an up-to-date client bundle.
- **Upward Popup Repositioning**: Observes popup panel size changes via `ResizeObserver` so filtering models keeps upward popups anchored cleanly above the trigger button.
- **Disabled Trigger Handling**: Disables model and effort popup triggers directly when a session cannot switch or has locked its model, and prevents duplicate selections when clicking the active reasoning effort step.
- **Draft Preservation**: Settings title/greeting drafts are preserved if a configuration save fails instead of being cleared.
- **Trailing Window Title Replacement**: Replaces only the last matching brand suffix in `document.title` so session titles containing brand names are never corrupted.
- **Cached Async Font Serving**: Removed unused `Anthropic*.ttf` allowlist entries and switched host font delivery to async `stat`/`readFile` with in-memory caching and `X-Content-Type-Options: nosniff`.
- **Singleton Style Management & Cleanup**: Replaced duplicate inline `<style>` tags with a reference-counted `<head>` style manager, narrowed `:has()` selectors, skipped global overrides in default mode, and unified all CSS classes under the `ti-` prefix.

## 0.1.0

- Initial release with brand presets (Claude, ChatGPT, Codex, Antigravity, Cursor), custom title & hero greetings, bundled offline variable fonts, and Claude-style model picker.
