import React from 'react';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import {
  BRAND_PRESET_LIST,
  BRAND_PRESET_META,
  FONT_STYLE_LIST,
  FONT_STYLE_META,
  resolveHeroGreeting,
} from './model-brands.js';
import { readService } from './service-utils.js';

const h = React.createElement;

const sheet = `
.lt-settings{display:grid;gap:16px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:22px}
.lt-settings *{box-sizing:border-box}
.lt-settings h2,.lt-settings h3,.lt-settings p{margin:0}
.lt-settings h2{font-size:16px;font-weight:600}
.lt-settings h3{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}
.lt-settings h3 svg{color:var(--dsw-alias-label-secondary);flex:none}
.lt-settings .lt-section{display:grid;gap:12px;padding:16px;border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l3));border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-settings-card-fill)}
.lt-settings .lt-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lt-settings .lt-fonts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
@media(max-width:620px){.lt-settings .lt-presets,.lt-settings .lt-fonts{grid-template-columns:repeat(2,minmax(0,1fr))}}
.lt-settings .lt-preset,.lt-settings .lt-font-btn{display:flex;align-items:center;gap:8px;min-height:42px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background-color 120ms ease,border-color 120ms ease}
.lt-settings .lt-preset:hover:enabled,.lt-settings .lt-font-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.lt-settings .lt-preset[aria-pressed=true],.lt-settings .lt-font-btn[aria-pressed=true]{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-hover)}
.lt-settings .lt-preset:focus-visible,.lt-settings .lt-font-btn:focus-visible,.lt-settings input:focus-visible,.lt-settings button:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.lt-settings .lt-preset-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.lt-settings .lt-font-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.lt-settings .lt-font-sample{font-size:13px;line-height:18px;font-weight:600;color:var(--dsw-alias-label-primary)}
.lt-settings .lt-font-label{font-size:11px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.lt-settings .lt-preset-check{flex:none;color:var(--dsw-alias-state-business-primary)}
.lt-settings .lt-inline{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.lt-settings .lt-inline>label{display:flex;align-items:center;gap:8px;cursor:pointer}
.lt-settings .lt-title-input{flex:1;min-width:180px;height:32px;padding:0 10px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit}
.lt-settings .lt-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1,transparent);color:inherit;font:inherit;cursor:pointer}
.lt-settings .lt-btn:hover:enabled{background:var(--dsw-alias-interactive-bg-hover)}
.lt-settings .lt-btn:disabled,.lt-settings .lt-preset:disabled,.lt-settings .lt-font-btn:disabled{opacity:.5;cursor:default}
.lt-settings .lt-primary{background:var(--dsw-alias-state-business-primary);border-color:transparent;color:#fff}
.lt-settings .lt-primary:hover:enabled{filter:brightness(.95);background:var(--dsw-alias-state-business-primary)}
.lt-settings input[type=checkbox]{accent-color:var(--dsw-alias-state-business-primary)}
.lt-settings .lt-note{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.lt-settings .lt-note svg{flex:none;margin-top:2px}
.lt-settings .lt-notice{padding:10px 12px;border-radius:var(--dsw-radius-md,6px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
`;

const heading = (name, label) => h('h3', null, h(Icon, { name }), label);
const note = text => h('p', { className: 'lt-note' }, h(Icon, { name: 'info', size: 14 }), text);

