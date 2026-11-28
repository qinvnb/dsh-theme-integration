import React from 'react';
import { readService } from './service-utils.js';

export function normalizeLocaleTag(raw) {
  const candidate = raw && typeof raw === 'object'
    ? (raw.active ?? raw.locale ?? raw.language ?? raw.value)
    : raw;
  if (typeof candidate !== 'string') return null;
  const tag = candidate.trim().toLowerCase();
  if (!tag) return null;
  if (tag.startsWith('zh')) return 'zh';
  if (tag.startsWith('en')) return 'en';
  return null;
}

export function resolveUiLocale(ctx, docOverride) {
  const localeSvc = readService(ctx, 'locale');
  const fromService =
    normalizeLocaleTag(localeSvc?.getSnapshot?.()) ??
    normalizeLocaleTag(localeSvc?.active) ??
    normalizeLocaleTag(localeSvc?.current?.getSnapshot?.()) ??
    normalizeLocaleTag(localeSvc?.current?.value) ??
    normalizeLocaleTag(localeSvc?.locale) ??
    normalizeLocaleTag(localeSvc?.language);
  if (fromService) return fromService;

  const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
  const fromDoc = normalizeLocaleTag(doc?.documentElement?.lang);
  if (fromDoc) return fromDoc;

  const fromNav = normalizeLocaleTag(typeof navigator !== 'undefined' ? navigator.language : '');
  return fromNav ?? 'zh';
}

export function useUiLocale(ctx) {
  return React.useSyncExternalStore(
    listener => {
      const cleanups = [];
      const localeSvc = readService(ctx, 'locale');
      if (typeof localeSvc?.subscribe === 'function') {
        cleanups.push(localeSvc.subscribe(listener));
      } else if (typeof localeSvc?.current?.subscribe === 'function') {
        cleanups.push(localeSvc.current.subscribe(listener));
      }
      const root = typeof document !== 'undefined' ? document.documentElement : null;
      if (root && typeof MutationObserver === 'function') {
        const observer = new MutationObserver(() => listener());
        observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
        cleanups.push(() => observer.disconnect());
      }
      return () => {
        for (const fn of cleanups) fn?.();
      };
    },
    () => resolveUiLocale(ctx),
    () => resolveUiLocale(ctx),
  );
}

