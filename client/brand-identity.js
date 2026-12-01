import React from 'react';
import { BrandIcon } from './brand-icons.js';
import { resolveBrandIdentity, resolveHeroGreeting } from './model-brands.js';
import { pickSlotPriority, readService, watchThemeConfig } from './service-utils.js';

const h = React.createElement;
const DEFAULT_PRODUCT_TITLE = 'DeepSeek Harness';

const brandStyles = `
.ti-sidebar-brand-mark{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
.ti-brand-wordmark{display:inline-flex;align-items:center;font-family:var(--ti-font-brand,var(--dsw-font-family));font-size:22px!important;font-weight:var(--ti-brand-weight,500)!important;line-height:28px!important;letter-spacing:var(--ti-brand-tracking,-0.015em)!important;color:var(--dsw-alias-label-primary,#161616);white-space:nowrap}
.ti-hero-brand-mark{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
`;

const MARKDOWN_FONT_VARS = [
  '--dsw-font-markdown-h1-font-family',
  '--dsw-font-markdown-h2-font-family',
  '--dsw-font-markdown-h3-font-family',
  '--dsw-font-markdown-h4-font-family',
  '--dsw-font-markdown-h5-font-family',
  '--dsw-font-markdown-h6-font-family',
  '--dsw-font-markdown-base-font-family',
  '--dsw-font-markdown-base-strong-font-family',
  '--dsw-font-markdown-base-italic-font-family',
  '--dsw-font-markdown-base-strong-italic-font-family',
  '--dsw-font-markdown-blockquote-font-family',
  '--dsw-font-markdown-list-font-family',
  '--dsw-font-markdown-table-font-family',
];

const UI_FONT_VARS = [
  '--dsh-font-family',
  '--dsh-font-family-text',
  '--dsh-font-family-sans',
  '--dsw-font-family',
  '--dsw-font-family-sans',
  '--dsw-font-family-ui',
  '--ds-font-family',
  '--ds-font-family-text',
  '--ds-font-family-sans',
];

const CODE_FONT_VARS = [
  '--dsh-font-family-code',
  '--dsh-font-family-mono',
  '--dsw-font-family-code',
  '--dsw-font-family-mono',
  '--dsw-font-code-font-family',
  '--dsw-font-markdown-code-font-family',
  '--ds-font-family-code',
  '--ds-font-family-mono',
];

const NON_UI_EXCLUSIONS = ':not(code):not(pre):not(pre *):not(kbd):not(samp):not(tt):not(.katex):not(.katex *):not(.ti-font-sample):not(.ti-font-sample *):not(.ti-font-preview-code):not(.cm-editor):not(.cm-editor *):not(.monaco-editor):not(.monaco-editor *):not(svg):not(svg *)';

function resolveFontsBaseUrl(doc) {
  try {
    if (doc?.baseURI) {
      return new URL('/dsh-theme-integration/fonts/', doc.baseURI).href;
    }
  } catch {
    // Fall back to root-relative route when document.baseURI is unavailable.
  }
  return '/dsh-theme-integration/fonts/';
}

function resolveCustomFontUrl(customFontFile, doc) {
  if (!customFontFile) return null;
  try {
    if (doc?.baseURI) {
      return new URL(customFontFile, doc.baseURI).href;
    }
  } catch {
    // Fall back to root-relative route.
  }
  return customFontFile;
}

function customFontFormat(url) {
  if (url.endsWith('.woff2')) return 'woff2';
  if (url.endsWith('.otf')) return 'opentype';
  return 'truetype';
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
    `@font-face{font-family:"DSH Theme JetBrains Mono";src:url("${fontsBaseUrl}JetBrainsMonoItalicVariable.woff2") format("woff2");font-weight:100 800;font-style:italic;font-display:swap}`,
  ];
  const resolvedCustom = resolveCustomFontUrl(customFontFile, doc);
  if (resolvedCustom) {
    faces.push(
      `@font-face{font-family:"DSH Theme Custom";src:url("${resolvedCustom}") format("${customFontFormat(resolvedCustom)}");font-weight:100 900;font-style:normal;font-display:swap}`,
    );
  }
  return faces.join('\n');
}

