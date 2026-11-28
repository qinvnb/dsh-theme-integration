const EFFORT_LABELS_ZH = {
  off: '关闭',
  none: '关闭',
  false: '关闭',
  true: '开启',
  on: '开启',
  minimal: '极低',
  min: '极低',
  low: '低',
  medium: '中',
  med: '中',
  high: '高',
  xhigh: '极高',
  very_high: '极高',
  max: '极高',
};

const EFFORT_LABELS_EN = {
  off: 'Off',
  none: 'Off',
  false: 'Off',
  true: 'On',
  on: 'On',
  minimal: 'Minimal',
  min: 'Minimal',
  low: 'Low',
  medium: 'Medium',
  med: 'Medium',
  high: 'High',
  xhigh: 'Max',
  very_high: 'Max',
  max: 'Max',
};

const BINARY_EFFORT_IDS = new Set(['false', 'true', 'off', 'on', 'none']);

export const BRAND_COLORS = {
  claude: '#d97757',
  openai: 'currentColor',
  gemini: '#3186ff',
  grok: 'currentColor',
  deepseek: '#4d6bfe',
  kimi: '#1783ff',
  glm: 'currentColor',
  qwen: '#6336e7',
  llama: '#0668e1',
  mistral: '#fa520f',
  minimax: '#e11d48',
  doubao: '#2563eb',
  cursor: 'currentColor',
  antigravity: '#4285f4',
  generic: 'currentColor',
};

const SERIF_FONT_STACK = '"DSH Theme Noto Serif","Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",Georgia,serif';
const LORA_SERIF_STACK = '"DSH Theme Lora","Noto Serif SC","Source Han Serif SC","Songti SC","STSong",Georgia,serif';
const KAITI_FONT_STACK = '"DSH Theme Lora","LXGW WenKai","LXGW WenKai Screen","STKaiti","KaiTi","Kaiti SC","BiauKai",Georgia,serif';
const GEIST_SANS_STACK = '"DSH Theme Geist","Noto Sans SC","Source Han Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const JAKARTA_SANS_STACK = '"DSH Theme Plus Jakarta Sans","Noto Sans SC","DengXian","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const OUTFIT_SANS_STACK = '"DSH Theme Outfit","STXihei","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const SANS_FONT_STACK = '"DSH Theme Inter","Noto Sans SC","Source Han Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const OPENAI_SANS_STACK = '"OpenAI Sans","Söhne","DSH Theme Plus Jakarta Sans","DSH Theme Inter","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const GOOGLE_SANS_STACK = '"Google Sans","Product Sans","DSH Theme Outfit","DSH Theme Inter","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const CURSOR_SANS_STACK = '"DSH Theme Geist","DSH Theme Inter","SF Pro Text","Segoe UI Variable","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
const MONO_FONT_STACK = '"DSH Theme JetBrains Mono","Cascadia Mono","Consolas","Noto Sans SC","Microsoft YaHei UI",ui-monospace,monospace';
const FIRA_MONO_STACK = '"DSH Theme Fira Code","DSH Theme JetBrains Mono","Cascadia Code","Consolas","Noto Sans SC",ui-monospace,monospace';
const CASCADIA_MONO_STACK = '"Cascadia Code","Cascadia Mono","DSH Theme JetBrains Mono","Consolas","Noto Sans SC",ui-monospace,monospace';

export const QUICK_SYSTEM_FONTS = Object.freeze([
  { id: 'Noto Sans SC', label: '思源黑体', labelEn: 'Noto Sans SC' },
  { id: 'Noto Serif SC', label: '思源宋体', labelEn: 'Noto Serif SC' },
  { id: 'DengXian', label: '等线', labelEn: 'DengXian' },
  { id: 'STXihei', label: '华文细黑', labelEn: 'STXihei' },
  { id: 'STKaiti', label: '华文楷体', labelEn: 'STKaiti' },
  { id: 'STFangsong', label: '华文仿宋', labelEn: 'STFangsong' },
  { id: 'LXGW WenKai', label: '霞鹜文楷', labelEn: 'LXGW WenKai' },
  { id: 'Cascadia Code', label: 'Cascadia Code', labelEn: 'Cascadia Code' },
]);

