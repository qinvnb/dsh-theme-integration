import React from 'react';
import { isSafeBackgroundUrl, resolveBackgroundSpec, resolveMaskColors } from './background.js';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import { resolveUiLocale, t, useUiLocale } from './i18n.js';
import {
  BACKGROUND_PRESET_LIST,
  BACKGROUND_PRESET_META,
  BRAND_PRESET_LIST,
  BRAND_PRESET_META,
  CODE_FONT_STYLE_LIST,
  FONT_STYLE_LIST,
  FONT_STYLE_META,
  QUICK_SYSTEM_FONTS,
  resolveFontProfile,
  resolveHeroGreeting,
} from './model-brands.js';
import {
  ALL_BACKGROUND_REGIONS,
  DEFAULT_THEME_CONFIG,
  normalizeThemeConfig,
  parseBackgroundRegions,
  readService,
  serializeBackgroundRegions,
} from './service-utils.js';
import { useManagedStyle } from './style-manager.js';

const h = React.createElement;

const sheet = `
.ti-settings{display:grid;gap:14px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.ti-settings *{box-sizing:border-box}
.ti-settings h2,.ti-settings h3,.ti-settings p{margin:0}
.ti-settings-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ti-settings-title-wrap{display:grid;gap:4px;min-width:0}
.ti-settings h2{font-size:17px;line-height:24px;font-weight:600;letter-spacing:-.01em}
.ti-settings-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:2px}
.ti-badge{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;font-weight:500}
.ti-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding:4px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
@media(max-width:620px){.ti-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-tab{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 10px;border:0;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,color 120ms ease,box-shadow 120ms ease}
.ti-tab:hover{color:var(--dsw-alias-label-primary)}
.ti-tab[aria-selected=true]{background:var(--dsw-alias-bg-layer-1,#ffffff);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(15,23,42,.08),0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 32%,transparent)}
body[data-ds-dark-theme] .ti-tab[aria-selected=true],[data-ds-dark-theme] .ti-tab[aria-selected=true]{background:var(--dsw-alias-bg-layer-2,#262628);box-shadow:0 1px 4px rgba(0,0,0,.35),0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 40%,transparent)}
.ti-tab svg{flex:none}
.ti-panel{display:grid;gap:14px}
.ti-section{display:grid;gap:12px;padding:16px;border:1px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l3));border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1))}
.ti-section h3{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-section h3 svg{color:var(--ti-accent,var(--dsw-alias-state-business-primary));flex:none}
.ti-preview-card{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;border:1px dashed var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.03))}
.ti-preview-brand{display:flex;align-items:center;gap:9px;min-width:0}
.ti-preview-title{font-size:17px;line-height:22px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-preview-greeting{font-size:12.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.ti-presets,.ti-fonts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ti-bg-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media(max-width:620px){.ti-presets,.ti-fonts,.ti-bg-presets{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-preset,.ti-font-btn{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,transform 100ms ease}
.ti-preset:hover:enabled,.ti-font-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.ti-preset[aria-pressed=true],.ti-font-btn[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 8%,var(--dsw-alias-bg-layer-1,transparent))}
.ti-preset:focus-visible,.ti-font-btn:focus-visible,.ti-tab:focus-visible,.ti-seg-btn:focus-visible,.ti-bg-card:focus-visible,.ti-settings input:focus-visible,.ti-settings button:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary));outline-offset:2px}
.ti-preset-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-font-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ti-font-sample{font-size:13.5px;line-height:18px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-font-label{font-size:11px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.ti-preset-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-field{display:grid;gap:6px}
.ti-field-label{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary)}
.ti-inline{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ti-title-input{flex:1;min-width:180px;height:34px;padding:0 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,7px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit}
.ti-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,7px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,filter 120ms ease}
.ti-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.ti-btn:disabled,.ti-preset:disabled,.ti-font-btn:disabled,.ti-seg-btn:disabled,.ti-bg-card:disabled{opacity:.5;cursor:default}
.ti-primary{background:var(--ti-accent,var(--dsw-alias-state-business-primary));border-color:transparent;color:#fff}
.ti-primary:hover:enabled{filter:brightness(.94);background:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-seg{display:inline-flex;flex-wrap:wrap;gap:4px;padding:3px;border:1px solid var(--dsw-alias-border-l3);border-radius:9px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.ti-seg-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:30px;padding:4px 12px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,color 120ms ease}
.ti-seg-btn[aria-pressed=true]{background:var(--dsw-alias-bg-layer-1,#ffffff);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(15,23,42,.1)}
body[data-ds-dark-theme] .ti-seg-btn[aria-pressed=true],[data-ds-dark-theme] .ti-seg-btn[aria-pressed=true]{background:var(--dsw-alias-bg-layer-2,#262628)}
.ti-bg-card{display:flex;flex-direction:column;gap:6px;padding:6px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;cursor:pointer;text-align:left;transition:border-color 120ms ease,transform 100ms ease}
.ti-bg-card[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));box-shadow:0 0 0 1px var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-bg-swatch{width:100%;height:56px;border-radius:6px;border:1px solid rgba(128,128,128,.18)}
.ti-bg-card-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 2px;font-size:12px;font-weight:500}
.ti-dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:18px 14px;border:1.5px dashed var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.02));text-align:center;transition:border-color 120ms ease,background-color 120ms ease}
.ti-dropzone[data-drag=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 8%,transparent)}
.ti-bg-thumb-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-layer-1,transparent)}
.ti-bg-thumb{width:96px;height:56px;border-radius:6px;object-fit:cover;border:1px solid rgba(128,128,128,.2);flex:none}
.ti-slider-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media(max-width:620px){.ti-slider-grid{grid-template-columns:1fr}}
.ti-slider-row{display:grid;gap:6px}
.ti-slider-head{display:flex;align-items:center;justify-content:space-between;font-size:12px}
.ti-slider-val{font-variant-numeric:tabular-nums;font-weight:600;color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-range{width:100%;accent-color:var(--ti-accent,var(--dsw-alias-state-business-primary));cursor:pointer}
.ti-chips{display:flex;flex-wrap:wrap;gap:6px}
.ti-chip{display:inline-flex;align-items:center;gap:5px;min-height:28px;padding:3px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:999px;background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease}
.ti-chip:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.ti-chip[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 10%,var(--dsw-alias-bg-layer-1,transparent));color:var(--dsw-alias-label-primary)}
.ti-regions-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media(max-width:620px){.ti-regions-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-region-btn{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease}
.ti-region-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.ti-region-btn[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe)) 10%,var(--dsw-alias-bg-layer-1,transparent));color:var(--dsw-alias-label-primary)}
.ti-color-pick{width:32px;height:30px;padding:2px;border:1px solid var(--dsw-alias-border-l3);border-radius:6px;background:transparent;cursor:pointer}
.ti-subcard{display:grid;gap:10px;padding:12px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.02))}
.ti-font-preview{display:grid;gap:6px;padding:12px 14px;border:1px dashed var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.03))}
.ti-font-preview-head{font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-font-preview-body{color:var(--dsw-alias-label-secondary)}
.ti-font-preview-code{display:inline-block;width:fit-content;max-width:100%;padding:3px 8px;border-radius:6px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary);font-size:12px;overflow-x:auto}
.ti-bg-preview{position:relative;height:96px;border-radius:10px;overflow:hidden;border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1,#f8fafc)}
.ti-bg-preview-img{position:absolute;inset:0;background-position:center;pointer-events:none}
.ti-bg-preview-mask{position:absolute;inset:0;pointer-events:none}
.ti-bg-preview-label{position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;height:100%;padding:10px 12px;font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary)}
.ti-switch-row{display:flex;align-items:center;justify-content:space-between;gap:14px}
.ti-switch-copy{display:grid;gap:2px;min-width:0}
.ti-switch-title{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-switch-desc{font-size:12px;color:var(--dsw-alias-label-secondary)}
.ti-switch{position:relative;flex:none;width:42px;height:24px;padding:0;border:0;border-radius:999px;background:var(--dsw-alias-border-l3,#9ca3af);cursor:pointer;transition:background-color 140ms ease}
.ti-switch[aria-checked=true]{background:var(--ti-accent,var(--dsw-alias-state-business-primary,#4d6bfe))}
.ti-switch:disabled{opacity:.5;cursor:default}
.ti-switch-knob{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#ffffff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform 140ms ease}
.ti-switch[aria-checked=true] .ti-switch-knob{transform:translateX(18px)}
.ti-feature-list{display:grid;gap:6px;margin:0;padding-left:18px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.ti-note{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.ti-note svg{flex:none;margin-top:2px}
.ti-notice{padding:10px 12px;border-radius:var(--dsw-radius-md,8px);border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
`;

