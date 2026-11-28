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
    settingsSubtitle: '品牌标识、内置官方字体、新对话欢迎语与 Claude 风格模型选择器增强，无整页滤镜与动画负担。',
    brandHeading: '品牌标题与图标',
    brandGroupAria: '品牌预设',
    customTitleAria: '自定义标题',
    customTitlePlaceholder: '自定义标题（留空则使用当前预设「{title}」）',
    applyTitle: '应用标题',
    customGreetingAria: '新对话欢迎语',
    customGreetingPlaceholder: '新对话欢迎语（留空则使用「{greeting}」）',
    applyGreeting: '应用欢迎语',
    resetDefault: '恢复默认',
    brandNote: '放大替换左上角侧边栏图标与品牌标题、新建对话居中大图标与欢迎语（替换“探索未至之境”），并同步窗口标题栏。',
    fontHeading: '字体风格（内置对应工具字体）',
    fontGroupAria: '字体风格',
    fontSample: 'Aa 探索',
    fontNote: '内置离线 Noto Serif、Inter 与 JetBrains Mono 字体；选「跟随品牌工具」时将按 Claude / ChatGPT / Codex / Antigravity / Cursor 自动匹配对应字体。',
    pickerHeading: '模型选择体验',
    pickerToggleAria: '启用优化模型选择器',
    pickerToggleLabel: '启用 Claude 风格模型选择器（各家品牌图标 + 推理等级滑块）',
    pickerNote: '保持 DSH 原生纯净白 / 深色弹窗背景，支持键盘导航与品牌强调色联动；关闭即可立即恢复原生模型菜单。',
    saveFailed: '保存失败，请刷新配置后重试。',
    titleSaved: '已将标题设为「{value}」。',
    titleCleared: '已恢复预设默认标题。',
    greetingSaved: '已将新对话欢迎语设为「{value}」。',
    greetingCleared: '已恢复预设默认欢迎语。',
    presetSwitched: '已切换为「{label}」，立即生效。',
    resetDone: '已恢复 DeepSeek 原生标题、欢迎语与图标。',
    fontSwitched: '字体风格已切换为「{label}」。',
    pickerEnabled: '已启用 Claude 风格优化模型选择器。',
    pickerDisabled: '已关闭优化模型选择器，已恢复 DSH 原生选择器。',
    defaultGreetingFallback: '探索未至之境',
    presetDeepSeekLabel: 'DeepSeek（默认）',
    fontAutoLabel: '跟随品牌工具',
    fontAutoDesc: '自动匹配所选品牌官方排版（Claude 衬线 + Inter / ChatGPT・Cursor・Antigravity 无衬线 / Codex 代码风）',
    fontClaudeLabel: 'Claude 衬线体',
    fontClaudeDesc: '使用内置 Noto Serif 标题/正文 + Inter 界面 + JetBrains Mono 代码字体',
    fontInterLabel: '现代无衬线 (Inter)',
    fontInterDesc: '全界面与正文使用内置 Inter Variable 无衬线字体，贴近 ChatGPT / Cursor / Antigravity',
    fontMonoLabel: '开发者等宽 (Mono)',
    fontMonoDesc: '使用内置 JetBrains Mono 可变等宽字体统一界面、标题与正文',
    fontDefaultLabel: 'DSH 原生',
    fontDefaultDesc: '保留 DeepSeek Harness 默认系统字体',
    loadingModels: '读取模型…',
    selectModel: '选择模型',
    selectModelAria: '选择模型：{name}',
    searchModelsAria: '搜索模型',
    searchModelsPlaceholder: '搜索模型…',
    modelListAria: '模型列表',
    noMatchingModels: '未找到匹配的模型',
    noAvailableModels: '暂无可用模型',
    effortLabel: '推理等级',
    effortSliderAria: '推理等级滑块',
    effortScaleAria: '推理档位',
    adjustEffortAria: '调整推理等级：{label}',
    modelUnavailable: '当前会话不支持切换模型',
    modelLocked: '当前会话已锁定模型',
    disabledModelAria: '{reason}（当前：{name}）',
    disabledEffortAria: '{reason}（推理等级：{label}）',
  },
  en: {
    sectionTitle: 'Theme Integration',
    settingsSubtitle: 'Brand identity presets, bundled offline webfonts, custom hero greetings, and a Claude-style model picker with zero page-wide filter overhead.',
    brandHeading: 'Brand Title & Icons',
    brandGroupAria: 'Brand presets',
    customTitleAria: 'Custom title',
    customTitlePlaceholder: 'Custom title (blank uses preset "{title}")',
    applyTitle: 'Apply Title',
    customGreetingAria: 'New chat greeting',
    customGreetingPlaceholder: 'New chat greeting (blank uses "{greeting}")',
    applyGreeting: 'Apply Greeting',
    resetDefault: 'Reset Default',
    brandNote: 'Replaces the sidebar brand mark/wordmark, empty-chat hero icon and greeting, and syncs the window title bar.',
    fontHeading: 'Typography (Bundled Offline Fonts)',
    fontGroupAria: 'Font styles',
    fontSample: 'Aa Type',
    fontNote: 'Includes offline Noto Serif, Inter, and JetBrains Mono fonts; "Match Brand" automatically pairs typography with Claude, ChatGPT, Codex, Antigravity, or Cursor.',
    pickerHeading: 'Model Picker',
    pickerToggleAria: 'Enable enhanced model picker',
    pickerToggleLabel: 'Enable Claude-style model picker (vendor icons + reasoning effort slider)',
    pickerNote: 'Uses native DSH light/dark surfaces with keyboard navigation and brand-synced accent colors; turn off anytime to restore the built-in picker.',
    saveFailed: 'Failed to save changes. Please refresh settings and try again.',
    titleSaved: 'Title set to "{value}".',
    titleCleared: 'Restored preset default title.',
    greetingSaved: 'New chat greeting set to "{value}".',
    greetingCleared: 'Restored preset default greeting.',
    presetSwitched: 'Switched to "{label}" immediately.',
    resetDone: 'Restored default DeepSeek branding, greeting, and icon.',
    fontSwitched: 'Font style switched to "{label}".',
    pickerEnabled: 'Enabled the enhanced Claude-style model picker.',
    pickerDisabled: 'Disabled the enhanced model picker; native DSH picker restored.',
    defaultGreetingFallback: 'Explore the Unknown',
    presetDeepSeekLabel: 'DeepSeek (Default)',
    fontAutoLabel: 'Match Brand',
    fontAutoDesc: 'Automatically match typography to the active brand preset',
    fontClaudeLabel: 'Claude Serif',
    fontClaudeDesc: 'Bundled Noto Serif headings/prose + Inter UI + JetBrains Mono code',
    fontInterLabel: 'Modern Sans (Inter)',
    fontInterDesc: 'Bundled Inter Variable sans-serif across UI and prose',
    fontMonoLabel: 'Developer Mono',
    fontMonoDesc: 'Bundled JetBrains Mono variable font across UI, headings, and prose',
    fontDefaultLabel: 'DSH Native',
    fontDefaultDesc: 'Keep the default DeepSeek Harness system typography',
    loadingModels: 'Loading models…',
    selectModel: 'Select model',
    selectModelAria: 'Select model: {name}',
    searchModelsAria: 'Search models',
    searchModelsPlaceholder: 'Search models…',
    modelListAria: 'Model list',
    noMatchingModels: 'No matching models',
    noAvailableModels: 'No models available',
    effortLabel: 'Reasoning effort',
    effortSliderAria: 'Reasoning effort slider',
    effortScaleAria: 'Reasoning effort levels',
    adjustEffortAria: 'Adjust reasoning effort: {label}',
    modelUnavailable: 'Model switching is unavailable in this session',
    modelLocked: 'Model is locked for this session',
    disabledModelAria: '{reason} (current: {name})',
    disabledEffortAria: '{reason} (effort: {label})',
  },
});

export function t(locale, key, params) {
  const dict = MESSAGES[locale] ?? MESSAGES.zh;
  const template = dict[key] ?? MESSAGES.zh[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? ''));
}
