export const ALL_BACKGROUND_REGIONS = Object.freeze(['main', 'sidebar', 'rightPanel', 'cards']);

export const DEFAULT_THEME_CONFIG = Object.freeze({
  brandPreset: 'deepseek',
  customTitle: '',
  customGreeting: '',
  accentColor: 'auto',
  fontStyle: 'auto',
  customFontFamily: '',
  customFontFile: '',
  codeFontStyle: 'auto',
  fontSize: 0,
  fontLineHeight: 0,
  fontWeight: 0,
  backgroundMode: 'none',
  backgroundPreset: 'aurora',
  backgroundImage: '',
  backgroundUrl: '',
  backgroundFit: 'cover',
  backgroundOpacity: 82,
  backgroundBlur: 0,
  backgroundMaskColor: 'auto',
  backgroundMaskOpacity: 32,
  backgroundRegions: ALL_BACKGROUND_REGIONS.join(','),
  cardOpacity: 82,
  cardBlur: 12,
  enhancedModelPicker: true,
  pickerSurface: 'solid',
  pickerShowVendorPills: true,
  pickerShowDescriptions: true,
  messageActions: true,
});

const VALID_BG_MODES = new Set(['none', 'preset', 'image', 'url']);
const VALID_BG_FITS = new Set(['cover', 'contain', 'tile']);
const VALID_BG_MASK_MODES = new Set(['auto', 'dark', 'light', 'accent']);
const VALID_CODE_FONT_STYLES = new Set(['auto', 'jetbrains', 'fira', 'cascadia', 'inherit']);
const VALID_FONT_WEIGHTS = new Set([0, 300, 350, 400, 500, 600]);
const VALID_PICKER_SURFACES = new Set(['solid', 'frosted']);
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const CUSTOM_FONT_URL_RE = /^\/dsh-theme-integration\/fonts\/custom\/[a-f0-9-]{36}\.(woff2|ttf|otf)$/;

function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function normalizeMaskColor(raw) {
  if (typeof raw !== 'string') return DEFAULT_THEME_CONFIG.backgroundMaskColor;
  const trimmed = raw.trim();
  if (VALID_BG_MASK_MODES.has(trimmed)) return trimmed;
  if (HEX_COLOR_RE.test(trimmed)) return trimmed.toLowerCase();
  return DEFAULT_THEME_CONFIG.backgroundMaskColor;
}

export function normalizeAccentColor(raw) {
  if (typeof raw !== 'string') return DEFAULT_THEME_CONFIG.accentColor;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'auto') return 'auto';
  if (HEX_COLOR_RE.test(trimmed)) return trimmed.toLowerCase();
  return DEFAULT_THEME_CONFIG.accentColor;
}

export function isSafeCustomFontUrl(raw) {
  return typeof raw === 'string' && CUSTOM_FONT_URL_RE.test(raw.trim());
}

export function parseBackgroundRegions(raw) {
  if (Array.isArray(raw)) {
    return ALL_BACKGROUND_REGIONS.filter(id => raw.includes(id));
  }
  if (typeof raw === 'string') {
    const tokens = new Set(raw.split(',').map(s => s.trim()).filter(Boolean));
    return ALL_BACKGROUND_REGIONS.filter(id => tokens.has(id));
  }
  return [...ALL_BACKGROUND_REGIONS];
}

export function serializeBackgroundRegions(list) {
  return parseBackgroundRegions(list).join(',');
}

export function readService(scope, name) {
  if (typeof scope?.get === 'function') return scope.get(name);
  return scope?.[name];
}

export function pickSlotPriority(slots, slotName) {
  const existing = typeof slots?.entries === 'function' ? slots.entries(slotName) ?? [] : [];
  const taken = new Set(existing.map(entry => entry?.options?.priority ?? 0));
  for (const candidate of [-5, -4, -3, -2, -1, -6, -7, -8, -9]) {
    if (!taken.has(candidate)) return candidate;
  }
  return -5;
}