const heading = (name, label) => h('h3', null, h(Icon, { name, size: 15 }), label);
const note = text => h('p', { className: 'ti-note' }, h(Icon, { name: 'info', size: 14 }), text);

const FONT_I18N_KEYS = Object.freeze({
  auto: { label: 'fontAutoLabel', desc: 'fontAutoDesc' },
  geist: { label: 'fontGeistLabel', desc: 'fontGeistDesc' },
  jakarta: { label: 'fontJakartaLabel', desc: 'fontJakartaDesc' },
  outfit: { label: 'fontOutfitLabel', desc: 'fontOutfitDesc' },
  editorial: { label: 'fontEditorialLabel', desc: 'fontEditorialDesc' },
  claude: { label: 'fontClaudeLabel', desc: 'fontClaudeDesc' },
  kaiti: { label: 'fontKaitiLabel', desc: 'fontKaitiDesc' },
  inter: { label: 'fontInterLabel', desc: 'fontInterDesc' },
  mono: { label: 'fontMonoLabel', desc: 'fontMonoDesc' },
  default: { label: 'fontDefaultLabel', desc: 'fontDefaultDesc' },
});

function getPresetLabel(preset, locale) {
  if (preset.id === 'deepseek') return t(locale, 'presetDeepSeekLabel');
  return preset.label;
}

function getFontLabel(item, locale) {
  const keys = FONT_I18N_KEYS[item.id];
  return keys ? t(locale, keys.label) : item.label;
}

function isDarkThemeActive() {
  if (typeof document === 'undefined') return false;
  return Boolean(
    document.body?.hasAttribute?.('data-ds-dark-theme') ||
    document.documentElement?.hasAttribute?.('data-ds-dark-theme'),
  );
}