export const CODE_FONT_STYLE_META = Object.freeze({
  auto: { id: 'auto', label: '跟随方案', labelEn: 'Auto', stack: null },
  jetbrains: { id: 'jetbrains', label: 'JetBrains Mono', labelEn: 'JetBrains Mono', stack: MONO_FONT_STACK },
  fira: { id: 'fira', label: 'Fira Code', labelEn: 'Fira Code', stack: FIRA_MONO_STACK },
  cascadia: { id: 'cascadia', label: 'Cascadia Code', labelEn: 'Cascadia Code', stack: CASCADIA_MONO_STACK },
  inherit: { id: 'inherit', label: '跟随全局', labelEn: 'Same as UI', stack: 'inherit' },
});

export const CODE_FONT_STYLE_LIST = Object.freeze(Object.values(CODE_FONT_STYLE_META));

export const FONT_STYLE_META = Object.freeze({
  auto: {
    id: 'auto',
    label: '跟随品牌工具',
    sampleFont: 'inherit',
    desc: '自动匹配所选品牌官方排版（Claude 衬线 / ChatGPT・Cursor・Antigravity 现代无衬线 / Codex 科技风）',
  },
  geist: {
    id: 'geist',
    label: '极简科技 (Geist)',
    sampleFont: GEIST_SANS_STACK,
    desc: 'Vercel Geist + 思源黑体，极简锐利、数字与英文极度清爽',
  },
  jakarta: {
    id: 'jakarta',
    label: '柔和现代 (Jakarta)',
    sampleFont: JAKARTA_SANS_STACK,
    desc: 'Plus Jakarta Sans + 思源黑体/等线，圆润亲和的现代工作台观感',
  },
  outfit: {
    id: 'outfit',
    label: '轻盈几何 (Outfit)',
    sampleFont: OUTFIT_SANS_STACK,
    desc: 'Outfit + 华文细黑/思源黑体，轻快通透、视觉负担极低',
  },
  editorial: {
    id: 'editorial',
    label: '典雅书卷 (Lora)',
    sampleFont: LORA_SERIF_STACK,
    desc: 'Lora 优雅衬线 + 思源宋体，适合长文阅读与深度思考',
  },
  claude: {
    id: 'claude',
    label: 'Claude 经典衬线',
    sampleFont: SERIF_FONT_STACK,
    desc: 'Noto Serif + 思源宋体全局衬线排版，代码块保持等宽',
  },
  kaiti: {
    id: 'kaiti',
    label: '温润楷书 (楷体)',
    sampleFont: KAITI_FONT_STACK,
    desc: 'Lora 英文 + 霞鹜文楷 / 华文楷体，温润柔和的中文阅读体验',
  },
  inter: {
    id: 'inter',
    label: '经典无衬线 (Inter)',
    sampleFont: SANS_FONT_STACK,
    desc: 'Inter Variable + 思源黑体，经典中性高可读性界面字体',
  },
  mono: {
    id: 'mono',
    label: '开发者等宽 (Fira)',
    sampleFont: FIRA_MONO_STACK,
    desc: 'Fira Code / JetBrains Mono 全界面等宽，极客终端风格',
  },
  default: {
    id: 'default',
    label: 'DSH 原生',
    sampleFont: 'var(--dsw-font-family, system-ui, sans-serif)',
    desc: '保留 DeepSeek Harness 默认系统字体',
  },
});

export const FONT_STYLE_LIST = Object.freeze(Object.values(FONT_STYLE_META));

