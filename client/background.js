import { BACKGROUND_PRESET_META } from './model-brands.js';
import {
  normalizeMaskColor,
  parseBackgroundRegions,
  watchThemeConfig,
} from './service-utils.js';

const BG_LAYER_ATTR = 'data-ti-bg-layer';
const BG_MASK_ATTR = 'data-ti-bg-mask';
const BG_ACTIVE_ATTR = 'data-ti-bg-active';
const BG_REGIONS_ATTR = 'data-ti-bg-regions';
const BG_STYLE_ATTR = 'data-ti-bg-style';
const HOST_BG_PREFIX = '/dsh-theme-integration/bg/file/';

export function isSafeBackgroundUrl(raw) {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || /[\r\n"'()\\<>]/.test(trimmed)) return false;
  if (trimmed.startsWith(HOST_BG_PREFIX)) {
    const fileName = trimmed.slice(HOST_BG_PREFIX.length);
    return /^[a-f0-9-]{36}\.(png|jpe?g|webp|gif|avif)$/.test(fileName);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function escapeCssUrl(url) {
  return String(url).replace(/["\\]/g, '\\$&');
}

function resolveHostedUrl(pathOrUrl, doc) {
  const trimmed = String(pathOrUrl ?? '').trim();
  if (trimmed.startsWith(HOST_BG_PREFIX)) {
    try {
      if (doc?.baseURI) {
        return new URL(trimmed, doc.baseURI).href;
      }
    } catch {
      // Fall back to root-relative URL.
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

export function resolveMaskColors(maskColor, maskOpacity) {
  const alpha = Number((Math.max(0, Math.min(95, maskOpacity)) / 100).toFixed(3));
  if (alpha <= 0) {
    return { light: 'transparent', dark: 'transparent' };
  }
  if (maskColor === 'dark') {
    const c = `rgba(0,0,0,${alpha})`;
    return { light: c, dark: c };
  }
  if (maskColor === 'light') {
    const c = `rgba(255,255,255,${alpha})`;
    return { light: c, dark: c };
  }
  if (maskColor === 'accent') {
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
    dark: `rgba(10,12,16,${alpha})`,
  };
}

export function resolveBackgroundSpec(config, doc) {
  const mode = config?.backgroundMode ?? 'none';
  const fit = config?.backgroundFit ?? 'cover';
  const rawOpacity = Number(config?.backgroundOpacity);
  const opacity = Number.isFinite(rawOpacity) && rawOpacity > 0
    ? Math.max(10, Math.min(100, Math.round(rawOpacity)))
    : 82;
  const blur = Number.isFinite(Number(config?.backgroundBlur))
    ? Math.max(0, Math.min(24, Math.round(Number(config.backgroundBlur))))
    : 0;
  const maskColor = normalizeMaskColor(config?.backgroundMaskColor);
  const maskOpacity = Number.isFinite(Number(config?.backgroundMaskOpacity))
    ? Math.max(0, Math.min(95, Math.round(Number(config.backgroundMaskOpacity))))
    : 32;
  const cardOpacity = Number.isFinite(Number(config?.cardOpacity))
    ? Math.max(40, Math.min(100, Math.round(Number(config.cardOpacity))))
    : 82;
  const cardBlur = Number.isFinite(Number(config?.cardBlur))
    ? Math.max(0, Math.min(24, Math.round(Number(config.cardBlur))))
    : 12;
  const regions = parseBackgroundRegions(config?.backgroundRegions);

  if (mode === 'none' || regions.length === 0) {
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
      darkCss: null,
    };
  }
  if (mode === 'preset') {
    const preset = BACKGROUND_PRESET_META[config?.backgroundPreset] ?? BACKGROUND_PRESET_META.aurora;
    return {
      active: true,
      mode,
      presetId: preset.id,
      fit: 'cover',
      opacity,
      blur,
      maskColor,
      maskOpacity,
      cardOpacity,
      cardBlur,
      regions,
      lightCss: preset.light,
      darkCss: preset.dark,
    };
  }
  const source = mode === 'image' ? config?.backgroundImage : config?.backgroundUrl;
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
      darkCss: null,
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
    darkCss: bgUrl,
  };
}

export function buildBackgroundCss(spec) {
  if (!spec?.active) return '';
  const regionSet = new Set(spec.regions ?? []);
  const hasMain = regionSet.has('main');
  const hasSidebar = regionSet.has('sidebar');
  const hasRightPanel = regionSet.has('rightPanel');
  const hasCards = regionSet.has('cards');

  const layerOpacity = Number((spec.opacity / 100).toFixed(3));
  const bgSize = spec.fit === 'tile' ? 'auto' : spec.fit === 'contain' ? 'contain' : 'cover';
  const bgRepeat = spec.fit === 'tile' ? 'repeat' : 'no-repeat';
  const blurFilter = spec.blur > 0 ? `blur(${spec.blur}px)` : 'none';
  const blurScale = spec.blur > 0 ? 'scale(1.06)' : 'none';
  const mask = resolveMaskColors(spec.maskColor, spec.maskOpacity);

  const rules = [
    // Always clear document roots & Windows Electron AppFrame (div:has(> [data-shell-overlay]))
    // so the fixed backdrop and mask layers are never occluded by the outer chrome frame.
    `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] #root{background:transparent!important;background-color:transparent!important}`,
    `html[${BG_ACTIVE_ATTR}="true"] div:has(> [data-shell-overlay]){background:transparent!important;background-color:transparent!important;--dsh-windows-content-radius:0px!important}`,
    `[${BG_LAYER_ATTR}="true"]{position:fixed;inset:0;z-index:-2;pointer-events:none;background-image:${spec.lightCss};background-size:${bgSize};background-position:center;background-repeat:${bgRepeat};opacity:${layerOpacity};filter:${blurFilter};transform:${blurScale};transition:opacity 160ms ease,filter 160ms ease}`,
    `body[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"],[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"]{background-image:${spec.darkCss}}`,
    `[${BG_MASK_ATTR}="true"]{position:fixed;inset:0;z-index:-1;pointer-events:none;background:${mask.light};transition:background-color 160ms ease}`,
    `body[data-ds-dark-theme] [${BG_MASK_ATTR}="true"],[data-ds-dark-theme] [${BG_MASK_ATTR}="true"]{background:${mask.dark}}`,
  ];

  // Region 1: Main conversation canvas & Windows top caption strip
  if (hasMain) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-theme]{--dsw-alias-bg-base:transparent!important;--dsw-alias-bg-module-platform:transparent!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] div:has(> [data-shell-overlay])::before{background:transparent!important}`,
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is(main,[role="main"]){background-color:#ffffff!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is(main,[role="main"]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is(main,[role="main"]){background-color:#14161b!important}`,
    );
  }

  // Region 2: Left sidebar (DSH Web & Windows DSH Desktop .dshDesktopSidebarSurface)
  if (hasSidebar) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body,html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-theme]{--dsw-specific-sidebar-fill:transparent!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel]),[data-sidebar-collapsed]){--dsw-specific-sidebar-fill:transparent!important;background-color:transparent!important}`,
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])){--dsw-specific-sidebar-fill:#f7f8fa!important;background-color:#f7f8fa!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is(.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel])){--dsw-specific-sidebar-fill:#111318!important;background-color:#111318!important}`,
    );
  }

  // Region 3: Right sidebar panel (files / preview / terminal dock)
  if (hasRightPanel) {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){--dsw-specific-sidebar-fill:transparent!important;background-color:transparent!important}`,
    );
  } else {
    rules.push(
      `html[${BG_ACTIVE_ATTR}="true"] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){background-color:#ffffff!important}`,
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is([data-sidebar-right-panel],[data-sidebar-right-panel] [data-dockkit-host=dock] > section,[data-sidebar-right-panel] [data-dockkit-empty]){background-color:#16181d!important}`,
    );
  }

  // Region 4: Cards & settings panels — customizable translucency + optional frosted blur.
  // Crucially, keep popovers & floating menus (model picker, effort slider, cursor usage popups,
  // native menus/listboxes) opaque by restoring solid --dsw-alias-bg-layer-1 inside them so
  // underlying chat text never bleeds through interactive overlays.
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
      `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme] :is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]),html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme] :is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]){--dsw-alias-bg-layer-1:#232324!important}`,
    );
    if (blurPx > 0 && cardAlpha < 1) {
      rules.push(
        `html[${BG_ACTIVE_ATTR}="true"] :is(.ti-section,.ti-subcard){backdrop-filter:blur(${blurPx}px) saturate(135%);-webkit-backdrop-filter:blur(${blurPx}px) saturate(135%)}`,
      );
    }
  }

  return rules.join('\n');
}

