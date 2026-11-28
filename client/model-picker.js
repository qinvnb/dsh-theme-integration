import React from 'react';
import { IconChevronDownOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives';
import { BrandIcon } from './brand-icons.js';
import { Icon } from './icons.js';
import { t, useUiLocale } from './i18n.js';
import { Popup } from './popup.js';
import {
  detectModelBrand,
  formatEffortLabel,
  formatPickerModelName,
  resolveEffortAccent,
  resolveEffortState,
} from './model-brands.js';
import { pickSlotPriority, readService, watchThemeConfig } from './service-utils.js';
import { useManagedStyle } from './style-manager.js';

const h = React.createElement;

const pickerStyles = `
.ti-mp-seat{display:inline-flex;align-items:center;gap:2px;height:28px;min-width:0;max-width:100%;font:inherit;color:var(--dsw-alias-label-secondary)}
.ti-mp-seat .ti-popup>summary{height:28px;min-height:28px;padding:0 8px;gap:6px;border-radius:7px;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);transition:background-color 120ms ease,color 120ms ease}
.ti-mp-seat .ti-mp-effort-popup>summary{padding:0 7px;gap:4px}
.ti-mp-label{min-width:0;max-width:188px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-effort-trigger{min-width:0;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;color:var(--dsw-alias-label-secondary);transition:color 140ms ease}
.ti-mp-effort-trigger[data-effort-accent=medium],.ti-mp-effort-trigger[data-effort-accent=high]{color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-effort-trigger[data-effort-accent=apex]{color:#8b7ad0}
.ti-mp-chev{width:13px!important;height:13px!important;color:var(--dsw-alias-label-tertiary);flex:none}
.ti-mp-model-popup>.ti-popup-panel{width:296px;padding:6px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#ffffff);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06)}
.ti-mp-effort-popup>.ti-popup-panel{width:268px;padding:8px 10px 9px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#ffffff);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06)}
body[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,body[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 8px 28px rgba(0,0,0,.65),0 2px 8px rgba(0,0,0,.45)}
.ti-mp-menu{display:flex;flex-direction:column;min-width:0}
.ti-mp-search-wrap{position:relative;display:flex;align-items:center;margin:2px 2px 6px}
.ti-mp-search-wrap>svg{position:absolute;left:9px;width:13px;height:13px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.ti-mp-search{width:100%;height:30px;box-sizing:border-box;padding:0 9px 0 28px;border:1px solid transparent;border-radius:7px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;outline:none;transition:border-color 120ms ease,background-color 120ms ease}
.ti-mp-search:focus{border-color:var(--ti-accent,var(--dsw-alias-border-l3));background:var(--dsw-alias-bg-layer-1,#ffffff)}
body[data-ds-dark-theme] .ti-mp-search:focus{background:var(--dsw-alias-bg-layer-3,#323236)}
.ti-mp-list{display:flex;flex-direction:column;gap:2px;max-height:336px;overflow-y:auto;padding:1px}
.ti-mp-rule{display:flex;align-items:center;gap:6px;margin:6px 6px 3px;flex:none}
.ti-mp-rule:first-child{margin-top:2px}
.ti-mp-rule-name{flex:none;font-size:11px;line-height:14px;font-weight:500;color:var(--dsw-alias-label-tertiary,#91888a);letter-spacing:.02em}
.ti-mp-rule:after{content:"";flex:1;height:0;border-top:1px solid var(--dsw-alias-border-l1,#e9e9e9)}
.ti-mp-item{display:flex;align-items:center;gap:9px;width:100%;min-height:32px;padding:5px 8px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:18px;text-align:left;cursor:pointer;box-sizing:border-box;transition:background-color 100ms ease,box-shadow 100ms ease}
.ti-mp-item:hover,.ti-mp-item[aria-selected=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.ti-mp-item[data-highlighted=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 45%,transparent)}
.ti-mp-item:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757));outline-offset:-1px}
.ti-mp-item-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.ti-mp-item-line{display:flex;align-items:center;gap:6px;min-width:0}
.ti-mp-item-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-item-tag{flex:none;padding:0 5px;border-radius:4px;background:var(--dsw-alias-interactive-bg-hover-solid,rgba(0,0,0,.08));color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;line-height:16px}
.ti-mp-item-desc{font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ti-mp-item-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-empty{padding:16px 8px;text-align:center;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-effort{display:flex;flex-direction:column;gap:4px;min-width:0;user-select:none;-webkit-user-select:none}
.ti-mp-effort-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.ti-mp-effort-label{font-size:12.5px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.ti-mp-effort-val{font-size:12.5px;line-height:16px;font-weight:600;color:var(--dsw-alias-label-primary);transition:color 140ms ease}
.ti-mp-effort[data-accent=medium] .ti-mp-effort-val,.ti-mp-effort[data-accent=high] .ti-mp-effort-val{color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-effort[data-accent=apex] .ti-mp-effort-val{color:#8b7ad0}
.ti-mp-effort-ends{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-effort-track{position:relative;height:30px;margin-top:2px;cursor:pointer;touch-action:none}
.ti-mp-effort-track[aria-disabled=true]{cursor:default;opacity:.55}
.ti-mp-effort-track:before{content:"";position:absolute;left:0;right:0;top:50%;height:24px;margin-top:-12px;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.07))}
.ti-mp-effort-track:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757));outline-offset:2px;border-radius:9px}
.ti-mp-effort-fill{position:absolute;left:0;top:50%;height:24px;margin-top:-12px;border-radius:8px 0 0 8px;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 22%,transparent);pointer-events:none;transition:width 140ms cubic-bezier(.22,1,.36,1),background-color 140ms ease}
.ti-mp-effort[data-apex=true] .ti-mp-effort-fill{background:color-mix(in srgb,#8b7ad0 26%,transparent)}
.ti-mp-effort[data-dragging=true] .ti-mp-effort-fill{transition:none}
.ti-mp-effort-ticks{position:absolute;inset:0;pointer-events:none}
.ti-mp-effort-tick{position:absolute;top:50%;width:4px;height:4px;margin-top:-2px;transform:translate(-50%);border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-label-primary,#161616) 28%,transparent)}
.ti-mp-effort-knob{position:absolute;top:50%;width:16px;height:28px;margin-top:-14px;border-radius:5px;background:#ffffff;box-shadow:0 1px 3px #14141347,0 0 0 1px #14141312;pointer-events:none;transition:left 140ms cubic-bezier(.22,1,.36,1),transform 120ms ease,box-shadow 140ms ease,background-color 140ms ease}
body[data-ds-dark-theme] .ti-mp-effort-knob,[data-ds-dark-theme] .ti-mp-effort-knob{background:#f5f4f0;box-shadow:0 1px 4px #0000008c,0 0 0 1px #ffffff24}
.ti-mp-effort[data-dragging=true] .ti-mp-effort-knob{transform:scale(1.08);transition:transform 100ms ease,box-shadow 140ms ease,background-color 140ms ease}
.ti-mp-effort[data-apex=true] .ti-mp-effort-knob{background:color-mix(in srgb,#8b7ad0 18%,#ffffff);box-shadow:0 0 10px color-mix(in srgb,#8b7ad0 75%,transparent),0 0 0 1px color-mix(in srgb,#8b7ad0 35%,transparent)}
.ti-mp-effort-scale{display:flex;align-items:center;justify-content:space-between;gap:2px;margin-top:2px}
.ti-mp-step{flex:1;min-width:0;padding:3px 2px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:11px;line-height:14px;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 120ms ease,background-color 120ms ease}
.ti-mp-step:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary)}
.ti-mp-step[aria-pressed=true]{color:var(--dsw-alias-label-primary);font-weight:600}
`;

function EffortSlider({ effortState, disabled, locale, onPick }) {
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
    className: 'ti-mp-effort',
    'data-accent': accent,
    'data-dragging': dragIndex !== null ? 'true' : undefined,
    'data-apex': isApex ? 'true' : undefined,
  },
  h('div', { className: 'ti-mp-effort-head' },
    h('span', { className: 'ti-mp-effort-label' }, t(locale, 'effortLabel')),
    h('span', { className: 'ti-mp-effort-val' }, formatEffortLabel(displayEffort, locale))),
  h('div', { className: 'ti-mp-effort-ends' },
    h('span', null, effortState.ends[0]),
    h('span', null, effortState.ends[1])),
  h('div', {
    ref: trackRef,
    role: 'slider',
    tabIndex: sliderDisabled ? -1 : 0,
    className: 'ti-mp-effort-track',
    'aria-label': t(locale, 'effortSliderAria'),
    'aria-disabled': sliderDisabled ? 'true' : undefined,
    'aria-valuemin': 0,
    'aria-valuemax': maxIndex,
    'aria-valuenow': displayIndex,
    'aria-valuetext': formatEffortLabel(displayEffort, locale),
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
  h('div', { className: 'ti-mp-effort-fill', style: { width: fillWidth } }),
  h('div', { className: 'ti-mp-effort-ticks' },
    efforts.map((effort, i) => h('span', {
      key: effort.id,
      className: 'ti-mp-effort-tick',
      style: { left: count <= 1 ? '50%' : `calc(8px + (100% - 16px) * ${i / maxIndex})` },
    }))),
  h('div', { className: 'ti-mp-effort-knob', style: { left: knobLeft } })),
  h('div', { className: 'ti-mp-effort-scale', role: 'group', 'aria-label': t(locale, 'effortScaleAria') },
    ...efforts.map((effort, idx) => h('button', {
      key: effort.id,
      type: 'button',
      className: 'ti-mp-step',
      disabled,
      'aria-pressed': idx === displayIndex,
      onClick: () => {
        if (!disabled && idx !== index) onPick(idx);
      },
    }, formatEffortLabel(effort, locale)))));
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
  useManagedStyle('model-picker', pickerStyles);
  const locale = useUiLocale(ctx);
  const listboxId = React.useId();
  const searchInputRef = React.useRef(null);
  const optionRefs = React.useRef(new Map());
  const [query, setQuery] = React.useState('');
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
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
  const rawName = activeModel?.name ?? current?.model ?? (snapshot?.status === 'loading' ? t(locale, 'loadingModels') : t(locale, 'selectModel'));
  const displayName = formatPickerModelName(rawName, current?.provider) || t(locale, 'selectModel');
  const effortState = resolveEffortState(snapshot, locale);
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

  const flatOptions = [];
  const optionIndexByKey = new Map();
  for (const group of filteredGroups) {
    for (const model of group.models) {
      const key = `${group.id}:${model.id}`;
      const idx = flatOptions.length;
      const optionId = `${listboxId}-opt-${idx}`;
      const selected = current?.provider === group.id && current?.model === model.id;
      flatOptions.push({ key, groupId: group.id, model, optionId, selected });
      optionIndexByKey.set(key, idx);
    }
  }
  const highlightedIndex = flatOptions.length === 0
    ? -1
    : Math.max(0, Math.min(flatOptions.length - 1, activeIndex));
  const highlightedOption = highlightedIndex >= 0 ? flatOptions[highlightedIndex] : null;

  const scrollOptionIntoView = idx => {
    const option = flatOptions[idx];
    if (!option) return;
    optionRefs.current.get(option.optionId)?.scrollIntoView?.({ block: 'nearest' });
  };

  const selectModel = (provider, model, close) => {
    if (isDisabled) return;
    const defaultEffort = model?.reasoning?.defaultEffort;
    Promise.resolve(selectFn?.({
      provider,
      model: model.id,
      ...(defaultEffort === undefined ? {} : { reasoningEffort: defaultEffort }),
    })).catch(() => {});
    setQuery('');
    close?.();
  };

  const handleModelOpenChange = open => {
    setMenuOpen(open);
    if (open) {
      const selectedIdx = flatOptions.findIndex(item => item.selected);
      const initialIdx = selectedIdx >= 0 ? selectedIdx : 0;
      setActiveIndex(initialIdx);
      const focusTarget = () => {
        if (searchInputRef.current && !isDisabled) {
          searchInputRef.current.focus?.({ preventScroll: true });
        } else if (flatOptions[initialIdx]) {
          optionRefs.current.get(flatOptions[initialIdx].optionId)?.focus?.({ preventScroll: true });
        }
        scrollOptionIntoView(initialIdx);
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(focusTarget);
      } else {
        focusTarget();
      }
    } else {
      setQuery('');
    }
  };

  const handleMenuKeyDown = (event, close) => {
    if (isDisabled || !flatOptions.length) return;
    const key = event.key;
    if (key === 'ArrowDown') {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = (highlightedIndex + 1) % flatOptions.length;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if (key === 'ArrowUp') {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = (highlightedIndex - 1 + flatOptions.length) % flatOptions.length;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if ((key === 'Home' || key === 'End') && event.target !== searchInputRef.current) {
      event.preventDefault?.();
      event.stopPropagation?.();
      const next = key === 'Home' ? 0 : flatOptions.length - 1;
      setActiveIndex(next);
      scrollOptionIntoView(next);
      return;
    }
    if (key === 'Enter' && highlightedOption) {
      event.preventDefault?.();
      event.stopPropagation?.();
      selectModel(highlightedOption.groupId, highlightedOption.model, close);
    }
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

  const disabledReason = available === false
    ? t(locale, 'modelUnavailable')
    : locked
      ? t(locale, 'modelLocked')
      : undefined;
  const activeEffortLabel = formatEffortLabel(effortState.activeEffort, locale);

  return h('span', { className: 'ti-mp-seat', 'data-ti-enhanced-model-picker': 'true' },
    h(Popup, {
      className: 'ti-mp-model-popup',
      label: disabledReason
        ? t(locale, 'disabledModelAria', { reason: disabledReason, name: displayName })
        : t(locale, 'selectModelAria', { name: displayName }),
      title: disabledReason,
      disabled: isDisabled,
      onOpenChange: handleModelOpenChange,
      trigger: [
        h(BrandIcon, { key: 'brand', brand: activeBrand, size: 16 }),
        h('span', { key: 'label', className: 'ti-mp-label' }, displayName),
        h(IconChevronDownOutlineRegular, { key: 'chev', className: 'ti-mp-chev', 'aria-hidden': true }),
      ],
    }, close => h('div', {
      className: 'ti-mp-menu',
      onKeyDown: event => handleMenuKeyDown(event, close),
    },
      showSearch && h('div', { className: 'ti-mp-search-wrap' },
        h(Icon, { name: 'search', size: 13 }),
        h('input', {
          ref: searchInputRef,
          type: 'search',
          role: 'combobox',
          className: 'ti-mp-search',
          'aria-label': t(locale, 'searchModelsAria'),
          'aria-expanded': menuOpen,
          'aria-controls': listboxId,
          'aria-activedescendant': highlightedOption?.optionId,
          placeholder: t(locale, 'searchModelsPlaceholder'),
          value: query,
          disabled: isDisabled,
          onChange: event => {
            setQuery(event.target.value);
            setActiveIndex(0);
          },
        })),
      h('div', { id: listboxId, className: 'ti-mp-list', role: 'listbox', 'aria-label': t(locale, 'modelListAria') },
        !filteredGroups.length
          ? h('div', { className: 'ti-mp-empty' }, groups.length ? t(locale, 'noMatchingModels') : t(locale, 'noAvailableModels'))
          : filteredGroups.flatMap(group => [
            filteredGroups.length > 1
              ? h('div', { key: 'g:' + group.id, className: 'ti-mp-rule', role: 'presentation' },
                h('span', { className: 'ti-mp-rule-name' }, group.name || group.id))
              : null,
            ...group.models.map(model => {
              const key = `${group.id}:${model.id}`;
              const flatIdx = optionIndexByKey.get(key) ?? -1;
              const option = flatIdx >= 0 ? flatOptions[flatIdx] : null;
              const selected = Boolean(option?.selected);
              const highlighted = flatIdx === highlightedIndex;
              const brand = detectModelBrand(model.id, model.name, group.id);
              const label = formatPickerModelName(model.name || model.id, group.id);
              return h('button', {
                key,
                id: option?.optionId,
                ref: el => {
                  if (!option) return;
                  if (el) optionRefs.current.set(option.optionId, el);
                  else optionRefs.current.delete(option.optionId);
                },
                type: 'button',
                role: 'option',
                className: 'ti-mp-item',
                disabled: isDisabled,
                'aria-selected': selected,
                'data-highlighted': highlighted ? 'true' : undefined,
                onMouseEnter: () => {
                  if (flatIdx >= 0) setActiveIndex(flatIdx);
                },
                onClick: () => selectModel(group.id, model, close),
              },
              h(BrandIcon, { brand, size: 18 }),
              h('span', { className: 'ti-mp-item-copy' },
                h('span', { className: 'ti-mp-item-line' },
                  h('span', { className: 'ti-mp-item-name' }, label),
                  model.fast === true ? h('span', { className: 'ti-mp-item-tag' }, 'Fast') : null),
                model.description ? h('span', { className: 'ti-mp-item-desc' }, model.description) : null),
              selected ? h(Icon, { name: 'check', size: 14, className: 'ti-mp-item-check' }) : null);
            }),
          ].filter(Boolean))))),
    effortState.efforts.length > 0 && h(Popup, {
      className: 'ti-mp-effort-popup',
      label: disabledReason
        ? t(locale, 'disabledEffortAria', { reason: disabledReason, label: activeEffortLabel })
        : t(locale, 'adjustEffortAria', { label: activeEffortLabel }),
      title: disabledReason,
      disabled: isDisabled,
      trigger: [
        h('span', {
          key: 'eff',
          className: 'ti-mp-effort-trigger',
          'data-effort-accent': effortAccent,
        }, activeEffortLabel),
        h(IconChevronDownOutlineRegular, { key: 'chev', className: 'ti-mp-chev', 'aria-hidden': true }),
      ],
    }, h(EffortSlider, { effortState, disabled: isDisabled, locale, onPick: pickEffort })));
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
