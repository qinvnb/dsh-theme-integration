window.__ModuleLoader__.load({id:'dsh-theme-integration',factory(require){
const module={exports:{}};const exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// client/model-brands.js
var EFFORT_LABELS_ZH = {
  off: "\u5173\u95ED",
  none: "\u5173\u95ED",
  false: "\u5173\u95ED",
  true: "\u5F00\u542F",
  on: "\u5F00\u542F",
  minimal: "\u6781\u4F4E",
  min: "\u6781\u4F4E",
  low: "\u4F4E",
  medium: "\u4E2D",
  med: "\u4E2D",
  high: "\u9AD8",
  xhigh: "\u6781\u9AD8",
  very_high: "\u6781\u9AD8",
  max: "\u6781\u9AD8"
};
var EFFORT_LABELS_EN = {
  off: "Off",
  none: "Off",
  false: "Off",
  true: "On",
  on: "On",
  minimal: "Minimal",
  min: "Minimal",
  low: "Low",
  medium: "Medium",
  med: "Medium",
  high: "High",
  xhigh: "Max",
  very_high: "Max",
  max: "Max"
};
var BINARY_EFFORT_IDS = /* @__PURE__ */ new Set(["false", "true", "off", "on", "none"]);
var BRAND_COLORS = {
  claude: "#d97757",
  openai: "currentColor",
  gemini: "#3186ff",
  grok: "currentColor",
  deepseek: "#4d6bfe",
  kimi: "#1783ff",
  glm: "currentColor",
  qwen: "#6336e7",
  llama: "#0668e1",
  mistral: "#fa520f",
  minimax: "#e11d48",
  doubao: "#2563eb",
  cursor: "currentColor",
  antigravity: "#4285f4",
  generic: "currentColor"
};
var ACCENT_COLOR_PRESETS = Object.freeze([
  { id: "auto", hex: null, label: "\u8DDF\u968F\u54C1\u724C", labelEn: "Match Brand" },
  { id: "#d97757", hex: "#d97757", label: "\u6696\u9676\u6A59", labelEn: "Terracotta" },
  { id: "#4d6bfe", hex: "#4d6bfe", label: "\u6DF1\u6D77\u84DD", labelEn: "Cobalt" },
  { id: "#10a37f", hex: "#10a37f", label: "\u7FE1\u7FE0\u7EFF", labelEn: "Emerald" },
  { id: "#6366f1", hex: "#6366f1", label: "\u661F\u591C\u975B", labelEn: "Indigo" },
  { id: "#e11d48", hex: "#e11d48", label: "\u7EEF\u7EA2\u73AB", labelEn: "Crimson" },
  { id: "#d97706", hex: "#d97706", label: "\u7425\u73C0\u91D1", labelEn: "Amber" }
]);
var GEIST_SANS_STACK = '"DSH Theme Geist","Noto Sans SC","Source Han Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
var JAKARTA_SANS_STACK = '"DSH Theme Plus Jakarta Sans","DengXian","PingFang SC","Noto Sans SC","Microsoft YaHei UI",sans-serif';
var OUTFIT_SANS_STACK = '"DSH Theme Outfit","STXihei","PingFang SC","Noto Sans SC","Microsoft YaHei UI",sans-serif';
var SANS_FONT_STACK = '"DSH Theme Inter","Microsoft YaHei UI","Microsoft YaHei","PingFang SC","Noto Sans SC",system-ui,sans-serif';
var SERIF_FONT_STACK = '"DSH Theme Noto Serif","Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",Georgia,serif';
var LORA_SERIF_STACK = '"DSH Theme Lora","STZhongsong","Songti SC","STSong","Noto Serif SC","SimSun",Georgia,serif';
var FANGSONG_FONT_STACK = '"DSH Theme Lora","STFangsong","FangSong","FangSong_GB2312","STSong","Noto Serif SC",Georgia,serif';
var KAITI_FONT_STACK = '"DSH Theme Lora","LXGW WenKai","LXGW WenKai Screen","STKaiti","KaiTi","Kaiti SC","BiauKai",Georgia,serif';
var OPENAI_SANS_STACK = '"OpenAI Sans","S\xF6hne","DSH Theme Plus Jakarta Sans","DengXian","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
var GOOGLE_SANS_STACK = '"Google Sans","Product Sans","DSH Theme Outfit","STXihei","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
var CURSOR_SANS_STACK = '"DSH Theme Geist","DSH Theme Inter","SF Pro Text","Segoe UI Variable","Noto Sans SC","PingFang SC","Microsoft YaHei UI",system-ui,sans-serif';
var MONO_FONT_STACK = '"DSH Theme JetBrains Mono","Cascadia Mono","Consolas","Noto Sans SC","Microsoft YaHei UI",ui-monospace,monospace';
var FIRA_MONO_STACK = '"DSH Theme Fira Code","DSH Theme JetBrains Mono","Cascadia Code","Consolas","DengXian","Noto Sans SC",ui-monospace,monospace';
var CASCADIA_MONO_STACK = '"Cascadia Code","Cascadia Mono","DSH Theme JetBrains Mono","Consolas","Noto Sans SC",ui-monospace,monospace';
var QUICK_SYSTEM_FONTS = Object.freeze([
  { id: "Noto Sans SC", label: "\u601D\u6E90\u9ED1\u4F53", labelEn: "Noto Sans SC" },
  { id: "Noto Serif SC", label: "\u601D\u6E90\u5B8B\u4F53", labelEn: "Noto Serif SC" },
  { id: "DengXian", label: "\u7B49\u7EBF", labelEn: "DengXian" },
  { id: "STXihei", label: "\u534E\u6587\u7EC6\u9ED1", labelEn: "STXihei" },
  { id: "STZhongsong", label: "\u534E\u6587\u4E2D\u5B8B", labelEn: "STZhongsong" },
  { id: "STFangsong", label: "\u534E\u6587\u4EFF\u5B8B", labelEn: "STFangsong" },
  { id: "STKaiti", label: "\u534E\u6587\u6977\u4F53", labelEn: "STKaiti" },
  { id: "Microsoft YaHei UI", label: "\u5FAE\u8F6F\u96C5\u9ED1", labelEn: "Microsoft YaHei" },
  { id: "LXGW WenKai", label: "\u971E\u9E5C\u6587\u6977", labelEn: "LXGW WenKai" },
  { id: "Cascadia Code", label: "Cascadia Code", labelEn: "Cascadia Code" }
]);
var CODE_FONT_STYLE_META = Object.freeze({
  auto: { id: "auto", label: "\u8DDF\u968F\u65B9\u6848", labelEn: "Auto", stack: null },
  jetbrains: { id: "jetbrains", label: "JetBrains Mono", labelEn: "JetBrains Mono", stack: MONO_FONT_STACK },
  fira: { id: "fira", label: "Fira Code", labelEn: "Fira Code", stack: FIRA_MONO_STACK },
  cascadia: { id: "cascadia", label: "Cascadia Code", labelEn: "Cascadia Code", stack: CASCADIA_MONO_STACK },
  inherit: { id: "inherit", label: "\u8DDF\u968F\u5168\u5C40", labelEn: "Same as UI", stack: "inherit" }
});
var CODE_FONT_STYLE_LIST = Object.freeze(Object.values(CODE_FONT_STYLE_META));
var FONT_STYLE_META = Object.freeze({
  auto: {
    id: "auto",
    label: "\u8DDF\u968F\u54C1\u724C\u5DE5\u5177",
    cjkTag: "\u968F\u54C1\u724C\u5207\u6362",
    cjkTagEn: "Brand Matched",
    sampleFont: "inherit",
    desc: "\u81EA\u52A8\u5339\u914D\u6240\u9009\u54C1\u724C\u5B98\u65B9\u6392\u7248\uFF08Claude \u886C\u7EBF / ChatGPT\u30FBCursor\u30FBAntigravity \u73B0\u4EE3\u65E0\u886C\u7EBF / Codex \u79D1\u6280\u98CE\uFF09"
  },
  geist: {
    id: "geist",
    label: "\u6781\u7B80\u9ED1\u4F53 (Geist)",
    cjkTag: "\u601D\u6E90\u9ED1\u4F53",
    cjkTagEn: "Noto Sans SC",
    sampleFont: GEIST_SANS_STACK,
    desc: "Vercel Geist + \u601D\u6E90\u9ED1\u4F53\uFF0C\u5229\u843D\u5DE5\u6574\u3001\u73B0\u4EE3\u9AD8\u5BF9\u6BD4\u5EA6\u9ED1\u4F53\u89C2\u611F"
  },
  jakarta: {
    id: "jakarta",
    label: "\u7EA4\u7EC6\u7B49\u7EBF (Jakarta)",
    cjkTag: "\u7B49\u7EBF\u4F53",
    cjkTagEn: "DengXian",
    sampleFont: JAKARTA_SANS_STACK,
    desc: "Plus Jakarta Sans + \u7B49\u7EBF\uFF0C\u7B14\u753B\u7EA4\u7EC6\u8212\u5C55\u3001\u6E05\u65B0\u73B0\u4EE3\u7684\u5DE5\u4F5C\u53F0\u89C2\u611F"
  },
  outfit: {
    id: "outfit",
    label: "\u8F7B\u76C8\u7EC6\u9ED1 (Outfit)",
    cjkTag: "\u534E\u6587\u7EC6\u9ED1",
    cjkTagEn: "STXihei",
    sampleFont: OUTFIT_SANS_STACK,
    desc: "Outfit + \u534E\u6587\u7EC6\u9ED1\uFF0C\u6781\u7B80\u901A\u900F\u3001\u4F4E\u89C6\u89C9\u538B\u8FEB\u611F"
  },
  inter: {
    id: "inter",
    label: "\u7ECF\u5178\u96C5\u9ED1 (Inter)",
    cjkTag: "\u5FAE\u8F6F\u96C5\u9ED1",
    cjkTagEn: "YaHei UI",
    sampleFont: SANS_FONT_STACK,
    desc: "Inter Variable + \u5FAE\u8F6F\u96C5\u9ED1\uFF0C\u9AD8\u8FA8\u8BC6\u5EA6\u7ECF\u5178\u684C\u9762\u5C4F\u5E55\u6392\u7248"
  },
  claude: {
    id: "claude",
    label: "Claude \u601D\u6E90\u5B8B\u4F53",
    cjkTag: "\u601D\u6E90\u5B8B\u4F53",
    cjkTagEn: "Noto Serif SC",
    sampleFont: SERIF_FONT_STACK,
    desc: "Noto Serif + \u601D\u6E90\u5B8B\u4F53\uFF0C\u6E05\u79C0\u9510\u5229\u7684\u73B0\u4EE3\u4E66\u520A\u886C\u7EBF\u98CE\u683C"
  },
  editorial: {
    id: "editorial",
    label: "\u520A\u7269\u4E2D\u5B8B (Lora)",
    cjkTag: "\u534E\u6587\u4E2D\u5B8B",
    cjkTagEn: "STZhongsong",
    sampleFont: LORA_SERIF_STACK,
    desc: "Lora + \u534E\u6587\u4E2D\u5B8B\uFF0C\u7B14\u753B\u6D51\u539A\u6C89\u7A33\uFF0C\u6D53\u90C1\u7684\u7EB8\u8D28\u51FA\u7248\u520A\u7269\u6C14\u8D28"
  },
  fangsong: {
    id: "fangsong",
    label: "\u6E05\u7626\u4EFF\u5B8B (\u4EFF\u5B8B)",
    cjkTag: "\u534E\u6587\u4EFF\u5B8B",
    cjkTagEn: "STFangsong",
    sampleFont: FANGSONG_FONT_STACK,
    desc: "Lora + \u534E\u6587\u4EFF\u5B8B\uFF0C\u4FEE\u957F\u52B2\u633A\u3001\u516C\u6587\u4E0E\u53E4\u7C4D\u9605\u8BFB\u7684\u72EC\u7279\u98CE\u9AA8"
  },
  kaiti: {
    id: "kaiti",
    label: "\u6E29\u6DA6\u6977\u4E66 (\u6977\u4F53)",
    cjkTag: "\u534E\u6587\u6977\u4F53",
    cjkTagEn: "STKaiti",
    sampleFont: KAITI_FONT_STACK,
    desc: "Lora + \u971E\u9E5C\u6587\u6977 / \u534E\u6587\u6977\u4F53\uFF0C\u6E29\u6DA6\u67D4\u548C\u7684\u624B\u5199\u4E66\u5377\u6C14\u606F"
  },
  mono: {
    id: "mono",
    label: "\u5F00\u53D1\u8005\u7B49\u5BBD (Fira)",
    cjkTag: "Fira \u7B49\u5BBD",
    cjkTagEn: "Fira Code",
    sampleFont: FIRA_MONO_STACK,
    desc: "Fira Code / JetBrains Mono \u5168\u754C\u9762\u7B49\u5BBD\uFF0C\u6781\u5BA2\u7EC8\u7AEF\u98CE\u683C"
  },
  default: {
    id: "default",
    label: "DSH \u539F\u751F",
    cjkTag: "\u7CFB\u7EDF\u9ED8\u8BA4",
    cjkTagEn: "System Default",
    sampleFont: "var(--dsw-font-family, system-ui, sans-serif)",
    desc: "\u4FDD\u7559 DeepSeek Harness \u9ED8\u8BA4\u7CFB\u7EDF\u5B57\u4F53"
  }
});
var FONT_STYLE_LIST = Object.freeze(Object.values(FONT_STYLE_META));
var BRAND_PRESET_META = Object.freeze({
  deepseek: {
    id: "deepseek",
    label: "DeepSeek\uFF08\u9ED8\u8BA4\uFF09",
    title: "DeepSeek",
    iconBrand: "deepseek",
    accent: null,
    brandFontStyle: "default",
    brandFont: "var(--dsw-font-family)",
    uiFont: null,
    proseFont: null,
    codeFont: null,
    wordmarkWeight: 600,
    wordmarkTracking: "-0.015em",
    heroGreeting: null,
    desc: "\u4FDD\u7559 DeepSeek Harness \u539F\u751F\u6807\u5FD7\u4E0E\u7A97\u53E3\u6807\u9898"
  },
  claude: {
    id: "claude",
    label: "Claude",
    title: "Claude",
    iconBrand: "claude",
    accent: "#d97757",
    brandFontStyle: "claude",
    brandFont: SERIF_FONT_STACK,
    uiFont: SERIF_FONT_STACK,
    proseFont: SERIF_FONT_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 500,
    wordmarkTracking: "-0.01em",
    heroGreeting: { type: "claude-time" },
    desc: "\u66FF\u6362\u4E3A Anthropic Claude \u54C1\u724C\u56FE\u6807\u3001\u6807\u9898\u3001\u95EE\u5019\u8BED\u4E0E\u886C\u7EBF\u5B57\u4F53"
  },
  chatgpt: {
    id: "chatgpt",
    label: "ChatGPT",
    title: "ChatGPT",
    iconBrand: "openai",
    accent: "#10a37f",
    brandFontStyle: "jakarta",
    brandFont: OPENAI_SANS_STACK,
    uiFont: OPENAI_SANS_STACK,
    proseFont: OPENAI_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: "-0.015em",
    heroGreeting: { zh: "\u4ECA\u5929\u6709\u4EC0\u4E48\u53EF\u4EE5\u5E2E\u4F60\uFF1F", en: "What can I help with?" },
    desc: "\u66FF\u6362\u4E3A OpenAI ChatGPT \u54C1\u724C\u56FE\u6807\u3001\u6807\u9898\u3001\u95EE\u5019\u8BED\u4E0E\u65E0\u886C\u7EBF\u5B57\u4F53"
  },
  codex: {
    id: "codex",
    label: "Codex",
    title: "Codex",
    iconBrand: "openai",
    accent: "#2563eb",
    brandFontStyle: "geist",
    brandFont: CURSOR_SANS_STACK,
    uiFont: CURSOR_SANS_STACK,
    proseFont: CURSOR_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: "-0.015em",
    heroGreeting: { zh: "\u63A5\u4E0B\u6765\u8981\u6784\u5EFA\u4EC0\u4E48\uFF1F", en: "What shall we build next?" },
    desc: "\u66FF\u6362\u4E3A OpenAI Codex \u54C1\u724C\u56FE\u6807\u3001\u6807\u9898\u4E0E\u5F00\u53D1\u8005\u5B57\u4F53"
  },
  antigravity: {
    id: "antigravity",
    label: "Antigravity",
    title: "Antigravity",
    iconBrand: "antigravity",
    accent: "#4285f4",
    brandFontStyle: "outfit",
    brandFont: GOOGLE_SANS_STACK,
    uiFont: GOOGLE_SANS_STACK,
    proseFont: GOOGLE_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 500,
    wordmarkTracking: "-0.015em",
    heroGreeting: { zh: "\u4ECA\u5929\u60F3\u4E00\u8D77\u521B\u9020\u4EC0\u4E48\uFF1F", en: "What should we create today?" },
    desc: "\u66FF\u6362\u4E3A Antigravity \u54C1\u724C\u56FE\u6807\u3001\u6807\u9898\u4E0E Google Sans / \u7EC6\u9ED1\u5B57\u4F53"
  },
  cursor: {
    id: "cursor",
    label: "Cursor",
    title: "Cursor",
    iconBrand: "cursor",
    accent: "#6366f1",
    brandFontStyle: "geist",
    brandFont: CURSOR_SANS_STACK,
    uiFont: CURSOR_SANS_STACK,
    proseFont: CURSOR_SANS_STACK,
    codeFont: MONO_FONT_STACK,
    wordmarkWeight: 600,
    wordmarkTracking: "-0.025em",
    heroGreeting: { zh: "\u89C4\u5212\u3001\u641C\u7D22\u3001\u6784\u5EFA\u4E00\u5207", en: "Plan, search, build anything" },
    desc: "\u66FF\u6362\u4E3A Cursor \u54C1\u724C\u56FE\u6807\u3001\u6807\u9898\u4E0E Geist + JetBrains Mono \u5B57\u4F53"
  }
});
var BRAND_PRESET_LIST = Object.freeze(Object.values(BRAND_PRESET_META));
function resolveClaudeGreeting(isZh, hour) {
  if (hour >= 5 && hour < 12) return isZh ? "\u65E9\u4E0A\u597D\uFF0C\u4ECA\u5929\u60F3\u5148\u505A\u70B9\u4EC0\u4E48\uFF1F" : "Good morning \u2014 what\u2019s first?";
  if (hour >= 12 && hour < 14) return isZh ? "\u5348\u95F4\u597D\uFF0C\u63A5\u4E0B\u6765\u6709\u4EC0\u4E48\u5B89\u6392\uFF1F" : "What\u2019s on the agenda today?";
  if (hour >= 14 && hour < 18) return isZh ? "\u4E0B\u5348\u597D\uFF0C\u6765\u70B9\u7075\u611F\u548C Claude\uFF1F" : "Good afternoon \u2014 what\u2019s next?";
  if (hour >= 18 && hour < 22) return isZh ? "\u665A\u4E0A\u597D\uFF0C\u4ECA\u5929\u60F3\u4E00\u8D77\u505A\u70B9\u4EC0\u4E48\uFF1F" : "Good evening \u2014 how can I help?";
  return isZh ? "\u591C\u6DF1\u4E86\uFF0C\u8FD8\u5728\u5FD9\u4EC0\u4E48\uFF1F" : "Burning the midnight oil?";
}
function resolveHeroGreeting(identity, { isZh = true, hour = (/* @__PURE__ */ new Date()).getHours() } = {}) {
  const customGreeting = typeof identity?.customGreeting === "string" ? identity.customGreeting.trim() : "";
  if (customGreeting) return customGreeting;
  const spec = identity?.preset?.heroGreeting;
  if (!spec) return null;
  if (spec.type === "claude-time") return resolveClaudeGreeting(isZh, hour);
  return isZh ? spec.zh : spec.en;
}
function normalizeFontStyleId(raw) {
  if (raw === "serif") return "claude";
  if (raw === "sans") return "inter";
  return FONT_STYLE_META[raw] ? raw : "auto";
}
var BACKGROUND_PRESET_META = Object.freeze({
  aurora: {
    id: "aurora",
    label: "\u6781\u5149\u5F25\u6563",
    labelEn: "Aurora Glow",
    light: "radial-gradient(120% 90% at 12% 10%, rgba(99,102,241,.28) 0%, transparent 56%), radial-gradient(100% 85% at 88% 18%, rgba(20,184,166,.26) 0%, transparent 54%), radial-gradient(95% 85% at 50% 96%, rgba(236,72,153,.18) 0%, transparent 58%), linear-gradient(145deg, #f4f7ff 0%, #eefaf8 52%, #fdf4fa 100%)",
    dark: "radial-gradient(115% 88% at 14% 12%, rgba(99,102,241,.36) 0%, transparent 56%), radial-gradient(95% 80% at 86% 20%, rgba(20,184,166,.30) 0%, transparent 54%), radial-gradient(90% 80% at 52% 95%, rgba(217,70,239,.22) 0%, transparent 58%), linear-gradient(150deg, #0b1020 0%, #0d1720 55%, #161124 100%)"
  },
  sunset: {
    id: "sunset",
    label: "\u6696\u971E\u5FAE\u5149",
    labelEn: "Warm Sunset",
    light: "radial-gradient(110% 85% at 15% 15%, rgba(251,146,60,.30) 0%, transparent 56%), radial-gradient(95% 85% at 85% 22%, rgba(244,63,94,.22) 0%, transparent 54%), radial-gradient(95% 80% at 50% 95%, rgba(250,204,21,.22) 0%, transparent 56%), linear-gradient(150deg, #fff7ed 0%, #fff1f2 52%, #fefce8 100%)",
    dark: "radial-gradient(110% 85% at 16% 14%, rgba(234,88,12,.34) 0%, transparent 56%), radial-gradient(95% 80% at 84% 22%, rgba(225,29,72,.28) 0%, transparent 54%), radial-gradient(90% 80% at 48% 95%, rgba(217,119,6,.24) 0%, transparent 58%), linear-gradient(150deg, #1b1210 0%, #1d1117 55%, #18130d 100%)"
  },
  ocean: {
    id: "ocean",
    label: "\u6DF1\u6D77\u9752\u5C9A",
    labelEn: "Deep Ocean",
    light: "radial-gradient(115% 85% at 14% 12%, rgba(14,165,233,.28) 0%, transparent 56%), radial-gradient(100% 85% at 86% 24%, rgba(59,130,246,.24) 0%, transparent 56%), radial-gradient(95% 80% at 45% 96%, rgba(6,182,212,.22) 0%, transparent 56%), linear-gradient(150deg, #eff8ff 0%, #ecfeff 54%, #eef2ff 100%)",
    dark: "radial-gradient(115% 85% at 15% 14%, rgba(14,165,233,.34) 0%, transparent 56%), radial-gradient(100% 82% at 86% 24%, rgba(37,99,235,.30) 0%, transparent 56%), radial-gradient(90% 80% at 48% 96%, rgba(6,182,212,.24) 0%, transparent 56%), linear-gradient(150deg, #08121f 0%, #091926 55%, #0c1224 100%)"
  },
  mist: {
    id: "mist",
    label: "\u6E05\u5C9A\u8584\u96FE",
    labelEn: "Soft Mist",
    light: "radial-gradient(110% 85% at 20% 14%, rgba(148,163,184,.28) 0%, transparent 58%), radial-gradient(95% 85% at 82% 82%, rgba(99,102,241,.16) 0%, transparent 56%), linear-gradient(150deg, #f8fafc 0%, #f1f5f9 52%, #eef2f7 100%)",
    dark: "radial-gradient(110% 85% at 20% 14%, rgba(148,163,184,.20) 0%, transparent 58%), radial-gradient(95% 85% at 82% 82%, rgba(99,102,241,.22) 0%, transparent 56%), linear-gradient(150deg, #11141a 0%, #151922 55%, #12151e 100%)"
  },
  midnight: {
    id: "midnight",
    label: "\u661F\u591C\u975B\u84DD",
    labelEn: "Midnight Indigo",
    light: "radial-gradient(115% 85% at 18% 12%, rgba(79,70,229,.26) 0%, transparent 56%), radial-gradient(95% 85% at 84% 78%, rgba(139,92,246,.24) 0%, transparent 56%), linear-gradient(150deg, #eef2ff 0%, #f3f0ff 55%, #ede9fe 100%)",
    dark: "radial-gradient(115% 85% at 18% 12%, rgba(79,70,229,.40) 0%, transparent 56%), radial-gradient(95% 85% at 84% 78%, rgba(124,58,237,.32) 0%, transparent 56%), linear-gradient(150deg, #090b18 0%, #101124 55%, #140f26 100%)"
  },
  paper: {
    id: "paper",
    label: "\u6696\u767D\u5BA3\u7EB8",
    labelEn: "Warm Paper",
    light: "radial-gradient(110% 90% at 18% 14%, rgba(217,119,87,.16) 0%, transparent 56%), radial-gradient(95% 85% at 84% 84%, rgba(180,147,108,.18) 0%, transparent 58%), linear-gradient(150deg, #faf7f2 0%, #f5efe6 55%, #f3ece2 100%)",
    dark: "radial-gradient(110% 90% at 18% 14%, rgba(217,119,87,.22) 0%, transparent 56%), radial-gradient(95% 85% at 84% 84%, rgba(180,147,108,.18) 0%, transparent 58%), linear-gradient(150deg, #191614 0%, #1e1a16 55%, #181512 100%)"
  },
  sage: {
    id: "sage",
    label: "\u677E\u70DF\u9752\u7EFF",
    labelEn: "Misty Sage",
    light: "radial-gradient(110% 88% at 16% 16%, rgba(16,185,129,.20) 0%, transparent 56%), radial-gradient(95% 85% at 84% 82%, rgba(132,204,22,.16) 0%, transparent 56%), linear-gradient(150deg, #f3faf6 0%, #eef7f1 55%, #f4f7ef 100%)",
    dark: "radial-gradient(110% 88% at 16% 16%, rgba(16,185,129,.26) 0%, transparent 56%), radial-gradient(95% 85% at 84% 82%, rgba(101,163,13,.20) 0%, transparent 56%), linear-gradient(150deg, #0d1714 0%, #111c18 55%, #131b15 100%)"
  },
  amber: {
    id: "amber",
    label: "\u6668\u66E6\u6696\u91D1",
    labelEn: "Golden Dawn",
    light: "radial-gradient(110% 88% at 22% 12%, rgba(245,158,11,.22) 0%, transparent 56%), radial-gradient(95% 85% at 82% 84%, rgba(217,119,87,.18) 0%, transparent 56%), linear-gradient(150deg, #fffbeb 0%, #fef7e8 55%, #fdf2e9 100%)",
    dark: "radial-gradient(110% 88% at 22% 12%, rgba(245,158,11,.26) 0%, transparent 56%), radial-gradient(95% 85% at 82% 84%, rgba(217,119,87,.22) 0%, transparent 56%), linear-gradient(150deg, #1b160e 0%, #201911 55%, #1b1411 100%)"
  },
  slate: {
    id: "slate",
    label: "\u6781\u591C\u77F3\u58A8",
    labelEn: "Graphite Slate",
    light: "radial-gradient(115% 85% at 18% 14%, rgba(71,85,105,.18) 0%, transparent 58%), radial-gradient(95% 85% at 84% 82%, rgba(100,116,139,.16) 0%, transparent 56%), linear-gradient(150deg, #f3f5f8 0%, #eaeef3 55%, #e5e9f0 100%)",
    dark: "radial-gradient(115% 85% at 18% 14%, rgba(148,163,184,.16) 0%, transparent 58%), radial-gradient(95% 85% at 84% 82%, rgba(71,85,105,.24) 0%, transparent 56%), linear-gradient(150deg, #0d0f13 0%, #13161c 55%, #0f1217 100%)"
  }
});
var BACKGROUND_PRESET_LIST = Object.freeze(Object.values(BACKGROUND_PRESET_META));
function sanitizeCustomFontFamily(raw) {
  if (typeof raw !== "string") return "";
  const head = raw.split(/[;{}\r\n<>]/)[0] ?? "";
  const cleaned = head.split(",").map((part) => part.replace(/[\\]/g, "").replace(/^['"]+|['"]+$/g, "").trim()).filter(Boolean).map((part) => /^[a-zA-Z0-9-]+$/.test(part) ? part : `"${part.replace(/"/g, "")}"`);
  return cleaned.join(", ");
}
function prependFontStack(customFont, fallbackStack) {
  if (!customFont) return fallbackStack;
  return `${customFont}, ${fallbackStack}`;
}
var STYLE_FONT_MAP = Object.freeze({
  geist: { ui: GEIST_SANS_STACK, prose: GEIST_SANS_STACK, code: MONO_FONT_STACK },
  jakarta: { ui: JAKARTA_SANS_STACK, prose: JAKARTA_SANS_STACK, code: MONO_FONT_STACK },
  outfit: { ui: OUTFIT_SANS_STACK, prose: OUTFIT_SANS_STACK, code: MONO_FONT_STACK },
  editorial: { ui: LORA_SERIF_STACK, prose: LORA_SERIF_STACK, code: MONO_FONT_STACK },
  claude: { ui: SERIF_FONT_STACK, prose: SERIF_FONT_STACK, code: MONO_FONT_STACK },
  fangsong: { ui: FANGSONG_FONT_STACK, prose: FANGSONG_FONT_STACK, code: MONO_FONT_STACK },
  kaiti: { ui: KAITI_FONT_STACK, prose: KAITI_FONT_STACK, code: MONO_FONT_STACK },
  inter: { ui: SANS_FONT_STACK, prose: SANS_FONT_STACK, code: MONO_FONT_STACK },
  mono: { ui: FIRA_MONO_STACK, prose: FIRA_MONO_STACK, code: FIRA_MONO_STACK }
});
function resolveFontProfile(config, presetId) {
  const styleId = normalizeFontStyleId(config?.fontStyle);
  const preset = BRAND_PRESET_META[presetId] ?? BRAND_PRESET_META.deepseek;
  const customFont = sanitizeCustomFontFamily(config?.customFontFamily);
  const customFontFile = typeof config?.customFontFile === "string" && /^\/dsh-theme-integration\/fonts\/custom\/[a-f0-9-]{36}\.(woff2|ttf|otf)$/.test(config.customFontFile.trim()) ? config.customFontFile.trim() : "";
  const codeFontStyle = CODE_FONT_STYLE_META[config?.codeFontStyle] ? config.codeFontStyle : "auto";
  const rawFontSize = Number(config?.fontSize);
  const fontSize = Number.isFinite(rawFontSize) && rawFontSize > 0 ? Math.max(12, Math.min(20, Math.round(rawFontSize))) : 0;
  const rawLineHeight = Number(config?.fontLineHeight);
  const fontLineHeight = Number.isFinite(rawLineHeight) && rawLineHeight > 0 ? Math.max(130, Math.min(210, Math.round(rawLineHeight))) : 0;
  const rawWeight = Number(config?.fontWeight);
  const fontWeight = [300, 350, 400, 500, 600].includes(rawWeight) ? rawWeight : 0;
  let base;
  if (styleId === "auto") {
    if (preset.brandFontStyle === "default") {
      base = {
        styleId,
        effectiveStyle: "default",
        brandFont: "var(--dsw-font-family)",
        heroFont: "var(--dsw-font-family)",
        uiFont: null,
        proseFont: null,
        codeFont: null
      };
    } else {
      base = {
        styleId,
        effectiveStyle: preset.brandFontStyle,
        brandFont: preset.brandFont,
        heroFont: preset.brandFont,
        uiFont: preset.uiFont,
        proseFont: preset.proseFont,
        codeFont: preset.codeFont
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
      codeFont: entry.code
    };
  } else {
    base = {
      styleId: "default",
      effectiveStyle: "default",
      brandFont: "var(--dsw-font-family)",
      heroFont: "var(--dsw-font-family)",
      uiFont: null,
      proseFont: null,
      codeFont: null
    };
  }
  const leadingFonts = [];
  if (customFontFile) leadingFonts.push('"DSH Theme Custom"');
  if (customFont) leadingFonts.push(customFont);
  const customPrefix = leadingFonts.join(", ");
  let uiFont = base.uiFont;
  let proseFont = base.proseFont;
  let brandFont = base.brandFont;
  let heroFont = base.heroFont;
  let codeFont = base.codeFont;
  let effectiveStyle = base.effectiveStyle;
  if (customPrefix) {
    const fallbackUi = uiFont ?? GEIST_SANS_STACK;
    const fallbackProse = proseFont ?? fallbackUi;
    const fallbackBrand = effectiveStyle === "default" ? fallbackUi : brandFont;
    effectiveStyle = effectiveStyle === "default" ? "custom" : effectiveStyle;
    brandFont = prependFontStack(customPrefix, fallbackBrand);
    heroFont = prependFontStack(customPrefix, fallbackBrand);
    uiFont = prependFontStack(customPrefix, fallbackUi);
    proseFont = prependFontStack(customPrefix, fallbackProse);
    if (styleId === "mono") {
      codeFont = prependFontStack(customPrefix, codeFont ?? FIRA_MONO_STACK);
    } else {
      codeFont = codeFont ?? MONO_FONT_STACK;
    }
  }
  if (codeFontStyle !== "auto") {
    if (codeFontStyle === "inherit") {
      codeFont = uiFont ?? "inherit";
    } else {
      codeFont = CODE_FONT_STYLE_META[codeFontStyle].stack;
    }
    if (effectiveStyle === "default") effectiveStyle = "custom";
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
    fontWeight
  };
}
function resolveBrandIdentity(config) {
  const preset = BRAND_PRESET_META[config?.brandPreset] ?? BRAND_PRESET_META.deepseek;
  const customTitle = typeof config?.customTitle === "string" ? config.customTitle.trim() : "";
  const customGreeting = typeof config?.customGreeting === "string" ? config.customGreeting.trim() : "";
  const customFontFamily = typeof config?.customFontFamily === "string" ? config.customFontFamily.trim() : "";
  const rawAccent = typeof config?.accentColor === "string" ? config.accentColor.trim() : "";
  const customAccent = /^#[0-9a-fA-F]{6}$/.test(rawAccent) ? rawAccent.toLowerCase() : null;
  const accent = customAccent ?? preset.accent ?? null;
  const fontProfile = resolveFontProfile(config, preset.id);
  const active = preset.id !== "deepseek" || customTitle.length > 0 || customGreeting.length > 0;
  return {
    active,
    preset,
    accent,
    customAccent,
    iconBrand: preset.iconBrand,
    title: customTitle || preset.title,
    customGreeting,
    customFontFamily,
    fontStyle: fontProfile.styleId,
    fontProfile
  };
}
var VENDOR_SLUG_PREFIX = /^(?:anthropic|openai|google|deepseek|meta-llama|meta|mistralai|mistral|qwen|x-ai|xai|moonshotai|moonshot|z-ai|zhipu|zhipuai|minimax|bytedance|volcengine|cohere|perplexity|nvidia)\//i;
function detectModelBrand(modelId, modelName, providerId) {
  const combined = `${modelId ?? ""} ${modelName ?? ""}`.trim();
  if (/antigravity/i.test(combined)) return "antigravity";
  if (/claude|anthropic|sonnet|opus|haiku/i.test(combined)) return "claude";
  if (/(?:^|[^a-z])gpt(?:[^a-z]|$)|chatgpt|openai|codex|(?:^|[-/\s])o[134](?:$|[-.@\s])/i.test(combined)) return "openai";
  if (/gemini|gemma|google/i.test(combined)) return "gemini";
  if (/grok|\bxai\b|x-ai/i.test(combined)) return "grok";
  if (/deepseek/i.test(combined)) return "deepseek";
  if (/kimi|moonshot/i.test(combined)) return "kimi";
  if (/(?:^|[^a-z])glm(?:[^a-z]|$)|chatglm|zhipu|\bzai\b|z-ai/i.test(combined)) return "glm";
  if (/qwen/i.test(combined)) return "qwen";
  if (/\bllama\b|meta-llama|codellama/i.test(combined)) return "llama";
  if (/mistral|mixtral|codestral|pixtral|ministral|devstral|magistral/i.test(combined)) return "mistral";
  if (/minimax|\babab\d/i.test(combined)) return "minimax";
  if (/doubao|bytedance|volcengine|(?:^|[-/\s])seed(?:$|[-_\d])/i.test(combined)) return "doubao";
  if (/^(?:auto|default|composer)(?:$|[-_@\s])/i.test(String(modelId ?? "").trim()) || /\bcomposer\b/i.test(combined)) return "cursor";
  const provider = String(providerId ?? "").toLowerCase();
  if (provider === "antigravity") return "antigravity";
  if (provider === "anthropic" || provider === "claude") return "claude";
  if (provider === "openai" || provider === "chatgpt" || provider === "codex") return "openai";
  if (provider === "google" || provider === "gemini") return "gemini";
  if (provider === "xai" || provider === "grok") return "grok";
  if (provider === "deepseek") return "deepseek";
  if (provider === "kimi" || provider === "moonshot") return "kimi";
  if (provider === "glm" || provider === "zhipu" || provider === "zai") return "glm";
  if (provider === "qwen" || provider === "alibaba") return "qwen";
  if (provider === "meta" || provider === "llama") return "llama";
  if (provider === "mistral" || provider === "mistralai") return "mistral";
  if (provider === "minimax") return "minimax";
  if (provider === "doubao" || provider === "bytedance" || provider === "volcengine" || provider === "ark") return "doubao";
  if (provider === "cursor") return "cursor";
  return "generic";
}
function formatPickerModelName(name, providerId) {
  if (typeof name !== "string") return "";
  let trimmed = name.trim();
  if (!trimmed) return "";
  if (providerId === "cursor") {
    const stripped = trimmed.replace(/^Cursor\s+/i, "").trim();
    if (stripped) trimmed = stripped;
  }
  if (!/\s/.test(trimmed) && VENDOR_SLUG_PREFIX.test(trimmed)) {
    const stripped = trimmed.replace(VENDOR_SLUG_PREFIX, "").trim();
    if (stripped) return stripped;
  }
  return trimmed;
}
function formatEffortLabel(effort, locale = "zh") {
  if (!effort) return "";
  const id = String(effort.id ?? effort.name ?? "").trim().toLowerCase();
  const labels = locale === "en" ? EFFORT_LABELS_EN : EFFORT_LABELS_ZH;
  return labels[id] ?? String(effort.name ?? effort.id ?? "");
}
function resolveEffortState(snapshot, locale = "zh") {
  const isEn = locale === "en";
  const empty = {
    efforts: [],
    index: -1,
    effectiveId: void 0,
    activeEffort: null,
    isBinaryToggle: false,
    ends: isEn ? ["Faster", "Stronger"] : ["\u66F4\u5FEB", "\u66F4\u5F3A"]
  };
  const current = snapshot?.current;
  if (!current || !Array.isArray(snapshot?.groups)) return empty;
  const group = snapshot.groups.find((g) => g.id === current.provider);
  const model = group?.models?.find((m) => m.id === current.model);
  const efforts = Array.isArray(model?.reasoning?.efforts) ? model.reasoning.efforts : [];
  if (!efforts.length) return empty;
  const requested = current.reasoningEffort ?? model.reasoning.defaultEffort ?? efforts[0].id;
  let index = efforts.findIndex((item) => item.id === requested);
  if (index < 0) index = 0;
  const activeEffort = efforts[index];
  const isBinaryToggle = efforts.length === 2 && efforts.every((item) => BINARY_EFFORT_IDS.has(String(item.id).toLowerCase()));
  return {
    efforts,
    index,
    effectiveId: activeEffort.id,
    activeEffort,
    isBinaryToggle,
    ends: isBinaryToggle ? isEn ? ["Off", "On"] : ["\u5173\u95ED", "\u5F00\u542F"] : isEn ? ["Faster", "Stronger"] : ["\u66F4\u5FEB", "\u66F4\u5F3A"]
  };
}
function resolveEffortAccent(effortState) {
  const efforts = effortState?.efforts;
  if (!Array.isArray(efforts) || efforts.length === 0) return "none";
  const index = effortState.index ?? 0;
  if (efforts.length > 1 && index === efforts.length - 1) return "apex";
  if (index === 0) return "low";
  if (efforts.length >= 3 && index >= Math.ceil((efforts.length - 1) * 0.66)) return "high";
  return "medium";
}

// client/service-utils.js
var ALL_BACKGROUND_REGIONS = Object.freeze(["main", "sidebar", "rightPanel", "cards"]);
var DEFAULT_THEME_CONFIG = Object.freeze({
  brandPreset: "deepseek",
  customTitle: "",
  customGreeting: "",
  accentColor: "auto",
  fontStyle: "auto",
  customFontFamily: "",
  customFontFile: "",
  codeFontStyle: "auto",
  fontSize: 0,
  fontLineHeight: 0,
  fontWeight: 0,
  backgroundMode: "none",
  backgroundPreset: "aurora",
  backgroundImage: "",
  backgroundUrl: "",
  backgroundFit: "cover",
  backgroundOpacity: 82,
  backgroundBlur: 0,
  backgroundMaskColor: "auto",
  backgroundMaskOpacity: 32,
  backgroundRegions: ALL_BACKGROUND_REGIONS.join(","),
  cardOpacity: 82,
  cardBlur: 12,
  enhancedModelPicker: true,
  pickerSurface: "solid",
  pickerShowVendorPills: true,
  pickerShowDescriptions: true,
  messageActions: true
});
var VALID_BG_MODES = /* @__PURE__ */ new Set(["none", "preset", "image", "url"]);
var VALID_BG_FITS = /* @__PURE__ */ new Set(["cover", "contain", "tile"]);
var VALID_BG_MASK_MODES = /* @__PURE__ */ new Set(["auto", "dark", "light", "accent"]);
var VALID_CODE_FONT_STYLES = /* @__PURE__ */ new Set(["auto", "jetbrains", "fira", "cascadia", "inherit"]);
var VALID_FONT_WEIGHTS = /* @__PURE__ */ new Set([0, 300, 350, 400, 500, 600]);
var VALID_PICKER_SURFACES = /* @__PURE__ */ new Set(["solid", "frosted"]);
var HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
var CUSTOM_FONT_URL_RE = /^\/dsh-theme-integration\/fonts\/custom\/[a-f0-9-]{36}\.(woff2|ttf|otf)$/;
function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}
function normalizeMaskColor(raw) {
  if (typeof raw !== "string") return DEFAULT_THEME_CONFIG.backgroundMaskColor;
  const trimmed = raw.trim();
  if (VALID_BG_MASK_MODES.has(trimmed)) return trimmed;
  if (HEX_COLOR_RE.test(trimmed)) return trimmed.toLowerCase();
  return DEFAULT_THEME_CONFIG.backgroundMaskColor;
}
function normalizeAccentColor(raw) {
  if (typeof raw !== "string") return DEFAULT_THEME_CONFIG.accentColor;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "auto") return "auto";
  if (HEX_COLOR_RE.test(trimmed)) return trimmed.toLowerCase();
  return DEFAULT_THEME_CONFIG.accentColor;
}
function isSafeCustomFontUrl(raw) {
  return typeof raw === "string" && CUSTOM_FONT_URL_RE.test(raw.trim());
}
function parseBackgroundRegions(raw) {
  if (Array.isArray(raw)) {
    return ALL_BACKGROUND_REGIONS.filter((id) => raw.includes(id));
  }
  if (typeof raw === "string") {
    const tokens = new Set(raw.split(",").map((s) => s.trim()).filter(Boolean));
    return ALL_BACKGROUND_REGIONS.filter((id) => tokens.has(id));
  }
  return [...ALL_BACKGROUND_REGIONS];
}
function serializeBackgroundRegions(list) {
  return parseBackgroundRegions(list).join(",");
}
function readService(scope, name) {
  if (typeof scope?.get === "function") return scope.get(name);
  return scope?.[name];
}
function pickSlotPriority(slots, slotName) {
  const existing = typeof slots?.entries === "function" ? slots.entries(slotName) ?? [] : [];
  const taken = new Set(existing.map((entry) => entry?.options?.priority ?? 0));
  for (const candidate of [-5, -4, -3, -2, -1, -6, -7, -8, -9]) {
    if (!taken.has(candidate)) return candidate;
  }
  return -5;
}
function normalizeThemeConfig(value) {
  const brandPreset = typeof value?.brandPreset === "string" && value.brandPreset ? value.brandPreset : DEFAULT_THEME_CONFIG.brandPreset;
  const customTitle = typeof value?.customTitle === "string" ? value.customTitle : "";
  const customGreeting = typeof value?.customGreeting === "string" ? value.customGreeting : "";
  const accentColor = normalizeAccentColor(value?.accentColor);
  const fontStyle = typeof value?.fontStyle === "string" && value.fontStyle ? value.fontStyle : DEFAULT_THEME_CONFIG.fontStyle;
  const customFontFamily = typeof value?.customFontFamily === "string" ? value.customFontFamily : "";
  const customFontFile = isSafeCustomFontUrl(value?.customFontFile) ? value.customFontFile.trim() : "";
  const codeFontStyle = VALID_CODE_FONT_STYLES.has(value?.codeFontStyle) ? value.codeFontStyle : DEFAULT_THEME_CONFIG.codeFontStyle;
  const rawFontSize = Number(value?.fontSize);
  const fontSize = Number.isFinite(rawFontSize) && rawFontSize > 0 ? Math.max(12, Math.min(20, Math.round(rawFontSize))) : 0;
  const rawLineHeight = Number(value?.fontLineHeight);
  const fontLineHeight = Number.isFinite(rawLineHeight) && rawLineHeight > 0 ? Math.max(130, Math.min(210, Math.round(rawLineHeight))) : 0;
  const rawFontWeight = Number(value?.fontWeight);
  const fontWeight = VALID_FONT_WEIGHTS.has(rawFontWeight) ? rawFontWeight : 0;
  const backgroundMode = VALID_BG_MODES.has(value?.backgroundMode) ? value.backgroundMode : DEFAULT_THEME_CONFIG.backgroundMode;
  const backgroundPreset = typeof value?.backgroundPreset === "string" && value.backgroundPreset ? value.backgroundPreset : DEFAULT_THEME_CONFIG.backgroundPreset;
  const backgroundImage = typeof value?.backgroundImage === "string" ? value.backgroundImage : "";
  const backgroundUrl = typeof value?.backgroundUrl === "string" ? value.backgroundUrl : "";
  const backgroundFit = VALID_BG_FITS.has(value?.backgroundFit) ? value.backgroundFit : DEFAULT_THEME_CONFIG.backgroundFit;
  const rawBgOpacity = Number(value?.backgroundOpacity);
  const backgroundOpacity = Number.isFinite(rawBgOpacity) && rawBgOpacity > 0 ? Math.max(10, Math.min(100, Math.round(rawBgOpacity))) : DEFAULT_THEME_CONFIG.backgroundOpacity;
  const backgroundBlur = clampNumber(value?.backgroundBlur, 0, 24, DEFAULT_THEME_CONFIG.backgroundBlur);
  const backgroundMaskColor = normalizeMaskColor(value?.backgroundMaskColor);
  const backgroundMaskOpacity = clampNumber(value?.backgroundMaskOpacity, 0, 95, DEFAULT_THEME_CONFIG.backgroundMaskOpacity);
  const backgroundRegions = value?.backgroundRegions === void 0 ? DEFAULT_THEME_CONFIG.backgroundRegions : serializeBackgroundRegions(value.backgroundRegions);
  const cardOpacity = clampNumber(value?.cardOpacity, 40, 100, DEFAULT_THEME_CONFIG.cardOpacity);
  const cardBlur = clampNumber(value?.cardBlur, 0, 24, DEFAULT_THEME_CONFIG.cardBlur);
  const enhancedModelPicker = value?.enhancedModelPicker !== false;
  const pickerSurface = VALID_PICKER_SURFACES.has(value?.pickerSurface) ? value.pickerSurface : DEFAULT_THEME_CONFIG.pickerSurface;
  const pickerShowVendorPills = value?.pickerShowVendorPills !== false;
  const pickerShowDescriptions = value?.pickerShowDescriptions !== false;
  const messageActions = value?.messageActions !== false;
  return {
    brandPreset,
    customTitle,
    customGreeting,
    accentColor,
    fontStyle,
    customFontFamily,
    customFontFile,
    codeFontStyle,
    fontSize,
    fontLineHeight,
    fontWeight,
    backgroundMode,
    backgroundPreset,
    backgroundImage,
    backgroundUrl,
    backgroundFit,
    backgroundOpacity,
    backgroundBlur,
    backgroundMaskColor,
    backgroundMaskOpacity,
    backgroundRegions,
    cardOpacity,
    cardBlur,
    enhancedModelPicker,
    pickerSurface,
    pickerShowVendorPills,
    pickerShowDescriptions,
    messageActions
  };
}
function watchThemeConfig(child, onChange) {
  let stopped = false;
  let unregisterConfigWatcher = null;
  const emit = (value) => {
    if (!stopped) onChange(normalizeThemeConfig(value));
  };
  const attachForms = (forms) => {
    if (stopped) return;
    if (unregisterConfigWatcher) {
      unregisterConfigWatcher();
      unregisterConfigWatcher = null;
    }
    unregisterConfigWatcher = forms.whileServed(["theme-integration"], () => {
      const scope = forms.get?.("theme-integration");
      const read = () => scope?.getSnapshot?.()?.value;
      emit(read());
      const unsub = typeof scope?.subscribe === "function" ? scope.subscribe(() => emit(read())) : null;
      return () => {
        unsub?.();
        emit(DEFAULT_THEME_CONFIG);
      };
    });
  };
  const directForms = readService(child, "configForms");
  if (directForms && typeof directForms.whileServed === "function") {
    attachForms(directForms);
  } else if (typeof child?.inject === "function") {
    let attached = false;
    child.inject(["configForms"], (formsChild) => {
      const forms = readService(formsChild, "configForms");
      if (!forms || typeof forms.whileServed !== "function") return;
      attached = true;
      attachForms(forms);
    });
    if (!attached) emit(DEFAULT_THEME_CONFIG);
  } else {
    emit(DEFAULT_THEME_CONFIG);
  }
  return () => {
    stopped = true;
    unregisterConfigWatcher?.();
    unregisterConfigWatcher = null;
  };
}

// client/background.js
var BG_LAYER_ATTR = "data-ti-bg-layer";
var BG_MASK_ATTR = "data-ti-bg-mask";
var BG_ACTIVE_ATTR = "data-ti-bg-active";
var BG_REGIONS_ATTR = "data-ti-bg-regions";
var BG_STYLE_ATTR = "data-ti-bg-style";
var HOST_BG_PREFIX = "/dsh-theme-integration/bg/file/";
function isSafeBackgroundUrl(raw) {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed || /[\r\n"'()\\<>]/.test(trimmed)) return false;
  if (trimmed.startsWith(HOST_BG_PREFIX)) {
    const fileName = trimmed.slice(HOST_BG_PREFIX.length);
    return /^[a-f0-9-]{36}\.(png|jpe?g|webp|gif|avif)$/.test(fileName);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
function escapeCssUrl(url) {
  return String(url).replace(/["\\]/g, "\\$&");
}
function resolveHostedUrl(pathOrUrl, doc) {
  const trimmed = String(pathOrUrl ?? "").trim();
  if (trimmed.startsWith(HOST_BG_PREFIX)) {
    try {
      if (doc?.baseURI) {
        return new URL(trimmed, doc.baseURI).href;
      }
    } catch {
    }
  }
  return trimmed;
}
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
function resolveMaskColors(maskColor, maskOpacity) {
  const alpha = Number((Math.max(0, Math.min(95, maskOpacity)) / 100).toFixed(3));
  if (alpha <= 0) {
    return { light: "transparent", dark: "transparent" };
  }
  if (maskColor === "dark") {
    const c = `rgba(0,0,0,${alpha})`;
    return { light: c, dark: c };
  }
  if (maskColor === "light") {
    const c = `rgba(255,255,255,${alpha})`;
    return { light: c, dark: c };
  }
  if (maskColor === "accent") {
    const pct = Math.round(alpha * 100);
    const c = `color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) ${pct}%,transparent)`;
    return { light: c, dark: c };
  }
  if (/^#[0-9a-f]{6}$/i.test(maskColor)) {
    const c = hexToRgba(maskColor, alpha);
    return { light: c, dark: c };
  }
  return {
    light: `rgba(255,255,255,${alpha})`,
    dark: `rgba(10,12,16,${alpha})`
  };
}
function resolveBackgroundSpec(config, doc) {
  const mode = config?.backgroundMode ?? "none";
  const fit = config?.backgroundFit ?? "cover";
  const rawOpacity = Number(config?.backgroundOpacity);
  const opacity = Number.isFinite(rawOpacity) && rawOpacity > 0 ? Math.max(10, Math.min(100, Math.round(rawOpacity))) : 82;
  const blur = Number.isFinite(Number(config?.backgroundBlur)) ? Math.max(0, Math.min(24, Math.round(Number(config.backgroundBlur)))) : 0;
  const maskColor = normalizeMaskColor(config?.backgroundMaskColor);
  const maskOpacity = Number.isFinite(Number(config?.backgroundMaskOpacity)) ? Math.max(0, Math.min(95, Math.round(Number(config.backgroundMaskOpacity)))) : 32;
  const cardOpacity = Number.isFinite(Number(config?.cardOpacity)) ? Math.max(40, Math.min(100, Math.round(Number(config.cardOpacity)))) : 82;
  const cardBlur = Number.isFinite(Number(config?.cardBlur)) ? Math.max(0, Math.min(24, Math.round(Number(config.cardBlur)))) : 12;
  const regions = parseBackgroundRegions(config?.backgroundRegions);
  if (mode === "none" || regions.length === 0) {
    return {
      active: false,
      mode,
      fit,
      opacity,
      blur,
      maskColor,
      maskOpacity,
      cardOpacity,
      cardBlur,
      regions,
      lightCss: null,
      darkCss: null
    };
  }
  if (mode === "preset") {
    const preset = BACKGROUND_PRESET_META[config?.backgroundPreset] ?? BACKGROUND_PRESET_META.aurora;
    return {
      active: true,
      mode,
      presetId: preset.id,
      fit: "cover",
      opacity,
      blur,
      maskColor,
      maskOpacity,
      cardOpacity,
      cardBlur,
      regions,
      lightCss: preset.light,
      darkCss: preset.dark
    };
  }
  const source = mode === "image" ? config?.backgroundImage : config?.backgroundUrl;
  if (!isSafeBackgroundUrl(source)) {
    return {
      active: false,
      mode,
      fit,
      opacity,
      blur,
      maskColor,
      maskOpacity,
      cardOpacity,
      cardBlur,
      regions,
      lightCss: null,
      darkCss: null
    };
  }
  const resolved = resolveHostedUrl(source, doc);
  const bgUrl = `url("${escapeCssUrl(resolved)}")`;
  return {
    active: true,
    mode,
    source: resolved,
    fit,
    opacity,
    blur,
    maskColor,
    maskOpacity,
    cardOpacity,
    cardBlur,
    regions,
    lightCss: bgUrl,
    darkCss: bgUrl
  };
}
function buildBackgroundCss(spec) {
  if (!spec?.active) return "";
  const regionSet = new Set(spec.regions ?? []);
  const hasMain = regionSet.has("main");
  const hasSidebar = regionSet.has("sidebar");
  const hasRightPanel = regionSet.has("rightPanel");
  const hasCards = regionSet.has("cards");
  const layerOpacity = Number((spec.opacity / 100).toFixed(3));
  const bgSize = spec.fit === "tile" ? "auto" : spec.fit === "contain" ? "contain" : "cover";
  const bgRepeat = spec.fit === "tile" ? "repeat" : "no-repeat";
  const blurFilter = spec.blur > 0 ? `blur(${spec.blur}px)` : "none";
  const blurScale = spec.blur > 0 ? "scale(1.06)" : "none";
  const mask = resolveMaskColors(spec.maskColor, spec.maskOpacity);
  const rules = [
    // Always clear document roots & Windows Electron AppFrame (div:has(> [data-shell-overlay]))
    // so the fixed backdrop and mask layers are never occluded by the outer chrome frame.
    `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] #root{background:transparent!important;background-color:transparent!important}`,
    `html[${BG_ACTIVE_ATTR}="true"] div:has(> [data-shell-overlay]){background:transparent!important;background-color:transparent!important;--dsh-windows-content-radius:0px!important}`,
    `[${BG_LAYER_ATTR}="true"]{position:fixed;inset:0;z-index:-2;pointer-events:none;background-image:${spec.lightCss};background-size:${bgSize};background-position:center;background-repeat:${bgRepeat};opacity:${layerOpacity};filter:${blurFilter};transform:${blurScale};transition:opacity 160ms ease,filter 160ms ease}`,
    `body[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"],[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"]{background-image:${spec.darkCss}}`,
    `[${BG_MASK_ATTR}="true"]{position:fixed;inset:0;z-index:-1;pointer-events:none;background:${mask.light};transition:background-color 160ms ease}`,
    `body[data-ds-dark-theme] [${BG_MASK_ATTR}="true"],[data-ds-dark-theme] [${BG_MASK_ATTR}="true"]{background:${mask.dark}}`
  ];
  if (hasMain) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-theme]{--dsw-alias-bg-base:transparent!important;--dsw-alias-bg-module-platform:transparent!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] div:has(> [data-shell-overlay])::before{background:transparent!important}`
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is(main,[role="main"]){background-color:#ffffff!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is(main,[role="main"]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is(main,[role="main"]){background-color:#14161b!important}`
    );
  }
  if (hasSidebar) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-theme]{--dsw-specific-sidebar-fill:transparent!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel]),[data-sidebar-collapsed]){--dsw-specific-sidebar-fill:transparent!important;background-color:transparent!important}`
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])){--dsw-specific-sidebar-fill:#f7f8fa!important;background-color:#f7f8fa!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])){--dsw-specific-sidebar-fill:#111318!important;background-color:#111318!important}`
    );
  }
  if (hasRightPanel) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){--dsw-specific-sidebar-fill:transparent!important;background-color:transparent!important}`
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){background-color:#ffffff!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){background-color:#16181d!important}`
    );
  }
  if (hasCards) {
    const cardAlpha = Number((Math.max(40, Math.min(100, spec.cardOpacity ?? 82)) / 100).toFixed(3));
    const settingsAlpha = Number(Math.max(0.35, cardAlpha - 0.04).toFixed(3));
    const blurPx = Math.max(0, Math.min(24, Number(spec.cardBlur ?? 12)));
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body{--dsw-alias-bg-layer-1:rgba(255,255,255,${cardAlpha})!important;--dsw-alias-settings-card-fill:rgba(255,255,255,${settingsAlpha})!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme]{--dsw-alias-bg-layer-1:rgba(24,26,32,${cardAlpha})!important;--dsw-alias-settings-card-fill:rgba(24,26,32,${settingsAlpha})!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] [data-plugin-panel]{background-color:transparent!important}`,
      // Protect floating overlays/popovers from becoming see-through
      `html[${BG_ACTIVE_ATTR}="true"] :is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]){--dsw-alias-bg-layer-1:#ffffff!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]){--dsw-alias-bg-layer-1:#232324!important}`
    );
    if (blurPx > 0 && cardAlpha < 1) {
      rules.push(
        `html[${BG_ACTIVE_ATTR}="true"] :is(.ti-section,.ti-subcard){backdrop-filter:blur(${blurPx}px) saturate(135%);-webkit-backdrop-filter:blur(${blurPx}px) saturate(135%)}`
      );
    }
  }
  return rules.join("\n");
}
function mountBackground(ctx, docOverride) {
  const doc = docOverride ?? (typeof document !== "undefined" ? document : null);
  let layerEl = null;
  let maskEl = null;
  let styleEl = null;
  let lastSpec = null;
  const teardown = () => {
    lastSpec = null;
    maskEl?.remove?.();
    maskEl = null;
    layerEl?.remove?.();
    layerEl = null;
    styleEl?.remove?.();
    styleEl = null;
    doc?.documentElement?.removeAttribute?.(BG_ACTIVE_ATTR);
    doc?.documentElement?.removeAttribute?.(BG_REGIONS_ATTR);
  };
  const applyConfig = (cfg) => {
    if (!doc?.head || !doc?.body || typeof doc.createElement !== "function") return;
    const spec = resolveBackgroundSpec(cfg, doc);
    if (!spec.active) {
      if (lastSpec) teardown();
      return;
    }
    const regions = spec.regions.join(" ");
    if (lastSpec && lastSpec.regions === regions && Object.keys(spec).every((key) => key === "regions" || lastSpec[key] === spec[key])) return;
    lastSpec = { ...spec, regions };
    if (!layerEl) {
      layerEl = doc.createElement("div");
      layerEl.setAttribute?.(BG_LAYER_ATTR, "true");
      layerEl.setAttribute?.("aria-hidden", "true");
      if (typeof doc.body.prepend === "function") {
        doc.body.prepend(layerEl);
      } else {
        doc.body.appendChild?.(layerEl);
      }
    }
    if (!maskEl) {
      maskEl = doc.createElement("div");
      maskEl.setAttribute?.(BG_MASK_ATTR, "true");
      maskEl.setAttribute?.("aria-hidden", "true");
      if (typeof doc.body.insertBefore === "function" && layerEl.nextElementSibling) {
        doc.body.insertBefore(maskEl, layerEl.nextElementSibling);
      } else {
        doc.body.appendChild?.(maskEl);
      }
    }
    if (!styleEl) {
      styleEl = doc.createElement("style");
      styleEl.setAttribute?.(BG_STYLE_ATTR, "true");
      doc.head.appendChild?.(styleEl);
    } else if (doc.head.lastElementChild && doc.head.lastElementChild !== styleEl) {
      doc.head.appendChild?.(styleEl);
    }
    styleEl.textContent = buildBackgroundCss(spec);
    const root = doc.documentElement;
    if (root?.getAttribute?.(BG_ACTIVE_ATTR) !== "true") root?.setAttribute?.(BG_ACTIVE_ATTR, "true");
    if (root?.getAttribute?.(BG_REGIONS_ATTR) !== regions) root?.setAttribute?.(BG_REGIONS_ATTR, regions);
  };
  const stopWatch = watchThemeConfig(ctx, applyConfig);
  ctx.effect?.(() => () => {
    stopWatch();
    teardown();
  });
}

// client/brand-identity.js
var import_react2 = __toESM(require("react"), 1);

// client/brand-icons.js
var import_react = __toESM(require("react"), 1);
var h = import_react.default.createElement;
var BRAND_PATHS = {
  claude: "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z",
  openai: "M583.793,841.346c11.778,-44.127 0.356,-93.159 -34.264,-127.777c-34.616,-34.618 -83.65,-46.041 -127.777,-34.264c-32.329,-32.262 -80.503,-46.887 -127.794,-34.215c-47.289,12.672 -81.694,49.424 -93.563,93.526c-44.102,11.866 -80.854,46.274 -93.523,93.564c-12.673,47.289 1.952,95.462 34.214,127.791c-11.776,44.126 -0.354,93.16 34.264,127.777c34.618,34.62 83.651,46.041 127.779,34.264c32.329,32.263 80.503,46.888 127.79,34.215c47.289,-12.672 81.695,-49.425 93.564,-93.526c44.104,-11.865 80.857,-46.274 93.526,-93.563c12.672,-47.291 -1.952,-95.462 -34.216,-127.792Zm-179.693,-124.105c39.682,-22.943 91.303,-17.439 125.254,16.511c23.963,23.965 33.748,56.745 29.367,87.904l-111.77,-64.53c-4.415,-2.549 -9.855,-2.549 -14.27,0l-130.876,75.563l0,-50.806c0,-3.427 1.837,-6.63 4.803,-8.343l97.49,-56.297l0.002,-0.002Zm-41.659,113.397l60.638,35.01l0,70.02l-60.638,35.01l-60.639,-35.01l0,-70.02l60.639,-35.01Zm-138.015,-57.766c-0.029,-45.836 30.549,-87.793 76.926,-100.217c32.734,-8.773 66.015,-0.856 90.81,18.518l-111.768,64.53c-4.415,2.549 -7.134,7.261 -7.134,12.359l0,151.125l-44.001,-25.405c-2.967,-1.715 -4.824,-4.909 -4.824,-8.332l-0.009,-112.576l0,-0.002Zm-89.99,66.69c8.773,-32.735 32.268,-57.601 61.443,-69.386l0,129.056c0,5.099 2.719,9.81 7.134,12.359l130.877,75.564l-44.002,25.405c-2.964,1.713 -6.661,1.724 -9.627,0.011l-97.498,-56.279c-39.71,-22.893 -60.754,-70.353 -48.329,-116.727l0.002,-0.003Zm186.345,244.515c-39.681,22.943 -91.303,17.437 -125.253,-16.512c-23.965,-23.965 -33.749,-56.745 -29.368,-87.904l111.769,64.53c4.414,2.549 9.856,2.549 14.271,0l130.876,-75.564l0,50.807c0,3.429 -1.837,6.632 -4.803,8.343l-97.49,56.298l-0.002,0.002Zm179.675,-55.631c0.028,45.837 -30.55,87.793 -76.927,100.216c-32.736,8.774 -66.017,0.856 -90.81,-18.519l111.767,-64.529c4.417,-2.549 7.136,-7.262 7.136,-12.359l0,-151.123l44.001,25.404c2.965,1.713 4.824,4.909 4.824,8.332l0.009,112.578Zm89.986,-66.691c-8.773,32.735 -32.268,57.601 -61.444,69.387l0,-129.058c0,-5.097 -2.718,-9.808 -7.133,-12.359l-130.878,-75.562l44.002,-25.405c2.965,-1.714 6.662,-1.726 9.628,-0.012l97.497,56.278c39.712,22.893 60.754,70.355 48.329,116.729l-0.001,0.002Z",
  gemini: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z",
  grok: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815",
  deepseek: "M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z",
  kimiDot: "M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z",
  kimiBody: "M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z",
  glm: "M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z",
  qwen: "M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z",
  llama: "M6.9 6.2c-2.6 0-4.7 3.1-4.7 6.8 0 2.7 1.3 4.7 3.4 4.7 1.6 0 2.9-1.1 4.6-4l1.8-3.1c1.7-2.9 3.1-4.4 5.1-4.4 2.6 0 4.7 3.1 4.7 6.8 0 2.7-1.3 4.7-3.4 4.7-1.6 0-2.9-1.1-4.6-4l-.9-1.5"
};
function BrandIcon({ brand = "generic", size = 15 }) {
  const gradId = import_react.default.useId();
  const color = BRAND_COLORS[brand] ?? "currentColor";
  const viewBox = brand === "openai" ? "102 640 521 521" : brand === "antigravity" ? "1 2 22 20" : "0 0 24 24";
  const common = {
    width: size,
    height: size,
    viewBox,
    fill: "none",
    "aria-hidden": true,
    "data-brand": brand,
    className: "ti-brand-icon ti-brand-" + brand,
    style: { color, flex: "none" }
  };
  if (brand === "claude") {
    return h("svg", common, h("path", { d: BRAND_PATHS.claude, fill: "#D97757" }));
  }
  if (brand === "openai") {
    return h("svg", common, h("path", { d: BRAND_PATHS.openai, fill: "currentColor" }));
  }
  if (brand === "gemini") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: gradId, x1: "0%", y1: "100%", x2: "100%", y2: "0%" },
          h("stop", { offset: "0%", stopColor: "#3186FF" }),
          h("stop", { offset: "55%", stopColor: "#9B72CB" }),
          h("stop", { offset: "100%", stopColor: "#F94543" })
        )
      ),
      h("path", { d: BRAND_PATHS.gemini, fill: `url(#${gradId})` })
    );
  }
  if (brand === "antigravity") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: gradId, x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#4285F4" }),
          h("stop", { offset: "35%", stopColor: "#EA4335" }),
          h("stop", { offset: "68%", stopColor: "#FBBC05" }),
          h("stop", { offset: "100%", stopColor: "#34A853" })
        )
      ),
      h("path", {
        d: "M19.94 20.59c1.09.82 2.73.27 1.23-1.23C16.67 15 17.62 3 12.03 3S7.39 15 2.89 19.36c-1.64 1.64.14 2.05 1.23 1.23c4.23-2.86 3.95-7.91 7.91-7.91s3.68 5.05 7.91 7.91",
        fill: `url(#${gradId})`
      })
    );
  }
  if (brand === "grok") {
    return h("svg", common, h("path", { d: BRAND_PATHS.grok, fill: "currentColor", fillRule: "evenodd" }));
  }
  if (brand === "deepseek") {
    return h("svg", common, h("path", { d: BRAND_PATHS.deepseek, fill: "#4D6BFE" }));
  }
  if (brand === "kimi") {
    return h(
      "svg",
      common,
      h("path", { d: BRAND_PATHS.kimiDot, fill: "#1783FF" }),
      h("path", { d: BRAND_PATHS.kimiBody, fill: "currentColor" })
    );
  }
  if (brand === "glm") {
    return h("svg", common, h("path", { d: BRAND_PATHS.glm, fill: "currentColor", fillRule: "evenodd" }));
  }
  if (brand === "qwen") {
    return h("svg", common, h("path", { d: BRAND_PATHS.qwen, fill: "#6336E7" }));
  }
  if (brand === "llama") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: gradId, x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#0081FB" }),
          h("stop", { offset: "100%", stopColor: "#0064E0" })
        )
      ),
      h("path", {
        d: BRAND_PATHS.llama,
        stroke: `url(#${gradId})`,
        strokeWidth: 2.35,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        fill: "none"
      })
    );
  }
  if (brand === "mistral") {
    return h(
      "svg",
      common,
      h("rect", { x: 2, y: 3, width: 4, height: 4, fill: "#FFD800" }),
      h("rect", { x: 18, y: 3, width: 4, height: 4, fill: "#FFD800" }),
      h("rect", { x: 2, y: 7, width: 8, height: 4, fill: "#FFAF00" }),
      h("rect", { x: 14, y: 7, width: 8, height: 4, fill: "#FFAF00" }),
      h("rect", { x: 2, y: 11, width: 20, height: 4, fill: "#FF8205" }),
      h("rect", { x: 2, y: 15, width: 4, height: 5, fill: "#FA500F" }),
      h("rect", { x: 10, y: 15, width: 4, height: 5, fill: "#FA500F" }),
      h("rect", { x: 18, y: 15, width: 4, height: 5, fill: "#FA500F" }),
      h("rect", { x: 1, y: 19, width: 6, height: 2, fill: "#E10500" }),
      h("rect", { x: 17, y: 19, width: 6, height: 2, fill: "#E10500" })
    );
  }
  if (brand === "minimax") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: gradId, x1: "0%", y1: "50%", x2: "100%", y2: "50%" },
          h("stop", { offset: "0%", stopColor: "#F43F5E" }),
          h("stop", { offset: "55%", stopColor: "#EC4899" }),
          h("stop", { offset: "100%", stopColor: "#FB923C" })
        )
      ),
      h("rect", { x: 2.5, y: 9, width: 3, height: 6, rx: 1.5, fill: `url(#${gradId})` }),
      h("rect", { x: 7.5, y: 5, width: 3, height: 14, rx: 1.5, fill: `url(#${gradId})` }),
      h("rect", { x: 13.5, y: 5, width: 3, height: 14, rx: 1.5, fill: `url(#${gradId})` }),
      h("rect", { x: 18.5, y: 9, width: 3, height: 6, rx: 1.5, fill: `url(#${gradId})` })
    );
  }
  if (brand === "doubao") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: gradId, x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#38BDF8" }),
          h("stop", { offset: "55%", stopColor: "#2563EB" }),
          h("stop", { offset: "100%", stopColor: "#4F46E5" })
        )
      ),
      h("circle", { cx: 12, cy: 12, r: 9.5, fill: `url(#${gradId})` }),
      h("circle", { cx: 9.2, cy: 11.2, r: 1.5, fill: "#ffffff" }),
      h("circle", { cx: 14.8, cy: 11.2, r: 1.5, fill: "#ffffff" }),
      h("path", {
        d: "M9 14.8c.8 1.2 1.8 1.8 3 1.8s2.2-.6 3-1.8",
        stroke: "#ffffff",
        strokeWidth: 1.6,
        strokeLinecap: "round",
        fill: "none"
      })
    );
  }
  if (brand === "cursor") {
    return h(
      "svg",
      common,
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: `${gradId}-tl`, x1: "0%", y1: "50%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#8e8e8e" }),
          h("stop", { offset: "100%", stopColor: "#525252" })
        ),
        h(
          "linearGradient",
          { id: `${gradId}-tr`, x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#141414" }),
          h("stop", { offset: "100%", stopColor: "#3a3a3a" })
        ),
        h(
          "linearGradient",
          { id: `${gradId}-l`, x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#444444" }),
          h("stop", { offset: "100%", stopColor: "#5e5e5e" })
        ),
        h(
          "linearGradient",
          { id: `${gradId}-bl`, x1: "0%", y1: "100%", x2: "100%", y2: "0%" },
          h("stop", { offset: "0%", stopColor: "#757575" }),
          h("stop", { offset: "100%", stopColor: "#cfcfcf" })
        ),
        h(
          "linearGradient",
          { id: `${gradId}-br`, x1: "100%", y1: "100%", x2: "0%", y2: "0%" },
          h("stop", { offset: "0%", stopColor: "#d0d0d0" }),
          h("stop", { offset: "100%", stopColor: "#8c8c8c" })
        ),
        h(
          "linearGradient",
          { id: `${gradId}-rf`, x1: "50%", y1: "0%", x2: "50%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#eeeeee" }),
          h("stop", { offset: "100%", stopColor: "#d4d4d4" })
        )
      ),
      h("path", { d: "M12 0.8 L2.3 6.4 L12 12 Z", fill: `url(#${gradId}-tl)` }),
      h("path", { d: "M12 0.8 L21.7 6.4 L12 12 Z", fill: `url(#${gradId}-tr)` }),
      h("path", { d: "M2.3 6.4 L12 12 L2.3 17.6 Z", fill: `url(#${gradId}-l)` }),
      h("path", { d: "M2.3 17.6 L12 12 L12 23.2 Z", fill: `url(#${gradId}-bl)` }),
      h("path", { d: "M21.7 6.4 L21.7 17.6 L12 12 Z", fill: "#262626" }),
      h("path", { d: "M21.7 17.6 L12 23.2 L12 12 Z", fill: `url(#${gradId}-br)` }),
      h("path", { d: "M2.3 6.4 L21.7 6.4 L12 12 Z", fill: "#ffffff" }),
      h("path", { d: "M12 12 L21.7 6.4 L12 23.2 Z", fill: `url(#${gradId}-rf)` }),
      h("path", {
        d: "M12 0.8 L21.7 6.4 V17.6 L12 23.2 L2.3 17.6 V6.4 Z",
        fill: "none",
        stroke: "rgba(128,128,128,0.28)",
        strokeWidth: 0.35
      })
    );
  }
  return h(
    "svg",
    common,
    h("circle", { cx: 12, cy: 12, r: 7.5, stroke: "currentColor", strokeWidth: 1.75 }),
    h("circle", { cx: 12, cy: 12, r: 2.4, fill: "currentColor" })
  );
}

// client/brand-identity.js
var h2 = import_react2.default.createElement;
var DEFAULT_PRODUCT_TITLE = "DeepSeek Harness";
var brandStyles = `
.ti-sidebar-brand-mark{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
.ti-brand-wordmark{display:inline-flex;align-items:center;font-family:var(--ti-font-brand,var(--dsw-font-family));font-size:22px!important;font-weight:var(--ti-brand-weight,500)!important;line-height:28px!important;letter-spacing:var(--ti-brand-tracking,-0.015em)!important;color:var(--dsw-alias-label-primary,#161616);white-space:nowrap}
.ti-hero-brand-mark{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
`;
var MARKDOWN_FONT_VARS = [
  "--dsw-font-markdown-h1-font-family",
  "--dsw-font-markdown-h2-font-family",
  "--dsw-font-markdown-h3-font-family",
  "--dsw-font-markdown-h4-font-family",
  "--dsw-font-markdown-h5-font-family",
  "--dsw-font-markdown-h6-font-family",
  "--dsw-font-markdown-base-font-family",
  "--dsw-font-markdown-base-strong-font-family",
  "--dsw-font-markdown-base-italic-font-family",
  "--dsw-font-markdown-base-strong-italic-font-family",
  "--dsw-font-markdown-blockquote-font-family",
  "--dsw-font-markdown-list-font-family",
  "--dsw-font-markdown-table-font-family"
];
var UI_FONT_VARS = [
  "--dsh-font-family",
  "--dsh-font-family-text",
  "--dsh-font-family-sans",
  "--dsw-font-family",
  "--dsw-font-family-sans",
  "--dsw-font-family-ui",
  "--ds-font-family",
  "--ds-font-family-text",
  "--ds-font-family-sans"
];
var CODE_FONT_VARS = [
  "--dsh-font-family-code",
  "--dsh-font-family-mono",
  "--dsw-font-family-code",
  "--dsw-font-family-mono",
  "--dsw-font-code-font-family",
  "--dsw-font-markdown-code-font-family",
  "--ds-font-family-code",
  "--ds-font-family-mono"
];
var NON_UI_EXCLUSIONS = ":not(code):not(pre):not(pre *):not(kbd):not(samp):not(tt):not(.katex):not(.katex *):not(.ti-font-sample):not(.ti-font-sample *):not(.ti-font-preview-code):not(.cm-editor):not(.cm-editor *):not(.monaco-editor):not(.monaco-editor *):not(svg):not(svg *)";
function resolveFontsBaseUrl(doc) {
  try {
    if (doc?.baseURI) {
      return new URL("/dsh-theme-integration/fonts/", doc.baseURI).href;
    }
  } catch {
  }
  return "/dsh-theme-integration/fonts/";
}
function resolveCustomFontUrl(customFontFile, doc) {
  if (!customFontFile) return null;
  try {
    if (doc?.baseURI) {
      return new URL(customFontFile, doc.baseURI).href;
    }
  } catch {
  }
  return customFontFile;
}
function customFontFormat(url) {
  if (url.endsWith(".woff2")) return "woff2";
  if (url.endsWith(".otf")) return "opentype";
  return "truetype";
}
function buildFontFaceRules(fontsBaseUrl, customFontFile, doc) {
  const faces = [
    `@font-face{font-family:"DSH Theme Inter";src:url("${fontsBaseUrl}InterVariable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Geist";src:url("${fontsBaseUrl}GeistVariable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Plus Jakarta Sans";src:url("${fontsBaseUrl}PlusJakartaSansVariable.woff2") format("woff2");font-weight:200 800;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Outfit";src:url("${fontsBaseUrl}OutfitVariable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Lora";src:url("${fontsBaseUrl}LoraVariable.woff2") format("woff2");font-weight:400 700;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Noto Serif";src:url("${fontsBaseUrl}NotoSerifVariable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme Fira Code";src:url("${fontsBaseUrl}FiraCodeVariable.woff2") format("woff2");font-weight:300 700;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme JetBrains Mono";src:url("${fontsBaseUrl}JetBrainsMonoVariable.woff2") format("woff2");font-weight:100 800;font-style:normal;font-display:swap}`,
    `@font-face{font-family:"DSH Theme JetBrains Mono";src:url("${fontsBaseUrl}JetBrainsMonoItalicVariable.woff2") format("woff2");font-weight:100 800;font-style:italic;font-display:swap}`
  ];
  const resolvedCustom = resolveCustomFontUrl(customFontFile, doc);
  if (resolvedCustom) {
    faces.push(
      `@font-face{font-family:"DSH Theme Custom";src:url("${resolvedCustom}") format("${customFontFormat(resolvedCustom)}");font-weight:100 900;font-style:normal;font-display:swap}`
    );
  }
  return faces.join("\n");
}
function buildTypographyCss(identity, doc) {
  const { preset, fontProfile, active } = identity;
  const fontsBaseUrl = resolveFontsBaseUrl(doc);
  const rules = [buildFontFaceRules(fontsBaseUrl, fontProfile.customFontFile, doc)];
  const hasTypographyOverride = fontProfile.effectiveStyle !== "default";
  const hasMetricOverride = (fontProfile.fontSize ?? 0) > 0 || (fontProfile.fontLineHeight ?? 0) > 0 || (fontProfile.fontWeight ?? 0) > 0;
  const effectiveAccent = identity.accent ?? preset.accent ?? null;
  const hasAccentOverride = Boolean(effectiveAccent);
  if (active) {
    rules.push(
      brandStyles.trim(),
      `:is(div,span,a,button,header):has(> [data-slot="sidebar.brand.mark"] .ti-sidebar-brand-mark){height:auto!important;min-height:28px!important;display:inline-flex!important;align-items:center!important}`,
      `:is(div,span,a,button,header):has(> * > [data-slot="sidebar.brand.mark"] .ti-sidebar-brand-mark){height:auto!important;min-height:30px!important;gap:8px!important;align-items:center!important}`,
      `:is(div,span,a,button,header):has(> [data-slot="sidebar.brand.name"] .ti-brand-wordmark){height:auto!important;min-height:28px!important;line-height:28px!important;font-size:22px!important}`,
      `[data-sidebar-collapsed="true"] .ti-sidebar-brand-mark svg{width:22px!important;height:22px!important}`,
      `[data-ti-hero-headline]{font-family:var(--ti-font-hero,var(--dsw-font-family))!important;font-size:38px!important;line-height:48px!important;font-weight:400!important;letter-spacing:-0.02em!important;gap:14px!important}`,
      `[data-ti-hide-preview="true"]{display:none!important}`
    );
  }
  if (active || hasTypographyOverride || hasMetricOverride || hasAccentOverride) {
    const rootDecls = [
      `--ti-font-brand:${fontProfile.brandFont}`,
      `--ti-font-hero:${fontProfile.heroFont}`,
      `--ti-brand-weight:${preset.wordmarkWeight ?? 500}`,
      `--ti-brand-tracking:${preset.wordmarkTracking ?? "-0.015em"}`
    ];
    if (effectiveAccent) {
      rootDecls.push(`--ti-accent:${effectiveAccent}`);
    }
    if (fontProfile.uiFont) {
      rootDecls.push(`--ti-font-ui:${fontProfile.uiFont}`);
      for (const varName of UI_FONT_VARS) {
        rootDecls.push(`${varName}:${fontProfile.uiFont}!important`);
      }
    }
    if (fontProfile.codeFont) {
      rootDecls.push(`--ti-font-code:${fontProfile.codeFont}`);
      for (const varName of CODE_FONT_VARS) {
        rootDecls.push(`${varName}:${fontProfile.codeFont}!important`);
      }
    }
    if (fontProfile.proseFont) {
      rootDecls.push(`--ti-font-prose:${fontProfile.proseFont}`);
      rootDecls.push(`--dsw-font-family-brand:${fontProfile.brandFont}!important`);
      rootDecls.push(`--dsw-font-family-display:${fontProfile.proseFont}!important`);
      rootDecls.push(`--dsw-font-family-heading:${fontProfile.proseFont}!important`);
      rootDecls.push(`--dsw-font-family-serif:${fontProfile.proseFont}!important`);
      for (const varName of MARKDOWN_FONT_VARS) {
        rootDecls.push(`${varName}:${fontProfile.proseFont}!important`);
      }
    }
    if ((fontProfile.fontSize ?? 0) > 0) {
      rootDecls.push(`--ti-font-size:${fontProfile.fontSize}px`);
      rootDecls.push(`--dsw-font-markdown-base-font-size:${fontProfile.fontSize}px!important`);
    }
    if ((fontProfile.fontLineHeight ?? 0) > 0) {
      rootDecls.push(`--ti-line-height:${(fontProfile.fontLineHeight / 100).toFixed(2)}`);
    }
    if ((fontProfile.fontWeight ?? 0) > 0) {
      rootDecls.push(`--ti-font-weight:${fontProfile.fontWeight}`);
    }
    rules.push(`:root,body,[data-ds-dark-theme],[data-theme]{${rootDecls.join(";")}}`);
  }
  if (hasTypographyOverride) {
    if (fontProfile.uiFont) {
      rules.push(
        `:where(html,body,body #root,body button,body input,body textarea,body select,body summary,body [popover],body [role="dialog"],body [role="menu"],body [role="listbox"]){font-family:var(--ti-font-ui)!important}`,
        `:where(body *${NON_UI_EXCLUSIONS}){font-family:var(--ti-font-ui)!important}`
      );
    }
    if (fontProfile.proseFont && fontProfile.proseFont !== fontProfile.uiFont) {
      const proseContainers = ':is(h1,h2,h3,h4,h5,h6,.markdown-body,[class*="markdown"],[class*="Markdown"],[class*="prose"],[class*="Prose"])';
      rules.push(
        `body ${proseContainers},body ${proseContainers} :where(*${NON_UI_EXCLUSIONS}){font-family:var(--ti-font-prose)!important}`
      );
    }
    if (fontProfile.codeFont) {
      rules.push(
        `html body :is(code,pre,pre *,kbd,samp,tt,.cm-editor,.cm-editor *,.monaco-editor,.monaco-editor *,[class*="codeBlock"],[class*="codeBlock"] *){font-family:var(--ti-font-code)!important}`
      );
    }
    rules.push(
      `body .ti-brand-wordmark{font-family:var(--ti-font-brand)!important}`,
      `body [data-ti-hero-headline],body [data-ti-hero-headline] *{font-family:var(--ti-font-hero)!important}`
    );
  }
  if ((fontProfile.fontSize ?? 0) > 0) {
    const px = `${fontProfile.fontSize}px`;
    rules.push(
      `:where(body,body .markdown-body,body .markdown-body p,body .markdown-body li,body [class*="markdown"] p,body [class*="markdown"] li,body [class*="prose"] p,body [class*="prose"] li,body textarea,body [contenteditable="true"]){font-size:${px}!important}`
    );
  }
  if ((fontProfile.fontLineHeight ?? 0) > 0) {
    const lh = (fontProfile.fontLineHeight / 100).toFixed(2);
    rules.push(
      `body :is(.markdown-body,[class*="markdown"],[class*="Markdown"],[class*="prose"],[class*="Prose"]) :is(p,li,blockquote,td,th){line-height:${lh}!important}`
    );
  }
  if ((fontProfile.fontWeight ?? 0) > 0) {
    rules.push(
      `:where(body,body p,body li,body textarea,body input){font-weight:${fontProfile.fontWeight}!important}`
    );
  }
  return rules.join("\n");
}
function sameTypography(a, b) {
  return a.active === b.active && a.preset.id === b.preset.id && a.accent === b.accent && Object.keys(a.fontProfile).every((key) => a.fontProfile[key] === b.fontProfile[key]);
}
function createIdentityStore(initial) {
  let state = initial;
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => state,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    set(next) {
      if (state.iconBrand === next.iconBrand && state.title === next.title && state.customGreeting === next.customGreeting && state.customFontFamily === next.customFontFamily && sameTypography(state, next)) {
        return;
      }
      state = next;
      for (const fn of [...listeners]) fn();
    }
  };
}
function isBadgeElement(el) {
  const cls = String(el?.getAttribute?.("class") ?? el?.className ?? "");
  return cls.includes("previewBadge");
}
function syncHeroDom(markEl, identity, stateMap = /* @__PURE__ */ new WeakMap(), opts = {}) {
  let hitbox = markEl;
  let depth = 0;
  while (hitbox && hitbox.parentElement && depth < 6) {
    if (hitbox.nextElementSibling && (hitbox.nextElementSibling.children?.length ?? 0) > 0) break;
    hitbox = hitbox.parentElement;
    depth++;
  }
  const headlineEl = hitbox?.parentElement;
  const titleGroup = hitbox?.nextElementSibling;
  if (!headlineEl || !titleGroup) return () => {
  };
  const children = Array.from(titleGroup.children ?? []);
  const titleSpan = children.find((el) => !isBadgeElement(el)) ?? null;
  const badgeSpan = children.find((el) => isBadgeElement(el)) ?? null;
  if (!titleSpan) return () => {
  };
  let saved = stateMap.get(titleSpan);
  if (!saved) {
    saved = { hostText: String(titleSpan.textContent ?? ""), written: null };
    stateMap.set(titleSpan, saved);
  } else if (saved.written !== null && titleSpan.textContent !== saved.written) {
    saved.hostText = String(titleSpan.textContent ?? "");
  }
  const lang = String(opts.lang ?? titleSpan.ownerDocument?.documentElement?.lang ?? "");
  const inferredZh = /[\u4e00-\u9fff]/.test(saved.hostText) || saved.hostText.trim() === "" && !lang.toLowerCase().startsWith("en");
  const isZh = opts.isZh ?? inferredZh;
  const greeting = resolveHeroGreeting(identity, { isZh, hour: opts.hour });
  if (greeting !== null) {
    if (titleSpan.textContent !== greeting) {
      titleSpan.textContent = greeting;
    }
    saved.written = greeting;
    headlineEl.setAttribute?.("data-ti-hero-headline", identity.preset.id);
    if (badgeSpan) {
      if (identity.preset.id !== "deepseek") {
        badgeSpan.setAttribute?.("data-ti-hide-preview", "true");
      } else {
        badgeSpan.removeAttribute?.("data-ti-hide-preview");
      }
    }
  } else {
    if (saved.written !== null && titleSpan.textContent === saved.written) {
      titleSpan.textContent = saved.hostText;
    }
    saved.written = null;
    headlineEl.removeAttribute?.("data-ti-hero-headline");
    badgeSpan?.removeAttribute?.("data-ti-hide-preview");
  }
  return () => {
    const entry = stateMap.get(titleSpan);
    if (entry && entry.written !== null && titleSpan.textContent === entry.written) {
      titleSpan.textContent = entry.hostText;
      entry.written = null;
    }
    headlineEl.removeAttribute?.("data-ti-hero-headline");
    badgeSpan?.removeAttribute?.("data-ti-hide-preview");
  };
}
function SidebarBrandMark({ size, store }) {
  const identity = import_react2.default.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return h2("span", {
    className: "ti-sidebar-brand-mark",
    "data-ti-brand-mark": identity.preset.id
  }, h2(BrandIcon, { brand: identity.iconBrand, size: Math.max(Number(size) || 26, 26) }));
}
function SidebarBrandName({ store }) {
  const identity = import_react2.default.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return h2("span", {
    className: "ti-brand-wordmark",
    "data-ti-brand": identity.preset.id,
    "data-ti-brand-title": identity.title
  }, identity.title);
}
function HeroBrandMark({ className, store, heroStateMap }) {
  const identity = import_react2.default.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const markRef = import_react2.default.useRef(null);
  const useIsoLayoutEffect = import_react2.default.useLayoutEffect ?? import_react2.default.useEffect;
  useIsoLayoutEffect(() => {
    const el = markRef.current;
    if (!el) return void 0;
    const restore = syncHeroDom(el, identity, heroStateMap);
    let titleGroup = el;
    let depth = 0;
    while (titleGroup && depth < 6) {
      if (titleGroup.nextElementSibling && (titleGroup.nextElementSibling.children?.length ?? 0) > 0) {
        titleGroup = titleGroup.nextElementSibling;
        break;
      }
      titleGroup = titleGroup.parentElement;
      depth++;
    }
    let observer = null;
    if (titleGroup && depth < 6 && typeof MutationObserver === "function") {
      observer = new MutationObserver(() => syncHeroDom(el, identity, heroStateMap));
      observer.observe(titleGroup, { childList: true, characterData: true, subtree: true });
    }
    return () => {
      observer?.disconnect();
      restore();
    };
  }, [identity.preset, identity.customGreeting, heroStateMap]);
  return h2("span", {
    ref: markRef,
    className: className ? className + " ti-hero-brand-mark" : "ti-hero-brand-mark",
    "data-ti-hero-brand": identity.preset.id
  }, h2(BrandIcon, { brand: identity.iconBrand, size: 44 }));
}
function replaceLastOccurrence(text, search, replacement) {
  const source = String(text ?? "");
  if (!search) return source;
  const idx = source.lastIndexOf(search);
  if (idx < 0) return source;
  return source.slice(0, idx) + replacement + source.slice(idx + search.length);
}
function mountBrandIdentity(ctx, docOverride) {
  ctx.inject(["slots"], (child) => {
    const slots = readService(child, "slots");
    if (!slots) return;
    const store = createIdentityStore(resolveBrandIdentity(null));
    const heroStateMap = /* @__PURE__ */ new WeakMap();
    const doc = docOverride ?? (typeof document !== "undefined" ? document : null);
    let unregisterSlots = null;
    let stopTitleSync = null;
    let stopped = false;
    const syncMountedHeroes = () => {
      if (typeof doc?.querySelectorAll !== "function") return;
      const identity = store.getSnapshot();
      for (const el of doc.querySelectorAll("[data-ti-hero-brand]")) {
        syncHeroDom(el, identity, heroStateMap);
      }
    };
    let styleEl = null;
    const syncTypographyStyle = () => {
      if (!doc?.head || typeof doc.createElement !== "function") return;
      const snap = store.getSnapshot();
      const root = doc.documentElement;
      const font = snap.fontProfile.effectiveStyle;
      const attr = font === "default" ? null : font;
      if (root?.getAttribute?.("data-ti-font") !== attr) {
        if (attr) root?.setAttribute?.("data-ti-font", attr);
        else root?.removeAttribute?.("data-ti-font");
      }
      const css = buildTypographyCss(snap, doc);
      if (styleEl && styleEl.textContent === css) return;
      if (!styleEl) {
        styleEl = doc.createElement("style");
        styleEl.setAttribute?.("data-ti-typography", "true");
        doc.head.appendChild?.(styleEl);
      } else if (doc.head.lastElementChild && doc.head.lastElementChild !== styleEl) {
        doc.head.appendChild?.(styleEl);
      }
      styleEl.textContent = css;
    };
    let previous = store.getSnapshot();
    const unsubTypography = store.subscribe(() => {
      const next = store.getSnapshot();
      if (!sameTypography(previous, next)) syncTypographyStyle();
      if (previous.preset.id !== next.preset.id || previous.customGreeting !== next.customGreeting || previous.active !== next.active) syncMountedHeroes();
      previous = next;
    });
    syncTypographyStyle();
    const installTitleSync = () => {
      if (!doc) return () => {
      };
      let syncing = false;
      let activeReplacement = null;
      const applyTitle = () => {
        if (syncing) return;
        const identity = store.getSnapshot();
        const currentTitle = String(doc.title ?? "");
        if (!identity.active) {
          if (activeReplacement && currentTitle.includes(activeReplacement)) {
            syncing = true;
            doc.title = replaceLastOccurrence(currentTitle, activeReplacement, DEFAULT_PRODUCT_TITLE);
            syncing = false;
          }
          activeReplacement = null;
          return;
        }
        const nextBrand = identity.title;
        let nextTitle = currentTitle;
        if (currentTitle.includes(DEFAULT_PRODUCT_TITLE)) {
          nextTitle = replaceLastOccurrence(currentTitle, DEFAULT_PRODUCT_TITLE, nextBrand);
        } else if (activeReplacement && currentTitle.includes(activeReplacement)) {
          nextTitle = replaceLastOccurrence(currentTitle, activeReplacement, nextBrand);
        } else if (!currentTitle.trim()) {
          nextTitle = nextBrand;
        }
        activeReplacement = nextBrand;
        if (nextTitle !== currentTitle) {
          syncing = true;
          doc.title = nextTitle;
          syncing = false;
        }
      };
      let observer = null;
      const titleEl = typeof doc.head?.querySelector === "function" ? doc.head.querySelector("title") : null;
      if (titleEl && typeof MutationObserver === "function") {
        observer = new MutationObserver(() => applyTitle());
        observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
      }
      const unsubStore = store.subscribe(() => applyTitle());
      applyTitle();
      return () => {
        observer?.disconnect();
        unsubStore();
        syncing = true;
        const currentTitle = String(doc.title ?? "");
        if (activeReplacement && currentTitle.includes(activeReplacement)) {
          doc.title = replaceLastOccurrence(currentTitle, activeReplacement, DEFAULT_PRODUCT_TITLE);
        }
        syncing = false;
        activeReplacement = null;
      };
    };
    const syncSlots = (active) => {
      if (stopped) return;
      if (active && !unregisterSlots) {
        stopTitleSync = installTitleSync();
        const unregMark = slots.inject("sidebar.brand.mark", () => {
          const priority = pickSlotPriority(slots, "sidebar.brand.mark");
          return slots.register({ name: "sidebar.brand.mark", priority }, (props) => h2(SidebarBrandMark, { ...props, store }));
        });
        const unregName = slots.inject("sidebar.brand.name", () => {
          const priority = pickSlotPriority(slots, "sidebar.brand.name");
          return slots.register({ name: "sidebar.brand.name", priority }, (props) => h2(SidebarBrandName, { ...props, store }));
        });
        const unregHero = slots.inject("conversation.hero.brand.mark", () => {
          const priority = pickSlotPriority(slots, "conversation.hero.brand.mark");
          return slots.register({ name: "conversation.hero.brand.mark", priority }, (props) => h2(HeroBrandMark, { ...props, store, heroStateMap }));
        });
        unregisterSlots = () => {
          stopTitleSync?.();
          stopTitleSync = null;
          unregHero?.();
          unregName?.();
          unregMark?.();
        };
      } else if (!active && unregisterSlots) {
        unregisterSlots();
        unregisterSlots = null;
      }
    };
    const stopWatch = watchThemeConfig(child, (cfg) => {
      const identity = resolveBrandIdentity(cfg);
      store.set(identity);
      syncSlots(identity.active);
    });
    child.effect?.(() => () => {
      stopped = true;
      stopWatch();
      unsubTypography();
      styleEl?.remove?.();
      styleEl = null;
      doc?.documentElement?.removeAttribute?.("data-ti-font");
      if (unregisterSlots) {
        unregisterSlots();
        unregisterSlots = null;
      }
    });
  });
}

// client/i18n.js
var import_react3 = __toESM(require("react"), 1);
function normalizeLocaleTag(raw) {
  const candidate = raw && typeof raw === "object" ? raw.active ?? raw.locale ?? raw.language ?? raw.value : raw;
  if (typeof candidate !== "string") return null;
  const tag = candidate.trim().toLowerCase();
  if (!tag) return null;
  if (tag.startsWith("zh")) return "zh";
  if (tag.startsWith("en")) return "en";
  return null;
}
function resolveUiLocale(ctx, docOverride) {
  const localeSvc = readService(ctx, "locale");
  const fromService = normalizeLocaleTag(localeSvc?.getSnapshot?.()) ?? normalizeLocaleTag(localeSvc?.active) ?? normalizeLocaleTag(localeSvc?.current?.getSnapshot?.()) ?? normalizeLocaleTag(localeSvc?.current?.value) ?? normalizeLocaleTag(localeSvc?.locale) ?? normalizeLocaleTag(localeSvc?.language);
  if (fromService) return fromService;
  const doc = docOverride ?? (typeof document !== "undefined" ? document : null);
  const fromDoc = normalizeLocaleTag(doc?.documentElement?.lang);
  if (fromDoc) return fromDoc;
  const fromNav = normalizeLocaleTag(typeof navigator !== "undefined" ? navigator.language : "");
  return fromNav ?? "zh";
}
function useUiLocale(ctx) {
  const locale = readService(ctx, "locale");
  const source = typeof locale?.subscribe === "function" ? locale : locale?.current;
  return import_react3.default.useSyncExternalStore(
    import_react3.default.useCallback((listener) => {
      const cleanups = [];
      if (typeof source?.subscribe === "function") cleanups.push(source.subscribe(listener));
      const root = typeof document !== "undefined" ? document.documentElement : null;
      if (root && typeof MutationObserver === "function") {
        const observer = new MutationObserver(() => listener());
        observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
        cleanups.push(() => observer.disconnect());
      }
      return () => {
        for (const fn of cleanups) fn?.();
      };
    }, [source]),
    () => resolveUiLocale(ctx),
    () => resolveUiLocale(ctx)
  );
}
var MESSAGES = Object.freeze({
  zh: {
    sectionTitle: "\u4E3B\u9898\u96C6\u6210",
    settingsSubtitle: "\u54C1\u724C\u6807\u8BC6\u3001\u5DEE\u5F02\u5316\u4E2D\u82F1\u5B57\u4F53\u3001\u81EA\u5B9A\u4E49\u80CC\u666F\u3001\u6A21\u578B\u9009\u62E9\u5668\u4E0E\u5386\u53F2\u6D88\u606F\u7F16\u8F91\uFF0C\u6240\u6709\u66F4\u6539\u5B9E\u65F6\u751F\u6548\u3002",
    tabBrand: "\u54C1\u724C\u4E0E\u5F3A\u8C03\u8272",
    tabFont: "\u5168\u5C40\u5B57\u4F53",
    tabBackground: "\u81EA\u5B9A\u4E49\u80CC\u666F",
    tabPicker: "\u9009\u62E9\u5668\u4E0E\u4EA4\u4E92",
    tabsAria: "\u4E3B\u9898\u8BBE\u7F6E\u5206\u533A",
    resetAll: "\u6062\u590D\u5168\u90E8\u9ED8\u8BA4",
    resetAllConfirm: "\u786E\u8BA4\u91CD\u7F6E\u5168\u90E8",
    cancel: "\u53D6\u6D88",
    dismiss: "\u5173\u95ED\u63D0\u793A",
    resetAllDone: "\u5DF2\u6062\u590D\u5168\u90E8\u4E3B\u9898\u3001\u5B57\u4F53\u3001\u80CC\u666F\u3001\u6A21\u578B\u9009\u62E9\u5668\u4E0E\u6D88\u606F\u4EA4\u4E92\u9ED8\u8BA4\u8BBE\u7F6E\u3002",
    brandHeading: "\u54C1\u724C\u9884\u8BBE",
    brandCustomHeading: "\u4E2A\u6027\u5316\u6807\u8BC6\u4E0E\u5F3A\u8C03\u8272",
    brandGroupAria: "\u54C1\u724C\u9884\u8BBE",
    brandPreviewLabel: "\u5B9E\u65F6\u9884\u89C8",
    accentLabel: "\u5168\u5C40\u5F3A\u8C03\u8272",
    accentAria: "\u9009\u62E9\u5168\u5C40\u5F3A\u8C03\u8272",
    accentCustom: "\u81EA\u5B9A\u4E49",
    accentCustomAria: "\u81EA\u5B9A\u4E49\u5F3A\u8C03\u8272",
    accentSaved: "\u5DF2\u66F4\u65B0\u5168\u5C40\u5F3A\u8C03\u8272\u3002",
    customTitleLabel: "\u81EA\u5B9A\u4E49\u6807\u9898",
    customTitleAria: "\u81EA\u5B9A\u4E49\u6807\u9898",
    customTitlePlaceholder: "\u7559\u7A7A\u5219\u4F7F\u7528\u5F53\u524D\u9884\u8BBE\u300C{title}\u300D",
    applyTitle: "\u5E94\u7528\u6807\u9898",
    customGreetingLabel: "\u65B0\u5BF9\u8BDD\u6B22\u8FCE\u8BED",
    customGreetingAria: "\u65B0\u5BF9\u8BDD\u6B22\u8FCE\u8BED",
    customGreetingPlaceholder: "\u7559\u7A7A\u5219\u4F7F\u7528\u300C{greeting}\u300D",
    applyGreeting: "\u5E94\u7528\u6B22\u8FCE\u8BED",
    resetDefault: "\u6062\u590D\u9ED8\u8BA4\u54C1\u724C",
    brandNote: "\u540C\u6B65\u66FF\u6362\u5DE6\u4E0A\u89D2\u4FA7\u8FB9\u680F\u56FE\u6807\u4E0E\u54C1\u724C\u540D\u3001\u65B0\u5EFA\u5BF9\u8BDD\u9875\u5C45\u4E2D\u5927\u56FE\u6807\u4E0E\u6B22\u8FCE\u8BED\uFF0C\u5E76\u540C\u6B65\u66F4\u65B0\u7A97\u53E3\u6807\u9898\u680F\u4E0E\u5F3A\u8C03\u8272\u3002",
    fontHeading: "\u5168\u5C40\u5B57\u4F53\u65B9\u6848",
    fontGroupAria: "\u5B57\u4F53\u98CE\u683C",
    fontSample: "Aa \u660E\u6708\u677E\u95F4\u7167 123",
    fontOverrideBanner: "\u5F53\u524D\u7531\u81EA\u5B9A\u4E49\u5B57\u4F53\u300C{name}\u300D\u4F18\u5148\u8986\u76D6\uFF08\u4E0A\u65B9\u9884\u8BBE\u4EC5\u4F5C\u56DE\u9000\u5B57\u4F53\uFF09\u3002",
    fontOverrideClear: "\u6E05\u9664\u8986\u76D6\uFF0C\u4F7F\u7528\u9884\u8BBE",
    fontCustomSection: "\u81EA\u5B9A\u4E49\u7CFB\u7EDF\u5B57\u4F53\u4E0E\u672C\u5730\u5B57\u4F53\u6587\u4EF6",
    customFontLabel: "\u81EA\u5B9A\u4E49\u7CFB\u7EDF\u5B57\u4F53\uFF08\u53EF\u9009\uFF09",
    customFontAria: "\u81EA\u5B9A\u4E49\u7CFB\u7EDF\u5B57\u4F53",
    customFontPlaceholder: "\u8F93\u5165\u672C\u673A\u5DF2\u5B89\u88C5\u5B57\u4F53\uFF0C\u5982 STZhongsong, STKaiti, LXGW WenKai",
    quickFontsLabel: "\u5FEB\u6377\u9009\u62E9\u672C\u673A\u5B57\u4F53",
    fontNotInstalled: "\u672A\u5B89\u88C5",
    fontInstalledTitle: "\u672C\u673A\u5DF2\u5B89\u88C5\uFF0C\u70B9\u51FB\u7ACB\u5373\u5E94\u7528",
    fontMissingTitle: "\u672A\u68C0\u6D4B\u5230\u672C\u673A\u5B89\u88C5\u8BE5\u5B57\u4F53\uFF0C\u9009\u62E9\u540E\u53EF\u80FD\u56DE\u9000\u4E3A\u7CFB\u7EDF\u9ED8\u8BA4\u5B57\u4F53",
    applyFont: "\u5E94\u7528\u5B57\u4F53",
    clearFont: "\u6E05\u9664",
    fontCustomSaved: "\u5DF2\u5E94\u7528\u81EA\u5B9A\u4E49\u5B57\u4F53\u300C{value}\u300D\uFF0C\u5168\u754C\u9762\u5DF2\u7ACB\u5373\u66FF\u6362\u3002",
    fontCustomCleared: "\u5DF2\u6E05\u9664\u81EA\u5B9A\u4E49\u5B57\u4F53\u8986\u76D6\u3002",
    fontNote: "\u6BCF\u5957\u65B9\u6848\u5747\u642D\u914D\u5DEE\u5F02\u5316\u7684\u4E2D\u6587\u5B57\u4F53\u4E0E\u5185\u7F6E\u897F\u6587\u5B57\u4F53\uFF0C\u8986\u76D6\u5168\u90E8\u754C\u9762\u3001\u5BF9\u8BDD\u6B63\u6587\u4E0E\u4EE3\u7801\u5757\uFF08\u4FDD\u7559\u516C\u5F0F\u4E0E SVG \u56FE\u6807\uFF09\u3002",
    bgHeading: "\u80CC\u666F\u6765\u6E90\u4E0E\u9884\u89C8",
    bgModeNone: "\u5173\u95ED\u80CC\u666F",
    bgModePreset: "\u5185\u7F6E\u6E10\u53D8",
    bgModeImage: "\u672C\u5730\u56FE\u7247",
    bgModeUrl: "\u56FE\u7247\u94FE\u63A5",
    bgModeAria: "\u80CC\u666F\u6A21\u5F0F",
    bgPresetsHeading: "\u7CBE\u9009\u5F25\u6563\u80CC\u666F\uFF089 \u5957\uFF09",
    bgPresetsAria: "\u5185\u7F6E\u80CC\u666F\u9884\u8BBE",
    bgUploadTitle: "\u70B9\u51FB\u9009\u62E9\u6216\u62D6\u5165\u80CC\u666F\u56FE\u7247",
    bgUploadHint: "\u652F\u6301 PNG / JPEG / WebP / GIF / AVIF\uFF0C\u6700\u5927 20 MB\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A DSH \u6570\u636E\u76EE\u5F55",
    bgUploadButton: "\u9009\u62E9\u672C\u5730\u56FE\u7247",
    bgUploading: "\u6B63\u5728\u4E0A\u4F20\u56FE\u7247\u2026",
    bgUploadDone: "\u5DF2\u5BFC\u5165\u5E76\u542F\u7528\u81EA\u5B9A\u4E49\u80CC\u666F\u56FE\u7247\u3002",
    bgUploadFailed: "\u56FE\u7247\u4E0A\u4F20\u5931\u8D25\uFF1A{reason}",
    bgClearImage: "\u79FB\u9664\u56FE\u7247",
    bgUrlLabel: "\u80CC\u666F\u56FE\u7247\u94FE\u63A5",
    bgUrlAria: "\u80CC\u666F\u56FE\u7247\u94FE\u63A5",
    bgUrlPlaceholder: "\u8F93\u5165 https:// \u5F00\u5934\u7684\u56FE\u7247\u76F4\u94FE",
    bgApplyUrl: "\u5E94\u7528\u94FE\u63A5",
    bgUrlInvalid: "\u8BF7\u8F93\u5165\u6709\u6548\u7684 http:// \u6216 https:// \u56FE\u7247\u94FE\u63A5\u3002",
    bgUrlSaved: "\u5DF2\u5E94\u7528\u7F51\u7EDC\u80CC\u666F\u56FE\u7247\u3002",
    bgRegionsHeading: "\u751F\u6548\u533A\u57DF\u4E0E\u5361\u7247\u6750\u8D28",
    bgRegionsAria: "\u80CC\u666F\u751F\u6548\u533A\u57DF",
    bgRegionMain: "\u4E3B\u5BF9\u8BDD\u533A",
    bgRegionSidebar: "\u5DE6\u4FA7\u8FB9\u680F",
    bgRegionRightPanel: "\u53F3\u4FA7\u9762\u677F",
    bgRegionCards: "\u8BBE\u7F6E\u4E0E\u5361\u7247",
    bgRegionQuickAll: "\u5168\u90E8\u533A\u57DF",
    bgRegionQuickMain: "\u4EC5\u4E3B\u5BF9\u8BDD\u533A",
    bgRegionQuickSidebar: "\u4EC5\u4FA7\u8FB9\u680F",
    bgCardOpacityLabel: "\u5361\u7247\u4E0D\u900F\u660E\u5EA6",
    bgCardBlurLabel: "\u5361\u7247\u6BDB\u73BB\u7483\u6A21\u7CCA",
    bgCardHint: "\u8C03\u8282\u8BBE\u7F6E\u9875\u4E0E\u9762\u677F\u5361\u7247\u7684\u900F\u5149\u5EA6\uFF1B\u6A21\u578B\u9009\u62E9\u5668\u4E0E\u63A8\u7406\u5F3A\u5EA6\u7B49\u60AC\u6D6E\u5F39\u7A97\u59CB\u7EC8\u4FDD\u6301\u6E05\u6670\u4E0D\u900F\u5B57\u3002",
    bgMaskHeading: "\u80CC\u666F\u8499\u7248\u4E0E\u56FE\u5C42\u7CBE\u8C03",
    bgMaskColorLabel: "\u8499\u7248\u8272\u8C03",
    bgMaskColorAria: "\u8499\u7248\u8272\u8C03",
    bgMaskAuto: "\u8DDF\u968F\u4E3B\u9898",
    bgMaskDark: "\u6DF1\u8272\u6697\u5E55",
    bgMaskLight: "\u6D45\u8272\u67D4\u96FE",
    bgMaskAccent: "\u5F3A\u8C03\u8272\u8C03",
    bgMaskCustom: "\u81EA\u5B9A\u4E49\u8272",
    bgMaskCustomAria: "\u9009\u62E9\u81EA\u5B9A\u4E49\u8499\u7248\u989C\u8272",
    bgMaskOpacityLabel: "\u8499\u7248\u906E\u7F69\u6D53\u5EA6",
    bgStyleHeading: "\u80CC\u666F\u56FE\u5C42\u8C03\u8282",
    bgFitLabel: "\u586B\u5145\u65B9\u5F0F",
    bgFitCover: "\u94FA\u6EE1\u88C1\u5207",
    bgFitContain: "\u5B8C\u6574\u663E\u793A",
    bgFitTile: "\u5E73\u94FA",
    bgOpacityLabel: "\u80CC\u666F\u53EF\u89C1\u5EA6",
    bgBlurLabel: "\u80CC\u666F\u6A21\u7CCA\u5EA6",
    bgModeSaved: "\u80CC\u666F\u8BBE\u7F6E\u5DF2\u66F4\u65B0\u3002",
    bgNote: "\u4EC5\u52FE\u9009\u7684\u533A\u57DF\u4F1A\u900F\u51FA\u81EA\u5B9A\u4E49\u80CC\u666F\u4E0E\u8499\u7248\uFF0C\u672A\u52FE\u9009\u533A\u57DF\u4FDD\u6301 DSH \u539F\u751F\u4E0D\u900F\u660E\u5E95\u8272\uFF1B\u914D\u5408\u8499\u7248\u6D53\u5EA6\u4E0E\u5361\u7247\u4E0D\u900F\u660E\u5EA6\u53EF\u81EA\u7531\u5E73\u8861\u6C1B\u56F4\u611F\u4E0E\u53EF\u8BFB\u6027\u3002",
    pickerHeading: "Claude \u98CE\u683C\u6A21\u578B\u9009\u62E9\u5668",
    pickerAppearanceHeading: "\u5F39\u7A97\u6750\u8D28\u4E0E\u663E\u793A\u9009\u9879",
    pickerToggleAria: "\u542F\u7528\u4F18\u5316\u6A21\u578B\u9009\u62E9\u5668",
    pickerToggleLabel: "\u542F\u7528\u589E\u5F3A\u578B\u6A21\u578B\u9009\u62E9\u5668",
    pickerToggleDesc: "\u5728\u8F93\u5165\u6846\u5DE5\u5177\u680F\u63D0\u4F9B\u5E26\u5382\u5546\u56FE\u6807\u3001\u5FEB\u6377\u7B5B\u9009\u80F6\u56CA\u3001\u641C\u7D22\u4E0E\u63A8\u7406\u7B49\u7EA7\u6ED1\u5757\u7684\u547D\u4EE4\u5F0F\u4E0B\u62C9\u83DC\u5355\u3002",
    pickerSurfaceLabel: "\u5F39\u7A97\u9762\u677F\u6750\u8D28",
    pickerSurfaceAria: "\u6A21\u578B\u9009\u62E9\u5668\u5F39\u7A97\u6750\u8D28",
    pickerSurfaceSolid: "\u7EAF\u5B9E\u5E95\uFF08\u6E05\u6670\u4E0D\u900F\u5B57\uFF09",
    pickerSurfaceFrosted: "\u67D4\u548C\u6BDB\u73BB\u7483",
    pickerSurfaceSaved: "\u5DF2\u66F4\u65B0\u6A21\u578B\u9009\u62E9\u5668\u663E\u793A\u9009\u9879\u3002",
    pickerVendorPillsLabel: "\u663E\u793A\u5382\u5546\u5FEB\u6377\u7B5B\u9009\u680F",
    pickerVendorPillsDesc: "\u5728\u6A21\u578B\u641C\u7D22\u6846\u4E0B\u65B9\u663E\u793A\u6309 Claude / OpenAI / Gemini \u7B49\u5382\u5546\u4E00\u952E\u7B5B\u9009\u7684\u80F6\u56CA\u3002",
    pickerDescriptionsLabel: "\u663E\u793A\u6A21\u578B\u7B80\u4ECB\u526F\u6807\u9898",
    pickerDescriptionsDesc: "\u5728\u6A21\u578B\u540D\u79F0\u4E0B\u65B9\u5C55\u793A\u6A21\u578B\u80FD\u529B\u6216\u4E0A\u4E0B\u6587\u8BF4\u660E\uFF1B\u5173\u95ED\u540E\u5217\u8868\u66F4\u7D27\u51D1\u3002",
    pickerPreviewLabel: "\u5F39\u7A97\u5916\u89C2\u5B9E\u65F6\u9884\u89C8",
    pickerShortcutsHeading: "\u5FEB\u6377\u64CD\u4F5C",
    pickerFeature1: "\u5382\u5546\u80F6\u56CA\u4E00\u952E\u7B5B\u9009 + \u5173\u952E\u5B57\u5B9E\u65F6\u641C\u7D22",
    pickerFeature2: "\u2191 / \u2193 / Enter / Esc \u5168\u952E\u76D8\u5BFC\u822A\uFF0C\u6253\u5F00\u81EA\u52A8\u805A\u7126\u641C\u7D22\u6846",
    pickerFeature3: "\u5F3A\u8C03\u8272\u4E0E\u54C1\u724C/\u81EA\u5B9A\u4E49\u5F3A\u8C03\u8272\u8054\u52A8\uFF0C\u5B50\u4EE3\u7406\u4F1A\u8BDD\u81EA\u52A8\u9501\u5B9A\u9632\u8BEF\u6539",
    pickerNote: "\u5173\u95ED\u540E\u7ACB\u5373\u6062\u590D DSH \u539F\u751F\u6A21\u578B\u9009\u62E9\u5668\uFF0C\u65E0\u9700\u91CD\u542F\u3002",
    saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u914D\u7F6E\u540E\u91CD\u8BD5\u3002",
    titleSaved: "\u5DF2\u5C06\u6807\u9898\u8BBE\u4E3A\u300C{value}\u300D\u3002",
    titleCleared: "\u5DF2\u6062\u590D\u9884\u8BBE\u9ED8\u8BA4\u6807\u9898\u3002",
    greetingSaved: "\u5DF2\u5C06\u65B0\u5BF9\u8BDD\u6B22\u8FCE\u8BED\u8BBE\u4E3A\u300C{value}\u300D\u3002",
    greetingCleared: "\u5DF2\u6062\u590D\u9884\u8BBE\u9ED8\u8BA4\u6B22\u8FCE\u8BED\u3002",
    presetSwitched: "\u5DF2\u5207\u6362\u4E3A\u300C{label}\u300D\uFF0C\u7ACB\u5373\u751F\u6548\u3002",
    resetDone: "\u5DF2\u6062\u590D DeepSeek \u539F\u751F\u6807\u9898\u3001\u6B22\u8FCE\u8BED\u3001\u56FE\u6807\u4E0E\u5F3A\u8C03\u8272\u3002",
    fontSwitched: "\u5168\u5C40\u5B57\u4F53\u5DF2\u5207\u6362\u4E3A\u300C{label}\u300D\u3002",
    pickerEnabled: "\u5DF2\u542F\u7528\u589E\u5F3A\u578B\u6A21\u578B\u9009\u62E9\u5668\u3002",
    pickerDisabled: "\u5DF2\u5173\u95ED\u589E\u5F3A\u578B\u6A21\u578B\u9009\u62E9\u5668\uFF0C\u5DF2\u6062\u590D DSH \u539F\u751F\u9009\u62E9\u5668\u3002",
    defaultGreetingFallback: "\u63A2\u7D22\u672A\u81F3\u4E4B\u5883",
    presetDeepSeekLabel: "DeepSeek\uFF08\u9ED8\u8BA4\uFF09",
    fontAutoLabel: "\u8DDF\u968F\u54C1\u724C\u5DE5\u5177",
    fontAutoDesc: "\u81EA\u52A8\u5339\u914D\u6240\u9009\u54C1\u724C\u5B98\u65B9\u6392\u7248\uFF08Claude \u886C\u7EBF / ChatGPT\u30FBCursor\u30FBAntigravity \u73B0\u4EE3\u65E0\u886C\u7EBF / Codex \u79D1\u6280\u98CE\uFF09",
    fontGeistLabel: "\u6781\u7B80\u9ED1\u4F53 (Geist)",
    fontGeistDesc: "Vercel Geist + \u601D\u6E90\u9ED1\u4F53\uFF0C\u5229\u843D\u5DE5\u6574\u3001\u73B0\u4EE3\u9AD8\u5BF9\u6BD4\u5EA6\u9ED1\u4F53\u89C2\u611F",
    fontJakartaLabel: "\u7EA4\u7EC6\u7B49\u7EBF (Jakarta)",
    fontJakartaDesc: "Plus Jakarta Sans + \u7B49\u7EBF\u4F53\uFF0C\u7B14\u753B\u7EA4\u7EC6\u8212\u5C55\u3001\u6E05\u65B0\u73B0\u4EE3\u7684\u5DE5\u4F5C\u53F0\u89C2\u611F",
    fontOutfitLabel: "\u8F7B\u76C8\u7EC6\u9ED1 (Outfit)",
    fontOutfitDesc: "Outfit + \u534E\u6587\u7EC6\u9ED1\uFF0C\u6781\u7B80\u901A\u900F\u3001\u4F4E\u89C6\u89C9\u538B\u8FEB\u611F",
    fontInterLabel: "\u7ECF\u5178\u96C5\u9ED1 (Inter)",
    fontInterDesc: "Inter Variable + \u5FAE\u8F6F\u96C5\u9ED1\uFF0C\u9AD8\u8FA8\u8BC6\u5EA6\u7ECF\u5178\u684C\u9762\u5C4F\u5E55\u6392\u7248",
    fontClaudeLabel: "Claude \u601D\u6E90\u5B8B\u4F53",
    fontClaudeDesc: "Noto Serif + \u601D\u6E90\u5B8B\u4F53\uFF0C\u6E05\u79C0\u9510\u5229\u7684\u73B0\u4EE3\u4E66\u520A\u886C\u7EBF\u98CE\u683C",
    fontEditorialLabel: "\u520A\u7269\u4E2D\u5B8B (Lora)",
    fontEditorialDesc: "Lora + \u534E\u6587\u4E2D\u5B8B\uFF0C\u7B14\u753B\u6D51\u539A\u6C89\u7A33\uFF0C\u6D53\u90C1\u7684\u7EB8\u8D28\u51FA\u7248\u520A\u7269\u6C14\u8D28",
    fontFangsongLabel: "\u6E05\u7626\u4EFF\u5B8B (\u4EFF\u5B8B)",
    fontFangsongDesc: "Lora + \u534E\u6587\u4EFF\u5B8B\uFF0C\u4FEE\u957F\u52B2\u633A\u3001\u516C\u6587\u4E0E\u53E4\u7C4D\u9605\u8BFB\u7684\u72EC\u7279\u98CE\u9AA8",
    fontKaitiLabel: "\u6E29\u6DA6\u6977\u4E66 (\u6977\u4F53)",
    fontKaitiDesc: "Lora + \u971E\u9E5C\u6587\u6977 / \u534E\u6587\u6977\u4F53\uFF0C\u6E29\u6DA6\u67D4\u548C\u7684\u624B\u5199\u4E66\u5377\u6C14\u606F",
    fontMonoLabel: "\u5F00\u53D1\u8005\u7B49\u5BBD (Fira)",
    fontMonoDesc: "Fira Code / JetBrains Mono \u5168\u754C\u9762\u7B49\u5BBD\uFF0C\u6781\u5BA2\u7EC8\u7AEF\u98CE\u683C",
    fontDefaultLabel: "DSH \u539F\u751F",
    fontDefaultDesc: "\u4FDD\u7559 DeepSeek Harness \u9ED8\u8BA4\u7CFB\u7EDF\u5B57\u4F53",
    fontPreviewHeading: "\u4E2D\u82F1\u6DF7\u6392\u5B9E\u65F6\u9884\u89C8 \xB7 Typography Preview",
    fontPreviewBody: "\u843D\u971E\u4E0E\u5B64\u9E5C\u9F50\u98DE\uFF0C\u79CB\u6C34\u5171\u957F\u5929\u4E00\u8272\u3002Clean, balanced CJK & Latin typography makes long conversations effortless to read.",
    fontPreviewCode: 'const theme = { font: "crisp", readability: 100 };',
    fontTuningHeading: "\u6392\u7248\u7EC6\u8282\u5FAE\u8C03",
    codeFontLabel: "\u4EE3\u7801\u5757\u5B57\u4F53",
    codeFontAria: "\u4EE3\u7801\u5757\u5B57\u4F53",
    fontWeightLabel: "\u6B63\u6587\u5B57\u91CD",
    fontWeightAria: "\u6B63\u6587\u5B57\u91CD",
    fontWeightDefault: "\u9ED8\u8BA4",
    fontWeightLight: "\u7EA4\u7EC6",
    fontWeightRegular: "\u6807\u51C6",
    fontWeightMedium: "\u4E2D\u7B49",
    fontWeightSemibold: "\u504F\u7C97",
    fontSizeLabel: "\u6B63\u6587\u5B57\u53F7",
    fontLineHeightLabel: "\u6B63\u6587\u884C\u9AD8",
    fontMetricDefault: "\u9ED8\u8BA4",
    fontUploadLabel: "\u5BFC\u5165\u672C\u5730\u5B57\u4F53\u6587\u4EF6\uFF08\u53EF\u9009\uFF09",
    fontUploadButton: "\u4E0A\u4F20\u5B57\u4F53 (.woff2 / .ttf / .otf)",
    fontUploading: "\u6B63\u5728\u4E0A\u4F20\u5B57\u4F53\u2026",
    fontUploadDone: "\u5DF2\u5BFC\u5165\u5E76\u5168\u5C40\u542F\u7528\u81EA\u5B9A\u4E49\u5B57\u4F53\u6587\u4EF6\u3002",
    fontUploadFailed: "\u5B57\u4F53\u4E0A\u4F20\u5931\u8D25\uFF1A{reason}",
    fontUploadActive: "\u5DF2\u542F\u7528\u672C\u5730\u4E0A\u4F20\u5B57\u4F53\u6587\u4EF6",
    fontRemoveFile: "\u79FB\u9664\u5B57\u4F53\u6587\u4EF6",
    fontMetricsSaved: "\u6392\u7248\u7EC6\u8282\u5DF2\u66F4\u65B0\u3002",
    loadingModels: "\u8BFB\u53D6\u6A21\u578B\u2026",
    selectModel: "\u9009\u62E9\u6A21\u578B",
    selectModelAria: "\u9009\u62E9\u6A21\u578B\uFF1A{name}",
    searchModelsAria: "\u641C\u7D22\u6A21\u578B",
    searchModelsPlaceholder: "\u641C\u7D22\u6A21\u578B\u6216\u5382\u5546\u2026",
    clearSearchAria: "\u6E05\u7A7A\u641C\u7D22",
    allVendors: "\u5168\u90E8",
    vendorFilterAria: "\u6309\u5382\u5546\u7B5B\u9009",
    modelListAria: "\u6A21\u578B\u5217\u8868",
    noMatchingModels: "\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B",
    noAvailableModels: "\u6682\u65E0\u53EF\u7528\u6A21\u578B",
    pickerFooterHint: "\u2191\u2193 \u9009\u62E9 \xB7 Enter \u786E\u8BA4 \xB7 Esc \u5173\u95ED",
    pickerCount: "{count} \u4E2A\u6A21\u578B",
    reasoningTag: "\u63A8\u7406",
    effortLabel: "\u63A8\u7406\u7B49\u7EA7",
    effortSliderAria: "\u63A8\u7406\u7B49\u7EA7\u6ED1\u5757",
    effortScaleAria: "\u63A8\u7406\u6863\u4F4D",
    adjustEffortAria: "\u8C03\u6574\u63A8\u7406\u7B49\u7EA7\uFF1A{label}",
    modelUnavailable: "\u5F53\u524D\u4F1A\u8BDD\u4E0D\u652F\u6301\u5207\u6362\u6A21\u578B",
    modelLocked: "\u5F53\u524D\u4F1A\u8BDD\u5DF2\u9501\u5B9A\u6A21\u578B",
    disabledModelAria: "{reason}\uFF08\u5F53\u524D\uFF1A{name}\uFF09",
    disabledEffortAria: "{reason}\uFF08\u63A8\u7406\u7B49\u7EA7\uFF1A{label}\uFF09",
    statusBgOff: "\u65E0\u80CC\u666F",
    statusBgOn: "\u5DF2\u5F00\u542F\u80CC\u666F",
    msgActionsHeading: "\u5386\u53F2\u6D88\u606F\u7F16\u8F91\u4E0E\u8F6E\u6B21\u64CD\u4F5C",
    msgActionsToggleAria: "\u542F\u7528\u5386\u53F2\u6D88\u606F\u7F16\u8F91\u4E0E\u8F6E\u6B21\u64CD\u4F5C",
    msgActionsToggleLabel: "\u542F\u7528\u5386\u53F2\u6D88\u606F\u7F16\u8F91\u4E0E\u8F6E\u6B21\u64CD\u4F5C",
    msgActionsToggleDesc: "\u5728\u5386\u53F2\u7528\u6237\u6D88\u606F\u4E0B\u63D0\u4F9B\u300C\u7F16\u8F91\u5E76\u91CD\u53D1\u300D\u300C\u64A4\u56DE\u81F3\u8F93\u5165\u6846\u300D\uFF0C\u5728\u5DF2\u5B8C\u6210\u56DE\u590D\u4E0B\u63D0\u4F9B\u300C\u91CD\u65B0\u751F\u6210\u300D\u300C\u5220\u9664\u6B64\u8F6E\u300D\u3002",
    msgActionsEnabled: "\u5DF2\u542F\u7528\u5386\u53F2\u6D88\u606F\u7F16\u8F91\u4E0E\u8F6E\u6B21\u64CD\u4F5C\u3002",
    msgActionsDisabled: "\u5DF2\u5173\u95ED\u5386\u53F2\u6D88\u606F\u7F16\u8F91\u4E0E\u8F6E\u6B21\u64CD\u4F5C\u3002",
    msgActionsNote: "\u57FA\u4E8E DSH \u539F\u751F\u4F1A\u8BDD\u5206\u652F\u673A\u5236\u5B9E\u73B0\uFF1A\u6BCF\u6B21\u7F16\u8F91/\u91CD\u8DD1/\u5220\u9664\u90FD\u4F1A\u4ECE\u8BE5\u8F6E\u4E4B\u524D\u65B0\u5EFA\u5206\u652F\u5E76\u81EA\u52A8\u5207\u6362\uFF0C\u539F\u4F1A\u8BDD\u5B8C\u6574\u4FDD\u7559\u5728\u5386\u53F2\u8BB0\u5F55\u4E2D\uFF1B\u542B\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6\u6216\u6B63\u5728\u751F\u6210\u4E2D\u7684\u8F6E\u6B21\u4F1A\u81EA\u52A8\u4FDD\u62A4\u3002",
    msgActionEdit: "\u7F16\u8F91\u5E76\u91CD\u53D1",
    msgActionEditAria: "\u7F16\u8F91\u5386\u53F2\u6D88\u606F",
    msgActionEditHint: "Enter \u53D1\u9001 \xB7 Shift+Enter \u6362\u884C \xB7 Esc \u53D6\u6D88\uFF08\u5C06\u4ECE\u6B64\u5904\u65B0\u5EFA\u5206\u652F\uFF09",
    msgActionSaveSend: "\u4FDD\u5B58\u5E76\u53D1\u9001",
    msgActionRetract: "\u64A4\u56DE\u81F3\u8F93\u5165\u6846",
    msgActionRerun: "\u91CD\u65B0\u751F\u6210",
    msgActionDelete: "\u5220\u9664\u6B64\u8F6E",
    msgActionRunningGuard: "\u5F53\u524D\u5BF9\u8BDD\u6B63\u5728\u751F\u6210\u4E2D\uFF0C\u8BF7\u5148\u7B49\u5F85\u6216\u505C\u6B62\u540E\u518D\u64CD\u4F5C\u3002",
    msgActionAttachmentGuard: "\u542B\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6\u7684\u6D88\u606F\u6682\u4E0D\u652F\u6301\u7EAF\u6587\u672C\u7F16\u8F91\u6216\u91CD\u53D1\u3002",
    msgActionEmptyGuard: "\u6D88\u606F\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u65E0\u6CD5\u7F16\u8F91\u6216\u91CD\u53D1\u3002",
    msgActionUnavailable: "\u5F53\u524D\u6D88\u606F\u6682\u4E0D\u652F\u6301\u5206\u652F\u64CD\u4F5C\u3002",
    msgActionFailed: "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
    msgActionEditDone: "\u5DF2\u4ECE\u8BE5\u8F6E\u524D\u65B0\u5EFA\u5206\u652F\u5E76\u91CD\u65B0\u53D1\u9001\u3002",
    msgActionRetractDone: "\u5DF2\u4ECE\u8BE5\u8F6E\u524D\u65B0\u5EFA\u5206\u652F\u5E76\u5C06\u539F\u6D88\u606F\u56DE\u586B\u81F3\u8F93\u5165\u6846\u3002",
    msgActionRerunDone: "\u5DF2\u4ECE\u8BE5\u8F6E\u524D\u65B0\u5EFA\u5206\u652F\u5E76\u91CD\u65B0\u751F\u6210\u56DE\u590D\u3002",
    msgActionDeleteDone: "\u5DF2\u4ECE\u8BE5\u8F6E\u524D\u65B0\u5EFA\u5206\u652F\uFF0C\u539F\u4F1A\u8BDD\u4FDD\u7559\u5728\u5386\u53F2\u8BB0\u5F55\u4E2D\u3002",
    msgActionFeatureEdit: "\u70B9\u51FB\u7528\u6237\u6D88\u606F\u4E0B\u65B9\u7684\u7F16\u8F91\u56FE\u6807\u539F\u5730\u4FEE\u6539\uFF0CEnter \u4FDD\u5B58\u5E76\u4ECE\u8BE5\u8F6E\u524D\u5206\u652F\u91CD\u53D1",
    msgActionFeatureRetract: "\u64A4\u56DE\u81F3\u8F93\u5165\u6846\uFF1A\u5C06\u5386\u53F2\u63D0\u95EE\u8FD8\u539F\u5230\u65B0\u5206\u652F\u7684\u8F93\u5165\u6846\u4E2D\u7EE7\u7EED\u7F16\u8F91\u6216\u8865\u5145\u9644\u4EF6",
    msgActionFeatureTurn: "\u52A9\u624B\u56DE\u590D\u4E0B\u65B9\u652F\u6301\u300C\u91CD\u65B0\u751F\u6210\u300D\u4E0E\u300C\u5220\u9664\u6B64\u8F6E\u300D\uFF0C\u539F\u5BF9\u8BDD\u8BB0\u5F55\u59CB\u7EC8\u65E0\u635F\u4FDD\u7559"
  },
  en: {
    sectionTitle: "Theme Integration",
    settingsSubtitle: "Brand identity, distinct CJK & Latin typography, custom backgrounds, model picker, and message editing \u2014 applied live.",
    tabBrand: "Brand & Accent",
    tabFont: "Global Fonts",
    tabBackground: "Background",
    tabPicker: "Picker & Actions",
    tabsAria: "Theme settings sections",
    resetAll: "Reset All",
    resetAllConfirm: "Confirm Reset",
    cancel: "Cancel",
    dismiss: "Dismiss",
    resetAllDone: "Restored all brand, font, background, model picker, and message action defaults.",
    brandHeading: "Brand Presets",
    brandCustomHeading: "Custom Identity & Accent Color",
    brandGroupAria: "Brand presets",
    brandPreviewLabel: "Live Preview",
    accentLabel: "Accent Color",
    accentAria: "Choose global accent color",
    accentCustom: "Custom",
    accentCustomAria: "Pick custom accent color",
    accentSaved: "Updated global accent color.",
    customTitleLabel: "Custom Title",
    customTitleAria: "Custom title",
    customTitlePlaceholder: 'Blank uses preset "{title}"',
    applyTitle: "Apply Title",
    customGreetingLabel: "New Chat Greeting",
    customGreetingAria: "New chat greeting",
    customGreetingPlaceholder: 'Blank uses "{greeting}"',
    applyGreeting: "Apply Greeting",
    resetDefault: "Reset Brand",
    brandNote: "Replaces the sidebar brand mark/wordmark, empty-chat hero icon and greeting, window title bar, and active accent color.",
    fontHeading: "Global Typography",
    fontGroupAria: "Font styles",
    fontSample: "Aa \u660E\u6708\u677E\u95F4\u7167 123",
    fontOverrideBanner: 'Custom font "{name}" currently overrides presets as the primary face.',
    fontOverrideClear: "Clear override",
    fontCustomSection: "Custom System Font & Local Font Upload",
    customFontLabel: "Custom System Font (Optional)",
    customFontAria: "Custom system font",
    customFontPlaceholder: "Installed font name, e.g. STZhongsong, STKaiti, LXGW WenKai",
    quickFontsLabel: "Quick Local Fonts",
    fontNotInstalled: "Not installed",
    fontInstalledTitle: "Installed on this system \u2014 click to apply",
    fontMissingTitle: "Not detected on this system \u2014 may fall back to default font",
    applyFont: "Apply Font",
    clearFont: "Clear",
    fontCustomSaved: 'Applied custom font "{value}" across the entire UI.',
    fontCustomCleared: "Cleared custom font override.",
    fontNote: "Every preset pairs a distinct Latin typeface with a distinct CJK typeface across UI controls, prose, and code blocks (preserving math & SVG icons).",
    bgHeading: "Background Source & Preview",
    bgModeNone: "Off",
    bgModePreset: "Gradients",
    bgModeImage: "Local Image",
    bgModeUrl: "Image URL",
    bgModeAria: "Background mode",
    bgPresetsHeading: "Curated Ambient Backgrounds (9)",
    bgPresetsAria: "Built-in background presets",
    bgUploadTitle: "Click or drop a background image here",
    bgUploadHint: "Supports PNG / JPEG / WebP / GIF / AVIF up to 20 MB, saved locally in DSH storage",
    bgUploadButton: "Choose Image",
    bgUploading: "Uploading image\u2026",
    bgUploadDone: "Imported and enabled custom background image.",
    bgUploadFailed: "Upload failed: {reason}",
    bgClearImage: "Remove Image",
    bgUrlLabel: "Background Image URL",
    bgUrlAria: "Background image URL",
    bgUrlPlaceholder: "Enter an https:// image URL",
    bgApplyUrl: "Apply URL",
    bgUrlInvalid: "Please enter a valid http:// or https:// image URL.",
    bgUrlSaved: "Applied remote background image.",
    bgRegionsHeading: "Target Regions & Card Surface",
    bgRegionsAria: "Background target regions",
    bgRegionMain: "Main Chat",
    bgRegionSidebar: "Left Sidebar",
    bgRegionRightPanel: "Right Panel",
    bgRegionCards: "Settings & Cards",
    bgRegionQuickAll: "All Regions",
    bgRegionQuickMain: "Chat Only",
    bgRegionQuickSidebar: "Sidebar Only",
    bgCardOpacityLabel: "Card Opacity",
    bgCardBlurLabel: "Card Frosted Blur",
    bgCardHint: "Controls translucency for settings cards; floating popovers like the model picker and effort slider always stay crisp.",
    bgMaskHeading: "Overlay Mask & Layer Controls",
    bgMaskColorLabel: "Mask Tint",
    bgMaskColorAria: "Mask tint",
    bgMaskAuto: "Auto",
    bgMaskDark: "Dark",
    bgMaskLight: "Light",
    bgMaskAccent: "Accent",
    bgMaskCustom: "Custom",
    bgMaskCustomAria: "Pick custom mask color",
    bgMaskOpacityLabel: "Mask Opacity",
    bgStyleHeading: "Background Layer Controls",
    bgFitLabel: "Image Fit",
    bgFitCover: "Cover",
    bgFitContain: "Contain",
    bgFitTile: "Tile",
    bgOpacityLabel: "Background Visibility",
    bgBlurLabel: "Background Blur",
    bgModeSaved: "Background settings updated.",
    bgNote: "Only checked regions reveal the custom background and mask; unchecked regions stay solid native DSH surfaces.",
    pickerHeading: "Claude-Style Model Picker",
    pickerAppearanceHeading: "Popup Surface & Display Options",
    pickerToggleAria: "Enable enhanced model picker",
    pickerToggleLabel: "Enable Enhanced Model Picker",
    pickerToggleDesc: "Replaces the composer model menu with vendor icons, quick filter pills, search, and a segmented reasoning effort slider.",
    pickerSurfaceLabel: "Popup Panel Surface",
    pickerSurfaceAria: "Model picker popup surface",
    pickerSurfaceSolid: "Solid Opaque (Recommended)",
    pickerSurfaceFrosted: "Soft Frosted Glass",
    pickerSurfaceSaved: "Updated model picker display options.",
    pickerVendorPillsLabel: "Show Vendor Filter Pills",
    pickerVendorPillsDesc: "Display one-click vendor filter chips (Claude, OpenAI, Gemini, etc.) below the search box.",
    pickerDescriptionsLabel: "Show Model Descriptions",
    pickerDescriptionsDesc: "Display capability or context subtitles under model names; turn off for a denser list.",
    pickerPreviewLabel: "Live Popup Surface Preview",
    pickerShortcutsHeading: "Quick Shortcuts",
    pickerFeature1: "Quick vendor filter pills and instant search with clear button",
    pickerFeature2: "Auto-focus search with full \u2191 / \u2193 / Enter / Esc keyboard navigation",
    pickerFeature3: "Syncs with brand/custom accent color and disables cleanly on locked sessions",
    pickerNote: "Turn off anytime to immediately restore the built-in DSH model picker.",
    saveFailed: "Failed to save changes. Please refresh settings and try again.",
    titleSaved: 'Title set to "{value}".',
    titleCleared: "Restored preset default title.",
    greetingSaved: 'New chat greeting set to "{value}".',
    greetingCleared: "Restored preset default greeting.",
    presetSwitched: 'Switched to "{label}" immediately.',
    resetDone: "Restored default DeepSeek branding, greeting, icon, and accent.",
    fontSwitched: 'Global font switched to "{label}".',
    pickerEnabled: "Enabled the enhanced model picker.",
    pickerDisabled: "Disabled the enhanced model picker; native DSH picker restored.",
    defaultGreetingFallback: "Explore the Unknown",
    presetDeepSeekLabel: "DeepSeek (Default)",
    fontAutoLabel: "Match Brand",
    fontAutoDesc: "Automatically match typography to the active brand preset",
    fontGeistLabel: "Geist Sans",
    fontGeistDesc: "Vercel Geist + Noto Sans SC \u2014 crisp, minimal, high-clarity sans",
    fontJakartaLabel: "Jakarta Light",
    fontJakartaDesc: "Plus Jakarta Sans + DengXian \u2014 light, smooth contemporary workspace",
    fontOutfitLabel: "Outfit Airy",
    fontOutfitDesc: "Outfit + STXihei \u2014 airy geometric strokes with low visual fatigue",
    fontInterLabel: "Classic Inter",
    fontInterDesc: "Inter Variable + Microsoft YaHei \u2014 familiar high-clarity desktop UI",
    fontClaudeLabel: "Claude Serif",
    fontClaudeDesc: "Noto Serif + Noto Serif SC \u2014 clean modern editorial serif",
    fontEditorialLabel: "Lora Zhongsong",
    fontEditorialDesc: "Lora + STZhongsong \u2014 rich, bold book & magazine serif presence",
    fontFangsongLabel: "FangSong Classic",
    fontFangsongDesc: "Lora + STFangsong \u2014 slender, crisp traditional document serif",
    fontKaitiLabel: "Kaiti Brush",
    fontKaitiDesc: "Lora Latin + LXGW WenKai / STKaiti for warm brush-style Chinese reading",
    fontMonoLabel: "Fira Mono",
    fontMonoDesc: "Fira Code / JetBrains Mono across the entire interface",
    fontDefaultLabel: "DSH Native",
    fontDefaultDesc: "Keep the default DeepSeek Harness system typography",
    fontPreviewHeading: "Typography Live Preview \xB7 \u5B57\u4F53\u5B9E\u65F6\u9884\u89C8",
    fontPreviewBody: "\u843D\u971E\u4E0E\u5B64\u9E5C\u9F50\u98DE\uFF0C\u79CB\u6C34\u5171\u957F\u5929\u4E00\u8272\u3002Clean, balanced CJK & Latin typography makes long conversations effortless to read.",
    fontPreviewCode: 'const theme = { font: "crisp", readability: 100 };',
    fontTuningHeading: "Typography Fine-Tuning",
    codeFontLabel: "Code Font",
    codeFontAria: "Code block font",
    fontWeightLabel: "Body Weight",
    fontWeightAria: "Body font weight",
    fontWeightDefault: "Default",
    fontWeightLight: "Light",
    fontWeightRegular: "Regular",
    fontWeightMedium: "Medium",
    fontWeightSemibold: "Semibold",
    fontSizeLabel: "Body Font Size",
    fontLineHeightLabel: "Line Height",
    fontMetricDefault: "Default",
    fontUploadLabel: "Import Local Font File (Optional)",
    fontUploadButton: "Upload Font (.woff2 / .ttf / .otf)",
    fontUploading: "Uploading font\u2026",
    fontUploadDone: "Imported and applied custom font file globally.",
    fontUploadFailed: "Font upload failed: {reason}",
    fontUploadActive: "Custom uploaded font file active",
    fontRemoveFile: "Remove Font File",
    fontMetricsSaved: "Typography adjustments saved.",
    loadingModels: "Loading models\u2026",
    selectModel: "Select model",
    selectModelAria: "Select model: {name}",
    searchModelsAria: "Search models",
    searchModelsPlaceholder: "Search models or providers\u2026",
    clearSearchAria: "Clear search",
    allVendors: "All",
    vendorFilterAria: "Filter by vendor",
    modelListAria: "Model list",
    noMatchingModels: "No matching models",
    noAvailableModels: "No models available",
    pickerFooterHint: "\u2191\u2193 Navigate \xB7 Enter Select \xB7 Esc Close",
    pickerCount: "{count} models",
    reasoningTag: "Reason",
    effortLabel: "Reasoning effort",
    effortSliderAria: "Reasoning effort slider",
    effortScaleAria: "Reasoning effort levels",
    adjustEffortAria: "Adjust reasoning effort: {label}",
    modelUnavailable: "Model switching is unavailable in this session",
    modelLocked: "Model is locked for this session",
    disabledModelAria: "{reason} (current: {name})",
    disabledEffortAria: "{reason} (effort: {label})",
    statusBgOff: "No background",
    statusBgOn: "Background on",
    msgActionsHeading: "Message Editing & Turn Actions",
    msgActionsToggleAria: "Enable message editing and turn actions",
    msgActionsToggleLabel: "Enable Message Editing & Turn Actions",
    msgActionsToggleDesc: "Adds Edit & Resend and Retract to Composer on user messages, plus Rerun and Delete Turn on completed replies.",
    msgActionsEnabled: "Enabled message editing and turn actions.",
    msgActionsDisabled: "Disabled message editing and turn actions.",
    msgActionsNote: "Powered by native DSH session branching: editing, rerunning, or deleting creates a branch before the turn while keeping the original session intact in history. Running turns and attachment messages are safely guarded.",
    msgActionEdit: "Edit & Resend",
    msgActionEditAria: "Edit previous message",
    msgActionEditHint: "Enter to send \xB7 Shift+Enter for newline \xB7 Esc to cancel (branches from here)",
    msgActionSaveSend: "Save & Send",
    msgActionRetract: "Retract to Composer",
    msgActionRerun: "Rerun Turn",
    msgActionDelete: "Delete Turn",
    msgActionRunningGuard: "Wait for or stop the active response before modifying this turn.",
    msgActionAttachmentGuard: "Messages with image or file attachments cannot be text-edited or rerun.",
    msgActionEmptyGuard: "Cannot edit or resend an empty message.",
    msgActionUnavailable: "Branch action is unavailable for this message.",
    msgActionFailed: "Action failed. Please try again.",
    msgActionEditDone: "Branched before this turn and sent your edited prompt.",
    msgActionRetractDone: "Branched before this turn and restored your prompt to the composer.",
    msgActionRerunDone: "Branched before this turn and re-sent your prompt.",
    msgActionDeleteDone: "Branched before this turn; the original session remains intact.",
    msgActionFeatureEdit: "Click Edit under any user message to edit inline \u2014 Enter saves, branches, and resends",
    msgActionFeatureRetract: "Retract to Composer restores the original prompt in a clean branch so you can refine or attach files",
    msgActionFeatureTurn: "Completed replies offer Rerun Turn and Delete Turn while preserving the original conversation"
  }
});
function t(locale, key, params) {
  const dict = MESSAGES[locale] ?? MESSAGES.zh;
  const template = dict[key] ?? MESSAGES.zh[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? ""));
}

// client/style-manager.js
var import_react4 = __toESM(require("react"), 1);
var docRegistries = /* @__PURE__ */ new WeakMap();
function getRegistry(doc) {
  let registry = docRegistries.get(doc);
  if (!registry) {
    registry = /* @__PURE__ */ new Map();
    docRegistries.set(doc, registry);
  }
  return registry;
}
function retainStyle(id, css, docOverride) {
  const doc = docOverride ?? (typeof document !== "undefined" ? document : null);
  if (!doc?.head || typeof doc.createElement !== "function") return () => {
  };
  const registry = getRegistry(doc);
  let entry = registry.get(id);
  if (!entry) {
    const el = doc.createElement("style");
    el.setAttribute?.("data-ti-style", id);
    doc.head.appendChild?.(el);
    entry = { el, count: 0 };
    registry.set(id, entry);
  }
  if (entry.el.textContent !== css) {
    entry.el.textContent = css;
  }
  entry.count += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    entry.count -= 1;
    if (entry.count <= 0) {
      entry.el.remove?.();
      registry.delete(id);
    }
  };
}
function useManagedStyle(id, css) {
  const useIsoLayoutEffect = import_react4.default.useLayoutEffect ?? import_react4.default.useEffect;
  useIsoLayoutEffect(() => retainStyle(id, css), [id, css]);
}

// client/message-actions.js
var STYLE_ID = "ti-message-actions";
var BTN_ATTR = "data-ti-msg-action";
var EDITOR_ATTR = "data-ti-msg-editor";
var HIDDEN_ATTR = "data-ti-editing-hidden";
var TOAST_ATTR = "data-ti-msg-toast";
var SEAT_SELECTOR = '[data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="turn-tail"]';
var SVG_NS = "http://www.w3.org/2000/svg";
var ACTION_ICON_PATHS = Object.freeze({
  edit: [
    "M12 20h9",
    "M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"
  ],
  retract: [
    "M9 14 4 9l5-5",
    "M4 9h10.5a5.5 5.5 0 0 1 0 11H11"
  ],
  rerun: [
    "M20 10a8 8 0 0 0-14-5L3 8",
    "M3 3v5h5",
    "M4 14a8 8 0 0 0 14 5l3-3",
    "M21 21v-5h-5"
  ],
  delete: [
    "M3 6h18",
    "M8 6V4h8v2",
    "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6",
    "M10 11v6",
    "M14 11v6"
  ]
});
var MESSAGE_ACTIONS_CSS = `
[${BTN_ATTR}]{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;margin:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,rgba(100,116,139,.82));cursor:pointer;flex:none;transition:background-color 120ms ease,color 120ms ease,opacity 120ms ease}
[${BTN_ATTR}]:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,inherit)}
[${BTN_ATTR}="delete"]:hover:not(:disabled){color:var(--dsw-alias-state-error-primary,#dc2626);background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 10%,transparent)}
[${BTN_ATTR}]:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));outline-offset:1px}
[${BTN_ATTR}]:disabled{opacity:.38;cursor:not-allowed}
[${BTN_ATTR}] svg{width:14px;height:14px;display:block;pointer-events:none}
[${HIDDEN_ATTR}="true"]{display:none!important}
[data-ti-msg-editing="true"] [data-clock]{opacity:1}
[${EDITOR_ATTR}]{display:flex;flex-direction:column;gap:8px;width:min(680px,100%);min-width:min(360px,100%);box-sizing:border-box;padding:10px 12px;border:1.5px solid color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 58%,var(--dsw-alias-border-l2,#cbd5e1));border-radius:14px;background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary,#0f172a);box-shadow:0 6px 20px rgba(15,23,42,.08);font:inherit}
body[data-ds-dark-theme] [${EDITOR_ATTR}],[data-ds-dark-theme] [${EDITOR_ATTR}]{background:var(--dsw-alias-bg-layer-2,#262628);color:var(--dsw-alias-label-primary,#f1f5f9);box-shadow:0 8px 24px rgba(0,0,0,.38)}
.ti-edit-textarea{width:100%;min-height:64px;max-height:360px;box-sizing:border-box;resize:vertical;padding:4px 2px;border:0;outline:none;background:transparent;color:inherit;font:inherit;font-size:14px;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.ti-edit-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.16))}
.ti-edit-hint{font-size:11.5px;color:var(--dsw-alias-label-tertiary,#64748b);user-select:none}
.ti-edit-actions{display:flex;align-items:center;gap:6px;margin-left:auto}
.ti-edit-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:28px;padding:0 11px;border:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.24));border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,inherit);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease,opacity 120ms ease}
.ti-edit-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,inherit)}
.ti-edit-btn:disabled{opacity:.48;cursor:not-allowed}
.ti-edit-btn-primary{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));color:#ffffff}
.ti-edit-btn-primary:hover:not(:disabled){filter:brightness(1.06);color:#ffffff;background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe))}
[${TOAST_ATTR}]{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;max-width:min(480px,calc(100vw - 32px));padding:9px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.22));background:var(--dsw-alias-bg-layer-2,#1f2329);color:var(--dsw-alias-label-primary,#f8fafc);font-size:12.5px;line-height:1.45;font-weight:500;box-shadow:0 10px 28px rgba(0,0,0,.22);pointer-events:none;transition:opacity 180ms ease}
[${TOAST_ATTR}][data-level="error"]{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 45%,transparent);color:var(--dsw-alias-state-error-primary,#dc2626)}
`;
function extractUserMessageContent(content) {
  if (!Array.isArray(content)) {
    return { text: "", hasAttachments: false };
  }
  const texts = [];
  let hasAttachments = false;
  for (const block of content) {
    if (!block || typeof block !== "object") continue;
    if (block.type === "text" && typeof block.text === "string") {
      texts.push(block.text);
    } else {
      hasAttachments = true;
    }
  }
  return { text: texts.join(""), hasAttachments };
}
function getNodeFromCollection(nodes, key, cache) {
  if (!nodes || key == null) return void 0;
  if (typeof nodes.get === "function") {
    const direct = nodes.get(key);
    if (direct !== void 0) return direct;
  }
  if (typeof nodes.values === "function") {
    let index = cache.nodeIndexes.get(nodes);
    if (!index) {
      index = /* @__PURE__ */ new Map();
      for (const item of nodes.values()) {
        if (item?.key != null && !index.has(item.key)) index.set(item.key, item);
      }
      cache.nodeIndexes.set(nodes, index);
    }
    if (index.has(key)) return index.get(key);
  }
  return nodes[key];
}
function listAllNodes(snapshot, cache) {
  if (!snapshot?.nodes) return [];
  const order = snapshot.order;
  if (Array.isArray(order)) {
    const ordered = [];
    for (const key of order) {
      const node = getNodeFromCollection(snapshot.nodes, key, cache);
      if (node) ordered.push(node);
    }
    if (ordered.length > 0) return ordered;
  }
  if (typeof snapshot.nodes.values === "function") {
    return [...snapshot.nodes.values()];
  }
  return Object.values(snapshot.nodes);
}
function readEventEntries(snap) {
  if (!snap) return [];
  const entries = snap.entries;
  if (Array.isArray(entries)) return entries;
  if (Array.isArray(snap.events)) {
    return snap.events.map((event) => ({ event }));
  }
  return [];
}
function indexTurns(entries) {
  let openTurns = 0;
  let currentTurn = null;
  let hasTurnEvents = false;
  const users = /* @__PURE__ */ new Map();
  const ends = [];
  for (const entry of entries) {
    const event = entry?.event ?? entry;
    if (!event) continue;
    if (event.type === "turn/start") {
      openTurns += 1;
      if (typeof event.data?.turn === "number") currentTurn = event.data.turn;
      if (typeof event.seq === "number") hasTurnEvents = true;
    } else if (event.type === "turn/end") {
      openTurns = Math.max(0, openTurns - 1);
      if (event.data?.turn === currentTurn) currentTurn = null;
      if (typeof event.seq === "number") {
        hasTurnEvents = true;
        if (event.seq >= 0) ends.push(event.seq);
      }
    } else if (event.type === "user/message" && event.data?.source?.kind === "user" && Number.isInteger(currentTurn) && !users.has(currentTurn)) {
      users.set(currentTurn, event);
    }
  }
  ends.sort((a, b) => a - b);
  return { running: openTurns > 0, users, ends, hasTurnEvents };
}
function computeForkPlan({ userSeq, kind = "user", entries = [], workspaceId = null, turns }) {
  if (!Number.isInteger(userSeq) || userSeq < 0) {
    return { kind: "unavailable", reason: "invalid-seq" };
  }
  if (kind === "steering") {
    if (userSeq > 0) return { kind: "fork", atSeq: userSeq - 1 };
    return workspaceId ? { kind: "fresh-session", workspaceId } : { kind: "unavailable", reason: "first-event" };
  }
  const { ends, hasTurnEvents } = turns ?? indexTurns(entries);
  let lo = 0;
  let hi = ends.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ends[mid] < userSeq) lo = mid + 1;
    else hi = mid;
  }
  if (lo > 0) {
    return { kind: "fork", atSeq: ends[lo - 1] };
  }
  if (workspaceId && (hasTurnEvents || userSeq === 0)) {
    return { kind: "fresh-session", workspaceId };
  }
  if (userSeq > 0) {
    return { kind: "fork", atSeq: userSeq - 1 };
  }
  return workspaceId ? { kind: "fresh-session", workspaceId } : { kind: "unavailable", reason: "first-event" };
}
function findWorkspaceIdForSession(items, sessionId) {
  if (!Array.isArray(items)) return null;
  for (const item of items) {
    if (Array.isArray(item?.sessionIds) && item.sessionIds.includes(sessionId)) {
      return item.workspaceId ?? null;
    }
  }
  return null;
}
function snapshotHasNodes(snap) {
  if (!snap?.nodes) return false;
  if (typeof snap.nodes.size === "number") return snap.nodes.size > 0;
  if (Array.isArray(snap.order)) return snap.order.length > 0;
  return Object.keys(snap.nodes).length > 0;
}
function readChatSnapshot(ctx, binding, sessionId) {
  const uiConversation = readService(ctx, "uiConversation");
  if (!uiConversation || typeof uiConversation.binding !== "function") return null;
  let fallback = null;
  for (const arg of [sessionId, binding]) {
    if (!arg) continue;
    try {
      const snap = uiConversation.binding(arg)?.target?.("chat")?.getSnapshot?.() ?? null;
      if (snap) {
        if (snapshotHasNodes(snap)) return snap;
        if (!fallback) fallback = snap;
      }
    } catch {
    }
  }
  return fallback;
}
function resolveDomOrCurrentSessionId(ctx, seatEl) {
  const container = typeof seatEl?.closest === "function" ? seatEl.closest("[data-conversation-session]") : null;
  const fromDom = container?.getAttribute?.("data-conversation-session");
  if (typeof fromDom === "string" && fromDom) return fromDom;
  const fromUiSession = readService(ctx, "uiSession")?.current?.value?.key;
  if (typeof fromUiSession === "string" && fromUiSession) return fromUiSession;
  return null;
}
function resolveCandidateSessions(ctx, preferredSessionId, cache) {
  const sessions = readService(ctx, "sessions");
  if (!sessions) return [];
  const list = cache.list ??= sessions.list?.getSnapshot?.();
  const ids = Array.isArray(list?.ids) ? [...list.ids] : list?.byId ? Object.keys(list.byId) : [];
  const byId = list?.byId ?? {};
  if (preferredSessionId && !ids.includes(preferredSessionId)) {
    ids.unshift(preferredSessionId);
  }
  const scored = [];
  for (const id of ids) {
    const row = byId[id];
    const binding = sessions.binding?.(id);
    if (!binding) continue;
    const preferred = id === preferredSessionId ? 1 : 0;
    const mainCount = Number(row?.retainedBy?.main ?? 0);
    const updatedAt = Number(row?.updatedAt ?? 0);
    scored.push({ sessionId: id, row, binding, preferred, mainCount, updatedAt });
  }
  scored.sort((a, b) => {
    if (a.preferred !== b.preferred) return b.preferred - a.preferred;
    if (a.mainCount !== b.mainCount) return b.mainCount - a.mainCount;
    return b.updatedAt - a.updatedAt;
  });
  return scored;
}
function createScanCache(singleRow = true) {
  return {
    singleRow,
    candidates: /* @__PURE__ */ new Map(),
    snapshots: /* @__PURE__ */ new Map(),
    histories: /* @__PURE__ */ new Map(),
    nodeIndexes: /* @__PURE__ */ new Map(),
    userKeys: /* @__PURE__ */ new Map(),
    previousUsers: /* @__PURE__ */ new Map()
  };
}
function sameSession(before, id, row, revision) {
  return before?.id === id && row && before.updatedAt === row.updatedAt && before.running === row.running && before.blank === row.blank && before.mainCount === Number(row.retainedBy?.main ?? 0) && before.revision === revision;
}
function captureVisibleSessions(ctx, cache, previous) {
  if (!cache.candidates.size) return previous;
  if (cache.ambiguous || cache.list?.phase !== "ready") return null;
  const current = readService(ctx, "uiSession")?.current?.value?.key;
  if (previous && (previous.current !== current || previous.workspaces !== cache.workspaces)) return null;
  const state = previous ?? { ids: [], bindings: /* @__PURE__ */ new WeakMap(), current, workspaces: cache.workspaces };
  for (const [id, candidates] of cache.candidates) {
    const { row, binding, mainCount } = candidates[0] ?? {};
    const revision = cache.histories.get(id)?.revision;
    if (!binding || !Number.isFinite(row?.updatedAt) || !Number.isFinite(revision)) return null;
    if (previous) {
      if (!sameSession(previous.bindings.get(binding), id, row, revision)) return null;
    } else {
      state.ids.push(id);
      state.bindings.set(binding, {
        id,
        revision,
        mainCount,
        updatedAt: row.updatedAt,
        running: row.running,
        blank: row.blank
      });
    }
  }
  return state;
}
function visibleSessionsChanged(ctx, previous) {
  if (!previous || previous.current !== readService(ctx, "uiSession")?.current?.value?.key || previous.workspaces !== readService(ctx, "workspaces")?.list?.getSnapshot?.()?.items) return true;
  const sessions = readService(ctx, "sessions");
  const list = sessions?.list?.getSnapshot?.();
  if (list?.phase !== "ready" || !list.byId) return true;
  for (const id of previous.ids) {
    const row = list.byId[id];
    const binding = sessions.binding?.(id);
    const before = previous.bindings.get(binding);
    if (!sameSession(before, id, row, binding?.eventSource?.getSnapshot?.()?.revision)) return true;
  }
  return false;
}
function userKeyForTurn(seat, turn, cache) {
  const scope = seat.closest?.("[data-conversation-session]") ?? seat.ownerDocument;
  if (cache.singleRow && scope?.querySelector) {
    const row = scope.querySelector(`[data-chat-flow-kind="user"][data-chat-turn="${turn}"]`);
    return row?.getAttribute("data-chat-node-key");
  }
  let keys = cache.userKeys.get(scope);
  if (!keys) {
    keys = /* @__PURE__ */ new Map();
    for (const row of scope?.querySelectorAll?.('[data-chat-flow-kind="user"][data-chat-turn]') ?? []) {
      const id = row.getAttribute("data-chat-turn");
      if (!keys.has(id)) keys.set(id, row.getAttribute("data-chat-node-key"));
    }
    cache.userKeys.set(scope, keys);
  }
  return keys.get(String(turn));
}
function previousUserForTail(snapshot, nodeKey, turn, cache) {
  let index = cache.previousUsers.get(snapshot);
  if (!index) {
    index = { byKey: /* @__PURE__ */ new Map(), byTurn: /* @__PURE__ */ new Map() };
    let user = null;
    const nodes = listAllNodes(snapshot, cache);
    for (const [position, node] of nodes.entries()) {
      const match = { position, user };
      if (!index.byKey.has(node?.key)) index.byKey.set(node?.key, match);
      if (node?.kind === "turn-tail" && !index.byTurn.has(node.data?.turn)) {
        index.byTurn.set(node.data?.turn, match);
      }
      if (node?.kind === "user" && Number.isInteger(node.data?.seq ?? node.seq)) user = node;
    }
    cache.previousUsers.set(snapshot, index);
  }
  const keyed = index.byKey.get(nodeKey);
  const numbered = index.byTurn.get(turn);
  return (!keyed || numbered?.position < keyed.position ? numbered : keyed)?.user;
}
function resolveRowMetadata(ctx, seatEl, cache = createScanCache(), tailEl) {
  if (!seatEl) return null;
  const flowKind = seatEl.getAttribute?.("data-chat-flow-kind");
  const nodeKey = seatEl.getAttribute?.("data-chat-node-key");
  const rawTurn = seatEl.getAttribute?.("data-chat-turn");
  const turnNum = rawTurn !== null && rawTurn !== "" && Number.isFinite(Number(rawTurn)) ? Number(rawTurn) : null;
  const preferredSessionId = resolveDomOrCurrentSessionId(ctx, seatEl);
  if (!cache.candidates.has(preferredSessionId)) {
    cache.candidates.set(preferredSessionId, resolveCandidateSessions(ctx, preferredSessionId, cache));
  }
  const candidates = cache.candidates.get(preferredSessionId);
  if (candidates.length === 0) return null;
  const snapshotFor = ({ sessionId: sessionId2, binding: binding2 }) => {
    if (!cache.snapshots.has(sessionId2)) {
      cache.snapshots.set(sessionId2, readChatSnapshot(ctx, binding2, sessionId2));
    }
    return cache.snapshots.get(sessionId2);
  };
  const matched = nodeKey && candidates.find((c) => getNodeFromCollection(snapshotFor(c)?.nodes, nodeKey, cache));
  if (!matched || matched.sessionId !== preferredSessionId) cache.ambiguous = true;
  const selected = matched || candidates[0];
  const { sessionId, row, binding } = selected;
  const snapshot = snapshotFor(selected);
  if (!cache.histories.has(sessionId)) {
    const events = binding.eventSource?.getSnapshot?.();
    cache.workspaces ??= readService(ctx, "workspaces")?.list?.getSnapshot?.()?.items;
    cache.histories.set(sessionId, {
      revision: events?.revision,
      turns: indexTurns(readEventEntries(events)),
      workspaceId: findWorkspaceIdForSession(cache.workspaces, sessionId)
    });
  }
  const { turns, workspaceId } = cache.histories.get(sessionId);
  const timelineTurn = turnNum !== null ? snapshot?.timeline?.turns?.get?.(turnNum) : void 0;
  const turnOpen = timelineTurn !== void 0 && timelineTurn.end === void 0;
  const running = Boolean(row?.running) || turnOpen || turns.running;
  if (flowKind === "user" || flowKind === "steering") {
    let node = getNodeFromCollection(snapshot?.nodes, nodeKey, cache);
    if (!node && turnNum !== null) {
      const ev = turns.users.get(turnNum);
      if (ev) {
        node = {
          kind: flowKind,
          data: {
            seq: ev.seq,
            content: ev.data?.content ?? []
          }
        };
      }
    }
    const seq = node?.data?.seq ?? node?.seq;
    if (!Number.isInteger(seq)) return null;
    const { text, hasAttachments } = extractUserMessageContent(node?.data?.content);
    const plan = computeForkPlan({ userSeq: seq, kind: node?.kind ?? flowKind, turns, workspaceId });
    return {
      sessionId,
      binding,
      rowKind: flowKind,
      nodeKind: node?.kind ?? flowKind,
      turn: turnNum,
      userSeq: seq,
      text,
      hasAttachments,
      running,
      plan
    };
  }
  if (flowKind === "turn-tail") {
    if (tailEl === void 0) tailEl = seatEl.querySelector?.("[data-turn-tail]");
    const tailTurnRaw = tailEl?.getAttribute?.("data-turn-tail") ?? rawTurn;
    const effectiveTurn = tailTurnRaw !== null && tailTurnRaw !== "" && Number.isFinite(Number(tailTurnRaw)) ? Number(tailTurnRaw) : turnNum;
    let userSeq = null;
    let content = null;
    let nodeKind = "user";
    if (effectiveTurn !== null) {
      const ev = turns.users.get(effectiveTurn);
      if (ev) {
        userSeq = ev.seq;
        content = ev.data?.content ?? [];
      }
    }
    if (userSeq === null && effectiveTurn !== null && snapshot?.nodes) {
      const userKey = userKeyForTurn(seatEl, effectiveTurn, cache);
      const userNode = getNodeFromCollection(snapshot.nodes, userKey, cache);
      if (userNode && Number.isInteger(userNode?.data?.seq ?? userNode?.seq)) {
        userSeq = userNode.data?.seq ?? userNode.seq;
        content = userNode.data?.content ?? [];
        nodeKind = userNode.kind ?? "user";
      }
    }
    if (userSeq === null && snapshot) {
      const prev = previousUserForTail(snapshot, nodeKey, effectiveTurn, cache);
      if (prev) {
        userSeq = prev.data?.seq ?? prev.seq;
        content = prev.data?.content ?? [];
      }
    }
    if (!Number.isInteger(userSeq)) return null;
    const { text, hasAttachments } = extractUserMessageContent(content);
    const plan = computeForkPlan({ userSeq, kind: nodeKind, turns, workspaceId });
    return {
      sessionId,
      binding,
      rowKind: "turn-tail",
      nodeKind,
      turn: effectiveTurn,
      userSeq,
      text,
      hasAttachments,
      running,
      plan
    };
  }
  return null;
}
function createIconSvg(doc, iconName) {
  const svg = doc.createElementNS ? doc.createElementNS(SVG_NS, "svg") : doc.createElement("svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const paths2 = ACTION_ICON_PATHS[iconName] ?? [];
  for (const d of paths2) {
    const path = doc.createElementNS ? doc.createElementNS(SVG_NS, "path") : doc.createElement("path");
    path.setAttribute("d", d);
    svg.appendChild(path);
  }
  return svg;
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function normalizeModelSelection(raw) {
  if (!raw || typeof raw !== "object") return null;
  const provider = typeof raw.provider === "string" ? raw.provider.trim() : "";
  const model = typeof raw.model === "string" ? raw.model.trim() : "";
  if (!provider || !model) return null;
  const reasoningEffort = typeof raw.reasoningEffort === "string" && raw.reasoningEffort.trim() ? raw.reasoningEffort.trim() : void 0;
  return reasoningEffort === void 0 ? { provider, model } : { provider, model, reasoningEffort };
}
function sameModelSelection(left, right) {
  const a = normalizeModelSelection(left);
  const b = normalizeModelSelection(right);
  if (!a || !b) return false;
  return a.provider === b.provider && a.model === b.model && (a.reasoningEffort ?? void 0) === (b.reasoningEffort ?? void 0);
}
function findServiceInScopes(scopes, name) {
  if (!Array.isArray(scopes)) return readService(scopes, name);
  for (const scope of scopes) {
    if (!scope) continue;
    const svc = readService(scope, name);
    if (svc) return svc;
  }
  return void 0;
}
function readProjectedModelSelection(binding) {
  try {
    const face = binding?.session?.projections?.faceOf?.("modelSelection");
    const snap = face?.getSnapshot?.();
    if (!snap || typeof snap !== "object") return null;
    return normalizeModelSelection(snap.next ?? snap.pending ?? snap.lastUsed);
  } catch {
    return null;
  }
}
function readEntriesModelSelection(binding) {
  try {
    const entries = binding?.session?.getSnapshot?.()?.entries;
    if (!Array.isArray(entries) || entries.length === 0) return null;
    for (let i = entries.length - 1; i >= 0; i -= 1) {
      const entry = entries[i];
      if (!entry || typeof entry !== "object") continue;
      if (entry.type === "model/selection") {
        const sel = normalizeModelSelection(entry.data);
        if (sel) return sel;
      } else if (entry.type === "request/header") {
        const header = entry.data?.header;
        const cfg = header?.config;
        if (cfg && typeof cfg === "object") {
          const defaultedEffort = header?.adapterDefaults?.reasoningEffort === true;
          const sel = normalizeModelSelection({
            provider: cfg.provider,
            model: cfg.model,
            ...defaultedEffort ? {} : { reasoningEffort: cfg.reasoningEffort }
          });
          if (sel) return sel;
        }
      }
    }
  } catch {
  }
  return null;
}
function readSessionModelSelection(scopes, sessionId, bindingOverride) {
  const scopeList = Array.isArray(scopes) ? scopes : [scopes];
  const modelDirectories = findServiceInScopes(scopeList, "modelDirectories");
  if (sessionId && typeof modelDirectories?.directoryFor === "function") {
    try {
      const dir = modelDirectories.directoryFor(sessionId);
      const snap = dir?.store?.getSnapshot?.();
      const pending = normalizeModelSelection(snap?.pending);
      if (pending) return pending;
      const current = normalizeModelSelection(snap?.current);
      if (current) return current;
    } catch {
    }
  }
  const sessions = findServiceInScopes(scopeList, "sessions");
  const binding = bindingOverride ?? (sessionId ? sessions?.binding?.(sessionId) : null);
  const projected = readProjectedModelSelection(binding);
  if (projected) return projected;
  return readEntriesModelSelection(binding);
}
async function inheritSessionModelSelection(scopes, childId, selection, childBinding) {
  const normalized = normalizeModelSelection(selection);
  if (!childId || !normalized) return false;
  const scopeList = Array.isArray(scopes) ? scopes : [scopes];
  const sessions = findServiceInScopes(scopeList, "sessions");
  try {
    if (typeof sessions?.subagentAddress === "function" && sessions.subagentAddress(childId) !== void 0) {
      return false;
    }
  } catch {
  }
  const binding = childBinding ?? sessions?.binding?.(childId);
  const childProjected = readProjectedModelSelection(binding);
  if (childProjected && sameModelSelection(childProjected, normalized)) {
    return true;
  }
  const modelDirectories = findServiceInScopes(scopeList, "modelDirectories");
  if (typeof modelDirectories?.directoryFor === "function") {
    try {
      const dir = modelDirectories.directoryFor(childId);
      if (typeof dir?.select === "function") {
        const res = await dir.select(normalized);
        return res === void 0 || res?.ok !== false;
      }
    } catch {
    }
  }
  const remote = findServiceInScopes(scopeList, "remote");
  if (typeof remote?.session?.selectModel === "function") {
    try {
      const res = await remote.session.selectModel({
        sessionId: childId,
        provider: normalized.provider,
        model: normalized.model,
        ...normalized.reasoningEffort === void 0 ? {} : { reasoningEffort: normalized.reasoningEffort }
      });
      return res === void 0 || res?.ok !== false;
    } catch {
      return false;
    }
  }
  return false;
}
async function waitForSessionInput(ctx, sessionId, timeoutMs = 4e3) {
  const sessions = readService(ctx, "sessions");
  if (!sessions) return null;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() <= deadline) {
    const binding = sessions.binding?.(sessionId);
    if (binding?.ctx) {
      const conversation = readService(binding.ctx, "conversation") ?? readService(ctx, "conversation");
      if (typeof conversation?.input?.for === "function") {
        try {
          const input = conversation.input.for(binding.ctx);
          if (input) return { binding, input };
        } catch {
        }
      }
    }
    await sleep(50);
  }
  return null;
}
async function applyDraftAndAction(input, action, text) {
  const targetText = typeof text === "string" ? text : "";
  if (action === "delete") {
    if (typeof input.setDraft === "function") input.setDraft("");
    if (typeof input.focus === "function") input.focus();
    return;
  }
  if (typeof input.setDraft === "function") {
    input.setDraft(targetText);
  }
  if (action === "retract") {
    await sleep(25);
    if (typeof input.focus === "function") input.focus();
    return;
  }
  if (typeof input.state?.getSnapshot === "function") {
    const syncDeadline = Date.now() + 300;
    const expected = targetText.trim();
    while (Date.now() <= syncDeadline) {
      const current = input.state.getSnapshot()?.draft;
      if (typeof current === "string" && current.trim() === expected) break;
      await sleep(20);
    }
  } else {
    await sleep(25);
  }
  if (typeof input.actions?.submit === "function") {
    input.actions.submit();
  } else if (typeof input.submit === "function") {
    input.submit("queue");
  }
}
function mountMessageActions(ctx, docOverride) {
  const doc = docOverride ?? (typeof document !== "undefined" ? document : null);
  if (!doc) return;
  let serviceCtx = ctx;
  let modelServiceCtx = null;
  let remoteServiceCtx = null;
  let enabled = true;
  let disposed = false;
  let inFlight = false;
  let releaseStyle = null;
  let observer = null;
  let listUnsub = null;
  let localeUnsub = null;
  let rafId = null;
  let fullScanPending = false;
  let listPending = false;
  let visibleSessions = null;
  const dirtySeats = /* @__PURE__ */ new Set();
  const unresolvedSeats = /* @__PURE__ */ new Set();
  let retryTimer = null;
  let retryAfter = 0;
  let activeEditor = null;
  let toastTimer = null;
  let toastEl = null;
  const showNotice = (level, text, bindingOverride) => {
    try {
      const conversation = readService(bindingOverride?.ctx, "conversation") ?? readService(serviceCtx, "conversation") ?? readService(ctx, "conversation");
      if (bindingOverride?.ctx && typeof conversation?.input?.for === "function") {
        const input = conversation.input.for(bindingOverride.ctx);
        if (typeof input?.notify === "function") {
          input.notify(level, text);
        }
      }
    } catch {
    }
    if (!doc.body) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (!toastEl || !toastEl.isConnected) {
      toastEl = doc.createElement("div");
      toastEl.setAttribute(TOAST_ATTR, "true");
      toastEl.setAttribute("role", "status");
      doc.body.appendChild(toastEl);
    }
    toastEl.setAttribute("data-level", level);
    toastEl.textContent = text;
    toastTimer = setTimeout(() => {
      toastEl?.remove?.();
      toastEl = null;
      toastTimer = null;
    }, 3200);
  };
  const closeActiveEditor = () => {
    if (!activeEditor) return;
    const { seatEl, editorEl, bubbleEl } = activeEditor;
    activeEditor = null;
    editorEl?.remove?.();
    seatEl?.removeAttribute?.("data-ti-msg-editing");
    if (bubbleEl) {
      bubbleEl.removeAttribute(HIDDEN_ATTR);
    }
  };
  const executeTurnBranch = async (meta, action, overrideText) => {
    const locale = resolveUiLocale(serviceCtx, doc);
    if (inFlight) return false;
    if (!meta) return false;
    if (meta.running) {
      showNotice("error", t(locale, "msgActionRunningGuard"), meta.binding);
      return false;
    }
    if (action !== "delete" && meta.hasAttachments) {
      showNotice("error", t(locale, "msgActionAttachmentGuard"), meta.binding);
      return false;
    }
    const targetText = overrideText !== void 0 ? overrideText : meta.text;
    if (action !== "delete" && !String(targetText ?? "").trim()) {
      showNotice("error", t(locale, "msgActionEmptyGuard"), meta.binding);
      return false;
    }
    if (meta.plan?.kind === "unavailable") {
      showNotice("error", t(locale, "msgActionUnavailable"), meta.binding);
      return false;
    }
    const sessions = readService(serviceCtx, "sessions") ?? readService(ctx, "sessions");
    const uiWorkspace = readService(serviceCtx, "uiWorkspace") ?? readService(ctx, "uiWorkspace");
    if (!sessions || !uiWorkspace) {
      showNotice("error", t(locale, "msgActionUnavailable"), meta.binding);
      return false;
    }
    const sourceBinding = sessions.binding?.(meta.sessionId) ?? meta.binding;
    const inheritedModel = readSessionModelSelection(
      [sourceBinding?.ctx, modelServiceCtx, serviceCtx, ctx],
      meta.sessionId,
      sourceBinding
    );
    inFlight = true;
    try {
      let childId = null;
      if (meta.plan.kind === "fresh-session") {
        if (typeof uiWorkspace.connectWorkspace === "function") {
          childId = await uiWorkspace.connectWorkspace(meta.plan.workspaceId);
        } else if (meta.userSeq > 0 && typeof sessions.fork === "function") {
          childId = await sessions.fork({
            sessionId: meta.sessionId,
            atSeq: meta.userSeq - 1,
            increaseTitle: true
          });
        } else {
          showNotice("error", t(locale, "msgActionUnavailable"), meta.binding);
          return false;
        }
      } else {
        childId = await sessions.fork({
          sessionId: meta.sessionId,
          atSeq: meta.plan.atSeq,
          increaseTitle: true
        });
      }
      if (!childId) {
        showNotice("error", t(locale, "msgActionFailed"), meta.binding);
        return false;
      }
      uiWorkspace.openSession(childId);
      const ready = await waitForSessionInput(serviceCtx, childId);
      if (!ready) {
        showNotice("error", t(locale, "msgActionFailed"));
        return false;
      }
      if (inheritedModel) {
        await inheritSessionModelSelection(
          [ready.binding?.ctx, modelServiceCtx, remoteServiceCtx, serviceCtx, ctx],
          childId,
          inheritedModel,
          ready.binding
        );
      }
      await applyDraftAndAction(ready.input, action, targetText);
      const doneKey = action === "edit" ? "msgActionEditDone" : action === "retract" ? "msgActionRetractDone" : action === "rerun" ? "msgActionRerunDone" : "msgActionDeleteDone";
      showNotice("info", t(locale, doneKey), ready.binding);
      return true;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error ?? "");
      showNotice("error", reason ? `${t(locale, "msgActionFailed")} (${reason})` : t(locale, "msgActionFailed"), meta.binding);
      return false;
    } finally {
      inFlight = false;
    }
  };
  const openInlineEditor = (seatEl) => {
    const locale = resolveUiLocale(serviceCtx, doc);
    const meta = resolveRowMetadata(serviceCtx, seatEl);
    if (!meta) {
      showNotice("error", t(locale, "msgActionUnavailable"));
      return;
    }
    if (meta.running) {
      showNotice("error", t(locale, "msgActionRunningGuard"), meta.binding);
      return;
    }
    if (meta.hasAttachments) {
      showNotice("error", t(locale, "msgActionAttachmentGuard"), meta.binding);
      return;
    }
    if (!meta.text.trim()) {
      showNotice("error", t(locale, "msgActionEmptyGuard"), meta.binding);
      return;
    }
    closeActiveEditor();
    const bubbleEl = seatEl.querySelector?.("[data-message-bubble]");
    const clockEl = seatEl.querySelector?.("[data-clock]");
    const anchorEl = bubbleEl ?? clockEl;
    if (!anchorEl?.parentElement) return;
    const editorEl = doc.createElement("div");
    editorEl.setAttribute(EDITOR_ATTR, "true");
    const textarea = doc.createElement("textarea");
    textarea.className = "ti-edit-textarea";
    textarea.value = meta.text;
    textarea.setAttribute("aria-label", t(locale, "msgActionEditAria"));
    const foot = doc.createElement("div");
    foot.className = "ti-edit-foot";
    const hint = doc.createElement("span");
    hint.className = "ti-edit-hint";
    hint.textContent = t(locale, "msgActionEditHint");
    const actions = doc.createElement("div");
    actions.className = "ti-edit-actions";
    const cancelBtn = doc.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "ti-edit-btn";
    cancelBtn.textContent = t(locale, "cancel");
    const saveBtn = doc.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "ti-edit-btn ti-edit-btn-primary";
    saveBtn.textContent = t(locale, "msgActionSaveSend");
    const autoResize = () => {
      textarea.style.height = "auto";
      const next = Math.min(360, Math.max(64, textarea.scrollHeight || 64));
      textarea.style.height = `${next}px`;
    };
    const syncDisabled = () => {
      saveBtn.disabled = inFlight || !textarea.value.trim();
    };
    const submitEdit = async () => {
      if (saveBtn.disabled) return;
      const edited = textarea.value;
      if (!edited.trim()) return;
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      textarea.disabled = true;
      const latestMeta = resolveRowMetadata(serviceCtx, seatEl);
      if (!latestMeta || latestMeta.sessionId !== meta.sessionId || latestMeta.userSeq !== meta.userSeq) {
        showNotice("error", t(locale, "msgActionUnavailable"));
        closeActiveEditor();
        return;
      }
      const ok = await executeTurnBranch(latestMeta, "edit", edited);
      if (ok) {
        closeActiveEditor();
      } else {
        textarea.disabled = false;
        cancelBtn.disabled = false;
        syncDisabled();
        textarea.focus?.();
      }
    };
    textarea.addEventListener("input", () => {
      autoResize();
      syncDisabled();
    });
    textarea.addEventListener("keydown", (event) => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeActiveEditor();
        return;
      }
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        void submitEdit();
      }
    });
    cancelBtn.addEventListener("click", () => closeActiveEditor());
    saveBtn.addEventListener("click", () => {
      void submitEdit();
    });
    actions.appendChild(cancelBtn);
    actions.appendChild(saveBtn);
    foot.appendChild(hint);
    foot.appendChild(actions);
    editorEl.appendChild(textarea);
    editorEl.appendChild(foot);
    if (bubbleEl) {
      bubbleEl.setAttribute(HIDDEN_ATTR, "true");
    }
    anchorEl.parentElement.insertBefore(editorEl, anchorEl);
    seatEl.setAttribute?.("data-ti-msg-editing", "true");
    activeEditor = { seatEl, editorEl, bubbleEl };
    syncDisabled();
    autoResize();
    textarea.focus?.();
    if (typeof textarea.setSelectionRange === "function") {
      const len = textarea.value.length;
      textarea.setSelectionRange(len, len);
    }
  };
  const buttonsByClock = /* @__PURE__ */ new WeakMap();
  const ensureButton = (container, action, label, disabledReason) => {
    let buttons = buttonsByClock.get(container);
    if (!buttons) {
      buttons = /* @__PURE__ */ new Map();
      buttonsByClock.set(container, buttons);
    }
    let btn = buttons.get(action);
    if (btn?.parentElement !== container || btn.getAttribute(BTN_ATTR) !== action) {
      btn = container.querySelector?.(`[${BTN_ATTR}="${action}"]`);
    }
    if (!btn) {
      btn = doc.createElement("button");
      btn.type = "button";
      btn.setAttribute(BTN_ATTR, action);
      btn.appendChild(createIconSvg(doc, action));
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const seat = btn.closest(SEAT_SELECTOR);
        if (!seat || !enabled || disposed || btn.disabled) return;
        const tail = seat.getAttribute("data-chat-flow-kind") === "turn-tail";
        if (tail !== (action === "rerun" || action === "delete")) return;
        if (action === "edit") openInlineEditor(seat);
        else void executeTurnBranch(resolveRowMetadata(serviceCtx, seat), action);
      });
      const clockSide = container.getAttribute?.("data-clock");
      const trailingEndSpan = clockSide === "end" && container.children?.length > 0 ? Array.from(container.children).reverse().find((el) => el.tagName === "SPAN" && !el.getAttribute?.(BTN_ATTR)) : null;
      if (trailingEndSpan && typeof container.insertBefore === "function") {
        container.insertBefore(btn, trailingEndSpan);
      } else {
        container.appendChild(btn);
      }
    }
    if (buttons.get(action) !== btn) buttons.set(action, btn);
    const tip = disabledReason || label;
    if (btn.disabled !== Boolean(disabledReason)) btn.disabled = Boolean(disabledReason);
    if (btn.getAttribute("aria-label") !== tip) btn.setAttribute("aria-label", tip);
    if (btn.getAttribute("title") !== tip) btn.setAttribute("title", tip);
    return btn;
  };
  const removeButtons = (container) => {
    const buttons = buttonsByClock.get(container);
    if (!buttons) return;
    for (const btn of buttons.values()) {
      if (btn.parentElement === container) btn.remove();
    }
    buttonsByClock.delete(container);
  };
  const decorateSeat = (seat, locale, cache) => {
    const kind = seat.getAttribute("data-chat-flow-kind");
    const tail = kind === "turn-tail";
    const tailEl = tail ? seat.querySelector?.("[data-turn-tail]") : null;
    const clock = (tailEl ?? seat).querySelector?.("[data-clock]");
    if (!clock) return;
    if (!tail && (kind !== "user" && kind !== "steering" || seat.querySelector?.("[data-pending-steering], [data-submission-echo]"))) {
      removeButtons(clock);
      return;
    }
    const meta = resolveRowMetadata(serviceCtx, seat, cache, tailEl);
    if (!meta) {
      removeButtons(clock);
      unresolvedSeats.add(seat);
      return;
    }
    if (buttonsByClock.get(clock)?.has(tail ? "edit" : "rerun")) removeButtons(clock);
    const textGuard = meta.hasAttachments ? t(locale, "msgActionAttachmentGuard") : !meta.text.trim() ? t(locale, "msgActionEmptyGuard") : null;
    if (tail) {
      ensureButton(clock, "rerun", t(locale, "msgActionRerun"), textGuard);
      ensureButton(
        clock,
        "delete",
        t(locale, "msgActionDelete"),
        meta.plan?.kind === "unavailable" ? t(locale, "msgActionUnavailable") : null
      );
    } else {
      ensureButton(clock, "edit", t(locale, "msgActionEdit"), textGuard);
      ensureButton(clock, "retract", t(locale, "msgActionRetract"), textGuard);
    }
  };
  const cancelRetry = () => {
    if (retryTimer !== null) clearTimeout(retryTimer);
    retryTimer = null;
    retryAfter = 0;
  };
  const scan = (seats = null) => {
    if (!enabled || disposed) return;
    const locale = resolveUiLocale(serviceCtx, doc);
    const cache = createScanCache(seats?.length === 1);
    if (!seats) unresolvedSeats.clear();
    for (const seat of seats ?? doc.querySelectorAll?.(SEAT_SELECTOR) ?? []) {
      unresolvedSeats.delete(seat);
      if (seat.isConnected === false) continue;
      decorateSeat(seat, locale, cache);
    }
    if (!unresolvedSeats.size) cancelRetry();
    if (!seats || visibleSessions) {
      visibleSessions = unresolvedSeats.size ? null : captureVisibleSessions(serviceCtx, cache, seats ? visibleSessions : null);
    }
  };
  const flushScan = () => {
    rafId = null;
    const full = fullScanPending || listPending && visibleSessionsChanged(serviceCtx, visibleSessions);
    const seats = full ? null : [...dirtySeats];
    dirtySeats.clear();
    fullScanPending = false;
    listPending = false;
    if (!seats || seats.length) scan(seats);
  };
  const scheduleScan = (full = true) => {
    if (!enabled || disposed) return;
    if (full) fullScanPending = true;
    if (rafId !== null) return;
    if (typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(flushScan);
    } else {
      flushScan();
    }
  };
  const onListChange = () => {
    if (disposed || !enabled) return;
    listPending = true;
    scheduleScan(false);
  };
  const collectSeats = (root) => {
    if (root.matches?.(SEAT_SELECTOR)) dirtySeats.add(root);
    for (const seat of root.querySelectorAll?.(SEAT_SELECTOR) ?? []) dirtySeats.add(seat);
  };
  const retryUnresolved = () => {
    retryTimer = null;
    if (!unresolvedSeats.size || fullScanPending || disposed || !enabled) return;
    retryAfter = Date.now() + 250;
    for (const seat of unresolvedSeats) dirtySeats.add(seat);
    scheduleScan(false);
  };
  const onMutations = (records) => {
    if (disposed || !enabled || fullScanPending) return;
    let external = false;
    for (const record of records) {
      const { target, addedNodes, removedNodes, attributeName } = record;
      if (attributeName === "lang") return scheduleScan();
      if (addedNodes.length && !removedNodes.length && Array.from(addedNodes).every((node) => node.hasAttribute?.(BTN_ATTR))) continue;
      external = true;
      if (attributeName === "data-conversation-session") {
        collectSeats(target);
        continue;
      }
      if (attributeName === "data-chat-flow-kind") dirtySeats.add(target);
      const seat = target.closest?.(SEAT_SELECTOR);
      if (seat) dirtySeats.add(seat);
      for (const node of addedNodes) {
        if (node.nodeType === 1) collectSeats(node);
      }
    }
    if (external && unresolvedSeats.size && retryTimer === null) {
      const wait = retryAfter - Date.now();
      if (wait > 0) retryTimer = setTimeout(retryUnresolved, wait);
      else retryUnresolved();
    }
    if (dirtySeats.size) scheduleScan(false);
  };
  const removeAllInjected = () => {
    closeActiveEditor();
    dirtySeats.clear();
    unresolvedSeats.clear();
    cancelRetry();
    fullScanPending = false;
    listPending = false;
    visibleSessions = null;
    if (rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (const btn of doc.querySelectorAll?.(`[${BTN_ATTR}]`) ?? []) {
      btn.remove?.();
    }
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toastEl?.remove?.();
    toastEl = null;
  };
  const start = () => {
    if (disposed || releaseStyle) return;
    releaseStyle = retainStyle(STYLE_ID, MESSAGE_ACTIONS_CSS, doc);
    scan();
    const target = doc.body ?? doc.documentElement;
    if (target && typeof MutationObserver === "function") {
      observer = new MutationObserver(onMutations);
      observer.observe(target, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "data-chat-flow-kind",
          "data-chat-node-key",
          "data-chat-turn",
          "data-turn-tail",
          "data-clock",
          "data-pending-steering",
          "data-submission-echo",
          "data-conversation-session"
        ]
      });
      if (doc.documentElement && target !== doc.documentElement) {
        observer.observe(doc.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }
    }
    const locale = readService(serviceCtx, "locale");
    const source = typeof locale?.subscribe === "function" ? locale : locale?.current;
    localeUnsub = source?.subscribe?.(() => scheduleScan());
    const sessions = readService(serviceCtx, "sessions") ?? readService(ctx, "sessions");
    if (typeof sessions?.list?.subscribe === "function") {
      listUnsub = sessions.list.subscribe(onListChange);
    }
  };
  const stop = () => {
    localeUnsub?.();
    localeUnsub = null;
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (listUnsub) {
      listUnsub();
      listUnsub = null;
    }
    removeAllInjected();
    if (releaseStyle) {
      releaseStyle();
      releaseStyle = null;
    }
  };
  const sync = (nextEnabled) => {
    enabled = nextEnabled !== false;
    if (enabled && !disposed) {
      start();
    } else {
      stop();
    }
  };
  const unwatch = watchThemeConfig(ctx, (cfg) => {
    sync(cfg.messageActions);
  });
  ctx.inject?.(["sessions", "uiWorkspace"], (child) => {
    serviceCtx = child;
    if (!disposed && enabled) scheduleScan();
    const sessions = readService(child, "sessions");
    if (typeof sessions?.list?.subscribe === "function" && !listUnsub && enabled && !disposed) {
      listUnsub = sessions.list.subscribe(onListChange);
    }
    child.effect?.(() => () => {
      if (serviceCtx === child) serviceCtx = ctx;
      if (listUnsub) {
        listUnsub();
        listUnsub = null;
      }
    });
  });
  ctx.inject?.(["modelDirectories"], (child) => {
    modelServiceCtx = child;
    child.effect?.(() => () => {
      if (modelServiceCtx === child) modelServiceCtx = null;
    });
  });
  ctx.inject?.(["remote"], (child) => {
    remoteServiceCtx = child;
    child.effect?.(() => () => {
      if (remoteServiceCtx === child) remoteServiceCtx = null;
    });
  });
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    unwatch?.();
    stop();
  };
  ctx.effect?.(() => dispose);
  return { dispose, scan };
}

// client/model-picker.js
var import_react7 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// client/icons.js
var import_react5 = __toESM(require("react"), 1);
var paths = {
  check: ["m5 12 4 4L19 6"],
  search: ["M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15", "m16 16 5 5"],
  x: ["M18 6 6 18", "m6 6 12 12"],
  chevronDown: ["m6 9 6 6 6-6"],
  chevronRight: ["m9 6 6 6-6 6"],
  palette: [
    "M12 2a10 10 0 0 0 0 20c1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.6-.4-.4-.6-.9-.6-1.5 0-1.4 1.1-2.4 2.5-2.4H18a4 4 0 0 0 4-4c0-4.4-4.5-8-10-8Z",
    "M7.5 10.5h.01",
    "M10.5 7.5h.01",
    "M15.5 7.5h.01"
  ],
  sparkles: [
    "M12 3 13.8 8.2 19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z",
    "M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"
  ],
  sliders: ["M4 21v-7", "M4 10V3", "M12 21v-9", "M12 8V3", "M20 21v-5", "M20 12V3", "M2 14h4", "M10 8h4", "M18 16h4"],
  type: ["M4 7V4h16v3", "M9 20h6", "M12 4v16"],
  image: [
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z",
    "M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
    "m21 15-5-5L5 21"
  ],
  layers: ["m12 2 10 5-10 5L2 7l10-5Z", "m2 12 10 5 10-5", "m2 17 10 5 10-5"],
  droplet: ["M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"],
  eye: ["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"],
  upload: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "m17 8-5-5-5 5", "M12 3v12"],
  trash: ["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6", "M10 11v6", "M14 11v6"],
  link: [
    "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
    "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
  ],
  info: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", "M12 11v6", "M12 7h.01"],
  refresh: ["M20 10a8 8 0 0 0-14-5L3 8", "M3 3v5h5", "M4 14a8 8 0 0 0 14 5l3-3", "M21 21v-5h-5"],
  warning: ["m12 3 10 18H2L12 3Z", "M12 9v5", "M12 17h.01"],
  edit: ["M12 20h9", "M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"],
  undo: ["M9 14 4 9l5-5", "M4 9h10.5a5.5 5.5 0 0 1 0 11H11"]
};
function Icon({ name, size = 16, ...props }) {
  return import_react5.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.65,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      ...props
    },
    ...(paths[name] ?? paths.info).map((d, i) => import_react5.default.createElement("path", { key: i, d }))
  );
}

// client/popup.js
var import_react6 = __toESM(require("react"), 1);
var h3 = import_react6.default.createElement;
function attachDismiss(root) {
  const document2 = root.ownerDocument;
  function close(event) {
    if (event.type === "keydown") {
      if (event.key !== "Escape") return;
      root.open = false;
      event.preventDefault();
      root.querySelector("summary")?.focus({ preventScroll: true });
    } else if (!root.contains(event.target)) {
      root.open = false;
    }
    if (!root.open) listen(false);
  }
  function listen(enabled) {
    const method = enabled ? "addEventListener" : "removeEventListener";
    for (const type of ["pointerdown", "focusin", "keydown"]) {
      document2[method](type, close, true);
    }
  }
  const toggle = () => listen(root.open);
  root.addEventListener("toggle", toggle);
  toggle();
  return () => {
    root.removeEventListener("toggle", toggle);
    listen(false);
  };
}
function positionPopup(panel, anchor, view) {
  const edge = 12;
  const gap = 8;
  const above = Math.max(0, anchor.top - gap - edge);
  const below = Math.max(0, view.innerHeight - anchor.bottom - gap - edge);
  const useAbove = above >= 100 || above >= below;
  panel.style.maxHeight = Math.max(1, useAbove ? above : below) + "px";
  panel.style.left = Math.max(
    edge,
    Math.min(view.innerWidth - panel.offsetWidth - edge, (anchor.left + anchor.right - panel.offsetWidth) / 2)
  ) + "px";
  panel.style.top = (useAbove ? Math.max(edge, anchor.top - gap - panel.offsetHeight) : anchor.bottom + gap) + "px";
}
var styles = `
.ti-popup{display:inline-flex;min-width:0;max-width:100%;font:inherit;color:inherit}
.ti-popup>summary{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:26px;box-sizing:border-box;padding:3px 6px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:inherit;font:inherit;font-variant-numeric:tabular-nums;cursor:pointer;list-style:none}
.ti-popup>summary::-webkit-details-marker{display:none}
.ti-popup>summary:hover,.ti-popup[open]>summary{background:var(--dsw-alias-interactive-bg-hover)}
.ti-popup[data-disabled=true]>summary{opacity:.55;cursor:not-allowed}
.ti-popup[data-disabled=true]>summary:hover{background:transparent}
.ti-popup>summary:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary));outline-offset:2px}
.ti-popup>summary svg{flex:none}
.ti-popup-panel{position:fixed;inset:auto;margin:0;z-index:1100;width:300px;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;padding:10px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary,#161616);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06);font-size:13px;line-height:20px;text-align:left}
body[data-ds-dark-theme] .ti-popup-panel,[data-ds-dark-theme] .ti-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 8px 28px rgba(0,0,0,.65),0 2px 8px rgba(0,0,0,.45)}
.ti-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(255,255,255,.90);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
body[data-ds-dark-theme] .ti-popup[data-surface=frosted]>.ti-popup-panel,[data-ds-dark-theme] .ti-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(34,36,42,.88);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
`;
function Popup({ label, title, trigger, children, className, surface = "solid", disabled = false, onOpenChange }) {
  useManagedStyle("popup", styles);
  const root = import_react6.default.useRef(null);
  const onOpenChangeRef = import_react6.default.useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  const close = import_react6.default.useCallback(() => {
    if (!root.current) return;
    root.current.open = false;
    root.current.querySelector("summary")?.focus({ preventScroll: true });
  }, []);
  import_react6.default.useEffect(() => {
    const element = root.current;
    if (!element) return;
    const cleanup = attachDismiss(element);
    const document2 = element.ownerDocument;
    const view = document2.defaultView;
    const panel = element.querySelector(".ti-popup-panel");
    const ResizeObserverCtor = view?.ResizeObserver ?? (typeof ResizeObserver === "function" ? ResizeObserver : null);
    let resizeObserver = null;
    const disconnectObserver = () => {
      resizeObserver?.disconnect();
      resizeObserver = null;
    };
    const position = (event) => {
      if (!element.open || event?.type === "scroll" && panel.contains(event.target)) return;
      positionPopup(panel, element.querySelector("summary").getBoundingClientRect(), view);
    };
    const toggle = () => {
      if (element.open && element.getAttribute?.("data-disabled") === "true") {
        element.open = false;
        return;
      }
      if (element.open) {
        if (!panel.matches(":popover-open")) panel.showPopover();
        if (ResizeObserverCtor && !resizeObserver) {
          resizeObserver = new ResizeObserverCtor(() => position());
          resizeObserver.observe(panel);
        }
      } else {
        disconnectObserver();
        if (panel.matches(":popover-open")) panel.hidePopover();
      }
      const method = element.open ? "addEventListener" : "removeEventListener";
      view[method]("resize", position);
      document2[method]("scroll", position, true);
      position();
      onOpenChangeRef.current?.(Boolean(element.open));
    };
    element.addEventListener("toggle", toggle);
    return () => {
      cleanup();
      disconnectObserver();
      if (panel.matches(":popover-open")) panel.hidePopover();
      element.removeEventListener("toggle", toggle);
      view.removeEventListener("resize", position);
      document2.removeEventListener("scroll", position, true);
    };
  }, []);
  import_react6.default.useEffect(() => {
    const element = root.current;
    if (!disabled || !element?.open) return;
    element.open = false;
    const panel = element.querySelector?.(".ti-popup-panel");
    if (panel?.matches?.(":popover-open")) panel.hidePopover();
    onOpenChangeRef.current?.(false);
  }, [disabled]);
  return h3(
    "details",
    {
      ref: root,
      className: className ? "ti-popup " + className : "ti-popup",
      name: "dsh-theme-integration-popup",
      "data-surface": surface === "frosted" ? "frosted" : "solid",
      "data-disabled": disabled ? "true" : void 0
    },
    h3("summary", {
      "aria-label": label,
      "aria-disabled": disabled ? "true" : void 0,
      title: title || void 0,
      onClick: disabled ? (event) => {
        event.preventDefault?.();
        event.stopPropagation?.();
      } : void 0,
      onKeyDown: disabled ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault?.();
          event.stopPropagation?.();
        }
      } : void 0
    }, trigger),
    h3(
      "div",
      { className: "ti-popup-panel", popover: "manual" },
      typeof children === "function" ? children(close) : children
    )
  );
}

// client/model-picker.js
var h4 = import_react7.default.createElement;
var LIST_HEIGHT = 320;
var ITEM_HEIGHT = 34;
var DESCRIBED_HEIGHT = 45;
var ITEM_GAP = 2;
var LIST_PADDING = 6;
var OVERSCAN = 4;
var VIRTUAL_THRESHOLD = 24;
var VENDOR_LABELS = Object.freeze({
  claude: "Claude",
  openai: "OpenAI",
  gemini: "Gemini",
  deepseek: "DeepSeek",
  grok: "Grok",
  kimi: "Kimi",
  glm: "GLM",
  qwen: "Qwen",
  llama: "Llama",
  mistral: "Mistral",
  minimax: "MiniMax",
  doubao: "Doubao",
  cursor: "Cursor",
  antigravity: "Antigravity",
  generic: "Other"
});
var pickerStyles = `
.ti-mp-seat{display:inline-flex;align-items:center;gap:2px;height:28px;min-width:0;max-width:100%;font:inherit;color:var(--dsw-alias-label-secondary)}
.ti-mp-seat .ti-popup>summary{height:28px;min-height:28px;padding:0 8px;gap:6px;border-radius:7px;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);transition:background-color 120ms ease,color 120ms ease}
.ti-mp-seat .ti-mp-effort-popup>summary{padding:0 7px;gap:4px}
.ti-mp-label{min-width:0;max-width:188px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-effort-trigger{min-width:0;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;color:var(--dsw-alias-label-secondary);transition:color 140ms ease}
.ti-mp-effort-trigger[data-effort-accent=medium],.ti-mp-effort-trigger[data-effort-accent=high]{color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-effort-trigger[data-effort-accent=apex]{color:#8b7ad0}
.ti-mp-chev{width:13px!important;height:13px!important;color:var(--dsw-alias-label-tertiary);flex:none}
.ti-mp-model-popup>.ti-popup-panel{width:352px;padding:0;overflow:hidden;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff);box-shadow:0 12px 34px rgba(15,23,42,.14),0 2px 8px rgba(15,23,42,.06)}
.ti-mp-effort-popup>.ti-popup-panel{width:272px;padding:10px 12px 11px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff);box-shadow:0 12px 34px rgba(15,23,42,.14),0 2px 8px rgba(15,23,42,.06)}
body[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,body[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 10px 30px rgba(0,0,0,.68),0 2px 8px rgba(0,0,0,.45)}
.ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,.ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(255,255,255,.90);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
body[data-ds-dark-theme] .ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,body[data-ds-dark-theme] .ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(34,36,42,.88);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
.ti-mp-menu{display:flex;flex-direction:column;min-width:0;max-height:inherit}
.ti-mp-head{flex:none;display:flex;flex-direction:column;gap:7px;padding:8px 8px 7px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.14))}
.ti-mp-search-wrap{position:relative;display:flex;align-items:center}
.ti-mp-search-wrap>.ti-mp-search-icon{position:absolute;left:9px;width:13px;height:13px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.ti-mp-search{width:100%;height:32px;box-sizing:border-box;padding:0 28px 0 28px;border:1px solid transparent;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none;transition:border-color 120ms ease,background-color 120ms ease}
.ti-mp-search:focus{border-color:var(--ti-accent,var(--dsw-alias-border-l3));background:var(--dsw-alias-bg-layer-2,#ffffff)}
body[data-ds-dark-theme] .ti-mp-search:focus{background:var(--dsw-alias-bg-layer-3,#323236)}
.ti-mp-clear{position:absolute;right:5px;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.ti-mp-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08));color:var(--dsw-alias-label-primary)}
.ti-mp-pills{display:flex;flex-wrap:wrap;align-items:center;gap:5px 4px;padding:0 1px}
.ti-mp-pill{display:inline-flex;align-items:center;gap:4px;flex:none;height:23px;padding:0 8px;border:1px solid transparent;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04));color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:14px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background-color 100ms ease,color 100ms ease,border-color 100ms ease}
.ti-mp-pill:hover{color:var(--dsw-alias-label-primary)}
.ti-mp-pill[aria-pressed=true]{border-color:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 55%,transparent);background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 12%,transparent);color:var(--dsw-alias-label-primary)}
.ti-mp-list{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:${ITEM_GAP}px;max-height:${LIST_HEIGHT}px;overflow-y:auto;padding:${LIST_PADDING}px}
.ti-mp-window{flex:none;position:relative;overflow-anchor:none}
.ti-mp-window>.ti-mp-item{position:absolute;left:0}
.ti-mp-window>.ti-mp-rule{position:absolute;left:6px;right:6px;margin:0;height:14px}
.ti-mp-rule{display:flex;align-items:center;gap:6px;margin:6px 6px 3px;flex:none}
.ti-mp-list>.ti-mp-rule:first-child{margin-top:2px}
.ti-mp-rule-name{flex:none;font-size:11px;line-height:14px;font-weight:500;color:var(--dsw-alias-label-tertiary,#91888a);letter-spacing:.02em}
.ti-mp-rule:after{content:"";flex:1;height:0;border-top:1px solid var(--dsw-alias-border-l1,#e9e9e9)}
.ti-mp-item{display:flex;align-items:center;gap:9px;width:100%;min-height:${ITEM_HEIGHT}px;padding:6px 8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:18px;text-align:left;cursor:pointer;box-sizing:border-box;transition:background-color 100ms ease,box-shadow 100ms ease}
.ti-mp-item:hover,.ti-mp-item[aria-selected=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.ti-mp-item[data-highlighted=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 48%,transparent)}
.ti-mp-item:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757));outline-offset:-1px}
.ti-mp-item-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.ti-mp-item-line{display:flex;align-items:center;gap:5px;min-width:0}
.ti-mp-item-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-item-tag{flex:none;padding:0 5px;border-radius:4px;background:var(--dsw-alias-interactive-bg-hover-solid,rgba(0,0,0,.08));color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;line-height:16px}
.ti-mp-item-tag-reason{background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 14%,transparent);color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-item-desc{font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ti-mp-item-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-empty{padding:20px 8px;text-align:center;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-top:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.14));font-size:10.5px;line-height:14px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-effort{display:flex;flex-direction:column;gap:4px;min-width:0;user-select:none;-webkit-user-select:none}
.ti-mp-effort-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.ti-mp-effort-label{font-size:12.5px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.ti-mp-effort-val{font-size:12.5px;line-height:16px;font-weight:600;color:var(--dsw-alias-label-primary);transition:color 140ms ease}
.ti-mp-effort[data-accent=medium] .ti-mp-effort-val,.ti-mp-effort[data-accent=high] .ti-mp-effort-val{color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-effort[data-accent=apex] .ti-mp-effort-val{color:#8b7ad0}
.ti-mp-effort-ends{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-effort-track{position:relative;height:30px;margin-top:2px;cursor:pointer;touch-action:none}
.ti-mp-effort-track[aria-disabled=true]{cursor:default;opacity:.55}
.ti-mp-effort-track:before{content:"";position:absolute;left:0;right:0;top:50%;height:24px;margin-top:-12px;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.07))}
.ti-mp-effort-track:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757));outline-offset:2px;border-radius:9px}
.ti-mp-effort-fill{position:absolute;left:0;top:50%;height:24px;margin-top:-12px;border-radius:8px 0 0 8px;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 22%,transparent);pointer-events:none;transition:width 140ms cubic-bezier(.22,1,.36,1),background-color 140ms ease}
.ti-mp-effort[data-apex=true] .ti-mp-effort-fill{background:color-mix(in srgb,#8b7ad0 26%,transparent)}
.ti-mp-effort[data-dragging=true] .ti-mp-effort-fill{transition:none}
.ti-mp-effort-ticks{position:absolute;inset:0;pointer-events:none}
.ti-mp-effort-tick{position:absolute;top:50%;width:4px;height:4px;margin-top:-2px;transform:translate(-50%);border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 28%,transparent)}
.ti-mp-effort-knob{position:absolute;top:50%;width:16px;height:28px;margin-top:-14px;border-radius:5px;background:#ffffff;box-shadow:0 1px 3px #14141347,0 0 0 1px #14141312;pointer-events:none;transition:left 140ms cubic-bezier(.22,1,.36,1),transform 120ms ease,box-shadow 140ms ease,background-color 140ms ease}
body[data-ds-dark-theme] .ti-mp-effort-knob,[data-ds-dark-theme] .ti-mp-effort-knob{background:#f5f4f0;box-shadow:0 1px 4px #0000008c,0 0 0 1px #ffffff24}
.ti-mp-effort[data-dragging=true] .ti-mp-effort-knob{transform:scale(1.08);transition:transform 100ms ease,box-shadow 140ms ease,background-color 140ms ease}
.ti-mp-effort[data-apex=true] .ti-mp-effort-knob{background:color-mix(in srgb,#8b7ad0 18%,#ffffff);box-shadow:0 0 10px color-mix(in srgb,#8b7ad0 75%,transparent),0 0 0 1px color-mix(in srgb,#8b7ad0 35%,transparent)}
.ti-mp-effort-scale{display:flex;align-items:center;justify-content:space-between;gap:2px;margin-top:2px}
.ti-mp-step{flex:1;min-width:0;padding:3px 2px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:11px;line-height:14px;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 120ms ease,background-color 120ms ease}
.ti-mp-step:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary)}
.ti-mp-step[aria-pressed=true]{color:var(--dsw-alias-label-primary);font-weight:600}
`;
function EffortSlider({ effortState, disabled, locale, onPick }) {
  const { efforts, index } = effortState;
  const count = efforts.length;
  const maxIndex = Math.max(0, count - 1);
  const trackRef = import_react7.default.useRef(null);
  const dragIdxRef = import_react7.default.useRef(null);
  const pointerIdRef = import_react7.default.useRef(null);
  const [dragIndex, setDragIndex] = import_react7.default.useState(null);
  const displayIndex = dragIndex ?? Math.max(0, Math.min(maxIndex, index));
  const displayEffort = efforts[displayIndex] ?? effortState.activeEffort;
  const displayState = dragIndex === null ? effortState : { ...effortState, index: displayIndex, activeEffort: displayEffort };
  const accent = resolveEffortAccent(displayState);
  const isApex = accent === "apex";
  const ratio = count <= 1 ? 1 : displayIndex / maxIndex;
  const knobLeft = count <= 1 ? "calc(100% - 16px)" : `calc((100% - 16px) * ${ratio})`;
  const fillWidth = count <= 1 ? "100%" : `calc(8px + (100% - 16px) * ${ratio})`;
  const sliderDisabled = disabled || count < 2;
  const indexFromClientX = (clientX) => {
    const el = trackRef.current;
    if (!el || count < 2) return 0;
    const rect = el.getBoundingClientRect();
    const span = Math.max(1, rect.width - 16);
    const x = Math.max(0, Math.min(span, clientX - rect.left - 8));
    return Math.max(0, Math.min(maxIndex, Math.round(x / span * maxIndex)));
  };
  const commitDrag = () => {
    const picked = dragIdxRef.current;
    dragIdxRef.current = null;
    setDragIndex(null);
    if (picked !== null && picked !== index) onPick(picked);
  };
  return h4(
    "div",
    {
      className: "ti-mp-effort",
      "data-accent": accent,
      "data-dragging": dragIndex !== null ? "true" : void 0,
      "data-apex": isApex ? "true" : void 0
    },
    h4(
      "div",
      { className: "ti-mp-effort-head" },
      h4("span", { className: "ti-mp-effort-label" }, t(locale, "effortLabel")),
      h4("span", { className: "ti-mp-effort-val" }, formatEffortLabel(displayEffort, locale))
    ),
    h4(
      "div",
      { className: "ti-mp-effort-ends" },
      h4("span", null, effortState.ends[0]),
      h4("span", null, effortState.ends[1])
    ),
    h4(
      "div",
      {
        ref: trackRef,
        role: "slider",
        tabIndex: sliderDisabled ? -1 : 0,
        className: "ti-mp-effort-track",
        "aria-label": t(locale, "effortSliderAria"),
        "aria-disabled": sliderDisabled ? "true" : void 0,
        "aria-valuemin": 0,
        "aria-valuemax": maxIndex,
        "aria-valuenow": displayIndex,
        "aria-valuetext": formatEffortLabel(displayEffort, locale),
        onPointerDown: (event) => {
          if (sliderDisabled || event.button !== 0) return;
          event.preventDefault();
          event.stopPropagation();
          pointerIdRef.current = event.pointerId;
          trackRef.current?.setPointerCapture?.(event.pointerId);
          const next = indexFromClientX(event.clientX);
          dragIdxRef.current = next;
          setDragIndex(next);
        },
        onPointerMove: (event) => {
          if (dragIdxRef.current === null || pointerIdRef.current !== null && event.pointerId !== pointerIdRef.current) return;
          const next = indexFromClientX(event.clientX);
          if (next !== dragIdxRef.current) {
            dragIdxRef.current = next;
            setDragIndex(next);
          }
        },
        onPointerUp: (event) => {
          if (pointerIdRef.current !== null && event.pointerId !== pointerIdRef.current) return;
          if (trackRef.current?.hasPointerCapture?.(event.pointerId)) {
            trackRef.current.releasePointerCapture(event.pointerId);
          }
          pointerIdRef.current = null;
          commitDrag();
        },
        onPointerCancel: () => {
          pointerIdRef.current = null;
          dragIdxRef.current = null;
          setDragIndex(null);
        },
        onKeyDown: (event) => {
          if (sliderDisabled) return;
          let next = displayIndex;
          if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(0, displayIndex - 1);
          else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(maxIndex, displayIndex + 1);
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = maxIndex;
          else return;
          event.preventDefault?.();
          event.stopPropagation?.();
          if (next !== index) onPick(next);
        }
      },
      h4("div", { className: "ti-mp-effort-fill", style: { width: fillWidth } }),
      h4(
        "div",
        { className: "ti-mp-effort-ticks" },
        efforts.map((effort, i) => h4("span", {
          key: effort.id,
          className: "ti-mp-effort-tick",
          style: { left: count <= 1 ? "50%" : `calc(8px + (100% - 16px) * ${i / maxIndex})` }
        }))
      ),
      h4("div", { className: "ti-mp-effort-knob", style: { left: knobLeft } })
    ),
    h4(
      "div",
      { className: "ti-mp-effort-scale", role: "group", "aria-label": t(locale, "effortScaleAria") },
      ...efforts.map((effort, idx) => h4("button", {
        key: effort.id,
        type: "button",
        className: "ti-mp-step",
        disabled,
        "aria-pressed": idx === displayIndex,
        onClick: () => {
          if (!disabled && idx !== index) onPick(idx);
        }
      }, formatEffortLabel(effort, locale)))
    )
  );
}
function useStoreSubscription(store) {
  return import_react7.default.useCallback((listener) => typeof store?.subscribe === "function" ? store.subscribe(listener) : () => {
  }, [store]);
}
function readUiSessionKey(current) {
  if (typeof current?.getSnapshot === "function") return current.getSnapshot()?.key ?? null;
  return current?.value?.key ?? null;
}
var DEFAULT_PICKER_PREFS = Object.freeze({
  surface: "solid",
  showVendorPills: true,
  showDescriptions: true
});
function createPickerPrefsStore(initial = DEFAULT_PICKER_PREFS) {
  let state = initial;
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => state,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    set(next) {
      if (state.surface === next.surface && state.showVendorPills === next.showVendorPills && state.showDescriptions === next.showDescriptions) {
        return;
      }
      state = next;
      for (const fn of [...listeners]) fn();
    }
  };
}
function indexModels(groups) {
  const vendors = /* @__PURE__ */ new Set();
  let total = 0;
  const indexed = [];
  for (const group of groups ?? []) {
    if (!Array.isArray(group?.models) || !group.models.length) continue;
    const items = group.models.map((model) => {
      const brand = detectModelBrand(model.id, model.name, group.id);
      vendors.add(brand);
      const search = `${model.name ?? ""} ${model.id ?? ""} ${group.name ?? ""} ${group.id ?? ""} ${brand}`.toLowerCase();
      return { model, brand, search, groupId: group.id, key: JSON.stringify([group.id, model.id]) };
    });
    total += items.length;
    indexed.push({ id: group.id, name: group.name, items });
  }
  return { groups: indexed, total, vendors };
}
function filterModels(catalog, keyword, vendor, listboxId, showDescriptions) {
  const options = [];
  let groupCount = 0;
  for (const group of catalog?.groups ?? []) {
    const start = options.length;
    for (const item of group.items) {
      if (vendor !== "all" && item.brand !== vendor) continue;
      if (keyword && !item.search.includes(keyword)) continue;
      const index = options.length;
      options.push({ item, index, optionId: `${listboxId}-opt-${index}` });
    }
    if (options.length > start) {
      options[start].heading = group;
      groupCount++;
    }
  }
  if (groupCount === 1) options[0].heading = null;
  if (options.length < VIRTUAL_THRESHOLD) return { options, virtualHeight: 0 };
  let offset = 0;
  for (const option of options) {
    if (option.heading) {
      option.headingTop = offset + (option.index === 0 ? 2 : 6);
      offset = option.headingTop + 14 + 3 + ITEM_GAP;
    }
    option.top = offset;
    option.height = showDescriptions && option.item.model.description ? DESCRIBED_HEIGHT : ITEM_HEIGHT;
    offset += option.height + ITEM_GAP;
  }
  return { options, virtualHeight: offset - ITEM_GAP };
}
function firstVisibleIndex(options, scrollTop) {
  let lo = 0;
  let hi = options.length - 1;
  while (lo < hi) {
    const mid = lo + hi >>> 1;
    const option = options[mid];
    if (option.top + option.height < scrollTop) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function visibleOptions(options, first, active) {
  if (first === null) {
    const row = options[active];
    first = firstVisibleIndex(options, row.top + row.height - LIST_HEIGHT);
  }
  first = Math.min(first, options.length - 1);
  const start = Math.max(0, first - OVERSCAN);
  const end = first + Math.ceil(LIST_HEIGHT / ITEM_HEIGHT) + 1 + OVERSCAN;
  const rows = options.slice(start, end);
  if (active < start) rows.unshift(options[active]);
  if (active >= end) rows.push(options[active]);
  return rows;
}
var ModelOption = import_react7.default.memo(function ModelOption2({
  item,
  index,
  optionId,
  top,
  height,
  setSize,
  selected,
  highlighted,
  disabled,
  optionRefs,
  setActiveIndex,
  selectModel,
  close,
  locale,
  showDescriptions
}) {
  const { model, brand, groupId } = item;
  const label = formatPickerModelName(model.name || model.id, groupId);
  const hasReasoning = Array.isArray(model?.reasoning?.efforts) && model.reasoning.efforts.length > 0;
  return h4(
    "button",
    {
      id: optionId,
      ref: (el) => {
        if (el) optionRefs.current.set(optionId, el);
        else optionRefs.current.delete(optionId);
      },
      type: "button",
      role: "option",
      className: "ti-mp-item",
      style: height ? { top, height } : void 0,
      "aria-posinset": index + 1,
      "aria-setsize": setSize,
      tabIndex: height ? -1 : void 0,
      disabled,
      "aria-selected": selected,
      "data-highlighted": highlighted ? "true" : void 0,
      // Mounting or scrolling the list under a stationary cursor isn't a choice.
      onMouseMove: highlighted ? void 0 : () => setActiveIndex(index),
      onClick: () => selectModel(groupId, model, close)
    },
    h4(BrandIcon, { brand, size: 18 }),
    h4(
      "span",
      { className: "ti-mp-item-copy" },
      h4(
        "span",
        { className: "ti-mp-item-line" },
        h4("span", { className: "ti-mp-item-name" }, label),
        model.fast === true ? h4("span", { className: "ti-mp-item-tag" }, "Fast") : null,
        hasReasoning ? h4("span", { className: "ti-mp-item-tag ti-mp-item-tag-reason" }, t(locale, "reasoningTag")) : null
      ),
      showDescriptions && model.description ? h4("span", { className: "ti-mp-item-desc" }, model.description) : null
    ),
    selected ? h4(Icon, { name: "check", size: 14, className: "ti-mp-item-check" }) : null
  );
});
function ModelPicker({
  ctx,
  sessionId: propSessionId,
  sessionKey: propSessionKey,
  directory: propDirectory,
  load: propLoad,
  select: propSelect,
  available = true,
  locked = false,
  modelDirectories: propModelDirs,
  disabled: propDisabled,
  prefsStore
} = {}) {
  useManagedStyle("model-picker", pickerStyles);
  const locale = useUiLocale(ctx);
  const pickerPrefs = import_react7.default.useSyncExternalStore(
    useStoreSubscription(prefsStore),
    () => prefsStore?.getSnapshot?.() ?? DEFAULT_PICKER_PREFS,
    () => prefsStore?.getSnapshot?.() ?? DEFAULT_PICKER_PREFS
  );
  const listboxId = import_react7.default.useId();
  const searchInputRef = import_react7.default.useRef(null);
  const listRef = import_react7.default.useRef(null);
  const optionRefs = import_react7.default.useRef(/* @__PURE__ */ new Map());
  const [query, setQuery] = import_react7.default.useState("");
  const [vendorFilter, setVendorFilter] = import_react7.default.useState("all");
  const [menuOpen, setMenuOpen] = import_react7.default.useState(false);
  const [activeIndex, setActiveIndex] = import_react7.default.useState(null);
  const [firstVisible, setFirstVisible] = import_react7.default.useState(null);
  const sessionSource = readService(ctx, "uiSession")?.current;
  const uiSessionKey = import_react7.default.useSyncExternalStore(
    useStoreSubscription(sessionSource),
    () => readUiSessionKey(sessionSource),
    () => readUiSessionKey(sessionSource)
  );
  const sessionId = propSessionId ?? propSessionKey ?? uiSessionKey;
  const modelDirs = propModelDirs ?? readService(ctx, "modelDirectories");
  const fallbackDir = !propDirectory?.subscribe && !propDirectory?.store && sessionId ? modelDirs?.directoryFor?.(sessionId) : null;
  const store = typeof propDirectory?.subscribe === "function" ? propDirectory : propDirectory?.store ?? fallbackDir?.store ?? null;
  const loadFn = import_react7.default.useMemo(
    () => propLoad ?? (fallbackDir?.load ? () => fallbackDir.load() : propDirectory?.load ? () => propDirectory.load() : void 0),
    [propLoad, fallbackDir, propDirectory]
  );
  const selectFn = import_react7.default.useMemo(
    () => propSelect ?? (fallbackDir?.select ? (s) => fallbackDir.select(s) : propDirectory?.select ? (s) => propDirectory.select(s) : void 0),
    [propSelect, fallbackDir, propDirectory]
  );
  const isDisabled = Boolean(propDisabled || locked || available === false);
  const snapshot = import_react7.default.useSyncExternalStore(
    useStoreSubscription(store),
    () => store?.getSnapshot?.() ?? null,
    () => store?.getSnapshot?.() ?? null
  );
  import_react7.default.useEffect(() => {
    if (loadFn && (!snapshot || snapshot.status === "idle")) {
      Promise.resolve(loadFn()).catch(() => {
      });
    }
  }, [loadFn, snapshot?.status]);
  const current = snapshot?.current ?? null;
  const activeModel = import_react7.default.useMemo(() => {
    if (!current) return null;
    const group = snapshot.groups?.find((group2) => group2?.id === current.provider);
    return group?.models?.find((model) => model.id === current.model);
  }, [snapshot?.groups, current?.provider, current?.model]);
  const activeBrand = detectModelBrand(activeModel?.id ?? current?.model, activeModel?.name, current?.provider);
  const rawName = activeModel?.name ?? current?.model ?? (snapshot?.status === "loading" ? t(locale, "loadingModels") : t(locale, "selectModel"));
  const displayName = formatPickerModelName(rawName, current?.provider) || t(locale, "selectModel");
  const effortState = import_react7.default.useMemo(() => resolveEffortState(snapshot, locale), [snapshot, locale]);
  const effortAccent = resolveEffortAccent(effortState);
  const catalog = import_react7.default.useMemo(() => menuOpen ? indexModels(snapshot?.groups) : null, [menuOpen, snapshot?.groups]);
  const keyword = query.trim().toLowerCase();
  const showSearch = catalog?.total > 4 || keyword.length > 0;
  const showVendorPills = pickerPrefs.showVendorPills !== false && catalog?.vendors.size >= 2;
  const showDescriptions = pickerPrefs.showDescriptions !== false;
  const popupSurface = pickerPrefs.surface === "frosted" ? "frosted" : "solid";
  const activeVendorFilter = showVendorPills && catalog.vendors.has(vendorFilter) ? vendorFilter : "all";
  const { options: flatOptions, virtualHeight } = import_react7.default.useMemo(
    () => filterModels(catalog, keyword, activeVendorFilter, listboxId, showDescriptions),
    [catalog, keyword, activeVendorFilter, listboxId, showDescriptions]
  );
  const selectedIndex = import_react7.default.useMemo(() => flatOptions.findIndex(
    ({ item }) => item.groupId === current?.provider && item.model.id === current?.model
  ), [flatOptions, current?.provider, current?.model]);
  const highlightedIndex = flatOptions.length === 0 ? -1 : Math.max(0, Math.min(flatOptions.length - 1, activeIndex ?? selectedIndex));
  const highlightedOption = highlightedIndex >= 0 ? flatOptions[highlightedIndex] : null;
  const scrollOptionIntoView = (idx) => {
    const option = flatOptions[idx];
    if (!option) return;
    const list = listRef.current;
    if (!list) return;
    if (!virtualHeight) {
      if (!idx) list.scrollTop = 0;
      else optionRefs.current.get(option.optionId)?.scrollIntoView?.({ block: "nearest" });
      return;
    }
    const top = idx === 0 ? 0 : option.top;
    const bottom = option.top + option.height + 2 * LIST_PADDING;
    if (list.scrollTop > top) list.scrollTop = top;
    else if (list.scrollTop + list.clientHeight < bottom) list.scrollTop = bottom - list.clientHeight;
    setFirstVisible(firstVisibleIndex(flatOptions, list.scrollTop));
  };
  const selectModel = import_react7.default.useCallback((provider, model, close) => {
    if (isDisabled) return;
    const defaultEffort = model?.reasoning?.defaultEffort;
    Promise.resolve(selectFn?.({
      provider,
      model: model.id,
      ...defaultEffort === void 0 ? {} : { reasoningEffort: defaultEffort }
    })).catch(() => {
    });
    setMenuOpen(false);
    setQuery("");
    setVendorFilter("all");
    close?.();
  }, [isDisabled, selectFn]);
  const handleModelOpenChange = (open) => {
    setMenuOpen(open);
    setActiveIndex(null);
    setFirstVisible(null);
    if (!open) {
      setQuery("");
      setVendorFilter("all");
    }
  };
  const resetListPosition = () => {
    setActiveIndex(0);
    setFirstVisible(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  };
  const readyToFocus = menuOpen && !isDisabled && catalog.total > 0;
  import_react7.default.useLayoutEffect(() => {
    if (!readyToFocus) return;
    const initial = optionRefs.current.get(highlightedOption?.optionId);
    (searchInputRef.current ?? initial)?.focus?.({ preventScroll: true });
  }, [readyToFocus]);
  import_react7.default.useLayoutEffect(() => {
    if (readyToFocus) scrollOptionIntoView(highlightedIndex);
  }, [readyToFocus, flatOptions]);
  const handleMenuKeyDown = (event, close) => {
    if (isDisabled || !flatOptions.length) return;
    const key = event.key;
    if (key === "ArrowDown") {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = (highlightedIndex + 1) % flatOptions.length;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if (key === "ArrowUp") {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = (highlightedIndex - 1 + flatOptions.length) % flatOptions.length;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if ((key === "Home" || key === "End") && event.target !== searchInputRef.current) {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = key === "Home" ? 0 : flatOptions.length - 1;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if (key === "Enter" && highlightedOption) {
      event.preventDefault?.();
      event.stopPropagation?.();
      selectModel(highlightedOption.item.groupId, highlightedOption.item.model, close);
    }
  };
  const pickEffort = (idx) => {
    const clamped = Math.max(0, Math.min(effortState.efforts.length - 1, idx));
    const chosen = effortState.efforts[clamped];
    if (!chosen || !current) return;
    Promise.resolve(selectFn?.({
      provider: current.provider,
      model: current.model,
      reasoningEffort: chosen.id
    })).catch(() => {
    });
  };
  const disabledReason = available === false ? t(locale, "modelUnavailable") : locked ? t(locale, "modelLocked") : void 0;
  const activeEffortLabel = formatEffortLabel(effortState.activeEffort, locale);
  const showHeader = showSearch || showVendorPills;
  const renderOptions = (close) => {
    if (!flatOptions.length) {
      return h4("div", { className: "ti-mp-empty" }, t(locale, catalog.total ? "noMatchingModels" : snapshot?.status === "loading" ? "loadingModels" : "noAvailableModels"));
    }
    const visible = virtualHeight ? visibleOptions(flatOptions, firstVisible, highlightedIndex) : flatOptions;
    const rows = [];
    for (const option of visible) {
      const { heading: heading2, item, index, optionId, top, height } = option;
      if (heading2) {
        rows.push(h4("div", {
          key: "g:" + heading2.id,
          className: "ti-mp-rule",
          role: "presentation",
          style: virtualHeight ? { top: option.headingTop } : void 0
        }, h4("span", { className: "ti-mp-rule-name" }, heading2.name || heading2.id)));
      }
      rows.push(h4(ModelOption, {
        key: item.key,
        item,
        index,
        optionId,
        top,
        height,
        setSize: flatOptions.length,
        selected: index === selectedIndex,
        highlighted: index === highlightedIndex,
        disabled: isDisabled,
        optionRefs,
        setActiveIndex,
        selectModel,
        close,
        locale,
        showDescriptions
      }));
    }
    return virtualHeight ? h4("div", { className: "ti-mp-window", role: "presentation", style: { height: virtualHeight } }, rows) : rows;
  };
  return h4(
    "span",
    { className: "ti-mp-seat", "data-ti-enhanced-model-picker": "true" },
    h4(Popup, {
      className: "ti-mp-model-popup",
      surface: popupSurface,
      label: disabledReason ? t(locale, "disabledModelAria", { reason: disabledReason, name: displayName }) : t(locale, "selectModelAria", { name: displayName }),
      title: disabledReason,
      disabled: isDisabled,
      onOpenChange: handleModelOpenChange,
      trigger: [
        h4(BrandIcon, { key: "brand", brand: activeBrand, size: 16 }),
        h4("span", { key: "label", className: "ti-mp-label" }, displayName),
        h4(import_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { key: "chev", className: "ti-mp-chev", "aria-hidden": true })
      ]
    }, (close) => menuOpen && h4(
      "div",
      {
        className: "ti-mp-menu",
        onKeyDown: (event) => handleMenuKeyDown(event, close)
      },
      showHeader && h4(
        "div",
        { className: "ti-mp-head" },
        showSearch && h4(
          "div",
          { className: "ti-mp-search-wrap" },
          h4(Icon, { name: "search", size: 13, className: "ti-mp-search-icon" }),
          h4("input", {
            ref: searchInputRef,
            type: "search",
            role: "combobox",
            className: "ti-mp-search",
            "aria-label": t(locale, "searchModelsAria"),
            "aria-expanded": menuOpen,
            "aria-controls": listboxId,
            "aria-activedescendant": highlightedOption?.optionId,
            placeholder: t(locale, "searchModelsPlaceholder"),
            value: query,
            disabled: isDisabled,
            onChange: (event) => {
              setQuery(event.target.value);
              resetListPosition();
            }
          }),
          query ? h4("button", {
            type: "button",
            className: "ti-mp-clear",
            "aria-label": t(locale, "clearSearchAria"),
            onClick: () => {
              setQuery("");
              resetListPosition();
              searchInputRef.current?.focus?.({ preventScroll: true });
            }
          }, h4(Icon, { name: "x", size: 12 })) : null
        ),
        showVendorPills && h4(
          "div",
          { className: "ti-mp-pills", role: "group", "aria-label": t(locale, "vendorFilterAria") },
          h4("button", {
            type: "button",
            className: "ti-mp-pill",
            "aria-pressed": activeVendorFilter === "all",
            onClick: () => {
              setVendorFilter("all");
              resetListPosition();
            }
          }, t(locale, "allVendors")),
          ...Array.from(catalog.vendors, (brand) => h4(
            "button",
            {
              key: brand,
              type: "button",
              className: "ti-mp-pill",
              "aria-pressed": activeVendorFilter === brand,
              onClick: () => {
                setVendorFilter(brand);
                resetListPosition();
              }
            },
            h4(BrandIcon, { brand, size: 12 }),
            VENDOR_LABELS[brand] ?? brand
          ))
        )
      ),
      h4("div", {
        ref: listRef,
        id: listboxId,
        className: "ti-mp-list",
        role: "listbox",
        "aria-label": t(locale, "modelListAria"),
        onScroll: virtualHeight ? (event) => setFirstVisible(firstVisibleIndex(flatOptions, event.currentTarget.scrollTop)) : void 0
      }, renderOptions(close)),
      h4(
        "div",
        { className: "ti-mp-foot" },
        h4("span", null, t(locale, "pickerFooterHint")),
        h4("span", null, t(locale, "pickerCount", { count: flatOptions.length }))
      )
    )),
    effortState.efforts.length > 0 && h4(Popup, {
      className: "ti-mp-effort-popup",
      surface: popupSurface,
      label: disabledReason ? t(locale, "disabledEffortAria", { reason: disabledReason, label: activeEffortLabel }) : t(locale, "adjustEffortAria", { label: activeEffortLabel }),
      title: disabledReason,
      disabled: isDisabled,
      trigger: [
        h4("span", {
          key: "eff",
          className: "ti-mp-effort-trigger",
          "data-effort-accent": effortAccent
        }, activeEffortLabel),
        h4(import_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { key: "chev", className: "ti-mp-chev", "aria-hidden": true })
      ]
    }, h4(EffortSlider, { effortState, disabled: isDisabled, locale, onPick: pickEffort }))
  );
}
function mountModelPicker(ctx) {
  ctx.inject(["slots", "modelDirectories"], (child) => {
    const slots = readService(child, "slots");
    const modelDirs = readService(child, "modelDirectories");
    if (!slots || typeof modelDirs?.directoryFor !== "function") return;
    const prefsStore = createPickerPrefsStore();
    let unregisterSlot = null;
    let stopped = false;
    const syncEnabled = (enabled) => {
      if (stopped) return;
      if (enabled && !unregisterSlot) {
        unregisterSlot = slots.inject("conversation.input.model", () => {
          const priority = pickSlotPriority(slots, "conversation.input.model");
          return slots.register({
            name: "conversation.input.model",
            priority,
            inject: (sessionId) => {
              const dir = modelDirs.directoryFor(sessionId);
              const sessions = readService(child, "sessions");
              const available = typeof sessions?.subagentAddress === "function" ? sessions.subagentAddress(sessionId) === void 0 : true;
              return {
                sessionId,
                available,
                directory: dir?.store,
                load: () => {
                  if (available) Promise.resolve(dir?.load?.()).catch(() => {
                  });
                },
                select: (selection) => available ? Promise.resolve(dir?.select?.(selection)) : Promise.resolve(void 0)
              };
            }
          }, (props) => h4(ModelPicker, { ...props, ctx: child, modelDirectories: modelDirs, prefsStore }));
        });
      } else if (!enabled && unregisterSlot) {
        unregisterSlot();
        unregisterSlot = null;
      }
    };
    const stopWatch = watchThemeConfig(child, (cfg) => {
      prefsStore.set({
        surface: cfg.pickerSurface === "frosted" ? "frosted" : "solid",
        showVendorPills: cfg.pickerShowVendorPills !== false,
        showDescriptions: cfg.pickerShowDescriptions !== false
      });
      syncEnabled(cfg.enhancedModelPicker);
    });
    child.effect?.(() => () => {
      stopped = true;
      stopWatch();
      if (unregisterSlot) {
        unregisterSlot();
        unregisterSlot = null;
      }
    });
  });
}

// client/settings.js
var import_react8 = __toESM(require("react"), 1);
var h5 = import_react8.default.createElement;
var sheet = `
.ti-settings{display:grid;gap:14px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.ti-settings *{box-sizing:border-box}
.ti-settings h2,.ti-settings h3,.ti-settings p{margin:0}
.ti-settings-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ti-settings-title-wrap{display:grid;gap:4px;min-width:0}
.ti-settings h2{font-size:17px;line-height:24px;font-weight:600;letter-spacing:-.01em}
.ti-settings-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:2px}
.ti-badge{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;font-weight:500}
.ti-badge-accent{background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 14%,transparent);color:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe))}
.ti-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding:4px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
@media(max-width:620px){.ti-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-tab{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 10px;border:0;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,color 120ms ease,box-shadow 120ms ease}
.ti-tab:hover{color:var(--dsw-alias-label-primary)}
.ti-tab[aria-selected=true]{background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(15,23,42,.08),0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 34%,transparent)}
body[data-ds-dark-theme] .ti-tab[aria-selected=true],[data-ds-dark-theme] .ti-tab[aria-selected=true]{background:var(--dsw-alias-bg-layer-2,#262628);box-shadow:0 1px 4px rgba(0,0,0,.35),0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 42%,transparent)}
.ti-tab svg{flex:none}
.ti-panel{display:grid;gap:14px}
.ti-section{display:grid;gap:12px;padding:16px;border:1px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l3));border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1))}
.ti-section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.ti-section h3{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-section h3 svg{color:var(--ti-accent,var(--dsw-alias-state-business-primary));flex:none}
.ti-details{border:1px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l3));border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1));overflow:hidden}
.ti-details>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 16px;cursor:pointer;list-style:none;font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-details>summary::-webkit-details-marker{display:none}
.ti-details>summary .ti-details-title{display:inline-flex;align-items:center;gap:8px}
.ti-details>summary .ti-details-title svg{color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-details>summary .ti-details-chev{color:var(--dsw-alias-label-tertiary);transition:transform 140ms ease}
.ti-details[open]>summary .ti-details-chev{transform:rotate(180deg)}
.ti-details-body{display:grid;gap:12px;padding:0 16px 16px;border-top:1px solid var(--dsw-alias-border-l4,rgba(128,128,128,.12));padding-top:14px}
.ti-preview-card{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 16px;border:1px solid color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 22%,var(--dsw-alias-border-l3));border-radius:11px;background:linear-gradient(135deg,color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 7%,transparent),var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.02)))}
.ti-preview-brand{display:flex;align-items:center;gap:10px;min-width:0}
.ti-preview-title{font-size:18px;line-height:24px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-preview-greeting{font-size:12.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.ti-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ti-fonts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.ti-bg-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media(max-width:620px){.ti-presets,.ti-bg-presets{grid-template-columns:repeat(2,minmax(0,1fr))}.ti-fonts{grid-template-columns:1fr}}
.ti-preset,.ti-font-btn{display:flex;align-items:center;gap:9px;min-height:44px;padding:9px 11px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,9px);background:var(--dsw-alias-bg-layer-2,transparent);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,box-shadow 120ms ease,transform 100ms ease}
.ti-font-btn{align-items:flex-start;min-height:62px;padding:10px 12px}
.ti-preset:hover:enabled,.ti-font-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);border-color:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 36%,var(--dsw-alias-border-l3))}
.ti-preset[aria-pressed=true],.ti-font-btn[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 8%,var(--dsw-alias-bg-layer-2,transparent));box-shadow:0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 30%,transparent)}
.ti-preset:focus-visible,.ti-font-btn:focus-visible,.ti-tab:focus-visible,.ti-seg-btn:focus-visible,.ti-bg-card:focus-visible,.ti-accent-dot:focus-visible,.ti-settings input:focus-visible,.ti-settings button:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary));outline-offset:2px}
.ti-preset-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-font-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.ti-font-sample{font-size:14.5px;line-height:20px;font-weight:400;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ti-font-meta-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.ti-font-label{font-size:11.5px;line-height:15px;color:var(--dsw-alias-label-secondary);font-weight:500}
.ti-font-cjk-tag{display:inline-flex;align-items:center;height:17px;padding:0 5px;border-radius:4px;font-size:10px;line-height:14px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-tertiary)}
.ti-preset-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-override-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px 12px;border-radius:9px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary,#d97706) 42%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary,#d97706) 9%,transparent);font-size:12px;color:var(--dsw-alias-label-primary)}
.ti-override-copy{display:inline-flex;align-items:center;gap:7px;min-width:0}
.ti-override-copy svg{color:var(--dsw-alias-state-warn-primary,#d97706);flex:none}
.ti-accent-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ti-accent-dot{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px 0 7px;border:1px solid var(--dsw-alias-border-l3);border-radius:999px;background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:border-color 120ms ease,background-color 120ms ease,color 120ms ease}
.ti-accent-dot:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.ti-accent-dot[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));color:var(--dsw-alias-label-primary);box-shadow:0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 32%,transparent)}
.ti-accent-swatch{width:14px;height:14px;border-radius:50%;flex:none;border:1px solid rgba(128,128,128,.25)}
.ti-field{display:grid;gap:6px}
.ti-field-label{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary)}
.ti-inline{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ti-title-input{flex:1;min-width:180px;height:34px;padding:0 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,7px);background:var(--dsw-alias-bg-layer-2,transparent);color:inherit;font:inherit}
.ti-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:5px 11px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,7px);background:var(--dsw-alias-bg-layer-2,transparent);color:inherit;font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,filter 120ms ease,border-color 120ms ease}
.ti-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.ti-btn:disabled,.ti-preset:disabled,.ti-font-btn:disabled,.ti-seg-btn:disabled,.ti-bg-card:disabled,.ti-accent-dot:disabled{opacity:.5;cursor:default}
.ti-primary{background:var(--ti-accent,var(--dsw-alias-state-business-primary));border-color:transparent;color:#fff}
.ti-primary:hover:enabled{filter:brightness(.94);background:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-danger{color:var(--dsw-alias-state-error-primary,#dc2626);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 42%,transparent)}
.ti-danger:hover:enabled{background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 10%,transparent)}
.ti-seg{display:inline-flex;flex-wrap:wrap;gap:4px;padding:3px;border:1px solid var(--dsw-alias-border-l3);border-radius:9px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.ti-seg-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:29px;padding:4px 11px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,color 120ms ease}
.ti-seg-btn[aria-pressed=true]{background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(15,23,42,.1)}
body[data-ds-dark-theme] .ti-seg-btn[aria-pressed=true],[data-ds-dark-theme] .ti-seg-btn[aria-pressed=true]{background:var(--dsw-alias-bg-layer-3,#353638)}
.ti-bg-card{display:flex;flex-direction:column;gap:6px;padding:6px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-layer-2,transparent);color:inherit;font:inherit;cursor:pointer;text-align:left;transition:border-color 120ms ease,transform 100ms ease,box-shadow 120ms ease}
.ti-bg-card:hover:enabled{border-color:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 45%,var(--dsw-alias-border-l3))}
.ti-bg-card[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));box-shadow:0 0 0 1px var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-bg-swatch{position:relative;width:100%;height:62px;border-radius:7px;border:1px solid rgba(128,128,128,.2);overflow:hidden;display:flex}
.ti-mini-side{width:24%;height:100%;padding:5px 4px;display:flex;flex-direction:column;gap:3px;border-right:1px solid rgba(128,128,128,.16)}
.ti-mini-main{flex:1;height:100%;padding:5px 6px;display:flex;flex-direction:column;justify-content:space-between}
.ti-mini-bar{height:4px;border-radius:99px;background:rgba(128,128,128,.35)}
.ti-mini-bubble{height:9px;width:68%;border-radius:4px;background:rgba(255,255,255,.72);border:1px solid rgba(128,128,128,.14)}
.ti-mini-bubble-short{height:8px;width:44%;border-radius:4px;align-self:flex-end;background:color-mix(in srgb,var(--ti-accent,#4d6bfe) 24%,rgba(255,255,255,.75))}
body[data-ds-dark-theme] .ti-mini-bubble,[data-ds-dark-theme] .ti-mini-bubble{background:rgba(30,32,38,.72)}
body[data-ds-dark-theme] .ti-mini-bubble-short,[data-ds-dark-theme] .ti-mini-bubble-short{background:color-mix(in srgb,var(--ti-accent,#4d6bfe) 35%,rgba(30,32,38,.75))}
.ti-bg-card-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 2px;font-size:12px;font-weight:500}
.ti-dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:18px 14px;border:1.5px dashed var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.02));text-align:center;transition:border-color 120ms ease,background-color 120ms ease}
.ti-dropzone[data-drag=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 8%,transparent)}
.ti-bg-thumb-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-layer-2,transparent)}
.ti-bg-thumb{width:96px;height:56px;border-radius:6px;object-fit:cover;border:1px solid rgba(128,128,128,.2);flex:none}
.ti-slider-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
@media(max-width:620px){.ti-slider-grid{grid-template-columns:1fr}}
.ti-slider-row{display:grid;gap:7px}
.ti-slider-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--dsw-alias-label-secondary)}
.ti-slider-val{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:999px;font-variant-numeric:tabular-nums;font-size:11.5px;font-weight:600;background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 12%,transparent);color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-range{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:999px;outline:none;cursor:pointer;background:linear-gradient(to right,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 0%,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) var(--ti-pct,50%),var(--dsw-alias-border-l3,rgba(128,128,128,.25)) var(--ti-pct,50%),var(--dsw-alias-border-l3,rgba(128,128,128,.25)) 100%)}
.ti-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:16px;height:16px;border-radius:50%;background:#ffffff;border:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));box-shadow:0 1px 4px rgba(0,0,0,.22);transition:transform 100ms ease}
.ti-range::-webkit-slider-thumb:hover{transform:scale(1.12)}
.ti-range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#ffffff;border:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe));box-shadow:0 1px 4px rgba(0,0,0,.22)}
.ti-chips{display:flex;flex-wrap:wrap;gap:6px}
.ti-chip{display:inline-flex;align-items:center;gap:5px;min-height:28px;padding:3px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:999px;background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease}
.ti-chip:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.ti-chip[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 10%,var(--dsw-alias-bg-layer-2,transparent));color:var(--dsw-alias-label-primary)}
.ti-chip-missing{opacity:.6;border-style:dashed}
.ti-chip-dot{width:6px;height:6px;border-radius:50%;background:#16a34a;flex:none}
.ti-chip-tag{font-size:10px;opacity:.75}
.ti-regions-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media(max-width:620px){.ti-regions-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-region-btn{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease}
.ti-region-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.ti-region-btn[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 10%,var(--dsw-alias-bg-layer-2,transparent));color:var(--dsw-alias-label-primary)}
.ti-color-pick{width:30px;height:28px;padding:2px;border:1px solid var(--dsw-alias-border-l3);border-radius:6px;background:transparent;cursor:pointer}
.ti-subcard{display:grid;gap:10px;padding:12px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.02))}
.ti-font-preview{display:grid;gap:6px;padding:14px 16px;border:1px dashed var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.03))}
.ti-font-preview-head{font-size:15.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-font-preview-body{color:var(--dsw-alias-label-secondary)}
.ti-font-preview-code{display:inline-block;width:fit-content;max-width:100%;padding:3px 8px;border-radius:6px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary);font-size:12px;overflow-x:auto}
.ti-bg-preview{position:relative;height:124px;border-radius:11px;overflow:hidden;border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2,#f8fafc)}
.ti-bg-preview-img{position:absolute;inset:0;background-position:center;pointer-events:none}
.ti-bg-preview-mask{position:absolute;inset:0;pointer-events:none}
.ti-bg-stage{position:relative;z-index:1;display:flex;height:100%;width:100%}
.ti-bg-stage-side{width:26%;height:100%;padding:10px 8px;display:flex;flex-direction:column;gap:5px;border-right:1px solid rgba(128,128,128,.18)}
.ti-bg-stage-main{flex:1;height:100%;padding:10px 12px;display:flex;flex-direction:column;justify-content:space-between}
.ti-bg-stage-card{padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,.2);font-size:11.5px;color:var(--dsw-alias-label-primary)}
.ti-bg-stage-badges{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.ti-switch-row{display:flex;align-items:center;justify-content:space-between;gap:14px}
.ti-switch-row+.ti-switch-row{padding-top:10px;border-top:1px solid var(--dsw-alias-border-l4,rgba(128,128,128,.12))}
.ti-switch-copy{display:grid;gap:2px;min-width:0}
.ti-switch-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-switch-desc{font-size:12px;color:var(--dsw-alias-label-secondary)}
.ti-switch{position:relative;flex:none;width:42px;height:24px;padding:0;border:0;border-radius:999px;background:var(--dsw-alias-border-l3,#9ca3af);cursor:pointer;transition:background-color 140ms ease}
.ti-switch[aria-checked=true]{background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe))}
.ti-switch:disabled{opacity:.5;cursor:default}
.ti-switch-knob{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#ffffff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform 140ms ease}
.ti-switch[aria-checked=true] .ti-switch-knob{transform:translateX(18px)}
.ti-picker-mockup{position:relative;padding:14px;border-radius:11px;border:1px solid var(--dsw-alias-border-l3);overflow:hidden;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ti-accent,#4d6bfe) 9%,transparent) 0 12px,transparent 12px 24px)}
.ti-picker-mock-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);gap:10px;align-items:end}
@media(max-width:620px){.ti-picker-mock-grid{grid-template-columns:1fr}}
.ti-picker-mock-card{border:1px solid var(--dsw-alias-border-l2,rgba(128,128,128,.22));border-radius:11px;padding:8px;box-shadow:0 8px 22px rgba(15,23,42,.12);display:grid;gap:6px}
.ti-picker-mock-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 7px;border-radius:7px;font-size:12px}
.ti-picker-mock-row-active{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.ti-picker-mock-sub{font-size:10.5px;color:var(--dsw-alias-label-tertiary)}
.ti-kbd-grid{display:grid;gap:7px}
.ti-kbd-row{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.ti-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:20px;padding:0 6px;border-radius:5px;border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2,transparent);font-family:var(--ds-font-family-code,monospace);font-size:10.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-note{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.ti-note svg{flex:none;margin-top:2px}
.ti-notice{position:sticky;top:6px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:var(--dsw-radius-md,9px);border:1px solid color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 36%,var(--dsw-alias-border-l3));background:var(--dsw-alias-bg-layer-2,#ffffff);color:var(--dsw-alias-label-primary);box-shadow:0 4px 16px rgba(15,23,42,.08);font-size:12px;line-height:18px}
body[data-ds-dark-theme] .ti-notice,[data-ds-dark-theme] .ti-notice{background:var(--dsw-alias-bg-layer-2,#262628);box-shadow:0 6px 20px rgba(0,0,0,.4)}
.ti-notice-main{display:inline-flex;align-items:center;gap:8px;min-width:0}
.ti-notice-main svg{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-notice-err{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary,#dc2626) 50%,transparent);color:var(--dsw-alias-state-error-primary,#dc2626)}
.ti-notice-err .ti-notice-main svg{color:var(--dsw-alias-state-error-primary,#dc2626)}
.ti-notice-close{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;flex:none}
.ti-notice-close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
`;
var heading = (name, label) => h5("h3", null, h5(Icon, { name, size: 15 }), label);
var note = (text) => h5("p", { className: "ti-note" }, h5(Icon, { name: "info", size: 14 }), text);
var FONT_I18N_KEYS = Object.freeze({
  auto: { label: "fontAutoLabel", desc: "fontAutoDesc" },
  geist: { label: "fontGeistLabel", desc: "fontGeistDesc" },
  jakarta: { label: "fontJakartaLabel", desc: "fontJakartaDesc" },
  outfit: { label: "fontOutfitLabel", desc: "fontOutfitDesc" },
  inter: { label: "fontInterLabel", desc: "fontInterDesc" },
  claude: { label: "fontClaudeLabel", desc: "fontClaudeDesc" },
  editorial: { label: "fontEditorialLabel", desc: "fontEditorialDesc" },
  fangsong: { label: "fontFangsongLabel", desc: "fontFangsongDesc" },
  kaiti: { label: "fontKaitiLabel", desc: "fontKaitiDesc" },
  mono: { label: "fontMonoLabel", desc: "fontMonoDesc" },
  default: { label: "fontDefaultLabel", desc: "fontDefaultDesc" }
});
function getPresetLabel(preset, locale) {
  if (preset.id === "deepseek") return t(locale, "presetDeepSeekLabel");
  return preset.label;
}
function getFontLabel(item, locale) {
  const keys = FONT_I18N_KEYS[item.id];
  return keys ? t(locale, keys.label) : item.label;
}
function isDarkThemeActive() {
  if (typeof document === "undefined") return false;
  return Boolean(
    document.body?.hasAttribute?.("data-ds-dark-theme") || document.documentElement?.hasAttribute?.("data-ds-dark-theme")
  );
}
function subscribeDarkTheme(listener) {
  if (typeof document === "undefined" || typeof MutationObserver !== "function") return () => {
  };
  const obs = new MutationObserver(() => listener());
  if (document.body) obs.observe(document.body, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
  if (document.documentElement) obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
  return () => obs.disconnect();
}
var localFontDetectCache = /* @__PURE__ */ new Map();
function checkLocalFontInstalled(fontName) {
  if (localFontDetectCache.has(fontName)) return localFontDetectCache.get(fontName);
  if (typeof document === "undefined" || typeof document.createElement !== "function") return null;
  try {
    const canvas = document.createElement("canvas");
    const ctx2d = canvas?.getContext?.("2d");
    if (!ctx2d || typeof ctx2d.measureText !== "function") return null;
    const probe = "\u660E\u6708\u677E\u95F4\u7167\u6C38\u56FD\u6D4B\u8BD5WiMl10@#";
    let installed = false;
    for (const base of ["monospace", "sans-serif", "serif"]) {
      ctx2d.font = `32px ${base}`;
      const baseWidth = ctx2d.measureText(probe).width;
      ctx2d.font = `32px "${fontName}", ${base}`;
      const testWidth = ctx2d.measureText(probe).width;
      if (Math.abs(testWidth - baseWidth) > 0.5) {
        installed = true;
        break;
      }
    }
    localFontDetectCache.set(fontName, installed);
    return installed;
  } catch {
    return null;
  }
}
function rangePct(value, min, max) {
  if (max <= min) return "0%";
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return `${Math.round(ratio * 100)}%`;
}
function mountSettings(ctx) {
  const sectionId = "theme-integration";
  function Panel({ scope, view, ctx: panelCtx }) {
    useManagedStyle("settings", sheet);
    const locale = useUiLocale(panelCtx);
    const dark = import_react8.default.useSyncExternalStore(subscribeDarkTheme, isDarkThemeActive, isDarkThemeActive);
    const isZh = locale !== "en";
    const snapshot = import_react8.default.useSyncExternalStore(
      import_react8.default.useCallback((fn) => scope.subscribe(fn), [scope]),
      () => scope.getSnapshot(),
      () => scope.getSnapshot()
    );
    const fileInputRef = import_react8.default.useRef(null);
    const fontFileInputRef = import_react8.default.useRef(null);
    const [activeTab, setActiveTab] = import_react8.default.useState("brand");
    const [titleDraft, setTitleDraft] = import_react8.default.useState(null);
    const [greetingDraft, setGreetingDraft] = import_react8.default.useState(null);
    const [fontDraft, setFontDraft] = import_react8.default.useState(null);
    const [bgUrlDraft, setBgUrlDraft] = import_react8.default.useState(null);
    const [opacityDraft, setOpacityDraft] = import_react8.default.useState(null);
    const [blurDraft, setBlurDraft] = import_react8.default.useState(null);
    const [maskOpacityDraft, setMaskOpacityDraft] = import_react8.default.useState(null);
    const [fontSizeDraft, setFontSizeDraft] = import_react8.default.useState(null);
    const [lineHeightDraft, setLineHeightDraft] = import_react8.default.useState(null);
    const [dragOver, setDragOver] = import_react8.default.useState(false);
    const [uploading, setUploading] = import_react8.default.useState(false);
    const [fontUploading, setFontUploading] = import_react8.default.useState(false);
    const [notice, setNotice] = import_react8.default.useState(null);
    const [busy, setBusy] = import_react8.default.useState(false);
    const [cardOpacityDraft, setCardOpacityDraft] = import_react8.default.useState(null);
    const [cardBlurDraft, setCardBlurDraft] = import_react8.default.useState(null);
    const [confirmResetAll, setConfirmResetAll] = import_react8.default.useState(false);
    if (view === "summary") return t(locale, "sectionTitle");
    const cfg = normalizeThemeConfig(snapshot.value);
    const brandPreset = BRAND_PRESET_META[cfg.brandPreset] ? cfg.brandPreset : "deepseek";
    const fontStyle = FONT_STYLE_META[cfg.fontStyle] ? cfg.fontStyle : "auto";
    const bgPreset = BACKGROUND_PRESET_META[cfg.backgroundPreset] ? cfg.backgroundPreset : "aurora";
    const disabled = busy || uploading || fontUploading || snapshot.status !== "ready" || !snapshot.writable;
    const draftTitle = titleDraft ?? cfg.customTitle;
    const draftGreeting = greetingDraft ?? cfg.customGreeting;
    const draftFont = fontDraft ?? cfg.customFontFamily;
    const draftBgUrl = bgUrlDraft ?? cfg.backgroundUrl;
    const displayOpacity = opacityDraft ?? cfg.backgroundOpacity;
    const displayBlur = blurDraft ?? cfg.backgroundBlur;
    const displayMaskOpacity = maskOpacityDraft ?? cfg.backgroundMaskOpacity;
    const displayCardOpacity = cardOpacityDraft ?? cfg.cardOpacity;
    const displayCardBlur = cardBlurDraft ?? cfg.cardBlur;
    const displayFontSize = fontSizeDraft ?? cfg.fontSize;
    const displayLineHeight = lineHeightDraft ?? cfg.fontLineHeight;
    const activeRegions = parseBackgroundRegions(cfg.backgroundRegions);
    const activeRegionSet = new Set(activeRegions);
    const isCustomMaskHex = /^#[0-9a-f]{6}$/i.test(cfg.backgroundMaskColor);
    const customMaskHexValue = isCustomMaskHex ? cfg.backgroundMaskColor : dark ? "#0a0c10" : "#ffffff";
    const isCustomAccentHex = /^#[0-9a-f]{6}$/i.test(cfg.accentColor);
    const presetMeta = BRAND_PRESET_META[brandPreset];
    const effectiveAccentHex = isCustomAccentHex ? cfg.accentColor : presetMeta.accent ?? "#4d6bfe";
    const fontMeta = FONT_STYLE_META[fontStyle];
    const activeFontProfile = resolveFontProfile(cfg, brandPreset);
    const presetGreeting = resolveHeroGreeting({ preset: presetMeta, customGreeting: "" }, { isZh }) ?? t(locale, "defaultGreetingFallback");
    const previewTitle = draftTitle.trim() || presetMeta.title;
    const previewGreeting = draftGreeting.trim() || presetGreeting;
    const hasCustomFontOverride = Boolean(cfg.customFontFamily || cfg.customFontFile);
    const customFontOverrideName = cfg.customFontFile ? cfg.customFontFamily ? `${t(locale, "fontUploadActive")} + ${cfg.customFontFamily}` : t(locale, "fontUploadActive") : cfg.customFontFamily;
    async function mutate(operations, successNotice) {
      if (disabled) return false;
      setBusy(true);
      setNotice(null);
      try {
        const ok = await scope.mutate(operations, snapshot.revision);
        if (!ok) throw new Error("mutate failed");
        if (successNotice) setNotice({ text: successNotice, error: false });
        return true;
      } catch {
        setNotice({ text: t(locale, "saveFailed"), error: true });
        return false;
      } finally {
        setBusy(false);
      }
    }
    const applyTitle = async () => {
      const next = draftTitle.trim();
      const ok = await mutate(
        [{ op: "set", path: ["customTitle"], value: next }],
        next ? t(locale, "titleSaved", { value: next }) : t(locale, "titleCleared")
      );
      if (ok) setTitleDraft(null);
      return ok;
    };
    const applyGreeting = async () => {
      const next = draftGreeting.trim();
      const ok = await mutate(
        [{ op: "set", path: ["customGreeting"], value: next }],
        next ? t(locale, "greetingSaved", { value: next }) : t(locale, "greetingCleared")
      );
      if (ok) setGreetingDraft(null);
      return ok;
    };
    const applyCustomFont = async () => {
      const next = draftFont.trim();
      const ok = await mutate(
        [{ op: "set", path: ["customFontFamily"], value: next }],
        next ? t(locale, "fontCustomSaved", { value: next }) : t(locale, "fontCustomCleared")
      );
      if (ok) setFontDraft(null);
      return ok;
    };
    const applyBgUrl = async () => {
      const next = draftBgUrl.trim();
      if (!next || !isSafeBackgroundUrl(next) || !/^https?:\/\//i.test(next)) {
        setNotice({ text: t(locale, "bgUrlInvalid"), error: true });
        return false;
      }
      const ok = await mutate([
        { op: "set", path: ["backgroundUrl"], value: next },
        { op: "set", path: ["backgroundMode"], value: "url" }
      ], t(locale, "bgUrlSaved"));
      if (ok) setBgUrlDraft(null);
      return ok;
    };
    const handleUploadFile = async (file) => {
      if (!file || disabled) return;
      setUploading(true);
      setNotice(null);
      try {
        const res = await fetch("/dsh-theme-integration/bg/upload", {
          method: "POST",
          credentials: "same-origin",
          headers: { "content-type": file.type || "application/octet-stream" },
          body: file
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.url) {
          throw new Error(data?.error || `HTTP ${res.status}`);
        }
        const prevImage = cfg.backgroundImage;
        const ok = await scope.mutate([
          { op: "set", path: ["backgroundImage"], value: data.url },
          { op: "set", path: ["backgroundMode"], value: "image" },
          ...Number(snapshot.value?.backgroundOpacity) <= 0 ? [{ op: "set", path: ["backgroundOpacity"], value: DEFAULT_THEME_CONFIG.backgroundOpacity }] : []
        ], snapshot.revision);
        if (!ok) throw new Error("mutate failed");
        if (prevImage && prevImage !== data.url && prevImage.startsWith("/dsh-theme-integration/bg/file/")) {
          fetch(prevImage, { method: "DELETE", credentials: "same-origin" }).catch(() => {
          });
        }
        setNotice({ text: t(locale, "bgUploadDone"), error: false });
      } catch (error) {
        setNotice({ text: t(locale, "bgUploadFailed", { reason: error?.message || "unknown" }), error: true });
      } finally {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    const removeUploadedImage = async () => {
      const prevImage = cfg.backgroundImage;
      const ok = await mutate([
        { op: "set", path: ["backgroundImage"], value: "" },
        { op: "set", path: ["backgroundMode"], value: "none" }
      ], t(locale, "bgModeSaved"));
      if (ok && prevImage && prevImage.startsWith("/dsh-theme-integration/bg/file/")) {
        fetch(prevImage, { method: "DELETE", credentials: "same-origin" }).catch(() => {
        });
      }
    };
    const handleUploadFontFile = async (file) => {
      if (!file || disabled) return;
      setFontUploading(true);
      setNotice(null);
      try {
        const res = await fetch("/dsh-theme-integration/fonts/upload", {
          method: "POST",
          credentials: "same-origin",
          headers: { "content-type": file.type || "application/octet-stream" },
          body: file
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.url) {
          throw new Error(data?.error || `HTTP ${res.status}`);
        }
        const prevFontFile = cfg.customFontFile;
        const ok = await scope.mutate([
          { op: "set", path: ["customFontFile"], value: data.url }
        ], snapshot.revision);
        if (!ok) throw new Error("mutate failed");
        if (prevFontFile && prevFontFile !== data.url && prevFontFile.startsWith("/dsh-theme-integration/fonts/custom/")) {
          fetch(prevFontFile, { method: "DELETE", credentials: "same-origin" }).catch(() => {
          });
        }
        setNotice({ text: t(locale, "fontUploadDone"), error: false });
      } catch (error) {
        setNotice({ text: t(locale, "fontUploadFailed", { reason: error?.message || "unknown" }), error: true });
      } finally {
        setFontUploading(false);
        if (fontFileInputRef.current) fontFileInputRef.current.value = "";
      }
    };
    const removeUploadedFontFile = async () => {
      const prevFontFile = cfg.customFontFile;
      const ok = await mutate(
        [{ op: "set", path: ["customFontFile"], value: "" }],
        t(locale, "fontCustomCleared")
      );
      if (ok && prevFontFile && prevFontFile.startsWith("/dsh-theme-integration/fonts/custom/")) {
        fetch(prevFontFile, { method: "DELETE", credentials: "same-origin" }).catch(() => {
        });
      }
    };
    const clearAllCustomFonts = async () => {
      const prevFontFile = cfg.customFontFile;
      const ok = await mutate([
        { op: "set", path: ["customFontFamily"], value: "" },
        { op: "set", path: ["customFontFile"], value: "" }
      ], t(locale, "fontCustomCleared"));
      if (ok) {
        setFontDraft(null);
        if (prevFontFile && prevFontFile.startsWith("/dsh-theme-integration/fonts/custom/")) {
          fetch(prevFontFile, { method: "DELETE", credentials: "same-origin" }).catch(() => {
          });
        }
      }
    };
    const resetAll = async () => {
      setConfirmResetAll(false);
      const ok = await mutate(
        Object.entries(DEFAULT_THEME_CONFIG).map(([key, value]) => ({ op: "set", path: [key], value })),
        t(locale, "resetAllDone")
      );
      if (ok) {
        setTitleDraft(null);
        setGreetingDraft(null);
        setFontDraft(null);
        setBgUrlDraft(null);
        setOpacityDraft(null);
        setBlurDraft(null);
        setMaskOpacityDraft(null);
        setCardOpacityDraft(null);
        setCardBlurDraft(null);
        setFontSizeDraft(null);
        setLineHeightDraft(null);
      }
    };
    const toggleRegion = (regionId) => {
      const next = new Set(activeRegions);
      if (next.has(regionId)) next.delete(regionId);
      else next.add(regionId);
      const serialized = serializeBackgroundRegions([...next]);
      return mutate([{ op: "set", path: ["backgroundRegions"], value: serialized }], t(locale, "bgModeSaved"));
    };
    const setRegionsPreset = (list) => {
      const serialized = serializeBackgroundRegions(list);
      return mutate([{ op: "set", path: ["backgroundRegions"], value: serialized }], t(locale, "bgModeSaved"));
    };
    const tabs = [
      { id: "brand", icon: "palette", label: t(locale, "tabBrand") },
      { id: "font", icon: "type", label: t(locale, "tabFont") },
      { id: "background", icon: "image", label: t(locale, "tabBackground") },
      { id: "picker", icon: "sliders", label: t(locale, "tabPicker") }
    ];
    const bgModes = [
      { id: "none", label: t(locale, "bgModeNone") },
      { id: "preset", label: t(locale, "bgModePreset") },
      { id: "image", label: t(locale, "bgModeImage") },
      { id: "url", label: t(locale, "bgModeUrl") }
    ];
    const bgFits = [
      { id: "cover", label: t(locale, "bgFitCover") },
      { id: "contain", label: t(locale, "bgFitContain") },
      { id: "tile", label: t(locale, "bgFitTile") }
    ];
    const renderBrandTab = () => h5(
      "div",
      { className: "ti-panel", role: "tabpanel" },
      h5(
        "section",
        { className: "ti-section" },
        h5(
          "div",
          { className: "ti-section-head" },
          heading("palette", t(locale, "brandHeading")),
          h5("button", {
            type: "button",
            className: "ti-btn",
            disabled: disabled || brandPreset === "deepseek" && !cfg.customTitle && !draftTitle && !cfg.customGreeting && !draftGreeting && cfg.accentColor === "auto",
            onClick: async () => {
              const ok = await mutate([
                { op: "set", path: ["brandPreset"], value: "deepseek" },
                { op: "set", path: ["customTitle"], value: "" },
                { op: "set", path: ["customGreeting"], value: "" },
                { op: "set", path: ["accentColor"], value: "auto" }
              ], t(locale, "resetDone"));
              if (ok) {
                setTitleDraft(null);
                setGreetingDraft(null);
              }
            }
          }, h5(Icon, { name: "refresh", size: 13 }), t(locale, "resetDefault"))
        ),
        h5(
          "div",
          { className: "ti-preview-card", "aria-label": t(locale, "brandPreviewLabel") },
          h5(
            "div",
            { className: "ti-preview-brand" },
            h5(BrandIcon, { brand: presetMeta.iconBrand, size: 28 }),
            h5("span", { className: "ti-preview-title" }, previewTitle)
          ),
          h5("span", { className: "ti-preview-greeting" }, previewGreeting)
        ),
        h5(
          "div",
          { className: "ti-presets", role: "group", "aria-label": t(locale, "brandGroupAria") },
          ...BRAND_PRESET_LIST.map((preset) => {
            const selected = brandPreset === preset.id;
            const presetLabel = getPresetLabel(preset, locale);
            return h5(
              "button",
              {
                key: preset.id,
                type: "button",
                className: "ti-preset",
                disabled,
                "aria-pressed": selected,
                onClick: () => mutate(
                  [{ op: "set", path: ["brandPreset"], value: preset.id }],
                  t(locale, "presetSwitched", { label: presetLabel })
                )
              },
              h5(BrandIcon, { brand: preset.iconBrand, size: 20 }),
              h5("span", { className: "ti-preset-name" }, presetLabel),
              selected ? h5(Icon, { name: "check", size: 14, className: "ti-preset-check" }) : null
            );
          })
        ),
        note(t(locale, "brandNote"))
      ),
      h5(
        "section",
        { className: "ti-section" },
        heading("sparkles", t(locale, "brandCustomHeading")),
        h5(
          "div",
          { className: "ti-field" },
          h5("span", { className: "ti-field-label" }, t(locale, "accentLabel")),
          h5(
            "div",
            { className: "ti-accent-row", role: "group", "aria-label": t(locale, "accentAria") },
            ...ACCENT_COLOR_PRESETS.map((item) => {
              const pressed = item.id === "auto" ? cfg.accentColor === "auto" : cfg.accentColor.toLowerCase() === item.id.toLowerCase();
              const dotColor = item.hex ?? (presetMeta.accent ?? "#4d6bfe");
              return h5(
                "button",
                {
                  key: item.id,
                  type: "button",
                  className: "ti-accent-dot",
                  disabled,
                  "aria-pressed": pressed,
                  onClick: () => mutate(
                    [{ op: "set", path: ["accentColor"], value: item.id }],
                    t(locale, "accentSaved")
                  )
                },
                h5("span", { className: "ti-accent-swatch", style: { background: dotColor } }),
                h5("span", null, isZh ? item.label : item.labelEn)
              );
            }),
            h5(
              "label",
              { className: "ti-inline", style: { gap: "6px" } },
              h5("span", { className: "ti-field-label" }, t(locale, "accentCustom")),
              h5("input", {
                type: "color",
                className: "ti-color-pick",
                disabled,
                "aria-label": t(locale, "accentCustomAria"),
                value: effectiveAccentHex,
                onChange: (event) => mutate(
                  [{ op: "set", path: ["accentColor"], value: event.target.value }],
                  t(locale, "accentSaved")
                )
              })
            )
          )
        ),
        h5(
          "div",
          { className: "ti-field" },
          h5("span", { className: "ti-field-label" }, t(locale, "customTitleLabel")),
          h5(
            "div",
            { className: "ti-inline" },
            h5("input", {
              type: "text",
              className: "ti-title-input",
              "aria-label": t(locale, "customTitleAria"),
              placeholder: t(locale, "customTitlePlaceholder", { title: presetMeta.title }),
              disabled,
              value: draftTitle,
              onChange: (event) => {
                setTitleDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: (event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyTitle();
                }
              }
            }),
            h5("button", {
              type: "button",
              className: "ti-btn ti-primary",
              disabled,
              onClick: applyTitle
            }, h5(Icon, { name: "check", size: 14 }), t(locale, "applyTitle"))
          )
        ),
        h5(
          "div",
          { className: "ti-field" },
          h5("span", { className: "ti-field-label" }, t(locale, "customGreetingLabel")),
          h5(
            "div",
            { className: "ti-inline" },
            h5("input", {
              type: "text",
              className: "ti-title-input",
              "aria-label": t(locale, "customGreetingAria"),
              placeholder: t(locale, "customGreetingPlaceholder", { greeting: presetGreeting }),
              disabled,
              value: draftGreeting,
              onChange: (event) => {
                setGreetingDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: (event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyGreeting();
                }
              }
            }),
            h5("button", {
              type: "button",
              className: "ti-btn ti-primary",
              disabled,
              onClick: applyGreeting
            }, h5(Icon, { name: "check", size: 14 }), t(locale, "applyGreeting"))
          )
        )
      )
    );
    const fontWeights = [
      { id: 0, label: t(locale, "fontWeightDefault") },
      { id: 350, label: t(locale, "fontWeightLight") },
      { id: 400, label: t(locale, "fontWeightRegular") },
      { id: 500, label: t(locale, "fontWeightMedium") },
      { id: 600, label: t(locale, "fontWeightSemibold") }
    ];
    const regionItems = [
      { id: "main", label: t(locale, "bgRegionMain") },
      { id: "sidebar", label: t(locale, "bgRegionSidebar") },
      { id: "rightPanel", label: t(locale, "bgRegionRightPanel") },
      { id: "cards", label: t(locale, "bgRegionCards") }
    ];
    const maskColorModes = [
      { id: "auto", label: t(locale, "bgMaskAuto") },
      { id: "dark", label: t(locale, "bgMaskDark") },
      { id: "light", label: t(locale, "bgMaskLight") },
      { id: "accent", label: t(locale, "bgMaskAccent") }
    ];
    const renderFontTab = () => h5(
      "div",
      { className: "ti-panel", role: "tabpanel" },
      h5(
        "section",
        { className: "ti-section" },
        heading("type", t(locale, "fontHeading")),
        h5(
          "div",
          {
            className: "ti-font-preview",
            style: {
              fontFamily: activeFontProfile.uiFont || void 0,
              fontSize: displayFontSize > 0 ? `${displayFontSize}px` : void 0,
              lineHeight: displayLineHeight > 0 ? (displayLineHeight / 100).toFixed(2) : void 0,
              fontWeight: cfg.fontWeight > 0 ? cfg.fontWeight : void 0
            }
          },
          h5("span", { className: "ti-font-preview-head", style: { fontFamily: activeFontProfile.proseFont || void 0 } }, t(locale, "fontPreviewHeading")),
          h5("span", { className: "ti-font-preview-body", style: { fontFamily: activeFontProfile.proseFont || void 0 } }, t(locale, "fontPreviewBody")),
          h5("code", { className: "ti-font-preview-code", style: { fontFamily: activeFontProfile.codeFont || void 0 } }, t(locale, "fontPreviewCode"))
        ),
        hasCustomFontOverride && h5(
          "div",
          { className: "ti-override-bar" },
          h5(
            "span",
            { className: "ti-override-copy" },
            h5(Icon, { name: "warning", size: 14 }),
            t(locale, "fontOverrideBanner", { name: customFontOverrideName })
          ),
          h5("button", {
            type: "button",
            className: "ti-btn",
            disabled,
            onClick: clearAllCustomFonts
          }, t(locale, "fontOverrideClear"))
        ),
        h5(
          "div",
          { className: "ti-fonts", role: "group", "aria-label": t(locale, "fontGroupAria") },
          ...FONT_STYLE_LIST.map((item) => {
            const selected = fontStyle === item.id;
            const keys = FONT_I18N_KEYS[item.id];
            const itemLabel = keys ? t(locale, keys.label) : item.label;
            const itemDesc = keys ? t(locale, keys.desc) : item.desc;
            const cjkTag = isZh ? item.cjkTag : item.cjkTagEn;
            return h5(
              "button",
              {
                key: item.id,
                type: "button",
                className: "ti-font-btn",
                disabled,
                "aria-pressed": selected,
                title: itemDesc,
                onClick: () => mutate(
                  [{ op: "set", path: ["fontStyle"], value: item.id }],
                  t(locale, "fontSwitched", { label: itemLabel })
                )
              },
              h5(
                "span",
                { className: "ti-font-copy" },
                h5("span", { className: "ti-font-sample", style: { fontFamily: item.sampleFont } }, t(locale, "fontSample")),
                h5(
                  "span",
                  { className: "ti-font-meta-row" },
                  h5("span", { className: "ti-font-label" }, itemLabel),
                  cjkTag ? h5("span", { className: "ti-font-cjk-tag" }, cjkTag) : null
                )
              ),
              selected ? h5(Icon, { name: "check", size: 14, className: "ti-preset-check" }) : null
            );
          })
        ),
        note(t(locale, "fontNote"))
      ),
      h5(
        "section",
        { className: "ti-section" },
        heading("sliders", t(locale, "fontTuningHeading")),
        h5(
          "div",
          { className: "ti-field" },
          h5("span", { className: "ti-field-label" }, t(locale, "codeFontLabel")),
          h5(
            "div",
            { className: "ti-seg", role: "group", "aria-label": t(locale, "codeFontAria") },
            ...CODE_FONT_STYLE_LIST.map((item) => h5("button", {
              key: item.id,
              type: "button",
              className: "ti-seg-btn",
              disabled,
              "aria-pressed": cfg.codeFontStyle === item.id,
              onClick: () => mutate(
                [{ op: "set", path: ["codeFontStyle"], value: item.id }],
                t(locale, "fontMetricsSaved")
              )
            }, isZh ? item.label : item.labelEn))
          )
        ),
        h5(
          "div",
          { className: "ti-field" },
          h5("span", { className: "ti-field-label" }, t(locale, "fontWeightLabel")),
          h5(
            "div",
            { className: "ti-seg", role: "group", "aria-label": t(locale, "fontWeightAria") },
            ...fontWeights.map((item) => h5("button", {
              key: item.id,
              type: "button",
              className: "ti-seg-btn",
              disabled,
              "aria-pressed": cfg.fontWeight === item.id,
              onClick: () => mutate(
                [{ op: "set", path: ["fontWeight"], value: item.id }],
                t(locale, "fontMetricsSaved")
              )
            }, item.label))
          )
        ),
        h5(
          "div",
          { className: "ti-slider-grid" },
          h5(
            "label",
            { className: "ti-slider-row" },
            h5(
              "span",
              { className: "ti-slider-head" },
              h5("span", null, t(locale, "fontSizeLabel")),
              h5("span", { className: "ti-slider-val" }, displayFontSize > 0 ? `${displayFontSize}px` : t(locale, "fontMetricDefault"))
            ),
            h5("input", {
              type: "range",
              className: "ti-range",
              style: { "--ti-pct": rangePct(displayFontSize > 0 ? displayFontSize : 11, 11, 20) },
              min: 11,
              max: 20,
              step: 1,
              disabled,
              "aria-label": t(locale, "fontSizeLabel"),
              value: displayFontSize > 0 ? displayFontSize : 11,
              onChange: (event) => {
                const raw = Number(event.target.value);
                setFontSizeDraft(raw <= 11 ? 0 : raw);
              },
              onPointerUp: (event) => {
                const raw = Number(event.currentTarget.value);
                const val = raw <= 11 ? 0 : raw;
                mutate([{ op: "set", path: ["fontSize"], value: val }]).then((ok) => {
                  if (ok) setFontSizeDraft(null);
                });
              },
              onBlur: (event) => {
                if (fontSizeDraft === null) return;
                const raw = Number(event.currentTarget.value);
                const val = raw <= 11 ? 0 : raw;
                mutate([{ op: "set", path: ["fontSize"], value: val }]).then((ok) => {
                  if (ok) setFontSizeDraft(null);
                });
              }
            })
          ),
          h5(
            "label",
            { className: "ti-slider-row" },
            h5(
              "span",
              { className: "ti-slider-head" },
              h5("span", null, t(locale, "fontLineHeightLabel")),
              h5("span", { className: "ti-slider-val" }, displayLineHeight > 0 ? (displayLineHeight / 100).toFixed(2) : t(locale, "fontMetricDefault"))
            ),
            h5("input", {
              type: "range",
              className: "ti-range",
              style: { "--ti-pct": rangePct(displayLineHeight > 0 ? displayLineHeight : 125, 125, 210) },
              min: 125,
              max: 210,
              step: 5,
              disabled,
              "aria-label": t(locale, "fontLineHeightLabel"),
              value: displayLineHeight > 0 ? displayLineHeight : 125,
              onChange: (event) => {
                const raw = Number(event.target.value);
                setLineHeightDraft(raw <= 125 ? 0 : raw);
              },
              onPointerUp: (event) => {
                const raw = Number(event.currentTarget.value);
                const val = raw <= 125 ? 0 : raw;
                mutate([{ op: "set", path: ["fontLineHeight"], value: val }]).then((ok) => {
                  if (ok) setLineHeightDraft(null);
                });
              },
              onBlur: (event) => {
                if (lineHeightDraft === null) return;
                const raw = Number(event.currentTarget.value);
                const val = raw <= 125 ? 0 : raw;
                mutate([{ op: "set", path: ["fontLineHeight"], value: val }]).then((ok) => {
                  if (ok) setLineHeightDraft(null);
                });
              }
            })
          )
        )
      ),
      h5(
        "details",
        { className: "ti-details", open: true },
        h5(
          "summary",
          null,
          h5("span", { className: "ti-details-title" }, h5(Icon, { name: "upload", size: 15 }), t(locale, "fontCustomSection")),
          h5(Icon, { name: "chevronDown", size: 14, className: "ti-details-chev" })
        ),
        h5(
          "div",
          { className: "ti-details-body" },
          h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "fontUploadLabel")),
            h5("input", {
              ref: fontFileInputRef,
              type: "file",
              accept: ".woff2,.ttf,.otf,font/woff2,font/ttf,font/otf",
              style: { display: "none" },
              onChange: (event) => handleUploadFontFile(event.target.files?.[0])
            }),
            h5(
              "div",
              { className: "ti-inline" },
              h5("button", {
                type: "button",
                className: "ti-btn ti-primary",
                disabled,
                onClick: () => fontFileInputRef.current?.click?.()
              }, h5(Icon, { name: "upload", size: 14 }), fontUploading ? t(locale, "fontUploading") : t(locale, "fontUploadButton")),
              cfg.customFontFile && h5("span", { className: "ti-badge ti-badge-accent" }, h5(Icon, { name: "check", size: 11 }), t(locale, "fontUploadActive")),
              cfg.customFontFile && h5("button", {
                type: "button",
                className: "ti-btn",
                disabled,
                onClick: removeUploadedFontFile
              }, h5(Icon, { name: "trash", size: 14 }), t(locale, "fontRemoveFile"))
            )
          ),
          h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "quickFontsLabel")),
            h5(
              "div",
              { className: "ti-chips" },
              ...QUICK_SYSTEM_FONTS.map((font) => {
                const active = cfg.customFontFamily.toLowerCase() === font.id.toLowerCase();
                const installed = checkLocalFontInstalled(font.id);
                const missing = installed === false;
                return h5(
                  "button",
                  {
                    key: font.id,
                    type: "button",
                    className: missing ? "ti-chip ti-font-sample ti-chip-missing" : "ti-chip ti-font-sample",
                    style: { fontFamily: `"${font.id}", sans-serif` },
                    disabled,
                    title: missing ? t(locale, "fontMissingTitle") : t(locale, "fontInstalledTitle"),
                    "aria-pressed": active,
                    onClick: async () => {
                      const next = active ? "" : font.id;
                      const ok = await mutate(
                        [{ op: "set", path: ["customFontFamily"], value: next }],
                        next ? t(locale, "fontCustomSaved", { value: next }) : t(locale, "fontCustomCleared")
                      );
                      if (ok) setFontDraft(null);
                    }
                  },
                  installed === true ? h5("span", { className: "ti-chip-dot" }) : null,
                  h5("span", null, isZh ? font.label : font.labelEn),
                  missing ? h5("span", { className: "ti-chip-tag" }, t(locale, "fontNotInstalled")) : null
                );
              })
            )
          ),
          h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "customFontLabel")),
            h5(
              "div",
              { className: "ti-inline" },
              h5("input", {
                type: "text",
                className: "ti-title-input",
                "aria-label": t(locale, "customFontAria"),
                placeholder: t(locale, "customFontPlaceholder"),
                disabled,
                value: draftFont,
                onChange: (event) => {
                  setFontDraft(event.target.value);
                  setNotice(null);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    applyCustomFont();
                  }
                }
              }),
              h5("button", {
                type: "button",
                className: "ti-btn ti-primary",
                disabled,
                onClick: applyCustomFont
              }, h5(Icon, { name: "check", size: 14 }), t(locale, "applyFont")),
              cfg.customFontFamily || draftFont ? h5("button", {
                type: "button",
                className: "ti-btn",
                disabled,
                onClick: async () => {
                  const ok = await mutate(
                    [{ op: "set", path: ["customFontFamily"], value: "" }],
                    t(locale, "fontCustomCleared")
                  );
                  if (ok) setFontDraft(null);
                }
              }, t(locale, "clearFont")) : null
            )
          )
        )
      )
    );
    const renderBackgroundTab = () => {
      const liveBgSpec = resolveBackgroundSpec({
        ...cfg,
        backgroundOpacity: displayOpacity,
        backgroundBlur: displayBlur,
        backgroundMaskOpacity: displayMaskOpacity,
        cardOpacity: displayCardOpacity,
        cardBlur: displayCardBlur
      });
      const liveMask = resolveMaskColors(liveBgSpec.maskColor, liveBgSpec.maskOpacity);
      const cardPreviewBg = activeRegionSet.has("cards") ? dark ? `rgba(24,26,32,${(displayCardOpacity / 100).toFixed(2)})` : `rgba(255,255,255,${(displayCardOpacity / 100).toFixed(2)})` : dark ? "#232324" : "#ffffff";
      const sidePreviewBg = activeRegionSet.has("sidebar") ? "transparent" : dark ? "#111318" : "#f7f8fa";
      const mainPreviewBg = activeRegionSet.has("main") ? "transparent" : dark ? "#14161b" : "#ffffff";
      return h5(
        "div",
        { className: "ti-panel", role: "tabpanel" },
        h5(
          "section",
          { className: "ti-section" },
          heading("image", t(locale, "bgHeading")),
          h5(
            "div",
            { className: "ti-seg", role: "group", "aria-label": t(locale, "bgModeAria") },
            ...bgModes.map((mode) => h5("button", {
              key: mode.id,
              type: "button",
              className: "ti-seg-btn",
              disabled,
              "aria-pressed": cfg.backgroundMode === mode.id,
              onClick: () => mutate([
                { op: "set", path: ["backgroundMode"], value: mode.id },
                ...mode.id !== "none" && Number(snapshot.value?.backgroundOpacity) <= 0 ? [{ op: "set", path: ["backgroundOpacity"], value: DEFAULT_THEME_CONFIG.backgroundOpacity }] : []
              ], t(locale, "bgModeSaved"))
            }, mode.label))
          ),
          liveBgSpec.active && h5(
            "div",
            { className: "ti-bg-preview", "aria-label": t(locale, "brandPreviewLabel") },
            h5("div", {
              className: "ti-bg-preview-img",
              style: {
                backgroundImage: dark ? liveBgSpec.darkCss : liveBgSpec.lightCss,
                backgroundSize: liveBgSpec.fit === "tile" ? "auto" : liveBgSpec.fit === "contain" ? "contain" : "cover",
                backgroundRepeat: liveBgSpec.fit === "tile" ? "repeat" : "no-repeat",
                opacity: liveBgSpec.opacity / 100,
                filter: liveBgSpec.blur > 0 ? `blur(${liveBgSpec.blur}px)` : "none",
                transform: liveBgSpec.blur > 0 ? "scale(1.06)" : "none"
              }
            }),
            h5("div", {
              className: "ti-bg-preview-mask",
              style: { background: dark ? liveMask.dark : liveMask.light }
            }),
            h5(
              "div",
              { className: "ti-bg-stage" },
              h5(
                "div",
                { className: "ti-bg-stage-side", style: { background: sidePreviewBg } },
                h5("span", { className: "ti-mini-bar", style: { width: "72%" } }),
                h5("span", { className: "ti-mini-bar", style: { width: "54%", opacity: 0.65 } }),
                h5("span", { className: "ti-mini-bar", style: { width: "64%", opacity: 0.5 } })
              ),
              h5(
                "div",
                { className: "ti-bg-stage-main", style: { background: mainPreviewBg } },
                h5("div", {
                  className: "ti-bg-stage-card",
                  style: {
                    background: cardPreviewBg,
                    backdropFilter: activeRegionSet.has("cards") && displayCardBlur > 0 ? `blur(${Math.min(12, displayCardBlur)}px)` : void 0
                  }
                }, `${previewTitle} \xB7 ${t(locale, "brandPreviewLabel")}`),
                h5(
                  "div",
                  { className: "ti-bg-stage-badges" },
                  h5("span", { className: "ti-badge" }, `${t(locale, "bgOpacityLabel")} ${displayOpacity}%`),
                  h5("span", { className: "ti-badge" }, `${t(locale, "bgMaskOpacityLabel")} ${displayMaskOpacity}%`)
                )
              )
            )
          ),
          cfg.backgroundMode === "preset" && h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "bgPresetsHeading")),
            h5(
              "div",
              { className: "ti-bg-presets", role: "group", "aria-label": t(locale, "bgPresetsAria") },
              ...BACKGROUND_PRESET_LIST.map((item) => {
                const selected = bgPreset === item.id;
                return h5(
                  "button",
                  {
                    key: item.id,
                    type: "button",
                    className: "ti-bg-card",
                    disabled,
                    "aria-pressed": selected,
                    onClick: () => mutate([
                      { op: "set", path: ["backgroundMode"], value: "preset" },
                      { op: "set", path: ["backgroundPreset"], value: item.id }
                    ], t(locale, "bgModeSaved"))
                  },
                  h5(
                    "span",
                    { className: "ti-bg-swatch", style: { backgroundImage: dark ? item.dark : item.light } },
                    h5(
                      "span",
                      { className: "ti-mini-side" },
                      h5("span", { className: "ti-mini-bar", style: { width: "80%" } }),
                      h5("span", { className: "ti-mini-bar", style: { width: "60%", opacity: 0.6 } })
                    ),
                    h5(
                      "span",
                      { className: "ti-mini-main" },
                      h5("span", { className: "ti-mini-bubble" }),
                      h5("span", { className: "ti-mini-bubble-short" })
                    )
                  ),
                  h5(
                    "span",
                    { className: "ti-bg-card-foot" },
                    h5("span", null, isZh ? item.label : item.labelEn),
                    selected ? h5(Icon, { name: "check", size: 13, className: "ti-preset-check" }) : null
                  )
                );
              })
            )
          ),
          cfg.backgroundMode === "image" && h5(
            "div",
            { className: "ti-field" },
            h5("input", {
              ref: fileInputRef,
              type: "file",
              accept: "image/png,image/jpeg,image/webp,image/gif,image/avif",
              style: { display: "none" },
              onChange: (event) => handleUploadFile(event.target.files?.[0])
            }),
            h5(
              "div",
              {
                className: "ti-dropzone",
                "data-drag": dragOver ? "true" : void 0,
                onDragOver: (event) => {
                  event.preventDefault();
                  setDragOver(true);
                },
                onDragLeave: () => setDragOver(false),
                onDrop: (event) => {
                  event.preventDefault();
                  setDragOver(false);
                  handleUploadFile(event.dataTransfer?.files?.[0]);
                }
              },
              h5(Icon, { name: "upload", size: 22 }),
              h5("strong", null, uploading ? t(locale, "bgUploading") : t(locale, "bgUploadTitle")),
              h5("p", { className: "ti-note" }, t(locale, "bgUploadHint")),
              h5("button", {
                type: "button",
                className: "ti-btn ti-primary",
                disabled,
                onClick: () => fileInputRef.current?.click?.()
              }, h5(Icon, { name: "upload", size: 14 }), t(locale, "bgUploadButton"))
            ),
            cfg.backgroundImage && h5(
              "div",
              { className: "ti-bg-thumb-row" },
              h5("img", { className: "ti-bg-thumb", src: cfg.backgroundImage, alt: "" }),
              h5("button", {
                type: "button",
                className: "ti-btn",
                disabled,
                onClick: removeUploadedImage
              }, h5(Icon, { name: "trash", size: 14 }), t(locale, "bgClearImage"))
            )
          ),
          cfg.backgroundMode === "url" && h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "bgUrlLabel")),
            h5(
              "div",
              { className: "ti-inline" },
              h5("input", {
                type: "url",
                className: "ti-title-input",
                "aria-label": t(locale, "bgUrlAria"),
                placeholder: t(locale, "bgUrlPlaceholder"),
                disabled,
                value: draftBgUrl,
                onChange: (event) => {
                  setBgUrlDraft(event.target.value);
                  setNotice(null);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    applyBgUrl();
                  }
                }
              }),
              h5("button", {
                type: "button",
                className: "ti-btn ti-primary",
                disabled,
                onClick: applyBgUrl
              }, h5(Icon, { name: "link", size: 14 }), t(locale, "bgApplyUrl"))
            )
          )
        ),
        cfg.backgroundMode !== "none" && h5(
          "section",
          { className: "ti-section" },
          h5(
            "div",
            { className: "ti-section-head" },
            heading("layers", t(locale, "bgRegionsHeading")),
            h5(
              "div",
              { className: "ti-chips" },
              h5("button", {
                type: "button",
                className: "ti-chip",
                disabled,
                "aria-pressed": activeRegions.length === ALL_BACKGROUND_REGIONS.length,
                onClick: () => setRegionsPreset(ALL_BACKGROUND_REGIONS)
              }, t(locale, "bgRegionQuickAll")),
              h5("button", {
                type: "button",
                className: "ti-chip",
                disabled,
                "aria-pressed": activeRegions.length === 1 && activeRegionSet.has("main"),
                onClick: () => setRegionsPreset(["main"])
              }, t(locale, "bgRegionQuickMain")),
              h5("button", {
                type: "button",
                className: "ti-chip",
                disabled,
                "aria-pressed": activeRegions.length === 1 && activeRegionSet.has("sidebar"),
                onClick: () => setRegionsPreset(["sidebar"])
              }, t(locale, "bgRegionQuickSidebar"))
            )
          ),
          h5(
            "div",
            { className: "ti-regions-grid", role: "group", "aria-label": t(locale, "bgRegionsAria") },
            ...regionItems.map((region) => {
              const checked = activeRegionSet.has(region.id);
              return h5(
                "button",
                {
                  key: region.id,
                  type: "button",
                  className: "ti-region-btn",
                  disabled,
                  "aria-pressed": checked,
                  onClick: () => toggleRegion(region.id)
                },
                h5("span", null, region.label),
                checked ? h5(Icon, { name: "check", size: 13, className: "ti-preset-check" }) : null
              );
            })
          ),
          activeRegionSet.has("cards") && h5(
            "div",
            { className: "ti-subcard" },
            h5(
              "div",
              { className: "ti-slider-grid" },
              h5(
                "label",
                { className: "ti-slider-row" },
                h5(
                  "span",
                  { className: "ti-slider-head" },
                  h5("span", null, t(locale, "bgCardOpacityLabel")),
                  h5("span", { className: "ti-slider-val" }, `${displayCardOpacity}%`)
                ),
                h5("input", {
                  type: "range",
                  className: "ti-range",
                  style: { "--ti-pct": rangePct(displayCardOpacity, 40, 100) },
                  min: 40,
                  max: 100,
                  step: 1,
                  disabled,
                  "aria-label": t(locale, "bgCardOpacityLabel"),
                  value: displayCardOpacity,
                  onChange: (event) => setCardOpacityDraft(Number(event.target.value)),
                  onPointerUp: (event) => {
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: "set", path: ["cardOpacity"], value: val }]).then((ok) => {
                      if (ok) setCardOpacityDraft(null);
                    });
                  },
                  onBlur: (event) => {
                    if (cardOpacityDraft === null) return;
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: "set", path: ["cardOpacity"], value: val }]).then((ok) => {
                      if (ok) setCardOpacityDraft(null);
                    });
                  }
                })
              ),
              h5(
                "label",
                { className: "ti-slider-row" },
                h5(
                  "span",
                  { className: "ti-slider-head" },
                  h5("span", null, t(locale, "bgCardBlurLabel")),
                  h5("span", { className: "ti-slider-val" }, `${displayCardBlur}px`)
                ),
                h5("input", {
                  type: "range",
                  className: "ti-range",
                  style: { "--ti-pct": rangePct(displayCardBlur, 0, 24) },
                  min: 0,
                  max: 24,
                  step: 1,
                  disabled,
                  "aria-label": t(locale, "bgCardBlurLabel"),
                  value: displayCardBlur,
                  onChange: (event) => setCardBlurDraft(Number(event.target.value)),
                  onPointerUp: (event) => {
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: "set", path: ["cardBlur"], value: val }]).then((ok) => {
                      if (ok) setCardBlurDraft(null);
                    });
                  },
                  onBlur: (event) => {
                    if (cardBlurDraft === null) return;
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: "set", path: ["cardBlur"], value: val }]).then((ok) => {
                      if (ok) setCardBlurDraft(null);
                    });
                  }
                })
              )
            ),
            note(t(locale, "bgCardHint"))
          )
        ),
        cfg.backgroundMode !== "none" && h5(
          "section",
          { className: "ti-section" },
          heading("droplet", t(locale, "bgMaskHeading")),
          h5(
            "div",
            { className: "ti-inline" },
            h5("span", { className: "ti-field-label" }, t(locale, "bgMaskColorLabel")),
            h5(
              "div",
              { className: "ti-seg", role: "group", "aria-label": t(locale, "bgMaskColorAria") },
              ...maskColorModes.map((mode) => h5("button", {
                key: mode.id,
                type: "button",
                className: "ti-seg-btn",
                disabled,
                "aria-pressed": cfg.backgroundMaskColor === mode.id,
                onClick: () => mutate(
                  [{ op: "set", path: ["backgroundMaskColor"], value: mode.id }],
                  t(locale, "bgModeSaved")
                )
              }, mode.label))
            ),
            h5(
              "label",
              { className: "ti-inline", style: { gap: "6px" } },
              h5("span", { className: "ti-field-label" }, t(locale, "bgMaskCustom")),
              h5("input", {
                type: "color",
                className: "ti-color-pick",
                disabled,
                "aria-label": t(locale, "bgMaskCustomAria"),
                value: customMaskHexValue,
                onChange: (event) => mutate(
                  [{ op: "set", path: ["backgroundMaskColor"], value: event.target.value }],
                  t(locale, "bgModeSaved")
                )
              })
            )
          ),
          h5(
            "label",
            { className: "ti-slider-row" },
            h5(
              "span",
              { className: "ti-slider-head" },
              h5("span", null, t(locale, "bgMaskOpacityLabel")),
              h5("span", { className: "ti-slider-val" }, `${displayMaskOpacity}%`)
            ),
            h5("input", {
              type: "range",
              className: "ti-range",
              style: { "--ti-pct": rangePct(displayMaskOpacity, 0, 95) },
              min: 0,
              max: 95,
              step: 1,
              disabled,
              "aria-label": t(locale, "bgMaskOpacityLabel"),
              value: displayMaskOpacity,
              onChange: (event) => setMaskOpacityDraft(Number(event.target.value)),
              onPointerUp: (event) => {
                const val = Number(event.currentTarget.value);
                mutate([{ op: "set", path: ["backgroundMaskOpacity"], value: val }]).then((ok) => {
                  if (ok) setMaskOpacityDraft(null);
                });
              },
              onBlur: (event) => {
                if (maskOpacityDraft === null) return;
                const val = Number(event.currentTarget.value);
                mutate([{ op: "set", path: ["backgroundMaskOpacity"], value: val }]).then((ok) => {
                  if (ok) setMaskOpacityDraft(null);
                });
              }
            })
          ),
          (cfg.backgroundMode === "image" || cfg.backgroundMode === "url") && h5(
            "div",
            { className: "ti-inline" },
            h5("span", { className: "ti-field-label" }, t(locale, "bgFitLabel")),
            h5(
              "div",
              { className: "ti-seg", role: "group", "aria-label": t(locale, "bgFitLabel") },
              ...bgFits.map((fit) => h5("button", {
                key: fit.id,
                type: "button",
                className: "ti-seg-btn",
                disabled,
                "aria-pressed": cfg.backgroundFit === fit.id,
                onClick: () => mutate(
                  [{ op: "set", path: ["backgroundFit"], value: fit.id }],
                  t(locale, "bgModeSaved")
                )
              }, fit.label))
            )
          ),
          h5(
            "div",
            { className: "ti-slider-grid" },
            h5(
              "label",
              { className: "ti-slider-row" },
              h5(
                "span",
                { className: "ti-slider-head" },
                h5("span", null, t(locale, "bgOpacityLabel")),
                h5("span", { className: "ti-slider-val" }, `${displayOpacity}%`)
              ),
              h5("input", {
                type: "range",
                className: "ti-range",
                style: { "--ti-pct": rangePct(displayOpacity, 10, 100) },
                min: 10,
                max: 100,
                step: 1,
                disabled,
                "aria-label": t(locale, "bgOpacityLabel"),
                value: displayOpacity,
                onChange: (event) => setOpacityDraft(Number(event.target.value)),
                onPointerUp: (event) => {
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: "set", path: ["backgroundOpacity"], value: val }]).then((ok) => {
                    if (ok) setOpacityDraft(null);
                  });
                },
                onBlur: (event) => {
                  if (opacityDraft === null) return;
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: "set", path: ["backgroundOpacity"], value: val }]).then((ok) => {
                    if (ok) setOpacityDraft(null);
                  });
                }
              })
            ),
            h5(
              "label",
              { className: "ti-slider-row" },
              h5(
                "span",
                { className: "ti-slider-head" },
                h5("span", null, t(locale, "bgBlurLabel")),
                h5("span", { className: "ti-slider-val" }, `${displayBlur}px`)
              ),
              h5("input", {
                type: "range",
                className: "ti-range",
                style: { "--ti-pct": rangePct(displayBlur, 0, 24) },
                min: 0,
                max: 24,
                step: 1,
                disabled,
                "aria-label": t(locale, "bgBlurLabel"),
                value: displayBlur,
                onChange: (event) => setBlurDraft(Number(event.target.value)),
                onPointerUp: (event) => {
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: "set", path: ["backgroundBlur"], value: val }]).then((ok) => {
                    if (ok) setBlurDraft(null);
                  });
                },
                onBlur: (event) => {
                  if (blurDraft === null) return;
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: "set", path: ["backgroundBlur"], value: val }]).then((ok) => {
                    if (ok) setBlurDraft(null);
                  });
                }
              })
            )
          ),
          note(t(locale, "bgNote"))
        )
      );
    };
    const renderPickerTab = () => {
      const mockCardStyle = cfg.pickerSurface === "frosted" ? {
        background: dark ? "rgba(34,36,42,.88)" : "rgba(255,255,255,.90)",
        backdropFilter: "blur(16px) saturate(150%)",
        WebkitBackdropFilter: "blur(16px) saturate(150%)"
      } : {
        background: dark ? "#262628" : "#ffffff"
      };
      const pickerSurfaces = [
        { id: "solid", label: t(locale, "pickerSurfaceSolid") },
        { id: "frosted", label: t(locale, "pickerSurfaceFrosted") }
      ];
      return h5(
        "div",
        { className: "ti-panel", role: "tabpanel" },
        h5(
          "section",
          { className: "ti-section" },
          heading("sliders", t(locale, "pickerHeading")),
          h5(
            "div",
            { className: "ti-switch-row" },
            h5(
              "div",
              { className: "ti-switch-copy" },
              h5("span", { className: "ti-switch-title" }, t(locale, "pickerToggleLabel")),
              h5("span", { className: "ti-switch-desc" }, t(locale, "pickerToggleDesc"))
            ),
            h5("button", {
              type: "button",
              role: "switch",
              className: "ti-switch",
              "aria-label": t(locale, "pickerToggleAria"),
              "aria-checked": cfg.enhancedModelPicker,
              disabled,
              onClick: () => {
                const next = !cfg.enhancedModelPicker;
                return mutate(
                  [{ op: "set", path: ["enhancedModelPicker"], value: next }],
                  t(locale, next ? "pickerEnabled" : "pickerDisabled")
                );
              }
            }, h5("span", { className: "ti-switch-knob" }))
          ),
          cfg.enhancedModelPicker && h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "pickerPreviewLabel")),
            h5(
              "div",
              { className: "ti-picker-mockup" },
              h5(
                "div",
                { className: "ti-picker-mock-grid" },
                h5(
                  "div",
                  { className: "ti-picker-mock-card", style: mockCardStyle },
                  cfg.pickerShowVendorPills && h5(
                    "div",
                    { className: "ti-chips" },
                    h5("span", { className: "ti-badge ti-badge-accent" }, t(locale, "allVendors")),
                    h5("span", { className: "ti-badge" }, h5(BrandIcon, { brand: "claude", size: 11 }), "Claude"),
                    h5("span", { className: "ti-badge" }, h5(BrandIcon, { brand: "gemini", size: 11 }), "Gemini")
                  ),
                  h5(
                    "div",
                    { className: "ti-picker-mock-row ti-picker-mock-row-active" },
                    h5(
                      "div",
                      { style: { display: "flex", alignItems: "center", gap: "7px", minWidth: 0 } },
                      h5(BrandIcon, { brand: "claude", size: 16 }),
                      h5(
                        "div",
                        { style: { display: "grid" } },
                        h5("span", { style: { fontWeight: 500 } }, "Claude Sonnet 4.5"),
                        cfg.pickerShowDescriptions && h5("span", { className: "ti-picker-mock-sub" }, "200K \xB7 Balanced coding & reasoning")
                      )
                    ),
                    h5(Icon, { name: "check", size: 13, className: "ti-preset-check" })
                  ),
                  h5(
                    "div",
                    { className: "ti-picker-mock-row" },
                    h5(
                      "div",
                      { style: { display: "flex", alignItems: "center", gap: "7px", minWidth: 0 } },
                      h5(BrandIcon, { brand: "gemini", size: 16 }),
                      h5(
                        "div",
                        { style: { display: "grid" } },
                        h5("span", { style: { fontWeight: 500 } }, "Gemini 4 Neon"),
                        cfg.pickerShowDescriptions && h5("span", { className: "ti-picker-mock-sub" }, "Fast multimodal & tool use")
                      )
                    )
                  )
                ),
                h5(
                  "div",
                  { className: "ti-picker-mock-card", style: mockCardStyle },
                  h5(
                    "div",
                    { style: { display: "flex", justifyContent: "space-between", fontSize: "12px" } },
                    h5("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, t(locale, "effortLabel")),
                    h5("span", { style: { fontWeight: 600, color: effectiveAccentHex } }, isZh ? "\u9AD8" : "High")
                  ),
                  h5(
                    "div",
                    { style: { height: "18px", borderRadius: "6px", background: "var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08))", position: "relative", overflow: "hidden" } },
                    h5("div", { style: { width: "68%", height: "100%", background: `color-mix(in srgb,${effectiveAccentHex} 28%,transparent)` } })
                  ),
                  h5(
                    "div",
                    { style: { display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "var(--dsw-alias-label-tertiary)" } },
                    h5("span", null, isZh ? "\u4F4E" : "Low"),
                    h5("span", null, isZh ? "\u4E2D" : "Med"),
                    h5("span", { style: { fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, isZh ? "\u9AD8" : "High"),
                    h5("span", null, isZh ? "\u6781\u9AD8" : "Max")
                  )
                )
              )
            )
          ),
          note(t(locale, "pickerNote"))
        ),
        cfg.enhancedModelPicker && h5(
          "section",
          { className: "ti-section" },
          heading("eye", t(locale, "pickerAppearanceHeading")),
          h5(
            "div",
            { className: "ti-field" },
            h5("span", { className: "ti-field-label" }, t(locale, "pickerSurfaceLabel")),
            h5(
              "div",
              { className: "ti-seg", role: "group", "aria-label": t(locale, "pickerSurfaceAria") },
              ...pickerSurfaces.map((opt) => h5("button", {
                key: opt.id,
                type: "button",
                className: "ti-seg-btn",
                disabled,
                "aria-pressed": cfg.pickerSurface === opt.id,
                onClick: () => mutate(
                  [{ op: "set", path: ["pickerSurface"], value: opt.id }],
                  t(locale, "pickerSurfaceSaved")
                )
              }, opt.label))
            )
          ),
          h5(
            "div",
            { className: "ti-switch-row" },
            h5(
              "div",
              { className: "ti-switch-copy" },
              h5("span", { className: "ti-switch-title" }, t(locale, "pickerVendorPillsLabel")),
              h5("span", { className: "ti-switch-desc" }, t(locale, "pickerVendorPillsDesc"))
            ),
            h5("button", {
              type: "button",
              role: "switch",
              className: "ti-switch",
              "aria-label": t(locale, "pickerVendorPillsLabel"),
              "aria-checked": cfg.pickerShowVendorPills,
              disabled,
              onClick: () => mutate(
                [{ op: "set", path: ["pickerShowVendorPills"], value: !cfg.pickerShowVendorPills }],
                t(locale, "pickerSurfaceSaved")
              )
            }, h5("span", { className: "ti-switch-knob" }))
          ),
          h5(
            "div",
            { className: "ti-switch-row" },
            h5(
              "div",
              { className: "ti-switch-copy" },
              h5("span", { className: "ti-switch-title" }, t(locale, "pickerDescriptionsLabel")),
              h5("span", { className: "ti-switch-desc" }, t(locale, "pickerDescriptionsDesc"))
            ),
            h5("button", {
              type: "button",
              role: "switch",
              className: "ti-switch",
              "aria-label": t(locale, "pickerDescriptionsLabel"),
              "aria-checked": cfg.pickerShowDescriptions,
              disabled,
              onClick: () => mutate(
                [{ op: "set", path: ["pickerShowDescriptions"], value: !cfg.pickerShowDescriptions }],
                t(locale, "pickerSurfaceSaved")
              )
            }, h5("span", { className: "ti-switch-knob" }))
          )
        ),
        h5(
          "section",
          { className: "ti-section" },
          heading("sparkles", t(locale, "pickerShortcutsHeading")),
          h5(
            "div",
            { className: "ti-kbd-grid" },
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, "\u2191\u2193"), h5("kbd", { className: "ti-kbd" }, "Enter"), h5("kbd", { className: "ti-kbd" }, "Esc"), h5("span", null, t(locale, "pickerFeature2"))),
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, "Filter"), h5("span", null, t(locale, "pickerFeature1"))),
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, "Sync"), h5("span", null, t(locale, "pickerFeature3")))
          )
        ),
        h5(
          "section",
          { className: "ti-section" },
          heading("edit", t(locale, "msgActionsHeading")),
          h5(
            "div",
            { className: "ti-switch-row" },
            h5(
              "div",
              { className: "ti-switch-copy" },
              h5("span", { className: "ti-switch-title" }, t(locale, "msgActionsToggleLabel")),
              h5("span", { className: "ti-switch-desc" }, t(locale, "msgActionsToggleDesc"))
            ),
            h5("button", {
              type: "button",
              role: "switch",
              className: "ti-switch",
              "aria-label": t(locale, "msgActionsToggleAria"),
              "aria-checked": cfg.messageActions,
              disabled,
              onClick: () => {
                const next = !cfg.messageActions;
                return mutate(
                  [{ op: "set", path: ["messageActions"], value: next }],
                  t(locale, next ? "msgActionsEnabled" : "msgActionsDisabled")
                );
              }
            }, h5("span", { className: "ti-switch-knob" }))
          ),
          h5(
            "div",
            { className: "ti-kbd-grid" },
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, "Enter"), h5("kbd", { className: "ti-kbd" }, "Shift+Enter"), h5("kbd", { className: "ti-kbd" }, "Esc"), h5("span", null, t(locale, "msgActionFeatureEdit"))),
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, t(locale, "msgActionRetract")), h5("span", null, t(locale, "msgActionFeatureRetract"))),
            h5("div", { className: "ti-kbd-row" }, h5("kbd", { className: "ti-kbd" }, t(locale, "msgActionRerun")), h5("kbd", { className: "ti-kbd" }, t(locale, "msgActionDelete")), h5("span", null, t(locale, "msgActionFeatureTurn")))
          ),
          note(t(locale, "msgActionsNote"))
        )
      );
    };
    return h5(
      "div",
      { className: "ti-settings" },
      h5(
        "header",
        { className: "ti-settings-head" },
        h5(
          "div",
          { className: "ti-settings-title-wrap" },
          h5("h2", null, t(locale, "sectionTitle")),
          h5("p", { className: "ti-note" }, t(locale, "settingsSubtitle")),
          h5(
            "div",
            { className: "ti-settings-badges" },
            h5("span", { className: "ti-badge" }, h5(BrandIcon, { brand: presetMeta.iconBrand, size: 12 }), previewTitle),
            h5("span", { className: "ti-badge" }, h5(Icon, { name: "type", size: 11 }), cfg.customFontFamily || getFontLabel(fontMeta, locale)),
            h5("span", { className: "ti-badge" }, h5(Icon, { name: "image", size: 11 }), cfg.backgroundMode === "none" ? t(locale, "statusBgOff") : t(locale, "statusBgOn"))
          )
        ),
        confirmResetAll ? h5(
          "div",
          { className: "ti-inline" },
          h5("button", {
            type: "button",
            className: "ti-btn ti-danger",
            disabled,
            onClick: resetAll
          }, h5(Icon, { name: "warning", size: 13 }), t(locale, "resetAllConfirm")),
          h5("button", {
            type: "button",
            className: "ti-btn",
            disabled,
            onClick: () => setConfirmResetAll(false)
          }, t(locale, "cancel"))
        ) : h5("button", {
          type: "button",
          className: "ti-btn",
          disabled,
          onClick: () => setConfirmResetAll(true)
        }, h5(Icon, { name: "refresh", size: 13 }), t(locale, "resetAll"))
      ),
      h5(
        "nav",
        { className: "ti-tabs", role: "tablist", "aria-label": t(locale, "tabsAria") },
        ...tabs.map((tab) => h5("button", {
          key: tab.id,
          type: "button",
          role: "tab",
          className: "ti-tab",
          "aria-selected": activeTab === tab.id,
          onClick: () => {
            setActiveTab(tab.id);
            setConfirmResetAll(false);
          }
        }, h5(Icon, { name: tab.icon, size: 14 }), tab.label))
      ),
      notice ? h5(
        "div",
        { className: notice.error ? "ti-notice ti-notice-err" : "ti-notice", role: "status" },
        h5(
          "span",
          { className: "ti-notice-main" },
          h5(Icon, { name: notice.error ? "warning" : "check", size: 14 }),
          h5("span", null, notice.text)
        ),
        h5("button", {
          type: "button",
          className: "ti-notice-close",
          "aria-label": t(locale, "dismiss"),
          onClick: () => setNotice(null)
        }, h5(Icon, { name: "x", size: 12 }))
      ) : null,
      activeTab === "brand" && renderBrandTab(),
      activeTab === "font" && renderFontTab(),
      activeTab === "background" && renderBackgroundTab(),
      activeTab === "picker" && renderPickerTab()
    );
  }
  ctx.inject(["configForms", "slots"], (child) => {
    const forms = readService(child, "configForms");
    const slots = readService(child, "slots");
    if (!forms || !slots) return;
    child.effect?.(() => forms.whileServed(["theme-integration"], () => {
      const scope = forms.get("theme-integration");
      const bundle = slots.inject("plugins.bundle.config", () => slots.register({
        name: "plugins.bundle.config",
        key: "dsh-theme-integration"
      }, (props) => h5(Panel, { ...props, scope, ctx: child })));
      let section;
      let icon;
      try {
        section = slots.inject("settings.section", () => slots.register({
          name: "settings.section",
          id: sectionId,
          order: 25,
          label: () => t(resolveUiLocale(child), "sectionTitle")
        }, (props) => h5(Panel, { ...props, scope, view: "editor", ctx: child })));
        icon = slots.inject("settings.section.icon", () => slots.register({
          name: "settings.section.icon",
          id: sectionId
        }, ({ size }) => h5(Icon, { name: "palette", size })));
      } catch (error) {
        section?.();
        bundle();
        throw error;
      }
      return () => {
        icon?.();
        section?.();
        bundle?.();
      };
    }));
  });
}

// client/index.js
var inject = ["slots"];
function apply(ctx) {
  mountSettings(ctx);
  mountBrandIdentity(ctx);
  mountBackground(ctx);
  mountModelPicker(ctx);
  mountMessageActions(ctx);
}

return module.exports;}});