const MESSAGES = Object.freeze({
  zh: {
    sectionTitle: '主题集成',
    settingsSubtitle: '品牌标识、全局字体替换、自定义背景与模型选择器，所有更改均实时生效。',
    tabBrand: '品牌与欢迎语',
    tabFont: '全局字体',
    tabBackground: '自定义背景',
    tabPicker: '模型选择器',
    tabsAria: '主题设置分区',
    resetAll: '恢复全部默认',
    resetAllDone: '已恢复全部主题、字体、背景与模型选择器默认设置。',
    brandHeading: '品牌预设',
    brandGroupAria: '品牌预设',
    brandPreviewLabel: '实时预览',
    customTitleLabel: '自定义标题',
    customTitleAria: '自定义标题',
    customTitlePlaceholder: '留空则使用当前预设「{title}」',
    applyTitle: '应用标题',
    customGreetingLabel: '新对话欢迎语',
    customGreetingAria: '新对话欢迎语',
    customGreetingPlaceholder: '留空则使用「{greeting}」',
    applyGreeting: '应用欢迎语',
    resetDefault: '恢复默认品牌',
    brandNote: '同步替换左上角侧边栏图标与品牌名、新建对话页居中大图标与欢迎语，并同步更新窗口标题栏与专属强调色。',
    fontHeading: '全局字体方案',
    fontGroupAria: '字体风格',
    fontSample: 'Aa 探索代码 123',
    customFontLabel: '自定义系统字体（可选）',
    customFontAria: '自定义系统字体',
    customFontPlaceholder: '输入本机已安装字体，如 LXGW WenKai, PingFang SC, Microsoft YaHei UI',
    applyFont: '应用字体',
    clearFont: '清除',
    fontCustomSaved: '已应用自定义字体「{value}」，全界面已立即替换。',
    fontCustomCleared: '已清除自定义字体名称。',
    fontNote: '开启后将完整覆盖 DSH 全部界面控件、侧边栏、弹窗、对话正文与代码块字体（保留公式与 SVG 图标）；切回「DSH 原生」并清空自定义字体即可完全还原。',
    bgHeading: '背景来源',
    bgModeNone: '关闭背景',
    bgModePreset: '内置渐变',
    bgModeImage: '本地图片',
    bgModeUrl: '图片链接',
    bgModeAria: '背景模式',
    bgPresetsHeading: '精选弥散背景',
    bgPresetsAria: '内置背景预设',
    bgUploadTitle: '点击选择或拖入背景图片',
    bgUploadHint: '支持 PNG / JPEG / WebP / GIF / AVIF，最大 20 MB，自动保存到本机 DSH 数据目录',
    bgUploadButton: '选择本地图片',
    bgUploading: '正在上传图片…',
    bgUploadDone: '已导入并启用自定义背景图片。',
    bgUploadFailed: '图片上传失败：{reason}',
    bgClearImage: '移除图片',
    bgUrlLabel: '背景图片链接',
    bgUrlAria: '背景图片链接',
    bgUrlPlaceholder: '输入 https:// 开头的图片直链',
    bgApplyUrl: '应用链接',
    bgUrlInvalid: '请输入有效的 http:// 或 https:// 图片链接。',
    bgUrlSaved: '已应用网络背景图片。',
    bgStyleHeading: '显示效果调节',
    bgFitLabel: '填充方式',
    bgFitCover: '铺满裁切',
    bgFitContain: '完整显示',
    bgFitTile: '平铺',
    bgOpacityLabel: '背景强度（透出度）',
    bgBlurLabel: '背景模糊度',
    bgModeSaved: '背景设置已更新。',
    bgNote: '开启背景后会自动将主画布与侧边栏调整为柔和半透明层，同时保持卡片、输入框与弹窗文字清晰可读。',
    pickerHeading: 'Claude 风格模型选择器',
    pickerToggleAria: '启用优化模型选择器',
    pickerToggleLabel: '启用增强型模型选择器',
    pickerToggleDesc: '在输入框工具栏提供带厂商图标、快捷筛选胶囊、搜索与推理等级滑块的命令式下拉菜单。',
    pickerShortcutsHeading: '支持特性与快捷键',
    pickerFeature1: '支持按厂商胶囊一键筛选与关键字实时搜索',
    pickerFeature2: '打开自动聚焦搜索框，支持 ↑ / ↓ / Enter / Esc 全键盘操作',
    pickerFeature3: '强调色与当前所选品牌自动联动，子代理会话自动禁用并提示',
    pickerNote: '关闭后立即恢复 DSH 原生模型选择器，无需重启。',
    saveFailed: '保存失败，请刷新配置后重试。',
    titleSaved: '已将标题设为「{value}」。',
    titleCleared: '已恢复预设默认标题。',
    greetingSaved: '已将新对话欢迎语设为「{value}」。',
    greetingCleared: '已恢复预设默认欢迎语。',
    presetSwitched: '已切换为「{label}」，立即生效。',
    resetDone: '已恢复 DeepSeek 原生标题、欢迎语与图标。',
    fontSwitched: '全局字体已切换为「{label}」。',
    pickerEnabled: '已启用增强型模型选择器。',
    pickerDisabled: '已关闭增强型模型选择器，已恢复 DSH 原生选择器。',
    defaultGreetingFallback: '探索未至之境',
    presetDeepSeekLabel: 'DeepSeek（默认）',
    fontAutoLabel: '跟随品牌工具',
    fontAutoDesc: '自动匹配所选品牌官方排版（Claude 衬线 + Inter / ChatGPT・Cursor・Antigravity 无衬线 / Codex 代码风）',
    fontClaudeLabel: 'Claude 衬线体',
    fontClaudeDesc: '内置 Noto Serif 标题/正文 + Inter 全界面 + JetBrains Mono 代码块',
    fontInterLabel: '现代无衬线 (Inter)',
    fontInterDesc: '全界面与正文使用内置 Inter Variable，代码块使用 JetBrains Mono',
    fontMonoLabel: '开发者等宽 (Mono)',
    fontMonoDesc: '全界面、标题、正文与代码块统一使用内置 JetBrains Mono 可变等宽字体',
    fontDefaultLabel: 'DSH 原生',
    fontDefaultDesc: '保留 DeepSeek Harness 默认系统字体',
    loadingModels: '读取模型…',
    selectModel: '选择模型',
    selectModelAria: '选择模型：{name}',
    searchModelsAria: '搜索模型',
    searchModelsPlaceholder: '搜索模型或厂商…',
    clearSearchAria: '清空搜索',
    allVendors: '全部',
    vendorFilterAria: '按厂商筛选',
    modelListAria: '模型列表',
    noMatchingModels: '未找到匹配的模型',
    noAvailableModels: '暂无可用模型',
    pickerFooterHint: '↑↓ 选择 · Enter 确认 · Esc 关闭',
    pickerCount: '{count} 个模型',
    reasoningTag: '推理',
    effortLabel: '推理等级',
    effortSliderAria: '推理等级滑块',
    effortScaleAria: '推理档位',
    adjustEffortAria: '调整推理等级：{label}',
    modelUnavailable: '当前会话不支持切换模型',
    modelLocked: '当前会话已锁定模型',
    disabledModelAria: '{reason}（当前：{name}）',
    disabledEffortAria: '{reason}（推理等级：{label}）',
    statusBgOff: '无背景',
    statusBgOn: '已开启背景',
  },
  en: {
    sectionTitle: 'Theme Integration',
    settingsSubtitle: 'Brand identity, complete global font replacement, custom backgrounds, and an enhanced model picker — all applied live.',
    tabBrand: 'Brand & Greeting',
    tabFont: 'Global Fonts',
    tabBackground: 'Background',
    tabPicker: 'Model Picker',
    tabsAria: 'Theme settings sections',
    resetAll: 'Reset All',
    resetAllDone: 'Restored all brand, font, background, and model picker defaults.',
    brandHeading: 'Brand Presets',
    brandGroupAria: 'Brand presets',
    brandPreviewLabel: 'Live Preview',
    customTitleLabel: 'Custom Title',
    customTitleAria: 'Custom title',
    customTitlePlaceholder: 'Blank uses preset "{title}"',
    applyTitle: 'Apply Title',
    customGreetingLabel: 'New Chat Greeting',
    customGreetingAria: 'New chat greeting',
    customGreetingPlaceholder: 'Blank uses "{greeting}"',
    applyGreeting: 'Apply Greeting',
    resetDefault: 'Reset Brand',
    brandNote: 'Replaces the sidebar brand mark/wordmark, empty-chat hero icon and greeting, window title bar, and active brand accent.',
    fontHeading: 'Global Typography',
    fontGroupAria: 'Font styles',
    fontSample: 'Aa Code 123',
    customFontLabel: 'Custom System Font (Optional)',
    customFontAria: 'Custom system font',
    customFontPlaceholder: 'Installed font name, e.g. LXGW WenKai, SF Pro Text, Segoe UI',
    applyFont: 'Apply Font',
    clearFont: 'Clear',
    fontCustomSaved: 'Applied custom font "{value}" across the entire UI.',
    fontCustomCleared: 'Cleared custom font family.',
    fontNote: 'Replaces fonts across all DSH UI controls, sidebars, dialogs, chat prose, headings, and code blocks (while preserving math & SVG icons). Choose "DSH Native" with no custom font to revert.',
    bgHeading: 'Background Source',
    bgModeNone: 'Off',
    bgModePreset: 'Gradients',
    bgModeImage: 'Local Image',
    bgModeUrl: 'Image URL',
    bgModeAria: 'Background mode',
    bgPresetsHeading: 'Curated Ambient Backgrounds',
    bgPresetsAria: 'Built-in background presets',
    bgUploadTitle: 'Click or drop a background image here',
    bgUploadHint: 'Supports PNG / JPEG / WebP / GIF / AVIF up to 20 MB, saved locally in DSH storage',
    bgUploadButton: 'Choose Image',
    bgUploading: 'Uploading image…',
    bgUploadDone: 'Imported and enabled custom background image.',
    bgUploadFailed: 'Upload failed: {reason}',
    bgClearImage: 'Remove Image',
    bgUrlLabel: 'Background Image URL',
    bgUrlAria: 'Background image URL',
    bgUrlPlaceholder: 'Enter an https:// image URL',
    bgApplyUrl: 'Apply URL',
    bgUrlInvalid: 'Please enter a valid http:// or https:// image URL.',
    bgUrlSaved: 'Applied remote background image.',
    bgStyleHeading: 'Appearance Controls',
    bgFitLabel: 'Image Fit',
    bgFitCover: 'Cover',
    bgFitContain: 'Contain',
    bgFitTile: 'Tile',
    bgOpacityLabel: 'Background Intensity',
    bgBlurLabel: 'Background Blur',
    bgModeSaved: 'Background settings updated.',
    bgNote: 'Makes the main canvas and sidebar softly translucent while keeping cards, dialogs, and text crisp and readable.',
    pickerHeading: 'Claude-Style Model Picker',
    pickerToggleAria: 'Enable enhanced model picker',
    pickerToggleLabel: 'Enable Enhanced Model Picker',
    pickerToggleDesc: 'Replaces the composer model menu with vendor icons, quick filter pills, search, and a segmented reasoning effort slider.',
    pickerShortcutsHeading: 'Features & Shortcuts',
    pickerFeature1: 'Quick vendor filter pills and instant search with clear button',
    pickerFeature2: 'Auto-focus search with full ↑ / ↓ / Enter / Esc keyboard navigation',
    pickerFeature3: 'Syncs accent colors with the active brand and disables cleanly on locked sessions',
    pickerNote: 'Turn off anytime to immediately restore the built-in DSH model picker.',
    saveFailed: 'Failed to save changes. Please refresh settings and try again.',
    titleSaved: 'Title set to "{value}".',
    titleCleared: 'Restored preset default title.',
    greetingSaved: 'New chat greeting set to "{value}".',
    greetingCleared: 'Restored preset default greeting.',
    presetSwitched: 'Switched to "{label}" immediately.',
    resetDone: 'Restored default DeepSeek branding, greeting, and icon.',
    fontSwitched: 'Global font switched to "{label}".',
    pickerEnabled: 'Enabled the enhanced model picker.',
    pickerDisabled: 'Disabled the enhanced model picker; native DSH picker restored.',
    defaultGreetingFallback: 'Explore the Unknown',
    presetDeepSeekLabel: 'DeepSeek (Default)',
    fontAutoLabel: 'Match Brand',
    fontAutoDesc: 'Automatically match typography to the active brand preset',
    fontClaudeLabel: 'Claude Serif',
    fontClaudeDesc: 'Bundled Noto Serif headings/prose + Inter UI + JetBrains Mono code',
    fontInterLabel: 'Modern Sans (Inter)',
    fontInterDesc: 'Bundled Inter Variable across UI & prose + JetBrains Mono code',
    fontMonoLabel: 'Developer Mono',
    fontMonoDesc: 'Bundled JetBrains Mono variable font across UI, headings, prose, and code',
    fontDefaultLabel: 'DSH Native',
    fontDefaultDesc: 'Keep the default DeepSeek Harness system typography',
    loadingModels: 'Loading models…',
    selectModel: 'Select model',
    selectModelAria: 'Select model: {name}',
    searchModelsAria: 'Search models',
    searchModelsPlaceholder: 'Search models or providers…',
    clearSearchAria: 'Clear search',
    allVendors: 'All',
    vendorFilterAria: 'Filter by vendor',
    modelListAria: 'Model list',
    noMatchingModels: 'No matching models',
    noAvailableModels: 'No models available',
    pickerFooterHint: '↑↓ Navigate · Enter Select · Esc Close',
    pickerCount: '{count} models',
    reasoningTag: 'Reason',
    effortLabel: 'Reasoning effort',
    effortSliderAria: 'Reasoning effort slider',
    effortScaleAria: 'Reasoning effort levels',
    adjustEffortAria: 'Adjust reasoning effort: {label}',
    modelUnavailable: 'Model switching is unavailable in this session',
    modelLocked: 'Model is locked for this session',
    disabledModelAria: '{reason} (current: {name})',
    disabledEffortAria: '{reason} (effort: {label})',
    statusBgOff: 'No background',
    statusBgOn: 'Background on',
  },
});

export function t(locale, key, params) {
  const dict = MESSAGES[locale] ?? MESSAGES.zh;
  const template = dict[key] ?? MESSAGES.zh[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? ''));
}
