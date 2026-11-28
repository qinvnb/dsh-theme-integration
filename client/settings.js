import React from 'react';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import { resolveUiLocale, t, useUiLocale } from './i18n.js';
import {
  BRAND_PRESET_LIST,
  BRAND_PRESET_META,
  FONT_STYLE_LIST,
  FONT_STYLE_META,
  resolveHeroGreeting,
} from './model-brands.js';
import { readService } from './service-utils.js';
import { useManagedStyle } from './style-manager.js';

const h = React.createElement;

const sheet = `
.ti-settings{display:grid;gap:16px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:22px}
.ti-settings *{box-sizing:border-box}
.ti-settings h2,.ti-settings h3,.ti-settings p{margin:0}
.ti-settings h2{font-size:16px;font-weight:600}
.ti-settings h3{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}
.ti-settings h3 svg{color:var(--dsw-alias-label-secondary);flex:none}
.ti-settings .ti-section{display:grid;gap:12px;padding:16px;border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l3));border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-settings-card-fill)}
.ti-settings .ti-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ti-settings .ti-fonts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
@media(max-width:620px){.ti-settings .ti-presets,.ti-settings .ti-fonts{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ti-settings .ti-preset,.ti-settings .ti-font-btn{display:flex;align-items:center;gap:8px;min-height:42px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease}
.ti-settings .ti-preset:hover:enabled,.ti-settings .ti-font-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.ti-settings .ti-preset[aria-pressed=true],.ti-settings .ti-font-btn[aria-pressed=true]{border-color:var(--ti-accent,var(--dsw-alias-state-business-primary));background:var(--dsw-alias-interactive-bg-hover)}
.ti-settings .ti-preset:focus-visible,.ti-settings .ti-font-btn:focus-visible,.ti-settings input:focus-visible,.ti-settings button:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary));outline-offset:2px}
.ti-settings .ti-preset-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-settings .ti-font-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.ti-settings .ti-font-sample{font-size:13px;line-height:18px;font-weight:600;color:var(--dsw-alias-label-primary)}
.ti-settings .ti-font-label{font-size:11px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.ti-settings .ti-preset-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-settings .ti-inline{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ti-settings .ti-inline>label{display:flex;align-items:center;gap:8px;cursor:pointer}
.ti-settings .ti-title-input{flex:1;min-width:180px;height:32px;padding:0 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit}
.ti-settings .ti-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;cursor:pointer}
.ti-settings .ti-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.ti-settings .ti-btn:disabled,.ti-settings .ti-preset:disabled,.ti-settings .ti-font-btn:disabled{opacity:.5;cursor:default}
.ti-settings .ti-primary{background:var(--ti-accent,var(--dsw-alias-state-business-primary));border-color:transparent;color:#fff}
.ti-settings .ti-primary:hover:enabled{filter:brightness(.95);background:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-settings input[type=checkbox]{accent-color:var(--ti-accent,var(--dsw-alias-state-business-primary))}
.ti-settings .ti-note{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.ti-settings .ti-note svg{flex:none;margin-top:2px}
.ti-settings .ti-notice{padding:10px 12px;border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
`;

const heading = (name, label) => h('h3', null, h(Icon, { name }), label);
const note = text => h('p', { className: 'ti-note' }, h(Icon, { name: 'info', size: 14 }), text);

const FONT_I18N_KEYS = Object.freeze({
  auto: { label: 'fontAutoLabel', desc: 'fontAutoDesc' },
  claude: { label: 'fontClaudeLabel', desc: 'fontClaudeDesc' },
  inter: { label: 'fontInterLabel', desc: 'fontInterDesc' },
  mono: { label: 'fontMonoLabel', desc: 'fontMonoDesc' },
  default: { label: 'fontDefaultLabel', desc: 'fontDefaultDesc' },
});

function getPresetLabel(preset, locale) {
  if (preset.id === 'deepseek') return t(locale, 'presetDeepSeekLabel');
  return preset.label;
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
    const [titleDraft, setTitleDraft] = React.useState(null);
    const [greetingDraft, setGreetingDraft] = React.useState(null);
    const [notice, setNotice] = React.useState(null);
    const [busy, setBusy] = React.useState(false);

    if (view === 'summary') return t(locale, 'sectionTitle');

    const value = snapshot.value ?? {};
    const brandPreset = value.brandPreset && BRAND_PRESET_META[value.brandPreset] ? value.brandPreset : 'deepseek';
    const customTitle = typeof value.customTitle === 'string' ? value.customTitle : '';
    const customGreeting = typeof value.customGreeting === 'string' ? value.customGreeting : '';
    const fontStyle = value.fontStyle && FONT_STYLE_META[value.fontStyle] ? value.fontStyle : 'auto';
    const enhancedModelPicker = value.enhancedModelPicker !== false;
    const disabled = busy || snapshot.status !== 'ready' || !snapshot.writable;
    const draftTitle = titleDraft ?? customTitle;
    const draftGreeting = greetingDraft ?? customGreeting;
    const presetMeta = BRAND_PRESET_META[brandPreset];
    const presetGreeting =
      resolveHeroGreeting({ preset: presetMeta, customGreeting: '' }, { isZh }) ??
      t(locale, 'defaultGreetingFallback');

    async function mutate(operations, successNotice) {
      if (disabled) return false;
      setBusy(true);
      setNotice(null);
      try {
        const ok = await scope.mutate(operations, snapshot.revision);
        if (!ok) throw new Error('mutate failed');
        setNotice({ text: successNotice, error: false });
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

    return h('div', { className: 'ti-settings' },
      h('header', null,
        h('h2', null, t(locale, 'sectionTitle')),
        h('p', { className: 'ti-note' }, t(locale, 'settingsSubtitle'))),
      h('section', { className: 'ti-section' },
        heading('palette', t(locale, 'brandHeading')),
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
          }, h(Icon, { name: 'check', size: 14 }), t(locale, 'applyTitle'))),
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
            disabled: disabled || (brandPreset === 'deepseek' && !customTitle && !draftTitle && !customGreeting && !draftGreeting),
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
          }, h(Icon, { name: 'refresh', size: 14 }), t(locale, 'resetDefault'))),
        note(t(locale, 'brandNote'))),
      h('section', { className: 'ti-section' },
        heading('type', t(locale, 'fontHeading')),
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
        note(t(locale, 'fontNote'))),
      h('section', { className: 'ti-section' },
        heading('sliders', t(locale, 'pickerHeading')),
        h('div', { className: 'ti-inline' },
          h('label', null,
            h('input', {
              type: 'checkbox',
              'aria-label': t(locale, 'pickerToggleAria'),
              disabled,
              checked: enhancedModelPicker,
              onChange: event => {
                const next = event.target.checked;
                mutate(
                  [{ op: 'set', path: ['enhancedModelPicker'], value: next }],
                  t(locale, next ? 'pickerEnabled' : 'pickerDisabled'),
                );
              },
            }),
            h('span', null, t(locale, 'pickerToggleLabel')))),
        note(t(locale, 'pickerNote'))),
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