export function buildTypographyCss(identity, doc) {
  const { preset, fontProfile, active } = identity;
  const fontsBaseUrl = resolveFontsBaseUrl(doc);
  const rules = [buildFontFaceRules(fontsBaseUrl, fontProfile.customFontFile, doc)];
  const hasTypographyOverride = fontProfile.effectiveStyle !== 'default';
  const hasMetricOverride =
    (fontProfile.fontSize ?? 0) > 0 ||
    (fontProfile.fontLineHeight ?? 0) > 0 ||
    (fontProfile.fontWeight ?? 0) > 0;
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
      `[data-ti-hide-preview="true"]{display:none!important}`,
    );
  }

  if (active || hasTypographyOverride || hasMetricOverride || hasAccentOverride) {
    const rootDecls = [
      `--ti-font-brand:${fontProfile.brandFont}`,
      `--ti-font-hero:${fontProfile.heroFont}`,
      `--ti-brand-weight:${preset.wordmarkWeight ?? 500}`,
      `--ti-brand-tracking:${preset.wordmarkTracking ?? '-0.015em'}`,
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
    rules.push(`:root,body,[data-ds-dark-theme],[data-theme]{${rootDecls.join(';')}}`);
  }

  if (hasTypographyOverride) {
    if (fontProfile.uiFont) {
      rules.push(
        `:where(html,body,body #root,body button,body input,body textarea,body select,body summary,body [popover],body [role="dialog"],body [role="menu"],body [role="listbox"]){font-family:var(--ti-font-ui)!important}`,
        `:where(body *${NON_UI_EXCLUSIONS}){font-family:var(--ti-font-ui)!important}`,
      );
    }
    if (fontProfile.proseFont && fontProfile.proseFont !== fontProfile.uiFont) {
      const proseContainers = ':is(h1,h2,h3,h4,h5,h6,.markdown-body,[class*="markdown"],[class*="Markdown"],[class*="prose"],[class*="Prose"])';
      rules.push(
        `body ${proseContainers},body ${proseContainers} :where(*${NON_UI_EXCLUSIONS}){font-family:var(--ti-font-prose)!important}`,
      );
    }
    if (fontProfile.codeFont) {
      rules.push(
        `html body :is(code,pre,pre *,kbd,samp,tt,.cm-editor,.cm-editor *,.monaco-editor,.monaco-editor *,[class*="codeBlock"],[class*="codeBlock"] *){font-family:var(--ti-font-code)!important}`,
      );
    }
    rules.push(
      `body .ti-brand-wordmark{font-family:var(--ti-font-brand)!important}`,
      `body [data-ti-hero-headline],body [data-ti-hero-headline] *{font-family:var(--ti-font-hero)!important}`,
    );
  }

  if ((fontProfile.fontSize ?? 0) > 0) {
    const px = `${fontProfile.fontSize}px`;
    rules.push(
      `:where(body,body .markdown-body,body .markdown-body p,body .markdown-body li,body [class*="markdown"] p,body [class*="markdown"] li,body [class*="prose"] p,body [class*="prose"] li,body textarea,body [contenteditable="true"]){font-size:${px}!important}`,
    );
  }
  if ((fontProfile.fontLineHeight ?? 0) > 0) {
    const lh = (fontProfile.fontLineHeight / 100).toFixed(2);
    rules.push(
      `body :is(.markdown-body,[class*="markdown"],[class*="Markdown"],[class*="prose"],[class*="Prose"]) :is(p,li,blockquote,td,th){line-height:${lh}!important}`,
    );
  }
  if ((fontProfile.fontWeight ?? 0) > 0) {
    rules.push(
      `:where(body,body p,body li,body textarea,body input){font-weight:${fontProfile.fontWeight}!important}`,
    );
  }

  return rules.join('\n');
}

function createIdentityStore(initial) {
  let state = initial;
  const listeners = new Set();
  return {
    getSnapshot: () => state,
    subscribe: fn => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    set(next) {
      if (
        state.active === next.active &&
        state.accent === next.accent &&
        state.iconBrand === next.iconBrand &&
        state.title === next.title &&
        state.customGreeting === next.customGreeting &&
        state.customFontFamily === next.customFontFamily &&
        state.fontStyle === next.fontStyle &&
        state.fontProfile?.effectiveStyle === next.fontProfile?.effectiveStyle &&
        state.fontProfile?.uiFont === next.fontProfile?.uiFont &&
        state.fontProfile?.proseFont === next.fontProfile?.proseFont &&
        state.fontProfile?.codeFont === next.fontProfile?.codeFont &&
        state.fontProfile?.customFontFile === next.fontProfile?.customFontFile &&
        state.fontProfile?.codeFontStyle === next.fontProfile?.codeFontStyle &&
        state.fontProfile?.fontSize === next.fontProfile?.fontSize &&
        state.fontProfile?.fontLineHeight === next.fontProfile?.fontLineHeight &&
        state.fontProfile?.fontWeight === next.fontProfile?.fontWeight &&
        state.preset.id === next.preset.id
      ) {
        return;
      }
      state = next;
      for (const fn of [...listeners]) fn();
    },
  };
}