export const BRAND_PRESET_META = Object.freeze({
  deepseek: {
    id: 'deepseek',
    label: 'DeepSeek（默认）',
    title: 'DeepSeek',
    iconBrand: 'deepseek',
    accent: null,
    brandFontStyle: 'default',
    brandFont: 'var(--dsw-font-family)',
    uiFont: null,
    proseFont: null,
    codeFont: null,
    wordmarkWeight: 600,
    wordmarkTracking: '-0.015em',
    heroGreeting: null,
    desc: '保留 DeepSeek Harness 原生标志与窗口标题',
  },
  claude: {
    id: 'claude',
    label: 'Claude',
    title: 'Claude',
    iconBrand: 'claude',
    accent: '#d97757',
    brandFontStyle: 'claude',
    brandFont: SERIF_FONT_STACK,
    uiFont: SERIF_FONT_STACK,
    proseFont: SERIF_FONT_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 500,
    wordmarkTracking: '-0.01em',
    heroGreeting: { type: 'claude-time' },
    desc: '替换为 Anthropic Claude 品牌图标、标题、问候语与衬线字体',
  },
  chatgpt: {
    id: 'chatgpt',
    label: 'ChatGPT',
    title: 'ChatGPT',
    iconBrand: 'openai',
    accent: '#10a37f',
    brandFontStyle: 'inter',
    brandFont: OPENAI_SANS_STACK,
    uiFont: OPENAI_SANS_STACK,
    proseFont: OPENAI_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: '-0.015em',
    heroGreeting: { zh: '今天有什么可以帮你？', en: 'What can I help with?' },
    desc: '替换为 OpenAI ChatGPT 品牌图标、标题、问候语与无衬线字体',
  },
  codex: {
    id: 'codex',
    label: 'Codex',
    title: 'Codex',
    iconBrand: 'openai',
    accent: '#2563eb',
    brandFontStyle: 'inter',
    brandFont: CURSOR_SANS_STACK,
    uiFont: CURSOR_SANS_STACK,
    proseFont: CURSOR_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: '-0.015em',
    heroGreeting: { zh: '接下来要构建什么？', en: 'What shall we build next?' },
    desc: '替换为 OpenAI Codex 品牌图标、标题与开发者字体',
  },
  antigravity: {
    id: 'antigravity',
    label: 'Antigravity',
    title: 'Antigravity',
    iconBrand: 'antigravity',
    accent: '#4285f4',
    brandFontStyle: 'inter',
    brandFont: GOOGLE_SANS_STACK,
    uiFont: GOOGLE_SANS_STACK,
    proseFont: GOOGLE_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 500,
    wordmarkTracking: '-0.015em',
    heroGreeting: { zh: '今天想一起创造什么？', en: 'What should we create today?' },
    desc: '替换为 Antigravity 品牌图标、标题与 Google Sans / Inter 字体',
  },
  cursor: {
    id: 'cursor',
    label: 'Cursor',
    title: 'Cursor',
    iconBrand: 'cursor',
    accent: '#6366f1',
    brandFontStyle: 'inter',
    brandFont: CURSOR_SANS_STACK,
    uiFont: CURSOR_SANS_STACK,
    proseFont: CURSOR_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: '-0.025em',
    heroGreeting: { zh: '规划、搜索、构建一切', en: 'Plan, search, build anything' },
    desc: '替换为 Cursor 品牌图标、标题与 Inter + JetBrains Mono 字体',
  },
});

export const BRAND_PRESET_LIST = Object.freeze(Object.values(BRAND_PRESET_META));

function resolveClaudeGreeting(isZh, hour) {
  if (hour >= 5 && hour < 12) return isZh ? '早上好，今天想先做点什么？' : 'Good morning — what’s first?';
  if (hour >= 12 && hour < 14) return isZh ? '午间好，接下来有什么安排？' : 'What’s on the agenda today?';
  if (hour >= 14 && hour < 18) return isZh ? '下午好，来点灵感和 Claude？' : 'Good afternoon — what’s next?';
  if (hour >= 18 && hour < 22) return isZh ? '晚上好，今天想一起做点什么？' : 'Good evening — how can I help?';
  return isZh ? '夜深了，还在忙什么？' : 'Burning the midnight oil?';
}

