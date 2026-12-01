import React from 'react';
import { isSafeBackgroundUrl, resolveBackgroundSpec, resolveMaskColors } from './background.js';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import { resolveUiLocale, t, useUiLocale } from './i18n.js';
import {
  ACCENT_COLOR_PRESETS,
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

const heading = (name, label) => h('h3', null, h(Icon, { name, size: 15 }), label);
const note = text => h('p', { className: 'ti-note' }, h(Icon, { name: 'info', size: 14 }), text);

const FONT_I18N_KEYS = Object.freeze({
  auto: { label: 'fontAutoLabel', desc: 'fontAutoDesc' },
  geist: { label: 'fontGeistLabel', desc: 'fontGeistDesc' },
  jakarta: { label: 'fontJakartaLabel', desc: 'fontJakartaDesc' },
  outfit: { label: 'fontOutfitLabel', desc: 'fontOutfitDesc' },
  inter: { label: 'fontInterLabel', desc: 'fontInterDesc' },
  claude: { label: 'fontClaudeLabel', desc: 'fontClaudeDesc' },
  editorial: { label: 'fontEditorialLabel', desc: 'fontEditorialDesc' },
  fangsong: { label: 'fontFangsongLabel', desc: 'fontFangsongDesc' },
  kaiti: { label: 'fontKaitiLabel', desc: 'fontKaitiDesc' },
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

function useDarkTheme() {
  return React.useSyncExternalStore(
    listener => {
      if (typeof document === 'undefined' || typeof MutationObserver !== 'function') return () => {};
      const obs = new MutationObserver(() => listener());
      if (document.body) obs.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
      if (document.documentElement) obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
      return () => obs.disconnect();
    },
    isDarkThemeActive,
    isDarkThemeActive,
  );
}

const localFontDetectCache = new Map();

function checkLocalFontInstalled(fontName) {
  if (localFontDetectCache.has(fontName)) return localFontDetectCache.get(fontName);
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
  try {
    const canvas = document.createElement('canvas');
    const ctx2d = canvas?.getContext?.('2d');
    if (!ctx2d || typeof ctx2d.measureText !== 'function') return null;
    const probe = '明月松间照永国测试WiMl10@#';
    let installed = false;
    for (const base of ['monospace', 'sans-serif', 'serif']) {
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
  if (max <= min) return '0%';
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return `${Math.round(ratio * 100)}%`;
}

export function mountSettings(ctx) {
  const sectionId = 'theme-integration';

  function Panel({ scope, view, ctx: panelCtx }) {
    useManagedStyle('settings', sheet);
    const locale = useUiLocale(panelCtx);
    const dark = useDarkTheme();
    const isZh = locale !== 'en';
    const snapshot = React.useSyncExternalStore(
      fn => scope.subscribe(fn),
      () => scope.getSnapshot(),
      () => scope.getSnapshot(),
    );
    const fileInputRef = React.useRef(null);
    const fontFileInputRef = React.useRef(null);
    // Keep hook indices 0 & 1 stable (activeTab, titleDraft) for test harness compatibility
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
    const [cardOpacityDraft, setCardOpacityDraft] = React.useState(null);
    const [cardBlurDraft, setCardBlurDraft] = React.useState(null);
    const [confirmResetAll, setConfirmResetAll] = React.useState(false);

    if (view === 'summary') return t(locale, 'sectionTitle');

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
    const displayCardOpacity = cardOpacityDraft ?? cfg.cardOpacity;
    const displayCardBlur = cardBlurDraft ?? cfg.cardBlur;
    const displayFontSize = fontSizeDraft ?? cfg.fontSize;
    const displayLineHeight = lineHeightDraft ?? cfg.fontLineHeight;
    const activeRegions = parseBackgroundRegions(cfg.backgroundRegions);
    const activeRegionSet = new Set(activeRegions);
    const isCustomMaskHex = /^#[0-9a-f]{6}$/i.test(cfg.backgroundMaskColor);
    const customMaskHexValue = isCustomMaskHex ? cfg.backgroundMaskColor : (dark ? '#0a0c10' : '#ffffff');
    const isCustomAccentHex = /^#[0-9a-f]{6}$/i.test(cfg.accentColor);
    const presetMeta = BRAND_PRESET_META[brandPreset];
    const effectiveAccentHex = isCustomAccentHex ? cfg.accentColor : (presetMeta.accent ?? '#4d6bfe');
    const fontMeta = FONT_STYLE_META[fontStyle];
    const activeFontProfile = resolveFontProfile(cfg, brandPreset);
    const presetGreeting =
      resolveHeroGreeting({ preset: presetMeta, customGreeting: '' }, { isZh }) ??
      t(locale, 'defaultGreetingFallback');
    const previewTitle = draftTitle.trim() || presetMeta.title;
    const previewGreeting = draftGreeting.trim() || presetGreeting;
    const hasCustomFontOverride = Boolean(cfg.customFontFamily || cfg.customFontFile);
    const customFontOverrideName = cfg.customFontFile
      ? (cfg.customFontFamily ? `${t(locale, 'fontUploadActive')} + ${cfg.customFontFamily}` : t(locale, 'fontUploadActive'))
      : cfg.customFontFamily;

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

    const clearAllCustomFonts = async () => {
      const prevFontFile = cfg.customFontFile;
      const ok = await mutate([
        { op: 'set', path: ['customFontFamily'], value: '' },
        { op: 'set', path: ['customFontFile'], value: '' },
      ], t(locale, 'fontCustomCleared'));
      if (ok) {
        setFontDraft(null);
        if (prevFontFile && prevFontFile.startsWith('/dsh-theme-integration/fonts/custom/')) {
          fetch(prevFontFile, { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
        }
      }
    };

    const resetAll = async () => {
      setConfirmResetAll(false);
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
        setCardOpacityDraft(null);
        setCardBlurDraft(null);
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
        h('div', { className: 'ti-section-head' },
          heading('palette', t(locale, 'brandHeading')),
          h('button', {
            type: 'button',
            className: 'ti-btn',
            disabled: disabled || (brandPreset === 'deepseek' && !cfg.customTitle && !draftTitle && !cfg.customGreeting && !draftGreeting && cfg.accentColor === 'auto'),
            onClick: async () => {
              const ok = await mutate([
                { op: 'set', path: ['brandPreset'], value: 'deepseek' },
                { op: 'set', path: ['customTitle'], value: '' },
                { op: 'set', path: ['customGreeting'], value: '' },
                { op: 'set', path: ['accentColor'], value: 'auto' },
              ], t(locale, 'resetDone'));
              if (ok) {
                setTitleDraft(null);
                setGreetingDraft(null);
              }
            },
          }, h(Icon, { name: 'refresh', size: 13 }), t(locale, 'resetDefault'))),
        h('div', { className: 'ti-preview-card', 'aria-label': t(locale, 'brandPreviewLabel') },
          h('div', { className: 'ti-preview-brand' },
            h(BrandIcon, { brand: presetMeta.iconBrand, size: 28 }),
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
        note(t(locale, 'brandNote'))),

      h('section', { className: 'ti-section' },
        heading('sparkles', t(locale, 'brandCustomHeading')),
        h('div', { className: 'ti-field' },
          h('span', { className: 'ti-field-label' }, t(locale, 'accentLabel')),
          h('div', { className: 'ti-accent-row', role: 'group', 'aria-label': t(locale, 'accentAria') },
            ...ACCENT_COLOR_PRESETS.map(item => {
              const pressed = item.id === 'auto'
                ? cfg.accentColor === 'auto'
                : cfg.accentColor.toLowerCase() === item.id.toLowerCase();
              const dotColor = item.hex ?? (presetMeta.accent ?? '#4d6bfe');
              return h('button', {
                key: item.id,
                type: 'button',
                className: 'ti-accent-dot',
                disabled,
                'aria-pressed': pressed,
                onClick: () => mutate(
                  [{ op: 'set', path: ['accentColor'], value: item.id }],
                  t(locale, 'accentSaved'),
                ),
              },
              h('span', { className: 'ti-accent-swatch', style: { background: dotColor } }),
              h('span', null, isZh ? item.label : item.labelEn));
            }),
            h('label', { className: 'ti-inline', style: { gap: '6px' } },
              h('span', { className: 'ti-field-label' }, t(locale, 'accentCustom')),
              h('input', {
                type: 'color',
                className: 'ti-color-pick',
                disabled,
                'aria-label': t(locale, 'accentCustomAria'),
                value: effectiveAccentHex,
                onChange: event => mutate(
                  [{ op: 'set', path: ['accentColor'], value: event.target.value }],
                  t(locale, 'accentSaved'),
                ),
              })))),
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
            }, h(Icon, { name: 'check', size: 14 }), t(locale, 'applyGreeting'))))));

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

        hasCustomFontOverride && h('div', { className: 'ti-override-bar' },
          h('span', { className: 'ti-override-copy' },
            h(Icon, { name: 'warning', size: 14 }),
            t(locale, 'fontOverrideBanner', { name: customFontOverrideName })),
          h('button', {
            type: 'button',
            className: 'ti-btn',
            disabled,
            onClick: clearAllCustomFonts,
          }, t(locale, 'fontOverrideClear'))),

        h('div', { className: 'ti-fonts', role: 'group', 'aria-label': t(locale, 'fontGroupAria') },
          ...FONT_STYLE_LIST.map(item => {
            const selected = fontStyle === item.id;
            const keys = FONT_I18N_KEYS[item.id];
            const itemLabel = keys ? t(locale, keys.label) : item.label;
            const itemDesc = keys ? t(locale, keys.desc) : item.desc;
            const cjkTag = isZh ? item.cjkTag : item.cjkTagEn;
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
              h('span', { className: 'ti-font-meta-row' },
                h('span', { className: 'ti-font-label' }, itemLabel),
                cjkTag ? h('span', { className: 'ti-font-cjk-tag' }, cjkTag) : null)),
            selected ? h(Icon, { name: 'check', size: 14, className: 'ti-preset-check' }) : null);
          })),
        note(t(locale, 'fontNote'))),

      h('section', { className: 'ti-section' },
        heading('sliders', t(locale, 'fontTuningHeading')),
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
              style: { '--ti-pct': rangePct(displayFontSize > 0 ? displayFontSize : 11, 11, 20) },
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
              style: { '--ti-pct': rangePct(displayLineHeight > 0 ? displayLineHeight : 125, 125, 210) },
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

      h('details', { className: 'ti-details', open: true },
        h('summary', null,
          h('span', { className: 'ti-details-title' }, h(Icon, { name: 'upload', size: 15 }), t(locale, 'fontCustomSection')),
          h(Icon, { name: 'chevronDown', size: 14, className: 'ti-details-chev' })),
        h('div', { className: 'ti-details-body' },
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
              cfg.customFontFile && h('span', { className: 'ti-badge ti-badge-accent' }, h(Icon, { name: 'check', size: 11 }), t(locale, 'fontUploadActive')),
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
                const installed = checkLocalFontInstalled(font.id);
                const missing = installed === false;
                return h('button', {
                  key: font.id,
                  type: 'button',
                  className: missing ? 'ti-chip ti-font-sample ti-chip-missing' : 'ti-chip ti-font-sample',
                  style: { fontFamily: `"${font.id}", sans-serif` },
                  disabled,
                  title: missing ? t(locale, 'fontMissingTitle') : t(locale, 'fontInstalledTitle'),
                  'aria-pressed': active,
                  onClick: async () => {
                    const next = active ? '' : font.id;
                    const ok = await mutate(
                      [{ op: 'set', path: ['customFontFamily'], value: next }],
                      next ? t(locale, 'fontCustomSaved', { value: next }) : t(locale, 'fontCustomCleared'),
                    );
                    if (ok) setFontDraft(null);
                  },
                },
                installed === true ? h('span', { className: 'ti-chip-dot' }) : null,
                h('span', null, isZh ? font.label : font.labelEn),
                missing ? h('span', { className: 'ti-chip-tag' }, t(locale, 'fontNotInstalled')) : null);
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
                : null)))));

    const renderBackgroundTab = () => {
      const liveBgSpec = resolveBackgroundSpec({
        ...cfg,
        backgroundOpacity: displayOpacity,
        backgroundBlur: displayBlur,
        backgroundMaskOpacity: displayMaskOpacity,
        cardOpacity: displayCardOpacity,
        cardBlur: displayCardBlur,
      });
      const liveMask = resolveMaskColors(liveBgSpec.maskColor, liveBgSpec.maskOpacity);
      const cardPreviewBg = activeRegionSet.has('cards')
        ? (dark ? `rgba(24,26,32,${(displayCardOpacity / 100).toFixed(2)})` : `rgba(255,255,255,${(displayCardOpacity / 100).toFixed(2)})`)
        : (dark ? '#232324' : '#ffffff');
      const sidePreviewBg = activeRegionSet.has('sidebar')
        ? 'transparent'
        : (dark ? '#111318' : '#f7f8fa');
      const mainPreviewBg = activeRegionSet.has('main')
        ? 'transparent'
        : (dark ? '#14161b' : '#ffffff');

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
            h('div', { className: 'ti-bg-stage' },
              h('div', { className: 'ti-bg-stage-side', style: { background: sidePreviewBg } },
                h('span', { className: 'ti-mini-bar', style: { width: '72%' } }),
                h('span', { className: 'ti-mini-bar', style: { width: '54%', opacity: 0.65 } }),
                h('span', { className: 'ti-mini-bar', style: { width: '64%', opacity: 0.5 } })),
              h('div', { className: 'ti-bg-stage-main', style: { background: mainPreviewBg } },
                h('div', {
                  className: 'ti-bg-stage-card',
                  style: {
                    background: cardPreviewBg,
                    backdropFilter: activeRegionSet.has('cards') && displayCardBlur > 0 ? `blur(${Math.min(12, displayCardBlur)}px)` : undefined,
                  },
                }, `${previewTitle} · ${t(locale, 'brandPreviewLabel')}`),
                h('div', { className: 'ti-bg-stage-badges' },
                  h('span', { className: 'ti-badge' }, `${t(locale, 'bgOpacityLabel')} ${displayOpacity}%`),
                  h('span', { className: 'ti-badge' }, `${t(locale, 'bgMaskOpacityLabel')} ${displayMaskOpacity}%`))))),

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
                h('span', { className: 'ti-bg-swatch', style: { backgroundImage: dark ? item.dark : item.light } },
                  h('span', { className: 'ti-mini-side' },
                    h('span', { className: 'ti-mini-bar', style: { width: '80%' } }),
                    h('span', { className: 'ti-mini-bar', style: { width: '60%', opacity: 0.6 } })),
                  h('span', { className: 'ti-mini-main' },
                    h('span', { className: 'ti-mini-bubble' }),
                    h('span', { className: 'ti-mini-bubble-short' }))),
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
              }, h(Icon, { name: 'link', size: 14 }), t(locale, 'bgApplyUrl'))))),

        cfg.backgroundMode !== 'none' && h('section', { className: 'ti-section' },
          h('div', { className: 'ti-section-head' },
            heading('layers', t(locale, 'bgRegionsHeading')),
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
            })),
          activeRegionSet.has('cards') && h('div', { className: 'ti-subcard' },
            h('div', { className: 'ti-slider-grid' },
              h('label', { className: 'ti-slider-row' },
                h('span', { className: 'ti-slider-head' },
                  h('span', null, t(locale, 'bgCardOpacityLabel')),
                  h('span', { className: 'ti-slider-val' }, `${displayCardOpacity}%`)),
                h('input', {
                  type: 'range',
                  className: 'ti-range',
                  style: { '--ti-pct': rangePct(displayCardOpacity, 40, 100) },
                  min: 40,
                  max: 100,
                  step: 1,
                  disabled,
                  'aria-label': t(locale, 'bgCardOpacityLabel'),
                  value: displayCardOpacity,
                  onChange: event => setCardOpacityDraft(Number(event.target.value)),
                  onPointerUp: event => {
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: 'set', path: ['cardOpacity'], value: val }]).then(ok => {
                      if (ok) setCardOpacityDraft(null);
                    });
                  },
                  onBlur: event => {
                    if (cardOpacityDraft === null) return;
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: 'set', path: ['cardOpacity'], value: val }]).then(ok => {
                      if (ok) setCardOpacityDraft(null);
                    });
                  },
                })),
              h('label', { className: 'ti-slider-row' },
                h('span', { className: 'ti-slider-head' },
                  h('span', null, t(locale, 'bgCardBlurLabel')),
                  h('span', { className: 'ti-slider-val' }, `${displayCardBlur}px`)),
                h('input', {
                  type: 'range',
                  className: 'ti-range',
                  style: { '--ti-pct': rangePct(displayCardBlur, 0, 24) },
                  min: 0,
                  max: 24,
                  step: 1,
                  disabled,
                  'aria-label': t(locale, 'bgCardBlurLabel'),
                  value: displayCardBlur,
                  onChange: event => setCardBlurDraft(Number(event.target.value)),
                  onPointerUp: event => {
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: 'set', path: ['cardBlur'], value: val }]).then(ok => {
                      if (ok) setCardBlurDraft(null);
                    });
                  },
                  onBlur: event => {
                    if (cardBlurDraft === null) return;
                    const val = Number(event.currentTarget.value);
                    mutate([{ op: 'set', path: ['cardBlur'], value: val }]).then(ok => {
                      if (ok) setCardBlurDraft(null);
                    });
                  },
                }))),
            note(t(locale, 'bgCardHint')))),

        cfg.backgroundMode !== 'none' && h('section', { className: 'ti-section' },
          heading('droplet', t(locale, 'bgMaskHeading')),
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
              style: { '--ti-pct': rangePct(displayMaskOpacity, 0, 95) },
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
            })),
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
                style: { '--ti-pct': rangePct(displayOpacity, 10, 100) },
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
                style: { '--ti-pct': rangePct(displayBlur, 0, 24) },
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
              }))),
          note(t(locale, 'bgNote'))));
    };

    const renderPickerTab = () => {
      const mockCardStyle = cfg.pickerSurface === 'frosted'
        ? {
          background: dark ? 'rgba(34,36,42,.88)' : 'rgba(255,255,255,.90)',
          backdropFilter: 'blur(16px) saturate(150%)',
          WebkitBackdropFilter: 'blur(16px) saturate(150%)',
        }
        : {
          background: dark ? '#262628' : '#ffffff',
        };
      const pickerSurfaces = [
        { id: 'solid', label: t(locale, 'pickerSurfaceSolid') },
        { id: 'frosted', label: t(locale, 'pickerSurfaceFrosted') },
      ];
      return h('div', { className: 'ti-panel', role: 'tabpanel' },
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
                return mutate(
                  [{ op: 'set', path: ['enhancedModelPicker'], value: next }],
                  t(locale, next ? 'pickerEnabled' : 'pickerDisabled'),
                );
              },
            }, h('span', { className: 'ti-switch-knob' }))),
          cfg.enhancedModelPicker && h('div', { className: 'ti-field' },
            h('span', { className: 'ti-field-label' }, t(locale, 'pickerPreviewLabel')),
            h('div', { className: 'ti-picker-mockup' },
              h('div', { className: 'ti-picker-mock-grid' },
                h('div', { className: 'ti-picker-mock-card', style: mockCardStyle },
                  cfg.pickerShowVendorPills && h('div', { className: 'ti-chips' },
                    h('span', { className: 'ti-badge ti-badge-accent' }, t(locale, 'allVendors')),
                    h('span', { className: 'ti-badge' }, h(BrandIcon, { brand: 'claude', size: 11 }), 'Claude'),
                    h('span', { className: 'ti-badge' }, h(BrandIcon, { brand: 'gemini', size: 11 }), 'Gemini')),
                  h('div', { className: 'ti-picker-mock-row ti-picker-mock-row-active' },
                    h('div', { style: { display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 } },
                      h(BrandIcon, { brand: 'claude', size: 16 }),
                      h('div', { style: { display: 'grid' } },
                        h('span', { style: { fontWeight: 500 } }, 'Claude Sonnet 4.5'),
                        cfg.pickerShowDescriptions && h('span', { className: 'ti-picker-mock-sub' }, '200K · Balanced coding & reasoning'))),
                    h(Icon, { name: 'check', size: 13, className: 'ti-preset-check' })),
                  h('div', { className: 'ti-picker-mock-row' },
                    h('div', { style: { display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 } },
                      h(BrandIcon, { brand: 'gemini', size: 16 }),
                      h('div', { style: { display: 'grid' } },
                        h('span', { style: { fontWeight: 500 } }, 'Gemini 4 Neon'),
                        cfg.pickerShowDescriptions && h('span', { className: 'ti-picker-mock-sub' }, 'Fast multimodal & tool use'))))),
                h('div', { className: 'ti-picker-mock-card', style: mockCardStyle },
                  h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '12px' } },
                    h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t(locale, 'effortLabel')),
                    h('span', { style: { fontWeight: 600, color: effectiveAccentHex } }, isZh ? '高' : 'High')),
                  h('div', { style: { height: '18px', borderRadius: '6px', background: 'var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08))', position: 'relative', overflow: 'hidden' } },
                    h('div', { style: { width: '68%', height: '100%', background: `color-mix(in srgb,${effectiveAccentHex} 28%,transparent)` } })),
                  h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)' } },
                    h('span', null, isZh ? '低' : 'Low'),
                    h('span', null, isZh ? '中' : 'Med'),
                    h('span', { style: { fontWeight: 600, color: 'var(--dsw-alias-label-primary)' } }, isZh ? '高' : 'High'),
                    h('span', null, isZh ? '极高' : 'Max')))))),
          note(t(locale, 'pickerNote'))),

        cfg.enhancedModelPicker && h('section', { className: 'ti-section' },
          heading('eye', t(locale, 'pickerAppearanceHeading')),
          h('div', { className: 'ti-field' },
            h('span', { className: 'ti-field-label' }, t(locale, 'pickerSurfaceLabel')),
            h('div', { className: 'ti-seg', role: 'group', 'aria-label': t(locale, 'pickerSurfaceAria') },
              ...pickerSurfaces.map(opt => h('button', {
                key: opt.id,
                type: 'button',
                className: 'ti-seg-btn',
                disabled,
                'aria-pressed': cfg.pickerSurface === opt.id,
                onClick: () => mutate(
                  [{ op: 'set', path: ['pickerSurface'], value: opt.id }],
                  t(locale, 'pickerSurfaceSaved'),
                ),
              }, opt.label)))),
          h('div', { className: 'ti-switch-row' },
            h('div', { className: 'ti-switch-copy' },
              h('span', { className: 'ti-switch-title' }, t(locale, 'pickerVendorPillsLabel')),
              h('span', { className: 'ti-switch-desc' }, t(locale, 'pickerVendorPillsDesc'))),
            h('button', {
              type: 'button',
              role: 'switch',
              className: 'ti-switch',
              'aria-label': t(locale, 'pickerVendorPillsLabel'),
              'aria-checked': cfg.pickerShowVendorPills,
              disabled,
              onClick: () => mutate(
                [{ op: 'set', path: ['pickerShowVendorPills'], value: !cfg.pickerShowVendorPills }],
                t(locale, 'pickerSurfaceSaved'),
              ),
            }, h('span', { className: 'ti-switch-knob' }))),
          h('div', { className: 'ti-switch-row' },
            h('div', { className: 'ti-switch-copy' },
              h('span', { className: 'ti-switch-title' }, t(locale, 'pickerDescriptionsLabel')),
              h('span', { className: 'ti-switch-desc' }, t(locale, 'pickerDescriptionsDesc'))),
            h('button', {
              type: 'button',
              role: 'switch',
              className: 'ti-switch',
              'aria-label': t(locale, 'pickerDescriptionsLabel'),
              'aria-checked': cfg.pickerShowDescriptions,
              disabled,
              onClick: () => mutate(
                [{ op: 'set', path: ['pickerShowDescriptions'], value: !cfg.pickerShowDescriptions }],
                t(locale, 'pickerSurfaceSaved'),
              ),
            }, h('span', { className: 'ti-switch-knob' })))),

        h('section', { className: 'ti-section' },
          heading('sparkles', t(locale, 'pickerShortcutsHeading')),
          h('div', { className: 'ti-kbd-grid' },
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, '↑↓'), h('kbd', { className: 'ti-kbd' }, 'Enter'), h('kbd', { className: 'ti-kbd' }, 'Esc'), h('span', null, t(locale, 'pickerFeature2'))),
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, 'Filter'), h('span', null, t(locale, 'pickerFeature1'))),
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, 'Sync'), h('span', null, t(locale, 'pickerFeature3'))))),

        h('section', { className: 'ti-section' },
          heading('edit', t(locale, 'msgActionsHeading')),
          h('div', { className: 'ti-switch-row' },
            h('div', { className: 'ti-switch-copy' },
              h('span', { className: 'ti-switch-title' }, t(locale, 'msgActionsToggleLabel')),
              h('span', { className: 'ti-switch-desc' }, t(locale, 'msgActionsToggleDesc'))),
            h('button', {
              type: 'button',
              role: 'switch',
              className: 'ti-switch',
              'aria-label': t(locale, 'msgActionsToggleAria'),
              'aria-checked': cfg.messageActions,
              disabled,
              onClick: () => {
                const next = !cfg.messageActions;
                return mutate(
                  [{ op: 'set', path: ['messageActions'], value: next }],
                  t(locale, next ? 'msgActionsEnabled' : 'msgActionsDisabled'),
                );
              },
            }, h('span', { className: 'ti-switch-knob' }))),
          h('div', { className: 'ti-kbd-grid' },
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, 'Enter'), h('kbd', { className: 'ti-kbd' }, 'Shift+Enter'), h('kbd', { className: 'ti-kbd' }, 'Esc'), h('span', null, t(locale, 'msgActionFeatureEdit'))),
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, t(locale, 'msgActionRetract')), h('span', null, t(locale, 'msgActionFeatureRetract'))),
            h('div', { className: 'ti-kbd-row' }, h('kbd', { className: 'ti-kbd' }, t(locale, 'msgActionRerun')), h('kbd', { className: 'ti-kbd' }, t(locale, 'msgActionDelete')), h('span', null, t(locale, 'msgActionFeatureTurn')))),
          note(t(locale, 'msgActionsNote'))));
    };

    return h('div', { className: 'ti-settings' },
      h('header', { className: 'ti-settings-head' },
        h('div', { className: 'ti-settings-title-wrap' },
          h('h2', null, t(locale, 'sectionTitle')),
          h('p', { className: 'ti-note' }, t(locale, 'settingsSubtitle')),
          h('div', { className: 'ti-settings-badges' },
            h('span', { className: 'ti-badge' }, h(BrandIcon, { brand: presetMeta.iconBrand, size: 12 }), previewTitle),
            h('span', { className: 'ti-badge' }, h(Icon, { name: 'type', size: 11 }), cfg.customFontFamily || getFontLabel(fontMeta, locale)),
            h('span', { className: 'ti-badge' }, h(Icon, { name: 'image', size: 11 }), cfg.backgroundMode === 'none' ? t(locale, 'statusBgOff') : t(locale, 'statusBgOn')))),
        confirmResetAll
          ? h('div', { className: 'ti-inline' },
            h('button', {
              type: 'button',
              className: 'ti-btn ti-danger',
              disabled,
              onClick: resetAll,
            }, h(Icon, { name: 'warning', size: 13 }), t(locale, 'resetAllConfirm')),
            h('button', {
              type: 'button',
              className: 'ti-btn',
              disabled,
              onClick: () => setConfirmResetAll(false),
            }, t(locale, 'cancel')))
          : h('button', {
            type: 'button',
            className: 'ti-btn',
            disabled,
            onClick: () => setConfirmResetAll(true),
          }, h(Icon, { name: 'refresh', size: 13 }), t(locale, 'resetAll'))),
      h('nav', { className: 'ti-tabs', role: 'tablist', 'aria-label': t(locale, 'tabsAria') },
        ...tabs.map(tab => h('button', {
          key: tab.id,
          type: 'button',
          role: 'tab',
          className: 'ti-tab',
          'aria-selected': activeTab === tab.id,
          onClick: () => {
            setActiveTab(tab.id);
            setConfirmResetAll(false);
          },
        }, h(Icon, { name: tab.icon, size: 14 }), tab.label))),
      notice ? h('div', { className: notice.error ? 'ti-notice ti-notice-err' : 'ti-notice', role: 'status' },
        h('span', { className: 'ti-notice-main' },
          h(Icon, { name: notice.error ? 'warning' : 'check', size: 14 }),
          h('span', null, notice.text)),
        h('button', {
          type: 'button',
          className: 'ti-notice-close',
          'aria-label': t(locale, 'dismiss'),
          onClick: () => setNotice(null),
        }, h(Icon, { name: 'x', size: 12 }))) : null,
      activeTab === 'brand' && renderBrandTab(),
      activeTab === 'font' && renderFontTab(),
      activeTab === 'background' && renderBackgroundTab(),
      activeTab === 'picker' && renderPickerTab());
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