function isBadgeElement(el) {
  const cls = String(el?.getAttribute?.('class') ?? el?.className ?? '');
  return cls.includes('previewBadge');
}

export function syncHeroDom(markEl, identity, stateMap = new WeakMap(), opts = {}) {
  let hitbox = markEl;
  let depth = 0;
  while (hitbox && hitbox.parentElement && depth < 6) {
    if (hitbox.nextElementSibling && (hitbox.nextElementSibling.children?.length ?? 0) > 0) break;
    hitbox = hitbox.parentElement;
    depth++;
  }
  const headlineEl = hitbox?.parentElement;
  const titleGroup = hitbox?.nextElementSibling;
  if (!headlineEl || !titleGroup) return () => {};

  const children = Array.from(titleGroup.children ?? []);
  const titleSpan = children.find(el => !isBadgeElement(el)) ?? null;
  const badgeSpan = children.find(el => isBadgeElement(el)) ?? null;
  if (!titleSpan) return () => {};

  let saved = stateMap.get(titleSpan);
  if (!saved) {
    saved = { hostText: String(titleSpan.textContent ?? ''), written: null };
    stateMap.set(titleSpan, saved);
  } else if (saved.written !== null && titleSpan.textContent !== saved.written) {
    saved.hostText = String(titleSpan.textContent ?? '');
  }

  const lang = String(opts.lang ?? titleSpan.ownerDocument?.documentElement?.lang ?? '');
  const inferredZh = /[\u4e00-\u9fff]/.test(saved.hostText) || (saved.hostText.trim() === '' && !lang.toLowerCase().startsWith('en'));
  const isZh = opts.isZh ?? inferredZh;
  const greeting = resolveHeroGreeting(identity, { isZh, hour: opts.hour });

  if (greeting !== null) {
    if (titleSpan.textContent !== greeting) {
      titleSpan.textContent = greeting;
    }
    saved.written = greeting;
    headlineEl.setAttribute?.('data-ti-hero-headline', identity.preset.id);
    if (badgeSpan) {
      if (identity.preset.id !== 'deepseek') {
        badgeSpan.setAttribute?.('data-ti-hide-preview', 'true');
      } else {
        badgeSpan.removeAttribute?.('data-ti-hide-preview');
      }
    }
  } else {
    if (saved.written !== null && titleSpan.textContent === saved.written) {
      titleSpan.textContent = saved.hostText;
    }
    saved.written = null;
    headlineEl.removeAttribute?.('data-ti-hero-headline');
    badgeSpan?.removeAttribute?.('data-ti-hide-preview');
  }

  return () => {
    const entry = stateMap.get(titleSpan);
    if (entry && entry.written !== null && titleSpan.textContent === entry.written) {
      titleSpan.textContent = entry.hostText;
      entry.written = null;
    }
    headlineEl.removeAttribute?.('data-ti-hero-headline');
    badgeSpan?.removeAttribute?.('data-ti-hide-preview');
  };
}

function SidebarBrandMark({ size, store }) {
  const identity = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return h('span', {
    className: 'ti-sidebar-brand-mark',
    'data-ti-brand-mark': identity.preset.id,
  }, h(BrandIcon, { brand: identity.iconBrand, size: Math.max(Number(size) || 26, 26) }));
}

function SidebarBrandName({ store }) {
  const identity = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return h('span', {
    className: 'ti-brand-wordmark',
    'data-ti-brand': identity.preset.id,
    'data-ti-brand-title': identity.title,
  }, identity.title);
}

function HeroBrandMark({ className, store, heroStateMap }) {
  const identity = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const markRef = React.useRef(null);
  const useIsoLayoutEffect = React.useLayoutEffect ?? React.useEffect;

  useIsoLayoutEffect(() => {
    const el = markRef.current;
    if (!el) return undefined;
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
    if (titleGroup && depth < 6 && typeof MutationObserver === 'function') {
      observer = new MutationObserver(() => syncHeroDom(el, identity, heroStateMap));
      observer.observe(titleGroup, { childList: true, characterData: true, subtree: true });
    }
    return () => {
      observer?.disconnect();
      restore();
    };
  }, [identity, heroStateMap]);

  return h('span', {
    ref: markRef,
    className: className ? className + ' ti-hero-brand-mark' : 'ti-hero-brand-mark',
    'data-ti-hero-brand': identity.preset.id,
  }, h(BrandIcon, { brand: identity.iconBrand, size: 44 }));
}