export function resolveHeroGreeting(identity, { isZh = true, hour = new Date().getHours() } = {}) {
  const customGreeting = typeof identity?.customGreeting === 'string' ? identity.customGreeting.trim() : '';
  if (customGreeting) return customGreeting;
  const spec = identity?.preset?.heroGreeting;
  if (!spec) return null;
  if (spec.type === 'claude-time') return resolveClaudeGreeting(isZh, hour);
  return isZh ? spec.zh : spec.en;
}

function normalizeFontStyleId(raw) {
  if (raw === 'serif') return 'claude';
  if (raw === 'sans') return 'inter';
  return FONT_STYLE_META[raw] ? raw : 'auto';
}

export const BACKGROUND_PRESET_META = Object.freeze({
  aurora: {
    id: 'aurora',
    label: '极光弥散',
    labelEn: 'Aurora Glow',
    light: 'radial-gradient(120% 90% at 12% 10%, rgba(99,102,241,.28) 0%, transparent 56%), radial-gradient(100% 85% at 88% 18%, rgba(20,184,166,.26) 0%, transparent 54%), radial-gradient(95% 85% at 50% 96%, rgba(236,72,153,.18) 0%, transparent 58%), linear-gradient(145deg, #f4f7ff 0%, #eefaf8 52%, #fdf4fa 100%)',
    dark: 'radial-gradient(115% 88% at 14% 12%, rgba(99,102,241,.36) 0%, transparent 56%), radial-gradient(95% 80% at 86% 20%, rgba(20,184,166,.30) 0%, transparent 54%), radial-gradient(90% 80% at 52% 95%, rgba(217,70,239,.22) 0%, transparent 58%), linear-gradient(150deg, #0b1020 0%, #0d1720 55%, #161124 100%)',
  },
  sunset: {
    id: 'sunset',
    label: '暖霞微光',
    labelEn: 'Warm Sunset',
    light: 'radial-gradient(110% 85% at 15% 15%, rgba(251,146,60,.30) 0%, transparent 56%), radial-gradient(95% 85% at 85% 22%, rgba(244,63,94,.22) 0%, transparent 54%), radial-gradient(95% 80% at 50% 95%, rgba(250,204,21,.22) 0%, transparent 56%), linear-gradient(150deg, #fff7ed 0%, #fff1f2 52%, #fefce8 100%)',
    dark: 'radial-gradient(110% 85% at 16% 14%, rgba(234,88,12,.34) 0%, transparent 56%), radial-gradient(95% 80% at 84% 22%, rgba(225,29,72,.28) 0%, transparent 54%), radial-gradient(90% 80% at 48% 95%, rgba(217,119,6,.24) 0%, transparent 58%), linear-gradient(150deg, #1b1210 0%, #1d1117 55%, #18130d 100%)',
  },
  ocean: {
    id: 'ocean',
    label: '深海青岚',
    labelEn: 'Deep Ocean',
    light: 'radial-gradient(115% 85% at 14% 12%, rgba(14,165,233,.28) 0%, transparent 56%), radial-gradient(100% 85% at 86% 24%, rgba(59,130,246,.24) 0%, transparent 56%), radial-gradient(95% 80% at 45% 96%, rgba(6,182,212,.22) 0%, transparent 56%), linear-gradient(150deg, #eff8ff 0%, #ecfeff 54%, #eef2ff 100%)',
    dark: 'radial-gradient(115% 85% at 15% 14%, rgba(14,165,233,.34) 0%, transparent 56%), radial-gradient(100% 82% at 86% 24%, rgba(37,99,235,.30) 0%, transparent 56%), radial-gradient(90% 80% at 48% 96%, rgba(6,182,212,.24) 0%, transparent 56%), linear-gradient(150deg, #08121f 0%, #091926 55%, #0c1224 100%)',
  },
  mist: {
    id: 'mist',
    label: '清岚薄雾',
    labelEn: 'Soft Mist',
    light: 'radial-gradient(110% 85% at 20% 14%, rgba(148,163,184,.28) 0%, transparent 58%), radial-gradient(95% 85% at 82% 82%, rgba(99,102,241,.16) 0%, transparent 56%), linear-gradient(150deg, #f8fafc 0%, #f1f5f9 52%, #eef2f7 100%)',
    dark: 'radial-gradient(110% 85% at 20% 14%, rgba(148,163,184,.20) 0%, transparent 58%), radial-gradient(95% 85% at 82% 82%, rgba(99,102,241,.22) 0%, transparent 56%), linear-gradient(150deg, #11141a 0%, #151922 55%, #12151e 100%)',
  },
  midnight: {
    id: 'midnight',
    label: '星夜靛蓝',
    labelEn: 'Midnight Indigo',
    light: 'radial-gradient(115% 85% at 18% 12%, rgba(79,70,229,.26) 0%, transparent 56%), radial-gradient(95% 85% at 84% 78%, rgba(139,92,246,.24) 0%, transparent 56%), linear-gradient(150deg, #eef2ff 0%, #f3f0ff 55%, #ede9fe 100%)',
    dark: 'radial-gradient(115% 85% at 18% 12%, rgba(79,70,229,.40) 0%, transparent 56%), radial-gradient(95% 85% at 84% 78%, rgba(124,58,237,.32) 0%, transparent 56%), linear-gradient(150deg, #090b18 0%, #101124 55%, #140f26 100%)',
  },
  paper: {
    id: 'paper',
    label: '暖白宣纸',
    labelEn: 'Warm Paper',
    light: 'radial-gradient(110% 90% at 18% 14%, rgba(217,119,87,.16) 0%, transparent 56%), radial-gradient(95% 85% at 84% 84%, rgba(180,147,108,.18) 0%, transparent 58%), linear-gradient(150deg, #faf7f2 0%, #f5efe6 55%, #f3ece2 100%)',
    dark: 'radial-gradient(110% 90% at 18% 14%, rgba(217,119,87,.22) 0%, transparent 56%), radial-gradient(95% 85% at 84% 84%, rgba(180,147,108,.18) 0%, transparent 58%), linear-gradient(150deg, #191614 0%, #1e1a16 55%, #181512 100%)',
  },
});