export function mountSettings(ctx) {
  const sectionId = 'theme-integration';

  function Panel({ scope, view }) {
    const snapshot = React.useSyncExternalStore(
      fn => scope.subscribe(fn),
      () => scope.getSnapshot(),
      () => scope.getSnapshot(),
    );
    const [titleDraft, setTitleDraft] = React.useState(null);
    const [greetingDraft, setGreetingDraft] = React.useState(null);
    const [notice, setNotice] = React.useState('');
    const [busy, setBusy] = React.useState(false);

    if (view === 'summary') return 'dsh-theme-integration';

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
    const presetGreeting = resolveHeroGreeting({ preset: presetMeta, customGreeting: '' }, { isZh: true }) ?? '探索未至之境';

    async function mutate(operations, successNotice) {
      if (disabled) return;
      setBusy(true);
      setNotice('');
      try {
        const ok = await scope.mutate(operations, snapshot.revision);
        if (!ok) throw new Error('mutate failed');
        setNotice(successNotice);
      } catch {
        setNotice('保存失败，请刷新配置后重试。');
      } finally {
        setBusy(false);
      }
    }

    const applyTitle = () => {
      const next = draftTitle.trim();
      return mutate([{ op: 'set', path: ['customTitle'], value: next }], next ? `已将标题设为「${next}」。` : '已恢复预设默认标题。')
        .then(() => setTitleDraft(null));
    };

    const applyGreeting = () => {
      const next = draftGreeting.trim();
      return mutate([{ op: 'set', path: ['customGreeting'], value: next }], next ? `已将新对话欢迎语设为「${next}」。` : '已恢复预设默认欢迎语。')
        .then(() => setGreetingDraft(null));
    };

    return h('div', { className: 'lt-settings' },
      h('style', null, sheet),
      h('header', null,
        h('h2', null, 'dsh-theme-integration'),
        h('p', { className: 'lt-note' }, '品牌标识、内置官方字体、新对话欢迎语与 Claude 风格模型选择器增强，无整页滤镜与动画负担。')),
      h('section', { className: 'lt-section' },
        heading('palette', '品牌标题与图标'),
        h('div', { className: 'lt-presets', role: 'group', 'aria-label': '品牌预设' },
          ...BRAND_PRESET_LIST.map(preset => {
            const selected = brandPreset === preset.id;
            return h('button', {
              key: preset.id,
              type: 'button',
              className: 'lt-preset',
              disabled,
              'aria-pressed': selected,
              onClick: () => mutate([{ op: 'set', path: ['brandPreset'], value: preset.id }], `已切换为「${preset.label}」，立即生效。`),
            },
            h(BrandIcon, { brand: preset.iconBrand, size: 20 }),
            h('span', { className: 'lt-preset-name' }, preset.label),
            selected ? h(Icon, { name: 'check', size: 14, className: 'lt-preset-check' }) : null);
          })),
        h('div', { className: 'lt-inline' },
          h('input', {
            type: 'text',
            className: 'lt-title-input',
            'aria-label': '自定义标题',
            placeholder: `自定义标题（留空则使用当前预设「${presetMeta.title}」）`,
            disabled,
            value: draftTitle,
            onChange: event => {
              setTitleDraft(event.target.value);
              setNotice('');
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
            className: 'lt-btn lt-primary',
            disabled,
            onClick: applyTitle,
          }, h(Icon, { name: 'check', size: 14 }), '应用标题')),
        h('div', { className: 'lt-inline' },
          h('input', {
            type: 'text',
            className: 'lt-title-input',
            'aria-label': '新对话欢迎语',
            placeholder: `新对话欢迎语（留空则使用「${presetGreeting}」）`,
            disabled,
            value: draftGreeting,
            onChange: event => {
              setGreetingDraft(event.target.value);
              setNotice('');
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
            className: 'lt-btn lt-primary',
            disabled,
            onClick: applyGreeting,
          }, h(Icon, { name: 'check', size: 14 }), '应用欢迎语'),
          h('button', {
            type: 'button',
            className: 'lt-btn',
            disabled: disabled || (brandPreset === 'deepseek' && !customTitle && !draftTitle && !customGreeting && !draftGreeting),
            onClick: () => {
              setTitleDraft(null);
              setGreetingDraft(null);
              mutate([
                { op: 'set', path: ['brandPreset'], value: 'deepseek' },
                { op: 'set', path: ['customTitle'], value: '' },
                { op: 'set', path: ['customGreeting'], value: '' },
              ], '已恢复 DeepSeek 原生标题、欢迎语与图标。');
            },
          }, h(Icon, { name: 'refresh', size: 14 }), '恢复默认')),
        note('放大替换左上角侧边栏图标与品牌标题、新建对话居中大图标与欢迎语（替换“探索未至之境”），并同步窗口标题栏。')),
      h('section', { className: 'lt-section' },
        heading('type', '字体风格（内置对应工具字体）'),
        h('div', { className: 'lt-fonts', role: 'group', 'aria-label': '字体风格' },
          ...FONT_STYLE_LIST.map(item => {
            const selected = fontStyle === item.id;
            return h('button', {
              key: item.id,
              type: 'button',
              className: 'lt-font-btn',
              disabled,
              'aria-pressed': selected,
              title: item.desc,
              onClick: () => mutate([{ op: 'set', path: ['fontStyle'], value: item.id }], `字体风格已切换为「${item.label}」。`),
            },
            h('span', { className: 'lt-font-copy' },
              h('span', { className: 'lt-font-sample', style: { fontFamily: item.sampleFont } }, 'Aa 探索'),
              h('span', { className: 'lt-font-label' }, item.label)),
            selected ? h(Icon, { name: 'check', size: 14, className: 'lt-preset-check' }) : null);
          })),
        note('内置离线 Noto Serif、Inter 与 JetBrains Mono 字体（同 Claude 风格插件）；选「跟随品牌工具」时将按 Claude / ChatGPT / Codex / Antigravity / Cursor 自动匹配对应字体。')),
      h('section', { className: 'lt-section' },
        heading('sliders', '模型选择体验'),
        h('div', { className: 'lt-inline' },
          h('label', null,
            h('input', {
              type: 'checkbox',
              'aria-label': '启用优化模型选择器',
              disabled,
              checked: enhancedModelPicker,
              onChange: event => {
                const next = event.target.checked;
                mutate(
                  [{ op: 'set', path: ['enhancedModelPicker'], value: next }],
                  next ? '已启用 Claude 风格优化模型选择器。' : '已关闭优化模型选择器，已恢复 DSH 原生选择器。',
                );
              },
            }),
            h('span', null, '启用 Claude 风格模型选择器（各家品牌图标 + 推理等级滑块）'))),
        note('保持 DSH 原生纯净白 / 深色弹窗背景；关闭即可立即恢复原生模型菜单。')),
      notice ? h('p', { className: 'lt-note lt-notice', role: 'status' },
        h(Icon, { name: /失败/.test(notice) ? 'warning' : 'check', size: 14 }),
        notice) : null);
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
      }, props => h(Panel, { ...props, scope })));

      let section;
      let icon;
      try {
        section = slots.inject('settings.section', () => slots.register({
          name: 'settings.section',
          id: sectionId,
          order: 25,
          label: () => 'dsh-theme-integration',
        }, props => h(Panel, { ...props, scope, view: 'editor' })));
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