export function mountBackground(ctx, docOverride) {
  const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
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

  const applyConfig = cfg => {
    if (!doc?.head || !doc?.body || typeof doc.createElement !== 'function') return;
    const spec = resolveBackgroundSpec(cfg, doc);
    if (!spec.active) {
      if (lastSpec) teardown();
      return;
    }
    // Config forms also notify for unrelated settings. Avoid invalidating all
    // background rules (including the hosted image) when their inputs match.
    const regions = spec.regions.join(' ');
    if (lastSpec && lastSpec.regions === regions
      && Object.keys(spec).every(key => key === 'regions' || lastSpec[key] === spec[key])) return;
    lastSpec = { ...spec, regions };
    if (!layerEl) {
      layerEl = doc.createElement('div');
      layerEl.setAttribute?.(BG_LAYER_ATTR, 'true');
      layerEl.setAttribute?.('aria-hidden', 'true');
      if (typeof doc.body.prepend === 'function') {
        doc.body.prepend(layerEl);
      } else {
        doc.body.appendChild?.(layerEl);
      }
    }
    if (!maskEl) {
      maskEl = doc.createElement('div');
      maskEl.setAttribute?.(BG_MASK_ATTR, 'true');
      maskEl.setAttribute?.('aria-hidden', 'true');
      if (typeof doc.body.insertBefore === 'function' && layerEl.nextElementSibling) {
        doc.body.insertBefore(maskEl, layerEl.nextElementSibling);
      } else {
        doc.body.appendChild?.(maskEl);
      }
    }
    if (!styleEl) {
      styleEl = doc.createElement('style');
      styleEl.setAttribute?.(BG_STYLE_ATTR, 'true');
      doc.head.appendChild?.(styleEl);
    } else if (doc.head.lastElementChild && doc.head.lastElementChild !== styleEl) {
      doc.head.appendChild?.(styleEl);
    }
    styleEl.textContent = buildBackgroundCss(spec);
    const root = doc.documentElement;
    if (root?.getAttribute?.(BG_ACTIVE_ATTR) !== 'true') root?.setAttribute?.(BG_ACTIVE_ATTR, 'true');
    if (root?.getAttribute?.(BG_REGIONS_ATTR) !== regions) root?.setAttribute?.(BG_REGIONS_ATTR, regions);
  };

  const stopWatch = watchThemeConfig(ctx, applyConfig);

  ctx.effect?.(() => () => {
    stopWatch();
    teardown();
  });
}