export function normalizeThemeConfig(value) {
  const brandPreset = typeof value?.brandPreset === 'string' && value.brandPreset
    ? value.brandPreset
    : DEFAULT_THEME_CONFIG.brandPreset;
  const customTitle = typeof value?.customTitle === 'string' ? value.customTitle : '';
  const customGreeting = typeof value?.customGreeting === 'string' ? value.customGreeting : '';
  const accentColor = normalizeAccentColor(value?.accentColor);
  const fontStyle = typeof value?.fontStyle === 'string' && value.fontStyle
    ? value.fontStyle
    : DEFAULT_THEME_CONFIG.fontStyle;
  const customFontFamily = typeof value?.customFontFamily === 'string' ? value.customFontFamily : '';
  const customFontFile = isSafeCustomFontUrl(value?.customFontFile) ? value.customFontFile.trim() : '';
  const codeFontStyle = VALID_CODE_FONT_STYLES.has(value?.codeFontStyle)
    ? value.codeFontStyle
    : DEFAULT_THEME_CONFIG.codeFontStyle;
  const rawFontSize = Number(value?.fontSize);
  const fontSize = Number.isFinite(rawFontSize) && rawFontSize > 0
    ? Math.max(12, Math.min(20, Math.round(rawFontSize)))
    : 0;
  const rawLineHeight = Number(value?.fontLineHeight);
  const fontLineHeight = Number.isFinite(rawLineHeight) && rawLineHeight > 0
    ? Math.max(130, Math.min(210, Math.round(rawLineHeight)))
    : 0;
  const rawFontWeight = Number(value?.fontWeight);
  const fontWeight = VALID_FONT_WEIGHTS.has(rawFontWeight) ? rawFontWeight : 0;
  const backgroundMode = VALID_BG_MODES.has(value?.backgroundMode)
    ? value.backgroundMode
    : DEFAULT_THEME_CONFIG.backgroundMode;
  const backgroundPreset = typeof value?.backgroundPreset === 'string' && value.backgroundPreset
    ? value.backgroundPreset
    : DEFAULT_THEME_CONFIG.backgroundPreset;
  const backgroundImage = typeof value?.backgroundImage === 'string' ? value.backgroundImage : '';
  const backgroundUrl = typeof value?.backgroundUrl === 'string' ? value.backgroundUrl : '';
  const backgroundFit = VALID_BG_FITS.has(value?.backgroundFit)
    ? value.backgroundFit
    : DEFAULT_THEME_CONFIG.backgroundFit;
  const rawBgOpacity = Number(value?.backgroundOpacity);
  const backgroundOpacity = Number.isFinite(rawBgOpacity) && rawBgOpacity > 0
    ? Math.max(10, Math.min(100, Math.round(rawBgOpacity)))
    : DEFAULT_THEME_CONFIG.backgroundOpacity;
  const backgroundBlur = clampNumber(value?.backgroundBlur, 0, 24, DEFAULT_THEME_CONFIG.backgroundBlur);
  const backgroundMaskColor = normalizeMaskColor(value?.backgroundMaskColor);
  const backgroundMaskOpacity = clampNumber(value?.backgroundMaskOpacity, 0, 95, DEFAULT_THEME_CONFIG.backgroundMaskOpacity);
  const backgroundRegions = value?.backgroundRegions === undefined
    ? DEFAULT_THEME_CONFIG.backgroundRegions
    : serializeBackgroundRegions(value.backgroundRegions);
  const cardOpacity = clampNumber(value?.cardOpacity, 40, 100, DEFAULT_THEME_CONFIG.cardOpacity);
  const cardBlur = clampNumber(value?.cardBlur, 0, 24, DEFAULT_THEME_CONFIG.cardBlur);
  const enhancedModelPicker = value?.enhancedModelPicker !== false;
  const pickerSurface = VALID_PICKER_SURFACES.has(value?.pickerSurface)
    ? value.pickerSurface
    : DEFAULT_THEME_CONFIG.pickerSurface;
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
    messageActions,
  };
}

export function watchThemeConfig(child, onChange) {
  let stopped = false;
  let unregisterConfigWatcher = null;

  const emit = value => {
    if (!stopped) onChange(normalizeThemeConfig(value));
  };

  const attachForms = forms => {
    if (stopped) return;
    if (unregisterConfigWatcher) {
      unregisterConfigWatcher();
      unregisterConfigWatcher = null;
    }
    unregisterConfigWatcher = forms.whileServed(['theme-integration'], () => {
      const scope = forms.get?.('theme-integration');
      const read = () => scope?.getSnapshot?.()?.value;
      emit(read());
      const unsub = typeof scope?.subscribe === 'function' ? scope.subscribe(() => emit(read())) : null;
      return () => {
        unsub?.();
        emit(DEFAULT_THEME_CONFIG);
      };
    });
  };

  const directForms = readService(child, 'configForms');
  if (directForms && typeof directForms.whileServed === 'function') {
    attachForms(directForms);
  } else if (typeof child?.inject === 'function') {
    let attached = false;
    child.inject(['configForms'], formsChild => {
      const forms = readService(formsChild, 'configForms');
      if (!forms || typeof forms.whileServed !== 'function') return;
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
