import { BACKGROUND_PRESET_META } from './model-brands.js';
import { watchThemeConfig } from './service-utils.js';

const BG_LAYER_ATTR = 'data-ti-bg-layer';
const BG_ACTIVE_ATTR = 'data-ti-bg-active';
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
        return new URL(trimmed.replace(/^\/+/, ''), doc.baseURI).href;
      }
    } catch {
      // Fall back to root-relative URL.
    }
  }
  return trimmed;
}

export function resolveBackgroundSpec(config, doc) {
  const mode = config?.backgroundMode ?? 'none';
  const fit = config?.backgroundFit ?? 'cover';
  const opacity = Number.isFinite(Number(config?.backgroundOpacity))
    ? Math.max(0, Math.min(100, Math.round(Number(config.backgroundOpacity))))
    : 82;
  const blur = Number.isFinite(Number(config?.backgroundBlur))
    ? Math.max(0, Math.min(24, Math.round(Number(config.backgroundBlur))))
    : 0;

  if (mode === 'none') {
    return { active: false, mode, fit, opacity, blur, lightCss: null, darkCss: null };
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
      lightCss: preset.light,
      darkCss: preset.dark,
    };
  }
  const source = mode === 'image' ? config?.backgroundImage : config?.backgroundUrl;
  if (!isSafeBackgroundUrl(source)) {
    return { active: false, mode, fit, opacity, blur, lightCss: null, darkCss: null };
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
    lightCss: bgUrl,
    darkCss: bgUrl,
  };
}

export function buildBackgroundCss(spec) {
  if (!spec?.active) return '';
  // opacity (0..100) expresses background visibility strength:
  // higher value -> more transparent surface wash so the background stands out,
  // while clamping alphas to preserve text legibility.
  const strength = spec.opacity / 100;
  const canvasAlphaLight = Number((0.96 - strength * 0.68).toFixed(3));
  const canvasAlphaDark = Number((0.95 - strength * 0.68).toFixed(3));
  const sidebarAlphaLight = Number((0.94 - strength * 0.56).toFixed(3));
  const sidebarAlphaDark = Number((0.94 - strength * 0.56).toFixed(3));
  const layer1AlphaLight = Number((0.96 - strength * 0.24).toFixed(3));
  const layer1AlphaDark = Number((0.94 - strength * 0.24).toFixed(3));
  const cardAlphaLight = Number((0.92 - strength * 0.22).toFixed(3));
  const cardAlphaDark = Number((0.90 - strength * 0.22).toFixed(3));

  const bgSize = spec.fit === 'tile' ? 'auto' : spec.fit === 'contain' ? 'contain' : 'cover';
  const bgRepeat = spec.fit === 'tile' ? 'repeat' : 'no-repeat';
  const blurFilter = spec.blur > 0 ? `blur(${spec.blur}px)` : 'none';
  const blurScale = spec.blur > 0 ? 'scale(1.06)' : 'none';

  return [
    `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body{background:transparent!important}`,
    `[${BG_LAYER_ATTR}="true"]{position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:${spec.lightCss};background-size:${bgSize};background-position:center;background-repeat:${bgRepeat};filter:${blurFilter};transform:${blurScale};transition:opacity 180ms ease,filter 180ms ease}`,
    `body[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"],[data-ds-dark-theme] [${BG_LAYER_ATTR}="true"]{background-image:${spec.darkCss}}`,
    `html[${BG_ACTIVE_ATTR}="true"],html[${BG_ACTIVE_ATTR}="true"] body{--dsw-alias-bg-base:rgba(255,255,255,${canvasAlphaLight})!important;--dsw-specific-sidebar-fill:rgba(247,248,250,${sidebarAlphaLight})!important;--dsw-alias-bg-layer-1:rgba(255,255,255,${layer1AlphaLight});--dsw-alias-settings-card-fill:rgba(255,255,255,${cardAlphaLight})}`,
    `html[${BG_ACTIVE_ATTR}="true"] body[data-ds-dark-theme],html[${BG_ACTIVE_ATTR}="true"] [data-ds-dark-theme]{--dsw-alias-bg-base:rgba(18,20,24,${canvasAlphaDark})!important;--dsw-specific-sidebar-fill:rgba(15,17,21,${sidebarAlphaDark})!important;--dsw-alias-bg-layer-1:rgba(28,30,36,${layer1AlphaDark});--dsw-alias-settings-card-fill:rgba(28,30,36,${cardAlphaDark})}`,
    `html[${BG_ACTIVE_ATTR}="true"] .dshDesktopSidebarSurface{--dsw-specific-sidebar-fill:inherit!important;background-color:transparent!important}`,
  ].join('\n');
}

export function mountBackground(ctx, docOverride) {
  const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
  let layerEl = null;
  let styleEl = null;

  const teardown = () => {
    layerEl?.remove?.();
    layerEl = null;
    styleEl?.remove?.();
    styleEl = null;
    doc?.documentElement?.removeAttribute?.(BG_ACTIVE_ATTR);
  };

  const applyConfig = cfg => {
    if (!doc?.head || !doc?.body || typeof doc.createElement !== 'function') return;
    const spec = resolveBackgroundSpec(cfg, doc);
    if (!spec.active) {
      teardown();
      return;
    }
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
    if (!styleEl) {
      styleEl = doc.createElement('style');
      styleEl.setAttribute?.(BG_STYLE_ATTR, 'true');
      doc.head.appendChild?.(styleEl);
    }
    styleEl.textContent = buildBackgroundCss(spec);
    doc.documentElement?.setAttribute?.(BG_ACTIVE_ATTR, 'true');
  };

  const stopWatch = watchThemeConfig(ctx, applyConfig);

  ctx.effect?.(() => () => {
    stopWatch();
    teardown();
  });
}