export const BACKGROUND_PRESET_LIST = Object.freeze(Object.values(BACKGROUND_PRESET_META));

export function sanitizeCustomFontFamily(raw) {
  if (typeof raw !== 'string') return '';
  const head = raw.split(/[;{}\r\n<>]/)[0] ?? '';
  const cleaned = head
    .split(',')
    .map(part => part.replace(/[\\]/g, '').replace(/^['"]+|['"]+$/g, '').trim())
    .filter(Boolean)
    .map(part => (/^[a-zA-Z0-9-]+$/.test(part) ? part : `"${part.replace(/"/g, '')}"`));
  return cleaned.join(', ');
}

function prependFontStack(customFont, fallbackStack) {
  if (!customFont) return fallbackStack;
  return `${customFont}, ${fallbackStack}`;
}

const STYLE_FONT_MAP = Object.freeze({
  geist: { ui: GEIST_SANS_STACK, prose: GEIST_SANS_STACK, code: MONO_FONT_STACK },
  jakarta: { ui: JAKARTA_SANS_STACK, prose: JAKARTA_SANS_STACK, code: MONO_FONT_STACK },
  outfit: { ui: OUTFIT_SANS_STACK, prose: OUTFIT_SANS_STACK, code: MONO_FONT_STACK },
  editorial: { ui: LORA_SERIF_STACK, prose: LORA_SERIF_STACK, code: MONO_FONT_STACK },
  claude: { ui: SERIF_FONT_STACK, prose: SERIF_FONT_STACK, code: MONO_FONT_STACK },
  kaiti: { ui: KAITI_FONT_STACK, prose: KAITI_FONT_STACK, code: MONO_FONT_STACK },
  inter: { ui: SANS_FONT_STACK, prose: SANS_FONT_STACK, code: MONO_FONT_STACK },
  mono: { ui: FIRA_MONO_STACK, prose: FIRA_MONO_STACK, code: FIRA_MONO_STACK },
});

export function resolveFontProfile(config, presetId) {
  const styleId = normalizeFontStyleId(config?.fontStyle);
  const preset = BRAND_PRESET_META[presetId] ?? BRAND_PRESET_META.deepseek;
  const customFont = sanitizeCustomFontFamily(config?.customFontFamily);
  const customFontFile = typeof config?.customFontFile === 'string' && /^\/dsh-theme-integration\/fonts\/custom\/[a-f0-9-]{36}\.(woff2|ttf|otf)$/.test(config.customFontFile.trim())
    ? config.customFontFile.trim()
    : '';
  const codeFontStyle = CODE_FONT_STYLE_META[config?.codeFontStyle] ? config.codeFontStyle : 'auto';
  const rawFontSize = Number(config?.fontSize);
  const fontSize = Number.isFinite(rawFontSize) && rawFontSize > 0 ? Math.max(12, Math.min(20, Math.round(rawFontSize))) : 0;
  const rawLineHeight = Number(config?.fontLineHeight);
  const fontLineHeight = Number.isFinite(rawLineHeight) && rawLineHeight > 0 ? Math.max(130, Math.min(210, Math.round(rawLineHeight))) : 0;
  const rawWeight = Number(config?.fontWeight);
  const fontWeight = [300, 350, 400, 500, 600].includes(rawWeight) ? rawWeight : 0;

  let base;
  if (styleId === 'auto') {
    if (preset.brandFontStyle === 'default') {
      base = {
        styleId,
        effectiveStyle: 'default',
        brandFont: 'var(--dsw-font-family)',
        heroFont: 'var(--dsw-font-family)',
        uiFont: null,
        proseFont: null,
        codeFont: null,
      };
    } else {
      base = {
        styleId,
        effectiveStyle: preset.brandFontStyle,
        brandFont: preset.brandFont,
        heroFont: preset.brandFont,
        uiFont: preset.uiFont,
        proseFont: preset.proseFont,
        codeFont: preset.codeFont,
      };
    }
  } else if (STYLE_FONT_MAP[styleId]) {
    const entry = STYLE_FONT_MAP[styleId];
    base = {
      styleId,
      effectiveStyle: styleId,
      brandFont: entry.prose,
      heroFont: entry.prose,
      uiFont: entry.ui,
      proseFont: entry.prose,
      codeFont: entry.code,
    };
  } else {
    base = {
      styleId: 'default',
      effectiveStyle: 'default',
      brandFont: 'var(--dsw-font-family)',
      heroFont: 'var(--dsw-font-family)',
      uiFont: null,
      proseFont: null,
      codeFont: null,
    };
  }

  const leadingFonts = [];
  if (customFontFile) leadingFonts.push('"DSH Theme Custom"');
  if (customFont) leadingFonts.push(customFont);
  const customPrefix = leadingFonts.join(', ');

  let uiFont = base.uiFont;
  let proseFont = base.proseFont;
  let brandFont = base.brandFont;
  let heroFont = base.heroFont;
  let codeFont = base.codeFont;
  let effectiveStyle = base.effectiveStyle;

  if (customPrefix) {
    const fallbackUi = uiFont ?? GEIST_SANS_STACK;
    const fallbackProse = proseFont ?? fallbackUi;
    const fallbackBrand = effectiveStyle === 'default' ? fallbackUi : brandFont;
    effectiveStyle = effectiveStyle === 'default' ? 'custom' : effectiveStyle;
    brandFont = prependFontStack(customPrefix, fallbackBrand);
    heroFont = prependFontStack(customPrefix, fallbackBrand);
    uiFont = prependFontStack(customPrefix, fallbackUi);
    proseFont = prependFontStack(customPrefix, fallbackProse);
    if (styleId === 'mono') {
      codeFont = prependFontStack(customPrefix, codeFont ?? FIRA_MONO_STACK);
    } else {
      codeFont = codeFont ?? MONO_FONT_STACK;
    }
  }

  if (codeFontStyle !== 'auto') {
    if (codeFontStyle === 'inherit') {
      codeFont = uiFont ?? 'inherit';
    } else {
      codeFont = CODE_FONT_STYLE_META[codeFontStyle].stack;
    }
    if (effectiveStyle === 'default') effectiveStyle = 'custom';
  }

  return {
    styleId,
    effectiveStyle,
    brandFont,
    heroFont,
    uiFont,
    proseFont,
    codeFont,
    customFont,
    customFontFile,
    codeFontStyle,
    fontSize,
    fontLineHeight,
    fontWeight,
  };
}

export function resolveBrandIdentity(config) {
  const preset = BRAND_PRESET_META[config?.brandPreset] ?? BRAND_PRESET_META.deepseek;
  const customTitle = typeof config?.customTitle === 'string' ? config.customTitle.trim() : '';
  const customGreeting = typeof config?.customGreeting === 'string' ? config.customGreeting.trim() : '';
  const customFontFamily = typeof config?.customFontFamily === 'string' ? config.customFontFamily.trim() : '';
  const fontProfile = resolveFontProfile(config, preset.id);
  const active = preset.id !== 'deepseek' || customTitle.length > 0 || customGreeting.length > 0;
  return {
    active,
    preset,
    iconBrand: preset.iconBrand,
    title: customTitle || preset.title,
    customGreeting,
    customFontFamily,
    fontStyle: fontProfile.styleId,
    fontProfile,
  };
}

const VENDOR_SLUG_PREFIX = /^(?:anthropic|openai|google|deepseek|meta-llama|meta|mistralai|mistral|qwen|x-ai|xai|moonshotai|moonshot|z-ai|zhipu|zhipuai|minimax|bytedance|volcengine|cohere|perplexity|nvidia)\//i;

export function detectModelBrand(modelId, modelName, providerId) {
  const combined = `${modelId ?? ''} ${modelName ?? ''}`.trim();
  if (/antigravity/i.test(combined)) return 'antigravity';
  if (/claude|anthropic|sonnet|opus|haiku/i.test(combined)) return 'claude';
  if (/(?:^|[^a-z])gpt(?:[^a-z]|$)|chatgpt|openai|codex|(?:^|[-/\s])o[134](?:$|[-.@\s])/i.test(combined)) return 'openai';
  if (/gemini|gemma|google/i.test(combined)) return 'gemini';
  if (/grok|\bxai\b|x-ai/i.test(combined)) return 'grok';
  if (/deepseek/i.test(combined)) return 'deepseek';
  if (/kimi|moonshot/i.test(combined)) return 'kimi';
  if (/(?:^|[^a-z])glm(?:[^a-z]|$)|chatglm|zhipu|\bzai\b|z-ai/i.test(combined)) return 'glm';
  if (/qwen/i.test(combined)) return 'qwen';
  if (/\bllama\b|meta-llama|codellama/i.test(combined)) return 'llama';
  if (/mistral|mixtral|codestral|pixtral|ministral|devstral|magistral/i.test(combined)) return 'mistral';
  if (/minimax|\babab\d/i.test(combined)) return 'minimax';
  if (/doubao|bytedance|volcengine|(?:^|[-/\s])seed(?:$|[-_\d])/i.test(combined)) return 'doubao';
  if (/^(?:auto|default|composer)(?:$|[-_@\s])/i.test(String(modelId ?? '').trim()) || /\bcomposer\b/i.test(combined)) return 'cursor';

  const provider = String(providerId ?? '').toLowerCase();
  if (provider === 'antigravity') return 'antigravity';
  if (provider === 'anthropic' || provider === 'claude') return 'claude';
  if (provider === 'openai' || provider === 'chatgpt' || provider === 'codex') return 'openai';
  if (provider === 'google' || provider === 'gemini') return 'gemini';
  if (provider === 'xai' || provider === 'grok') return 'grok';
  if (provider === 'deepseek') return 'deepseek';
  if (provider === 'kimi' || provider === 'moonshot') return 'kimi';
  if (provider === 'glm' || provider === 'zhipu' || provider === 'zai') return 'glm';
  if (provider === 'qwen' || provider === 'alibaba') return 'qwen';
  if (provider === 'meta' || provider === 'llama') return 'llama';
  if (provider === 'mistral' || provider === 'mistralai') return 'mistral';
  if (provider === 'minimax') return 'minimax';
  if (provider === 'doubao' || provider === 'bytedance' || provider === 'volcengine' || provider === 'ark') return 'doubao';
  if (provider === 'cursor') return 'cursor';
  return 'generic';
}

export function formatPickerModelName(name, providerId) {
  if (typeof name !== 'string') return '';
  let trimmed = name.trim();
  if (!trimmed) return '';
  if (providerId === 'cursor') {
    const stripped = trimmed.replace(/^Cursor\s+/i, '').trim();
    if (stripped) trimmed = stripped;
  }
  if (!/\s/.test(trimmed) && VENDOR_SLUG_PREFIX.test(trimmed)) {
    const stripped = trimmed.replace(VENDOR_SLUG_PREFIX, '').trim();
    if (stripped) return stripped;
  }
  return trimmed;
}

export function formatEffortLabel(effort, locale = 'zh') {
  if (!effort) return '';
  const id = String(effort.id ?? effort.name ?? '').trim().toLowerCase();
  const labels = locale === 'en' ? EFFORT_LABELS_EN : EFFORT_LABELS_ZH;
  return labels[id] ?? String(effort.name ?? effort.id ?? '');
}

export function resolveEffortState(snapshot, locale = 'zh') {
  const isEn = locale === 'en';
  const empty = {
    efforts: [],
    index: -1,
    effectiveId: undefined,
    activeEffort: null,
    isBinaryToggle: false,
    ends: isEn ? ['Faster', 'Stronger'] : ['更快', '更强'],
  };
  const current = snapshot?.current;
  if (!current || !Array.isArray(snapshot?.groups)) return empty;
  const group = snapshot.groups.find(g => g.id === current.provider);
  const model = group?.models?.find(m => m.id === current.model);
  const efforts = Array.isArray(model?.reasoning?.efforts) ? model.reasoning.efforts : [];
  if (!efforts.length) return empty;
  const requested = current.reasoningEffort ?? model.reasoning.defaultEffort ?? efforts[0].id;
  let index = efforts.findIndex(item => item.id === requested);
  if (index < 0) index = 0;
  const activeEffort = efforts[index];
  const isBinaryToggle = efforts.length === 2 && efforts.every(item => BINARY_EFFORT_IDS.has(String(item.id).toLowerCase()));
  return {
    efforts,
    index,
    effectiveId: activeEffort.id,
    activeEffort,
    isBinaryToggle,
    ends: isBinaryToggle
      ? (isEn ? ['Off', 'On'] : ['关闭', '开启'])
      : (isEn ? ['Faster', 'Stronger'] : ['更快', '更强']),
  };
}

export function resolveEffortAccent(effortState) {
  const efforts = effortState?.efforts;
  if (!Array.isArray(efforts) || efforts.length === 0) return 'none';
  const index = effortState.index ?? 0;
  if (efforts.length > 1 && index === efforts.length - 1) return 'apex';
  if (index === 0) return 'low';
  if (efforts.length >= 3 && index >= Math.ceil((efforts.length - 1) * 0.66)) return 'high';
  return 'medium';
}
