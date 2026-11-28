export const DEFAULT_THEME_CONFIG = Object.freeze({
  brandPreset: 'deepseek',
  customTitle: '',
  customGreeting: '',
  fontStyle: 'auto',
  customFontFamily: '',
  backgroundMode: 'none',
  backgroundPreset: 'aurora',
  backgroundImage: '',
  backgroundUrl: '',
  backgroundFit: 'cover',
  backgroundOpacity: 82,
  backgroundBlur: 0,
  enhancedModelPicker: true,
});

const VALID_BG_MODES = new Set(['none', 'preset', 'image', 'url']);
const VALID_BG_FITS = new Set(['cover', 'contain', 'tile']);

function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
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
  const fontStyle = typeof value?.fontStyle === 'string' && value.fontStyle
    ? value.fontStyle
    : DEFAULT_THEME_CONFIG.fontStyle;
  const customFontFamily = typeof value?.customFontFamily === 'string' ? value.customFontFamily : '';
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
  const backgroundOpacity = clampNumber(value?.backgroundOpacity, 0, 100, DEFAULT_THEME_CONFIG.backgroundOpacity);
  const backgroundBlur = clampNumber(value?.backgroundBlur, 0, 24, DEFAULT_THEME_CONFIG.backgroundBlur);
  const enhancedModelPicker = value?.enhancedModelPicker !== false;
  return {
    brandPreset,
    customTitle,
    customGreeting,
    fontStyle,
    customFontFamily,
    backgroundMode,
    backgroundPreset,
    backgroundImage,
    backgroundUrl,
    backgroundFit,
    backgroundOpacity,
    backgroundBlur,
    enhancedModelPicker,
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