export function mountSettings(ctx) {
  const sectionId = 'theme-integration';

  function Panel({ scope, view, ctx: panelCtx }) {
    useManagedStyle('settings', sheet);
    const locale = useUiLocale(panelCtx);
    const isZh = locale !== 'en';
    const snapshot = React.useSyncExternalStore(
      fn => scope.subscribe(fn),
      () => scope.getSnapshot(),
      () => scope.getSnapshot(),
    );
    const fileInputRef = React.useRef(null);
    const fontFileInputRef = React.useRef(null);
    const [activeTab, setActiveTab] = React.useState('brand');
    const [titleDraft, setTitleDraft] = React.useState(null);
    const [greetingDraft, setGreetingDraft] = React.useState(null);
    const [fontDraft, setFontDraft] = React.useState(null);
    const [bgUrlDraft, setBgUrlDraft] = React.useState(null);
    const [opacityDraft, setOpacityDraft] = React.useState(null);
    const [blurDraft, setBlurDraft] = React.useState(null);
    const [maskOpacityDraft, setMaskOpacityDraft] = React.useState(null);
    const [fontSizeDraft, setFontSizeDraft] = React.useState(null);
    const [lineHeightDraft, setLineHeightDraft] = React.useState(null);
    const [dragOver, setDragOver] = React.useState(false);
    const [uploading, setUploading] = React.useState(false);
    const [fontUploading, setFontUploading] = React.useState(false);
    const [notice, setNotice] = React.useState(null);
    const [busy, setBusy] = React.useState(false);

    if (view === 'summary') return t(locale, 'sectionTitle');

    const dark = isDarkThemeActive();
    const cfg = normalizeThemeConfig(snapshot.value);
    const brandPreset = BRAND_PRESET_META[cfg.brandPreset] ? cfg.brandPreset : 'deepseek';
    const fontStyle = FONT_STYLE_META[cfg.fontStyle] ? cfg.fontStyle : 'auto';
    const bgPreset = BACKGROUND_PRESET_META[cfg.backgroundPreset] ? cfg.backgroundPreset : 'aurora';
    const disabled = busy || uploading || fontUploading || snapshot.status !== 'ready' || !snapshot.writable;
    const draftTitle = titleDraft ?? cfg.customTitle;
    const draftGreeting = greetingDraft ?? cfg.customGreeting;
    const draftFont = fontDraft ?? cfg.customFontFamily;
    const draftBgUrl = bgUrlDraft ?? cfg.backgroundUrl;
    const displayOpacity = opacityDraft ?? cfg.backgroundOpacity;
    const displayBlur = blurDraft ?? cfg.backgroundBlur;
    const displayMaskOpacity = maskOpacityDraft ?? cfg.backgroundMaskOpacity;
    const displayFontSize = fontSizeDraft ?? cfg.fontSize;
    const displayLineHeight = lineHeightDraft ?? cfg.fontLineHeight;
    const activeRegions = parseBackgroundRegions(cfg.backgroundRegions);
    const activeRegionSet = new Set(activeRegions);
    const isCustomMaskHex = /^#[0-9a-f]{6}$/i.test(cfg.backgroundMaskColor);
    const customMaskHexValue = isCustomMaskHex ? cfg.backgroundMaskColor : (dark ? '#0a0c10' : '#ffffff');

    const presetMeta = BRAND_PRESET_META[brandPreset];
    const fontMeta = FONT_STYLE_META[fontStyle];
    const activeFontProfile = resolveFontProfile(cfg, brandPreset);
    const presetGreeting =
      resolveHeroGreeting({ preset: presetMeta, customGreeting: '' }, { isZh }) ??
      t(locale, 'defaultGreetingFallback');
    const previewTitle = draftTitle.trim() || presetMeta.title;
    const previewGreeting = draftGreeting.trim() || presetGreeting;

    async function mutate(operations, successNotice) {
      if (disabled) return false;
      setBusy(true);
      setNotice(null);
      try {
        const ok = await scope.mutate(operations, snapshot.revision);
        if (!ok) throw new Error('mutate failed');
        if (successNotice) setNotice({ text: successNotice, error: false });
        return true;
      } catch {
        setNotice({ text: t(locale, 'saveFailed'), error: true });
        return false;
      } finally {
        setBusy(false);
      }
    }

    const applyTitle = async () => {
      const next = draftTitle.trim();
      const ok = await mutate(
        [{ op: 'set', path: ['customTitle'], value: next }],
        next ? t(locale, 'titleSaved', { value: next }) : t(locale, 'titleCleared'),
      );
      if (ok) setTitleDraft(null);
      return ok;
    };

    const applyGreeting = async () => {
      const next = draftGreeting.trim();
      const ok = await mutate(
        [{ op: 'set', path: ['customGreeting'], value: next }],
        next ? t(locale, 'greetingSaved', { value: next }) : t(locale, 'greetingCleared'),
      );
      if (ok) setGreetingDraft(null);
      return ok;
    };

    const applyCustomFont = async () => {
      const next = draftFont.trim();
      const ok = await mutate(
        [{ op: 'set', path: ['customFontFamily'], value: next }],
        next ? t(locale, 'fontCustomSaved', { value: next }) : t(locale, 'fontCustomCleared'),
      );
      if (ok) setFontDraft(null);
      return ok;
    };

    const applyBgUrl = async () => {
      const next = draftBgUrl.trim();
      if (!next || !isSafeBackgroundUrl(next) || !/^https?:\/\//i.test(next)) {
        setNotice({ text: t(locale, 'bgUrlInvalid'), error: true });
        return false;
      }
      const ok = await mutate([
        { op: 'set', path: ['backgroundUrl'], value: next },
        { op: 'set', path: ['backgroundMode'], value: 'url' },
      ], t(locale, 'bgUrlSaved'));
      if (ok) setBgUrlDraft(null);
      return ok;
    };

    const handleUploadFile = async file => {
      if (!file || disabled) return;
      setUploading(true);
      setNotice(null);
      try {
        const res = await fetch('/dsh-theme-integration/bg/upload', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': file.type || 'application/octet-stream' },
          body: file,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.url) {
          throw new Error(data?.error || `HTTP ${res.status}`);
        }
        const prevImage = cfg.backgroundImage;
        const ok = await scope.mutate([
          { op: 'set', path: ['backgroundImage'], value: data.url },
          { op: 'set', path: ['backgroundMode'], value: 'image' },
          ...(Number(snapshot.value?.backgroundOpacity) <= 0 ? [{ op: 'set', path: ['backgroundOpacity'], value: DEFAULT_THEME_CONFIG.backgroundOpacity }] : []),
        ], snapshot.revision);
        if (!ok) throw new Error('mutate failed');
        if (prevImage && prevImage !== data.url && prevImage.startsWith('/dsh-theme-integration/bg/file/')) {
          fetch(prevImage, { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
        }
        setNotice({ text: t(locale, 'bgUploadDone'), error: false });
      } catch (error) {
        setNotice({ text: t(locale, 'bgUploadFailed', { reason: error?.message || 'unknown' }), error: true });
      } finally {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };

    const removeUploadedImage = async () => {
      const prevImage = cfg.backgroundImage;
      const ok = await mutate([
        { op: 'set', path: ['backgroundImage'], value: '' },
        { op: 'set', path: ['backgroundMode'], value: 'none' },
      ], t(locale, 'bgModeSaved'));
      if (ok && prevImage && prevImage.startsWith('/dsh-theme-integration/bg/file/')) {
        fetch(prevImage, { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
      }
    };

    const handleUploadFontFile = async file => {
      if (!file || disabled) return;
      setFontUploading(true);
      setNotice(null);
      try {
        const res = await fetch('/dsh-theme-integration/fonts/upload', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': file.type || 'application/octet-stream' },
          body: file,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.url) {
          throw new Error(data?.error || `HTTP ${res.status}`);
        }
        const prevFontFile = cfg.customFontFile;
        const ok = await scope.mutate([
          { op: 'set', path: ['customFontFile'], value: data.url },
        ], snapshot.revision);
        if (!ok) throw new Error('mutate failed');
        if (prevFontFile && prevFontFile !== data.url && prevFontFile.startsWith('/dsh-theme-integration/fonts/custom/')) {
          fetch(prevFontFile, { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
        }
        setNotice({ text: t(locale, 'fontUploadDone'), error: false });
      } catch (error) {
        setNotice({ text: t(locale, 'fontUploadFailed', { reason: error?.message || 'unknown' }), error: true });
      } finally {
        setFontUploading(false);
        if (fontFileInputRef.current) fontFileInputRef.current.value = '';
      }
    };

    const removeUploadedFontFile = async () => {
      const prevFontFile = cfg.customFontFile;
      const ok = await mutate(
        [{ op: 'set', path: ['customFontFile'], value: '' }],
        t(locale, 'fontCustomCleared'),
      );
      if (ok && prevFontFile && prevFontFile.startsWith('/dsh-theme-integration/fonts/custom/')) {
        fetch(prevFontFile, { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
      }
    };

    const resetAll = async () => {
      const ok = await mutate(
        Object.entries(DEFAULT_THEME_CONFIG).map(([key, value]) => ({ op: 'set', path: [key], value })),
        t(locale, 'resetAllDone'),
      );
      if (ok) {
        setTitleDraft(null);
        setGreetingDraft(null);
        setFontDraft(null);
        setBgUrlDraft(null);
        setOpacityDraft(null);
        setBlurDraft(null);
        setMaskOpacityDraft(null);
        setFontSizeDraft(null);
        setLineHeightDraft(null);
      }
    };

    const toggleRegion = regionId => {
      const next = new Set(activeRegions);
      if (next.has(regionId)) next.delete(regionId);
      else next.add(regionId);
      const serialized = serializeBackgroundRegions([...next]);
      return mutate([{ op: 'set', path: ['backgroundRegions'], value: serialized }], t(locale, 'bgModeSaved'));
    };

    const setRegionsPreset = list => {
      const serialized = serializeBackgroundRegions(list);
      return mutate([{ op: 'set', path: ['backgroundRegions'], value: serialized }], t(locale, 'bgModeSaved'));
    };

    const tabs = [
      { id: 'brand', icon: 'palette', label: t(locale, 'tabBrand') },
      { id: 'font', icon: 'type', label: t(locale, 'tabFont') },
      { id: 'background', icon: 'image', label: t(locale, 'tabBackground') },
      { id: 'picker', icon: 'sliders', label: t(locale, 'tabPicker') },
    ];

    const bgModes = [
      { id: 'none', label: t(locale, 'bgModeNone') },
      { id: 'preset', label: t(locale, 'bgModePreset') },
      { id: 'image', label: t(locale, 'bgModeImage') },
      { id: 'url', label: t(locale, 'bgModeUrl') },
    ];

    const bgFits = [
      { id: 'cover', label: t(locale, 'bgFitCover') },
      { id: 'contain', label: t(locale, 'bgFitContain') },
      { id: 'tile', label: t(locale, 'bgFitTile') },
    ];

    const renderBrandTab = () => h('div', { className: 'ti-panel', role: 'tabpanel' },
      h('section', { className: 'ti-section' },
        heading('palette', t(locale, 'brandHeading')),
        h('div', { className: 'ti-preview-card', 'aria-label': t(locale, 'brandPreviewLabel') },
          h('div', { className: 'ti-preview-brand' },
            h(BrandIcon, { brand: presetMeta.iconBrand, size: 26 }),
            h('span', { className: 'ti-preview-title' }, previewTitle)),
          h('span', { className: 'ti-preview-greeting' }, previewGreeting)),
        h('div', { className: 'ti-presets', role: 'group', 'aria-label': t(locale, 'brandGroupAria') },
          ...BRAND_PRESET_LIST.map(preset => {
            const selected = brandPreset === preset.id;
            const presetLabel = getPresetLabel(preset, locale);
            return h('button', {
              key: preset.id,
              type: 'button',
              className: 'ti-preset',
              disabled,
              'aria-pressed': selected,
              onClick: () => mutate(
                [{ op: 'set', path: ['brandPreset'], value: preset.id }],
                t(locale, 'presetSwitched', { label: presetLabel }),
              ),
            },
            h(BrandIcon, { brand: preset.iconBrand, size: 20 }),
            h('span', { className: 'ti-preset-name' }, presetLabel),
            selected ? h(Icon, { name: 'check', size: 14, className: 'ti-preset-check' }) : null);
          })),
        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'customTitleLabel')),
          h('div', { className: 'ti-inline' },
            h('input', {
              type: 'text',
              className: 'ti-title-input',
              'aria-label': t(locale, 'customTitleAria'),
              placeholder: t(locale, 'customTitlePlaceholder', { title: presetMeta.title }),
              disabled,
              value: draftTitle,
              onChange: event => {
                setTitleDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: event => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  applyTitle();
                }
              },
            }),
            h('button', {
              type: 'button',
              className: 'ti-btn ti-primary',
              disabled,
              onClick: applyTitle,
            }, h(Icon, { name: 'check', size: 14 }), t(locale, 'applyTitle')))),
        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'customGreetingLabel')),
          h('div', { className: 'ti-inline' },
            h('input', {
              type: 'text',
              className: 'ti-title-input',
              'aria-label': t(locale, 'customGreetingAria'),
              placeholder: t(locale, 'customGreetingPlaceholder', { greeting: presetGreeting }),
              disabled,
              value: draftGreeting,
              onChange: event => {
                setGreetingDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: event => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  applyGreeting();
                }
              },
            }),
            h('button', {
              type: 'button',
              className: 'ti-btn ti-primary',
              disabled,
              onClick: applyGreeting,
            }, h(Icon, { name: 'check', size: 14 }), t(locale, 'applyGreeting')),
            h('button', {
              type: 'button',
              className: 'ti-btn',
              disabled: disabled || (brandPreset === 'deepseek' && !cfg.customTitle && !draftTitle && !cfg.customGreeting && !draftGreeting),
              onClick: async () => {
                const ok = await mutate([
                  { op: 'set', path: ['brandPreset'], value: 'deepseek' },
                  { op: 'set', path: ['customTitle'], value: '' },
                  { op: 'set', path: ['customGreeting'], value: '' },
                ], t(locale, 'resetDone'));
                if (ok) {
                  setTitleDraft(null);
                  setGreetingDraft(null);
                }
              },
            }, h(Icon, { name: 'refresh', size: 14 }), t(locale, 'resetDefault')))),
        note(t(locale, 'brandNote'))));

    const fontWeights = [
      { id: 0, label: t(locale, 'fontWeightDefault') },
      { id: 350, label: t(locale, 'fontWeightLight') },
      { id: 400, label: t(locale, 'fontWeightRegular') },
      { id: 500, label: t(locale, 'fontWeightMedium') },
      { id: 600, label: t(locale, 'fontWeightSemibold') },
    ];

    const regionItems = [
      { id: 'main', label: t(locale, 'bgRegionMain') },
      { id: 'sidebar', label: t(locale, 'bgRegionSidebar') },
      { id: 'rightPanel', label: t(locale, 'bgRegionRightPanel') },
      { id: 'cards', label: t(locale, 'bgRegionCards') },
    ];

    const maskColorModes = [
      { id: 'auto', label: t(locale, 'bgMaskAuto') },
      { id: 'dark', label: t(locale, 'bgMaskDark') },
      { id: 'light', label: t(locale, 'bgMaskLight') },
      { id: 'accent', label: t(locale, 'bgMaskAccent') },
    ];

    const renderFontTab = () => h('div', { className: 'ti-panel', role: 'tabpanel' },
      h('section', { className: 'ti-section' },
        heading('type', t(locale, 'fontHeading')),
        h('div', {
          className: 'ti-font-preview',
          style: {
            fontFamily: activeFontProfile.uiFont || undefined,
            fontSize: displayFontSize > 0 ? `${displayFontSize}px` : undefined,
            lineHeight: displayLineHeight > 0 ? (displayLineHeight / 100).toFixed(2) : undefined,
            fontWeight: cfg.fontWeight > 0 ? cfg.fontWeight : undefined,
          },
        },
        h('span', { className: 'ti-font-preview-head', style: { fontFamily: activeFontProfile.proseFont || undefined } }, t(locale, 'fontPreviewHeading')),
        h('span', { className: 'ti-font-preview-body', style: { fontFamily: activeFontProfile.proseFont || undefined } }, t(locale, 'fontPreviewBody')),
        h('code', { className: 'ti-font-preview-code', style: { fontFamily: activeFontProfile.codeFont || undefined } }, t(locale, 'fontPreviewCode'))),
        h('div', { className: 'ti-fonts', role: 'group', 'aria-label': t(locale, 'fontGroupAria') },
          ...FONT_STYLE_LIST.map(item => {
            const selected = fontStyle === item.id;
            const keys = FONT_I18N_KEYS[item.id];
            const itemLabel = keys ? t(locale, keys.label) : item.label;
            const itemDesc = keys ? t(locale, keys.desc) : item.desc;
            return h('button', {
              key: item.id,
              type: 'button',
              className: 'ti-font-btn',
              disabled,
              'aria-pressed': selected,
              title: itemDesc,
              onClick: () => mutate(
                [{ op: 'set', path: ['fontStyle'], value: item.id }],
                t(locale, 'fontSwitched', { label: itemLabel }),
              ),
            },
            h('span', { className: 'ti-font-copy' },
              h('span', { className: 'ti-font-sample', style: { fontFamily: item.sampleFont } }, t(locale, 'fontSample')),
              h('span', { className: 'ti-font-label' }, itemLabel)),
            selected ? h(Icon, { name: 'check', size: 14, className: 'ti-preset-check' }) : null);
          })),

        h('div', { className: 'ti-subcard' },
          h('span', { className: 'ti-field-label' }, t(locale, 'fontTuningHeading')),
          h('div', { className: 'ti-field' },
            h('span', { className: 'ti-field-label' }, t(locale, 'codeFontLabel')),
            h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'codeFontAria') },
              ...CODE_FONT_STYLE_LIST.map(item => h('button', {
                key: item.id,
                type: 'button',
                className: 'ti-seg-btn',
                disabled,
                'aria-pressed': cfg.codeFontStyle === item.id,
                onClick: () => mutate(
                  [{ op: 'set', path: ['codeFontStyle'], value: item.id }],
                  t(locale, 'fontMetricsSaved'),
                ),
              }, isZh ? item.label : item.labelEn)))),
          h('div', { className: 'ti-field' },
            h('span', { className: 'ti-field-label' }, t(locale, 'fontWeightLabel')),
            h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'fontWeightAria') },
              ...fontWeights.map(item => h('button', {
                key: item.id,
                type: 'button',
                className: 'ti-seg-btn',
                disabled,
                'aria-pressed': cfg.fontWeight === item.id,
                onClick: () => mutate(
                  [{ op: 'set', path: ['fontWeight'], value: item.id }],
                  t(locale, 'fontMetricsSaved'),
                ),
              }, item.label)))),
          h('div', { className: 'ti-slider-grid' },
            h('label', { className: 'ti-slider-row' },
              h('span', { className: 'ti-slider-head' },
                h('span', null, t(locale, 'fontSizeLabel')),
                h('span', { className: 'ti-slider-val' }, displayFontSize > 0 ? `${displayFontSize}px` : t(locale, 'fontMetricDefault'))),
              h('input', {
                type: 'range',
                className: 'ti-range',
                min: 11,
                max: 20,
                step: 1,
                disabled,
                'aria-label': t(locale, 'fontSizeLabel'),
                value: displayFontSize > 0 ? displayFontSize : 11,
                onChange: event => {
                  const raw = Number(event.target.value);
                  setFontSizeDraft(raw <= 11 ? 0 : raw);
                },
                onPointerUp: event => {
                  const raw = Number(event.currentTarget.value);
                  const val = raw <= 11 ? 0 : raw;
                  mutate([{ op: 'set', path: ['fontSize'], value: val }]).then(ok => {
                    if (ok) setFontSizeDraft(null);
                  });
                },
                onBlur: event => {
                  if (fontSizeDraft === null) return;
                  const raw = Number(event.currentTarget.value);
                  const val = raw <= 11 ? 0 : raw;
                  mutate([{ op: 'set', path: ['fontSize'], value: val }]).then(ok => {
                    if (ok) setFontSizeDraft(null);
                  });
                },
              })),
            h('label', { className: 'ti-slider-row' },
              h('span', { className: 'ti-slider-head' },
                h('span', null, t(locale, 'fontLineHeightLabel')),
                h('span', { className: 'ti-slider-val' }, displayLineHeight > 0 ? (displayLineHeight / 100).toFixed(2) : t(locale, 'fontMetricDefault'))),
              h('input', {
                type: 'range',
                className: 'ti-range',
                min: 125,
                max: 210,
                step: 5,
                disabled,
                'aria-label': t(locale, 'fontLineHeightLabel'),
                value: displayLineHeight > 0 ? displayLineHeight : 125,
                onChange: event => {
                  const raw = Number(event.target.value);
                  setLineHeightDraft(raw <= 125 ? 0 : raw);
                },
                onPointerUp: event => {
                  const raw = Number(event.currentTarget.value);
                  const val = raw <= 125 ? 0 : raw;
                  mutate([{ op: 'set', path: ['fontLineHeight'], value: val }]).then(ok => {
                    if (ok) setLineHeightDraft(null);
                  });
                },
                onBlur: event => {
                  if (lineHeightDraft === null) return;
                  const raw = Number(event.currentTarget.value);
                  const val = raw <= 125 ? 0 : raw;
                  mutate([{ op: 'set', path: ['fontLineHeight'], value: val }]).then(ok => {
                    if (ok) setLineHeightDraft(null);
                  });
                },
              })))),

        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'fontUploadLabel')),
          h('input', {
            ref: fontFileInputRef,
            type: 'file',
            accept: '.woff2,.ttf,.otf,font/woff2,font/ttf,font/otf',
            style: { display: 'none' },
            onChange: event => handleUploadFontFile(event.target.files?.[0]),
          }),
          h('div', { className: 'ti-inline' },
            h('button', {
              type: 'button',
              className: 'ti-btn ti-primary',
              disabled,
              onClick: () => fontFileInputRef.current?.click?.(),
            }, h(Icon, { name: 'upload', size: 14 }), fontUploading ? t(locale, 'fontUploading') : t(locale, 'fontUploadButton')),
            cfg.customFontFile && h('span', { className: 'ti-badge' }, h(Icon, { name: 'check', size: 11 }), t(locale, 'fontUploadActive')),
            cfg.customFontFile && h('button', {
              type: 'button',
              className: 'ti-btn',
              disabled,
              onClick: removeUploadedFontFile,
            }, h(Icon, { name: 'trash', size: 14 }), t(locale, 'fontRemoveFile')))),

        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'quickFontsLabel')),
          h('div', { className: 'ti-chips' },
            ...QUICK_SYSTEM_FONTS.map(font => {
              const active = cfg.customFontFamily.toLowerCase() === font.id.toLowerCase();
              return h('button', {
                key: font.id,
                type: 'button',
                className: 'ti-chip ti-font-sample',
                style: { fontFamily: `"${font.id}", sans-serif` },
                disabled,
                'aria-pressed': active,
                onClick: async () => {
                  const next = active ? '' : font.id;
                  const ok = await mutate(
                    [{ op: 'set', path: ['customFontFamily'], value: next }],
                    next ? t(locale, 'fontCustomSaved', { value: next }) : t(locale, 'fontCustomCleared'),
                  );
                  if (ok) setFontDraft(null);
                },
              }, isZh ? font.label : font.labelEn);
            }))),

        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'customFontLabel')),
          h('div', { className: 'ti-inline' },
            h('input', {
              type: 'text',
              className: 'ti-title-input',
              'aria-label': t(locale, 'customFontAria'),
              placeholder: t(locale, 'customFontPlaceholder'),
              disabled,
              value: draftFont,
              onChange: event => {
                setFontDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: event => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  applyCustomFont();
                }
              },
            }),
            h('button', {
              type: 'button',
              className: 'ti-btn ti-primary',
              disabled,
              onClick: applyCustomFont,
            }, h(Icon, { name: 'check', size: 14 }), t(locale, 'applyFont')),
            cfg.customFontFamily || draftFont
              ? h('button', {
                type: 'button',
                className: 'ti-btn',
                disabled,
                onClick: async () => {
                  const ok = await mutate(
                    [{ op: 'set', path: ['customFontFamily'], value: '' }],
                    t(locale, 'fontCustomCleared'),
                  );
                  if (ok) setFontDraft(null);
                },
              }, t(locale, 'clearFont'))
              : null)),
        note(t(locale, 'fontNote'))));

    const renderBackgroundTab = () => {
      const liveBgSpec = resolveBackgroundSpec({
        ...cfg,
        backgroundOpacity: displayOpacity,
        backgroundBlur: displayBlur,
        backgroundMaskOpacity: displayMaskOpacity,
      });
      const liveMask = resolveMaskColors(liveBgSpec.maskColor, liveBgSpec.maskOpacity);
      return h('div', { className: 'ti-panel', role: 'tabpanel' },
      h('section', { className: 'ti-section' },
        heading('image', t(locale, 'bgHeading')),
        h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'bgModeAria') },
          ...bgModes.map(mode => h('button', {
            key: mode.id,
            type: 'button',
            className: 'ti-seg-btn',
            disabled,
            'aria-pressed': cfg.backgroundMode === mode.id,
            onClick: () => mutate([
              { op: 'set', path: ['backgroundMode'], value: mode.id },
              ...(mode.id !== 'none' && Number(snapshot.value?.backgroundOpacity) <= 0
                ? [{ op: 'set', path: ['backgroundOpacity'], value: DEFAULT_THEME_CONFIG.backgroundOpacity }]
                : []),
            ], t(locale, 'bgModeSaved')),
          }, mode.label))),

        liveBgSpec.active && h('div', { className: 'ti-bg-preview', 'aria-label': t(locale, 'brandPreviewLabel') },
          h('div', {
            className: 'ti-bg-preview-img',
            style: {
              backgroundImage: dark ? liveBgSpec.darkCss : liveBgSpec.lightCss,
              backgroundSize: liveBgSpec.fit === 'tile' ? 'auto' : liveBgSpec.fit === 'contain' ? 'contain' : 'cover',
              backgroundRepeat: liveBgSpec.fit === 'tile' ? 'repeat' : 'no-repeat',
              opacity: liveBgSpec.opacity / 100,
              filter: liveBgSpec.blur > 0 ? `blur(${liveBgSpec.blur}px)` : 'none',
              transform: liveBgSpec.blur > 0 ? 'scale(1.06)' : 'none',
            },
          }),
          h('div', {
            className: 'ti-bg-preview-mask',
            style: { background: dark ? liveMask.dark : liveMask.light },
          }),
          h('div', { className: 'ti-bg-preview-label' },
            h('span', { className: 'ti-badge' }, `${t(locale, 'bgOpacityLabel')} ${displayOpacity}%`),
            h('span', { className: 'ti-badge' }, `${t(locale, 'bgMaskOpacityLabel')} ${displayMaskOpacity}%`))),

        cfg.backgroundMode === 'preset' && h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'bgPresetsHeading')),
          h('div', { className: 'ti-bg-presets', role: 'group', 'aria-label': t(locale, 'bgPresetsAria') },
            ...BACKGROUND_PRESET_LIST.map(item => {
              const selected = bgPreset === item.id;
              return h('button', {
                key: item.id,
                type: 'button',
                className: 'ti-bg-card',
                disabled,
                'aria-pressed': selected,
                onClick: () => mutate([
                  { op: 'set', path: ['backgroundMode'], value: 'preset' },
                  { op: 'set', path: ['backgroundPreset'], value: item.id },
                ], t(locale, 'bgModeSaved')),
              },
              h('span', { className: 'ti-bg-swatch', style: { backgroundImage: dark ? item.dark : item.light } }),
              h('span', { className: 'ti-bg-card-foot' },
                h('span', null, isZh ? item.label : item.labelEn),
                selected ? h(Icon, { name: 'check', size: 13, className: 'ti-preset-check' }) : null));
            }))),

        cfg.backgroundMode === 'image' && h('div', { className: 'ti-field' },
          h('input', {
            ref: fileInputRef,
            type: 'file',
            accept: 'image/png,image/jpeg,image/webp,image/gif,image/avif',
            style: { display: 'none' },
            onChange: event => handleUploadFile(event.target.files?.[0]),
          }),
          h('div', {
            className: 'ti-dropzone',
            'data-drag': dragOver ? 'true' : undefined,
            onDragOver: event => {
              event.preventDefault();
              setDragOver(true);
            },
            onDragLeave: () => setDragOver(false),
            onDrop: event => {
              event.preventDefault();
              setDragOver(false);
              handleUploadFile(event.dataTransfer?.files?.[0]);
            },
          },
          h(Icon, { name: 'upload', size: 22 }),
          h('strong', null, uploading ? t(locale, 'bgUploading') : t(locale, 'bgUploadTitle')),
          h('p', { className: 'ti-note' }, t(locale, 'bgUploadHint')),
          h('button', {
            type: 'button',
            className: 'ti-btn ti-primary',
            disabled,
            onClick: () => fileInputRef.current?.click?.(),
          }, h(Icon, { name: 'upload', size: 14 }), t(locale, 'bgUploadButton'))),
          cfg.backgroundImage && h('div', { className: 'ti-bg-thumb-row' },
            h('img', { className: 'ti-bg-thumb', src: cfg.backgroundImage, alt: '' }),
            h('button', {
              type: 'button',
              className: 'ti-btn',
              disabled,
              onClick: removeUploadedImage,
            }, h(Icon, { name: 'trash', size: 14 }), t(locale, 'bgClearImage')))),

        cfg.backgroundMode === 'url' && h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'bgUrlLabel')),
          h('div', { className: 'ti-inline' },
            h('input', {
              type: 'url',
              className: 'ti-title-input',
              'aria-label': t(locale, 'bgUrlAria'),
              placeholder: t(locale, 'bgUrlPlaceholder'),
              disabled,
              value: draftBgUrl,
              onChange: event => {
                setBgUrlDraft(event.target.value);
                setNotice(null);
              },
              onKeyDown: event => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  applyBgUrl();
                }
              },
            }),
            h('button', {
              type: 'button',
              className: 'ti-btn ti-primary',
              disabled,
              onClick: applyBgUrl,
            }, h(Icon, { name: 'link', size: 14 }), t(locale, 'bgApplyUrl')))),

        cfg.backgroundMode !== 'none' && h('div', { className: 'ti-subcard' },
          h('div', { className: 'ti-inline', style: { justifyContent: 'space-between' } },
            h('span', { className: 'ti-field-label' }, t(locale, 'bgRegionsHeading')),
            h('div', { className: 'ti-chips' },
              h('button', {
                type: 'button',
                className: 'ti-chip',
                disabled,
                'aria-pressed': activeRegions.length === ALL_BACKGROUND_REGIONS.length,
                onClick: () => setRegionsPreset(ALL_BACKGROUND_REGIONS),
              }, t(locale, 'bgRegionQuickAll')),
              h('button', {
                type: 'button',
                className: 'ti-chip',
                disabled,
                'aria-pressed': activeRegions.length === 1 && activeRegionSet.has('main'),
                onClick: () => setRegionsPreset(['main']),
              }, t(locale, 'bgRegionQuickMain')),
              h('button', {
                type: 'button',
                className: 'ti-chip',
                disabled,
                'aria-pressed': activeRegions.length === 1 && activeRegionSet.has('sidebar'),
                onClick: () => setRegionsPreset(['sidebar']),
              }, t(locale, 'bgRegionQuickSidebar')))),
          h('div', { className: 'ti-regions-grid', role: 'group', 'aria-label': t(locale, 'bgRegionsAria') },
            ...regionItems.map(region => {
              const checked = activeRegionSet.has(region.id);
              return h('button', {
                key: region.id,
                type: 'button',
                className: 'ti-region-btn',
                disabled,
                'aria-pressed': checked,
                onClick: () => toggleRegion(region.id),
              },
              h('span', null, region.label),
              checked ? h(Icon, { name: 'check', size: 13, className: 'ti-preset-check' }) : null);
            }))),

        cfg.backgroundMode !== 'none' && h('div', { className: 'ti-subcard' },
          h('span', { className: 'ti-field-label' }, t(locale, 'bgMaskHeading')),
          h('div', { className: 'ti-inline' },
            h('span', { className: 'ti-field-label' }, t(locale, 'bgMaskColorLabel')),
            h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'bgMaskColorAria') },
              ...maskColorModes.map(mode => h('button', {
                key: mode.id,
                type: 'button',
                className: 'ti-seg-btn',
                disabled,
                'aria-pressed': cfg.backgroundMaskColor === mode.id,
                onClick: () => mutate(
                  [{ op: 'set', path: ['backgroundMaskColor'], value: mode.id }],
                  t(locale, 'bgModeSaved'),
                ),
              }, mode.label))),
            h('label', { className: 'ti-inline', style: { gap: '6px' } },
              h('span', { className: 'ti-field-label' }, t(locale, 'bgMaskCustom')),
              h('input', {
                type: 'color',
                className: 'ti-color-pick',
                disabled,
                'aria-label': t(locale, 'bgMaskCustomAria'),
                value: customMaskHexValue,
                onChange: event => mutate(
                  [{ op: 'set', path: ['backgroundMaskColor'], value: event.target.value }],
                  t(locale, 'bgModeSaved'),
                ),
              }))),
          h('label', { className: 'ti-slider-row' },
            h('span', { className: 'ti-slider-head' },
              h('span', null, t(locale, 'bgMaskOpacityLabel')),
              h('span', { className: 'ti-slider-val' }, `${displayMaskOpacity}%`)),
            h('input', {
              type: 'range',
              className: 'ti-range',
              min: 0,
              max: 95,
              step: 1,
              disabled,
              'aria-label': t(locale, 'bgMaskOpacityLabel'),
              value: displayMaskOpacity,
              onChange: event => setMaskOpacityDraft(Number(event.target.value)),
              onPointerUp: event => {
                const val = Number(event.currentTarget.value);
                mutate([{ op: 'set', path: ['backgroundMaskOpacity'], value: val }]).then(ok => {
                  if (ok) setMaskOpacityDraft(null);
                });
              },
              onBlur: event => {
                if (maskOpacityDraft === null) return;
                const val = Number(event.currentTarget.value);
                mutate([{ op: 'set', path: ['backgroundMaskOpacity'], value: val }]).then(ok => {
                  if (ok) setMaskOpacityDraft(null);
                });
              },
            }))),

        cfg.backgroundMode !== 'none' && h('div', { className: 'ti-subcard' },
          h('span', { className: 'ti-field-label' }, t(locale, 'bgStyleHeading')),
          (cfg.backgroundMode === 'image' || cfg.backgroundMode === 'url') && h('div', { className: 'ti-inline' },
            h('span', { className: 'ti-field-label' }, t(locale, 'bgFitLabel')),
            h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'bgFitLabel') },
              ...bgFits.map(fit => h('button', {
                key: fit.id,
                type: 'button',
                className: 'ti-seg-btn',
                disabled,
                'aria-pressed': cfg.backgroundFit === fit.id,
                onClick: () => mutate(
                  [{ op: 'set', path: ['backgroundFit'], value: fit.id }],
                  t(locale, 'bgModeSaved'),
                ),
              }, fit.label)))),
          h('div', { className: 'ti-slider-grid' },
            h('label', { className: 'ti-slider-row' },
              h('span', { className: 'ti-slider-head' },
                h('span', null, t(locale, 'bgOpacityLabel')),
                h('span', { className: 'ti-slider-val' }, `${displayOpacity}%`)),
              h('input', {
                type: 'range',
                className: 'ti-range',
                min: 10,
                max: 100,
                step: 1,
                disabled,
                'aria-label': t(locale, 'bgOpacityLabel'),
                value: displayOpacity,
                onChange: event => setOpacityDraft(Number(event.target.value)),
                onPointerUp: event => {
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: 'set', path: ['backgroundOpacity'], value: val }]).then(ok => {
                    if (ok) setOpacityDraft(null);
                  });
                },
                onBlur: event => {
                  if (opacityDraft === null) return;
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: 'set', path: ['backgroundOpacity'], value: val }]).then(ok => {
                    if (ok) setOpacityDraft(null);
                  });
                },
              })),
            h('label', { className: 'ti-slider-row' },
              h('span', { className: 'ti-slider-head' },
                h('span', null, t(locale, 'bgBlurLabel')),
                h('span', { className: 'ti-slider-val' }, `${displayBlur}px`)),
              h('input', {
                type: 'range',
                className: 'ti-range',
                min: 0,
                max: 24,
                step: 1,
                disabled,
                'aria-label': t(locale, 'bgBlurLabel'),
                value: displayBlur,
                onChange: event => setBlurDraft(Number(event.target.value)),
                onPointerUp: event => {
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: 'set', path: ['backgroundBlur'], value: val }]).then(ok => {
                    if (ok) setBlurDraft(null);
                  });
                },
                onBlur: event => {
                  if (blurDraft === null) return;
                  const val = Number(event.currentTarget.value);
                  mutate([{ op: 'set', path: ['backgroundBlur'], value: val }]).then(ok => {
                    if (ok) setBlurDraft(null);
                  });
                },
              })))),
        note(t(locale, 'bgNote'))));
    };

    const renderPickerTab = () => h('div', { className: 'ti-panel', role: 'tabpanel' },
      h('section', { className: 'ti-section' },
        heading('sliders', t(locale, 'pickerHeading')),
        h('div', { className: 'ti-switch-row' },
          h('div', { className: 'ti-switch-copy' },
            h('span', { className: 'ti-switch-title' }, t(locale, 'pickerToggleLabel')),
            h('span', { className: 'ti-switch-desc' }, t(locale, 'pickerToggleDesc'))),
          h('button', {
            type: 'button',
            role: 'switch',
            className: 'ti-switch',
            'aria-label': t(locale, 'pickerToggleAria'),
            'aria-checked': cfg.enhancedModelPicker,
            disabled,
            onClick: () => {
              const next = !cfg.enhancedModelPicker;
              mutate(
                [{ op: 'set', path: ['enhancedModelPicker'], value: next }],
                t(locale, next ? 'pickerEnabled' : 'pickerDisabled'),
              );
            },
          }, h('span', { className: 'ti-switch-knob' }))),
        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'pickerShortcutsHeading')),
          h('ul', { className: 'ti-feature-list' },
            h('li', null, t(locale, 'pickerFeature1')),
            h('li', null, t(locale, 'pickerFeature2')),
            h('li', null, t(locale, 'pickerFeature3')))),
        note(t(locale, 'pickerNote'))));

    return h('div', { className: 'ti-settings' },
      h('header', { className: 'ti-settings-head' },
        h('div', { className: 'ti-settings-title-wrap' },
          h('h2', null, t(locale, 'sectionTitle')),
          h('p', { className: 'ti-note' }, t(locale, 'settingsSubtitle')),
          h('div', { className: 'ti-settings-badges' },
            h('span', { className: 'ti-badge' }, h(BrandIcon, { brand: presetMeta.iconBrand, size: 12 }), previewTitle),
            h('span', { className: 'ti-badge' }, h(Icon, { name: 'type', size: 11 }), cfg.customFontFamily || getFontLabel(fontMeta, locale)),
            h('span', { className: 'ti-badge' }, h(Icon, { name: 'image', size: 11 }), cfg.backgroundMode === 'none' ? t(locale, 'statusBgOff') : t(locale, 'statusBgOn')))),
        h('button', {
          type: 'button',
          className: 'ti-btn',
          disabled,
          onClick: resetAll,
        }, h(Icon, { name: 'refresh', size: 13 }), t(locale, 'resetAll'))),
      h('nav', { className: 'ti-tabs', role: 'tablist', 'aria-label': t(locale, 'tabsAria') },
        ...tabs.map(tab => h('button', {
          key: tab.id,
          type: 'button',
          role: 'tab',
          className: 'ti-tab',
          'aria-selected': activeTab === tab.id,
          onClick: () => setActiveTab(tab.id),
        }, h(Icon, { name: tab.icon, size: 14 }), tab.label))),
      activeTab === 'brand' && renderBrandTab(),
      activeTab === 'font' && renderFontTab(),
      activeTab === 'background' && renderBackgroundTab(),
      activeTab === 'picker' && renderPickerTab(),
      notice ? h('p', { className: 'ti-note ti-notice', role: 'status' },
        h(Icon, { name: notice.error ? 'warning' : 'check', size: 14 }),
        notice.text) : null);
  }

  ctx.inject(['configForms', 'slots'], child => {
    const forms = readService(child, 'configForms');
    const slots = readService(child, 'slots');
    if (!forms || !slots) return;

    child.effect?.(() => forms.whileServed(['theme-integration'], () => {
      const scope = forms.get('theme-integration');
      const bundle = slots.inject('plugins.bundle.config', () => slots.register({
        name: 'plugins.bundle.config',
        key: 'dsh-theme-integration',
      }, props => h(Panel, { ...props, scope, ctx: child })));

      let section;
      let icon;
      try {
        section = slots.inject('settings.section', () => slots.register({
          name: 'settings.section',
          id: sectionId,
          order: 25,
          label: () => t(resolveUiLocale(child), 'sectionTitle'),
        }, props => h(Panel, { ...props, scope, view: 'editor', ctx: child })));
        icon = slots.inject('settings.section.icon', () => slots.register({
          name: 'settings.section.icon',
          id: sectionId,
        }, ({ size }) => h(Icon, { name: 'palette', size })));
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