export function replaceLastOccurrence(text, search, replacement) {
  const source = String(text ?? '');
  if (!search) return source;
  const idx = source.lastIndexOf(search);
  if (idx < 0) return source;
  return source.slice(0, idx) + replacement + source.slice(idx + search.length);
}

export function mountBrandIdentity(ctx, docOverride) {
  ctx.inject(['slots'], child => {
    const slots = readService(child, 'slots');
    if (!slots) return;

    const store = createIdentityStore(resolveBrandIdentity(null));
    const heroStateMap = new WeakMap();
    const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
    let unregisterSlots = null;
    let stopTitleSync = null;
    let stopped = false;

    const syncMountedHeroes = () => {
      if (typeof doc?.querySelectorAll !== 'function') return;
      const identity = store.getSnapshot();
      for (const el of doc.querySelectorAll('[data-ti-hero-brand]')) {
        syncHeroDom(el, identity, heroStateMap);
      }
    };

    let styleEl = null;
    const syncTypographyStyle = () => {
      if (!doc?.head || typeof doc.createElement !== 'function') return;
      const snap = store.getSnapshot();
      if (!styleEl) {
        styleEl = doc.createElement('style');
        styleEl.setAttribute?.('data-ti-typography', 'true');
        doc.head.appendChild?.(styleEl);
      } else if (doc.head.lastElementChild && doc.head.lastElementChild !== styleEl) {
        doc.head.appendChild?.(styleEl);
      }
      styleEl.textContent = buildTypographyCss(snap, doc);
      if (snap.fontProfile?.effectiveStyle && snap.fontProfile.effectiveStyle !== 'default') {
        doc.documentElement?.setAttribute?.('data-ti-font', snap.fontProfile.effectiveStyle);
      } else {
        doc.documentElement?.removeAttribute?.('data-ti-font');
      }
    };
    const unsubTypography = store.subscribe(() => {
      syncTypographyStyle();
      syncMountedHeroes();
    });
    syncTypographyStyle();

    const installTitleSync = () => {
      if (!doc) return () => {};
      let syncing = false;
      let activeReplacement = null;

      const applyTitle = () => {
        if (syncing) return;
        const identity = store.getSnapshot();
        const currentTitle = String(doc.title ?? '');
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
      const titleEl = typeof doc.head?.querySelector === 'function' ? doc.head.querySelector('title') : null;
      if (titleEl && typeof MutationObserver === 'function') {
        observer = new MutationObserver(() => applyTitle());
        observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
      }
      const unsubStore = store.subscribe(() => applyTitle());
      applyTitle();

      return () => {
        observer?.disconnect();
        unsubStore();
        syncing = true;
        const currentTitle = String(doc.title ?? '');
        if (activeReplacement && currentTitle.includes(activeReplacement)) {
          doc.title = replaceLastOccurrence(currentTitle, activeReplacement, DEFAULT_PRODUCT_TITLE);
        }
        syncing = false;
        activeReplacement = null;
      };
    };

    const syncSlots = active => {
      if (stopped) return;
      if (active && !unregisterSlots) {
        stopTitleSync = installTitleSync();
        const unregMark = slots.inject('sidebar.brand.mark', () => {
          const priority = pickSlotPriority(slots, 'sidebar.brand.mark');
          return slots.register({ name: 'sidebar.brand.mark', priority }, props => h(SidebarBrandMark, { ...props, store }));
        });
        const unregName = slots.inject('sidebar.brand.name', () => {
          const priority = pickSlotPriority(slots, 'sidebar.brand.name');
          return slots.register({ name: 'sidebar.brand.name', priority }, props => h(SidebarBrandName, { ...props, store }));
        });
        const unregHero = slots.inject('conversation.hero.brand.mark', () => {
          const priority = pickSlotPriority(slots, 'conversation.hero.brand.mark');
          return slots.register({ name: 'conversation.hero.brand.mark', priority }, props => h(HeroBrandMark, { ...props, store, heroStateMap }));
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

    const stopWatch = watchThemeConfig(child, cfg => {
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
      doc?.documentElement?.removeAttribute?.('data-ti-font');
      if (unregisterSlots) {
        unregisterSlots();
        unregisterSlots = null;
      }
    });
  });
}
