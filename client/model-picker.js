import React from 'react';
import { IconChevronDownOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import { Popup } from './popup.js';
import {
  detectModelBrand,
  formatEffortLabel,
  formatPickerModelName,
  resolveEffortAccent,
  resolveEffortState,
} from './model-brands.js';
import { pickSlotPriority, readService, watchThemeConfig } from './service-utils.js';

const h = React.createElement;

const pickerStyles = `
.lt-mp-seat{display:inline-flex;align-items:center;gap:2px;height:28px;min-width:0;max-width:100%;font:inherit;color:var(--dsw-alias-label-secondary)}
.lt-mp-seat .lt-popup>summary{height:28px;min-height:28px;padding:0 8px;gap:6px;border-radius:7px;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);transition:background-color 120ms ease,color 120ms ease}
.lt-mp-seat .lt-mp-effort-popup>summary{padding:0 7px;gap:4px}
.lt-mp-label{min-width:0;max-width:188px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.lt-mp-effort-trigger{min-width:0;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;color:var(--dsw-alias-label-secondary);transition:color 140ms ease}
.lt-mp-effort-trigger[data-effort-accent=medium],.lt-mp-effort-trigger[data-effort-accent=high]{color:#d97757}
.lt-mp-effort-trigger[data-effort-accent=apex]{color:#8b7ad0}
.lt-mp-chev{width:13px!important;height:13px!important;color:var(--dsw-alias-label-tertiary);flex:none}
.lt-mp-model-popup>.lt-popup-panel{width:296px;padding:6px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#ffffff);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06)}
.lt-mp-effort-popup>.lt-popup-panel{width:268px;padding:8px 10px 9px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#ffffff);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06)}
body[data-ds-dark-theme] .lt-mp-model-popup>.lt-popup-panel,body[data-ds-dark-theme] .lt-mp-effort-popup>.lt-popup-panel,[data-ds-dark-theme] .lt-mp-model-popup>.lt-popup-panel,[data-ds-dark-theme] .lt-mp-effort-popup>.lt-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 8px 28px rgba(0,0,0,.65),0 2px 8px rgba(0,0,0,.45)}
.lt-mp-search-wrap{position:relative;display:flex;align-items:center;margin:2px 2px 6px}
.lt-mp-search-wrap>svg{position:absolute;left:9px;width:13px;height:13px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.lt-mp-search{width:100%;height:30px;box-sizing:border-box;padding:0 9px 0 28px;border:1px solid transparent;border-radius:7px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;outline:none;transition:border-color 120ms ease,background-color 120ms ease}
.lt-mp-search:focus{border-color:var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1,#ffffff)}
body[data-ds-dark-theme] .lt-mp-search:focus{background:var(--dsw-alias-bg-layer-3,#323236)}
.lt-mp-list{display:flex;flex-direction:column;gap:2px;max-height:336px;overflow-y:auto;padding:1px}
.lt-mp-rule{display:flex;align-items:center;gap:6px;margin:6px 6px 3px;flex:none}
.lt-mp-rule:first-child{margin-top:2px}
.lt-mp-rule-name{flex:none;font-size:11px;line-height:14px;font-weight:500;color:var(--dsw-alias-label-tertiary,#91888a);letter-spacing:.02em}
.lt-mp-rule:after{content:"";flex:1;height:0;border-top:1px solid var(--dsw-alias-border-l1,#e9e9e9)}
.lt-mp-item{display:flex;align-items:center;gap:9px;width:100%;min-height:32px;padding:5px 8px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:18px;text-align:left;cursor:pointer;box-sizing:border-box;transition:background-color 100ms ease}
.lt-mp-item:hover,.lt-mp-item[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.lt-mp-item:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#d97757);outline-offset:-1px}
.lt-mp-item-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.lt-mp-item-line{display:flex;align-items:center;gap:6px;min-width:0}
.lt-mp-item-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.lt-mp-item-tag{flex:none;padding:0 5px;border-radius:4px;background:var(--dsw-alias-interactive-bg-hover-solid,rgba(0,0,0,.08));color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;line-height:16px}
.lt-mp-item-desc{font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lt-mp-item-check{flex:none;color:#d97757}
.lt-mp-empty{padding:16px 8px;text-align:center;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.lt-mp-effort{display:flex;flex-direction:column;gap:4px;min-width:0;user-select:none;-webkit-user-select:none}
.lt-mp-effort-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.lt-mp-effort-label{font-size:12.5px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.lt-mp-effort-val{font-size:12.5px;line-height:16px;font-weight:600;color:var(--dsw-alias-label-primary);transition:color 140ms ease}
.lt-mp-effort[data-accent=medium] .lt-mp-effort-val,.lt-mp-effort[data-accent=high] .lt-mp-effort-val{color:#d97757}
.lt-mp-effort[data-accent=apex] .lt-mp-effort-val{color:#8b7ad0}
.lt-mp-effort-ends{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary)}
.lt-mp-effort-track{position:relative;height:30px;margin-top:2px;cursor:pointer;touch-action:none}
.lt-mp-effort-track[aria-disabled=true]{cursor:default;opacity:.55}
.lt-mp-effort-track:before{content:"";position:absolute;left:0;right:0;top:50%;height:24px;margin-top:-12px;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.07))}
.lt-mp-effort-track:focus-visible{outline:2px solid #d97757;outline-offset:2px;border-radius:9px}
.lt-mp-effort-fill{position:absolute;left:0;top:50%;height:24px;margin-top:-12px;border-radius:8px 0 0 8px;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 22%,transparent);pointer-events:none;transition:width 140ms cubic-bezier(.22,1,.36,1),background-color 140ms ease}
.lt-mp-effort[data-apex=true] .lt-mp-effort-fill{background:color-mix(in srgb,#8b7ad0 26%,transparent)}
.lt-mp-effort[data-dragging=true] .lt-mp-effort-fill{transition:none}
.lt-mp-effort-ticks{position:absolute;inset:0;pointer-events:none}
.lt-mp-effort-tick{position:absolute;top:50%;width:4px;height:4px;margin-top:-2px;transform:translate(-50%);border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 28%,transparent)}
.lt-mp-effort-knob{position:absolute;top:50%;width:16px;height:28px;margin-top:-14px;border-radius:5px;background:#ffffff;box-shadow:0 1px 3px #14141347,0 0 0 1px #14141312;pointer-events:none;transition:left 140ms cubic-bezier(.22,1,.36,1),transform 120ms ease,box-shadow 140ms ease,background-color 140ms ease}
body[data-ds-dark-theme] .lt-mp-effort-knob,[data-ds-dark-theme] .lt-mp-effort-knob{background:#f5f4f0;box-shadow:0 1px 4px #0000008c,0 0 0 1px #ffffff24}
.lt-mp-effort[data-dragging=true] .lt-mp-effort-knob{transform:scale(1.08);transition:transform 100ms ease,box-shadow 140ms ease,background-color 140ms ease}
.lt-mp-effort[data-apex=true] .lt-mp-effort-knob{background:color-mix(in srgb,#8b7ad0 18%,#ffffff);box-shadow:0 0 10px color-mix(in srgb,#8b7ad0 75%,transparent),0 0 0 1px color-mix(in srgb,#8b7ad0 35%,transparent)}
.lt-mp-effort-scale{display:flex;align-items:center;justify-content:space-between;gap:2px;margin-top:2px}
.lt-mp-step{flex:1;min-width:0;padding:3px 2px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:11px;line-height:14px;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 120ms ease,background-color 120ms ease}
.lt-mp-step:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary)}
.lt-mp-step[aria-pressed=true]{color:var(--dsw-alias-label-primary);font-weight:600}
`;

function EffortSlider({ effortState, disabled, onPick }) {
  const { efforts, index } = effortState;
  const count = efforts.length;
  const maxIndex = Math.max(0, count - 1);
  const trackRef = React.useRef(null);
  const dragIdxRef = React.useRef(null);
  const pointerIdRef = React.useRef(null);
  const [dragIndex, setDragIndex] = React.useState(null);

  const displayIndex = dragIndex ?? Math.max(0, Math.min(maxIndex, index));
  const displayEffort = efforts[displayIndex] ?? effortState.activeEffort;
  const displayState = dragIndex === null
    ? effortState
    : { ...effortState, index: displayIndex, activeEffort: displayEffort };
  const accent = resolveEffortAccent(displayState);
  const isApex = accent === 'apex';
  const ratio = count <= 1 ? 1 : displayIndex / maxIndex;
  const knobLeft = count <= 1 ? 'calc(100% - 16px)' : `calc((100% - 16px) * ${ratio})`;
  const fillWidth = count <= 1 ? '100%' : `calc(8px + (100% - 16px) * ${ratio})`;
  const sliderDisabled = disabled || count < 2;

  const indexFromClientX = clientX => {
    const el = trackRef.current;
    if (!el || count < 2) return 0;
    const rect = el.getBoundingClientRect();
    const span = Math.max(1, rect.width - 16);
    const x = Math.max(0, Math.min(span, clientX - rect.left - 8));
    return Math.max(0, Math.min(maxIndex, Math.round((x / span) * maxIndex)));
  };

  const commitDrag = () => {
    const picked = dragIdxRef.current;
    dragIdxRef.current = null;
    setDragIndex(null);
    if (picked !== null && picked !== index) onPick(picked);
  };

  return h('div', {
    className: 'lt-mp-effort',
    'data-accent': accent,
    'data-dragging': dragIndex !== null ? 'true' : undefined,
    'data-apex': isApex ? 'true' : undefined,
  },
  h('div', { className: 'lt-mp-effort-head' },
    h('span', { className: 'lt-mp-effort-label' }, '推理等级'),
    h('span', { className: 'lt-mp-effort-val' }, formatEffortLabel(displayEffort))),
  h('div', { className: 'lt-mp-effort-ends' },
    h('span', null, effortState.ends[0]),
    h('span', null, effortState.ends[1])),
  h('div', {
    ref: trackRef,
    role: 'slider',
    tabIndex: sliderDisabled ? -1 : 0,
    className: 'lt-mp-effort-track',
    'aria-label': '推理等级滑块',
    'aria-disabled': sliderDisabled ? 'true' : undefined,
    'aria-valuemin': 0,
    'aria-valuemax': maxIndex,
    'aria-valuenow': displayIndex,
    'aria-valuetext': formatEffortLabel(displayEffort),
    onPointerDown: event => {
      if (sliderDisabled || event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      pointerIdRef.current = event.pointerId;
      trackRef.current?.setPointerCapture?.(event.pointerId);
      const next = indexFromClientX(event.clientX);
      dragIdxRef.current = next;
      setDragIndex(next);
    },
    onPointerMove: event => {
      if (dragIdxRef.current === null || (pointerIdRef.current !== null && event.pointerId !== pointerIdRef.current)) return;
      const next = indexFromClientX(event.clientX);
      if (next !== dragIdxRef.current) {
        dragIdxRef.current = next;
        setDragIndex(next);
      }
    },
    onPointerUp: event => {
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
    onKeyDown: event => {
      if (sliderDisabled) return;
      let next = displayIndex;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(0, displayIndex - 1);
      else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(maxIndex, displayIndex + 1);
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = maxIndex;
      else return;
      event.preventDefault?.();
      event.stopPropagation?.();
      if (next !== index) onPick(next);
    },
  },
  h('div', { className: 'lt-mp-effort-fill', style: { width: fillWidth } }),
  h('div', { className: 'lt-mp-effort-ticks' },
    efforts.map((effort, i) => h('span', {
      key: effort.id,
      className: 'lt-mp-effort-tick',
      style: { left: count <= 1 ? '50%' : `calc(8px + (100% - 16px) * ${i / maxIndex})` },
    }))),
  h('div', { className: 'lt-mp-effort-knob', style: { left: knobLeft } })),
  h('div', { className: 'lt-mp-effort-scale', role: 'group', 'aria-label': '推理档位' },
    ...efforts.map((effort, idx) => h('button', {
      key: effort.id,
      type: 'button',
      className: 'lt-mp-step',
      disabled,
      'aria-pressed': idx === displayIndex,
      onClick: () => onPick(idx),
    }, formatEffortLabel(effort)))));
}

function readUiSessionKey(ctx) {
  const current = readService(ctx, 'uiSession')?.current;
  if (typeof current?.getSnapshot === 'function') return current.getSnapshot()?.key ?? null;
  return current?.value?.key ?? null;
}

export function ModelPicker({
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
} = {}) {
  const [query, setQuery] = React.useState('');
  const uiSessionKey = React.useSyncExternalStore(
    listener => {
      const current = readService(ctx, 'uiSession')?.current;
      return typeof current?.subscribe === 'function' ? current.subscribe(listener) : () => {};
    },
    () => readUiSessionKey(ctx),
    () => readUiSessionKey(ctx),
  );
  const sessionId = propSessionId ?? propSessionKey ?? uiSessionKey;
  const modelDirs = propModelDirs ?? readService(ctx, 'modelDirectories');
  const fallbackDir = !propDirectory?.subscribe && !propDirectory?.store && sessionId ? modelDirs?.directoryFor?.(sessionId) : null;
  const store = typeof propDirectory?.subscribe === 'function' ? propDirectory : (propDirectory?.store ?? fallbackDir?.store ?? null);
  const loadFn = propLoad ?? (fallbackDir?.load ? () => fallbackDir.load() : propDirectory?.load ? () => propDirectory.load() : undefined);
  const selectFn = propSelect ?? (fallbackDir?.select ? s => fallbackDir.select(s) : propDirectory?.select ? s => propDirectory.select(s) : undefined);
  const isDisabled = Boolean(propDisabled || locked || available === false);
  const snapshot = React.useSyncExternalStore(
    listener => (typeof store?.subscribe === 'function' ? store.subscribe(listener) : () => {}),
    () => store?.getSnapshot?.() ?? null,
    () => store?.getSnapshot?.() ?? null,
  );
  React.useEffect(() => {
    if (loadFn && (!snapshot || snapshot.status === 'idle')) {
      Promise.resolve(loadFn()).catch(() => {});
    }
  }, [loadFn, snapshot?.status]);

  const groups = (snapshot?.groups ?? []).filter(group => Array.isArray(group?.models) && group.models.length > 0);
  const totalModels = groups.reduce((sum, group) => sum + group.models.length, 0);
  const showSearch = totalModels > 4 || query.trim().length > 0;
  const current = snapshot?.current ?? null;
  const activeGroup = current ? groups.find(group => group.id === current.provider) : null;
  const activeModel = current ? activeGroup?.models?.find(model => model.id === current.model) : null;
  const activeBrand = detectModelBrand(activeModel?.id ?? current?.model, activeModel?.name, current?.provider);
  const rawName = activeModel?.name ?? current?.model ?? (snapshot?.status === 'loading' ? '读取模型…' : '选择模型');
  const displayName = formatPickerModelName(rawName, current?.provider) || '选择模型';
  const effortState = resolveEffortState(snapshot);
  const effortAccent = resolveEffortAccent(effortState);

  const keyword = query.trim().toLowerCase();
  const filteredGroups = groups.map(group => {
    const models = group.models.filter(model => {
      if (!keyword) return true;
      const haystack = `${model.name ?? ''} ${model.id ?? ''} ${group.name ?? ''} ${group.id ?? ''}`.toLowerCase();
      return haystack.includes(keyword);
    });
    return { ...group, models };
  }).filter(group => group.models.length > 0);

  const selectModel = (provider, model, close) => {
    const defaultEffort = model?.reasoning?.defaultEffort;
    Promise.resolve(selectFn?.({
      provider,
      model: model.id,
      ...(defaultEffort === undefined ? {} : { reasoningEffort: defaultEffort }),
    })).catch(() => {});
    setQuery('');
    close?.();
  };

  const pickEffort = idx => {
    const clamped = Math.max(0, Math.min(effortState.efforts.length - 1, idx));
    const chosen = effortState.efforts[clamped];
    if (!chosen || !current) return;
    Promise.resolve(selectFn?.({
      provider: current.provider,
      model: current.model,
      reasoningEffort: chosen.id,
    })).catch(() => {});
  };

  return h('span', { className: 'lt-mp-seat', 'data-ti-enhanced-model-picker': 'true' },
    h('style', null, pickerStyles),
    h(Popup, {
      className: 'lt-mp-model-popup',
      label: '选择模型：' + displayName,
      trigger: [
        h(BrandIcon, { key: 'brand', brand: activeBrand, size: 16 }),
        h('span', { key: 'label', className: 'lt-mp-label' }, displayName),
        h(IconChevronDownOutlineRegular, { key: 'chev', className: 'lt-mp-chev', 'aria-hidden': true }),
      ],
    }, close => h(React.Fragment, null,
      showSearch && h('div', { className: 'lt-mp-search-wrap' },
        h(Icon, { name: 'search', size: 13 }),
        h('input', {
          type: 'search',
          className: 'lt-mp-search',
          'aria-label': '搜索模型',
          placeholder: '搜索模型…',
          value: query,
          disabled: isDisabled,
          onChange: event => setQuery(event.target.value),
        })),
      h('div', { className: 'lt-mp-list', role: 'listbox', 'aria-label': '模型列表' },
        !filteredGroups.length
          ? h('div', { className: 'lt-mp-empty' }, groups.length ? '未找到匹配的模型' : '暂无可用模型')
          : filteredGroups.flatMap(group => [
            filteredGroups.length > 1
              ? h('div', { key: 'g:' + group.id, className: 'lt-mp-rule' },
                h('span', { className: 'lt-mp-rule-name' }, group.name || group.id))
              : null,
            ...group.models.map(model => {
              const selected = current?.provider === group.id && current?.model === model.id;
              const brand = detectModelBrand(model.id, model.name, group.id);
              const label = formatPickerModelName(model.name || model.id, group.id);
              return h('button', {
                key: group.id + ':' + model.id,
                type: 'button',
                className: 'lt-mp-item',
                disabled: isDisabled,
                'aria-pressed': selected,
                onClick: () => selectModel(group.id, model, close),
              },
              h(BrandIcon, { brand, size: 18 }),
              h('span', { className: 'lt-mp-item-copy' },
                h('span', { className: 'lt-mp-item-line' },
                  h('span', { className: 'lt-mp-item-name' }, label),
                  model.fast === true ? h('span', { className: 'lt-mp-item-tag' }, 'Fast') : null),
                model.description ? h('span', { className: 'lt-mp-item-desc' }, model.description) : null),
              selected ? h(Icon, { name: 'check', size: 14, className: 'lt-mp-item-check' }) : null);
            }),
          ].filter(Boolean))))),
    effortState.efforts.length > 0 && h(Popup, {
      className: 'lt-mp-effort-popup',
      label: '调整推理等级：' + formatEffortLabel(effortState.activeEffort),
      trigger: [
        h('span', {
          key: 'eff',
          className: 'lt-mp-effort-trigger',
          'data-effort-accent': effortAccent,
        }, formatEffortLabel(effortState.activeEffort)),
        h(IconChevronDownOutlineRegular, { key: 'chev', className: 'lt-mp-chev', 'aria-hidden': true }),
      ],
    }, h(EffortSlider, { effortState, disabled: isDisabled, onPick: pickEffort })));
}

export function mountModelPicker(ctx) {
  ctx.inject(['slots', 'modelDirectories'], child => {
    const slots = readService(child, 'slots');
    const modelDirs = readService(child, 'modelDirectories');
    if (!slots || typeof modelDirs?.directoryFor !== 'function') return;

    let unregisterSlot = null;
    let stopped = false;

    const syncEnabled = enabled => {
      if (stopped) return;
      if (enabled && !unregisterSlot) {
        unregisterSlot = slots.inject('conversation.input.model', () => {
          const priority = pickSlotPriority(slots, 'conversation.input.model');
          return slots.register({
            name: 'conversation.input.model',
            priority,
            inject: sessionId => {
              const dir = modelDirs.directoryFor(sessionId);
              const sessions = readService(child, 'sessions');
              const available = typeof sessions?.subagentAddress === 'function' ? sessions.subagentAddress(sessionId) === undefined : true;
              return {
                sessionId,
                available,
                directory: dir?.store,
                load: () => { if (available) Promise.resolve(dir?.load?.()).catch(() => {}); },
                select: selection => (available ? Promise.resolve(dir?.select?.(selection)) : Promise.resolve(undefined)),
              };
            },
          }, props => h(ModelPicker, { ...props, ctx: child, modelDirectories: modelDirs }));
        });
      } else if (!enabled && unregisterSlot) {
        unregisterSlot();
        unregisterSlot = null;
      }
    };

    const stopWatch = watchThemeConfig(child, cfg => syncEnabled(cfg.enhancedModelPicker));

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
