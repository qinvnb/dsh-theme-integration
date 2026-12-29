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

// The list is at most 320px tall. Names and optional descriptions each
// occupy one line, so we can place rows without measuring offscreen buttons.
const LIST_HEIGHT = 320;
const ITEM_HEIGHT = 34;
const DESCRIBED_HEIGHT = 45;
const ITEM_GAP = 2;
const LIST_PADDING = 6;
const OVERSCAN = 4;
// A full window (including overscan and a pinned row) holds at most
// 20 buttons. Keep smaller directories on the native list path.
const VIRTUAL_THRESHOLD = 24;

const VENDOR_LABELS = Object.freeze({
  claude: 'Claude',
  openai: 'OpenAI',
  gemini: 'Gemini',
  deepseek: 'DeepSeek',
  grok: 'Grok',
  kimi: 'Kimi',
  glm: 'GLM',
  qwen: 'Qwen',
  llama: 'Llama',
  mistral: 'Mistral',
  minimax: 'MiniMax',
  doubao: 'Doubao',
  cursor: 'Cursor',
  antigravity: 'Antigravity',
  generic: 'Other',
});

const pickerStyles = `
.ti-mp-seat{display:inline-flex;align-items:center;gap:2px;height:28px;min-width:0;max-width:100%;font:inherit;color:var(--dsw-alias-label-secondary)}
.ti-mp-seat .ti-popup>summary{height:28px;min-height:28px;padding:0 8px;gap:6px;border-radius:7px;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);transition:background-color 120ms ease,color 120ms ease}
.ti-mp-seat .ti-mp-effort-popup>summary{padding:0 7px;gap:4px}
.ti-mp-label{min-width:0;max-width:188px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-effort-trigger{min-width:0;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;color:var(--dsw-alias-label-secondary);transition:color 140ms ease}
.ti-mp-effort-trigger[data-effort-accent=medium],.ti-mp-effort-trigger[data-effort-accent=high]{color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-effort-trigger[data-effort-accent=apex]{color:#8b7ad0}
.ti-mp-chev{width:13px!important;height:13px!important;color:var(--dsw-alias-label-tertiary);flex:none}
.ti-mp-model-popup>.ti-popup-panel{width:352px;padding:0;overflow:hidden;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff);box-shadow:0 12px 34px rgba(15,23,42,.14),0 2px 8px rgba(15,23,42,.06)}
.ti-mp-effort-popup>.ti-popup-panel{width:272px;padding:10px 12px 11px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff);box-shadow:0 12px 34px rgba(15,23,42,.14),0 2px 8px rgba(15,23,42,.06)}
body[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,body[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-model-popup>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-effort-popup>.ti-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 10px 30px rgba(0,0,0,.68),0 2px 8px rgba(0,0,0,.45)}
.ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,.ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(255,255,255,.90);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
body[data-ds-dark-theme] .ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,body[data-ds-dark-theme] .ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-model-popup[data-surface=frosted]>.ti-popup-panel,[data-ds-dark-theme] .ti-mp-effort-popup[data-surface=frosted]>.ti-popup-panel{background:rgba(34,36,42,.88);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}
.ti-mp-menu{display:flex;flex-direction:column;min-width:0;max-height:inherit}
.ti-mp-head{flex:none;display:flex;flex-direction:column;gap:7px;padding:8px 8px 7px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.14))}
.ti-mp-search-wrap{position:relative;display:flex;align-items:center}
.ti-mp-search-wrap>.ti-mp-search-icon{position:absolute;left:9px;width:13px;height:13px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.ti-mp-search{width:100%;height:32px;box-sizing:border-box;padding:0 28px 0 28px;border:1px solid transparent;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none;transition:border-color 120ms ease,background-color 120ms ease}
.ti-mp-search:focus{border-color:var(--ti-accent,var(--dsw-alias-border-l3));background:var(--dsw-alias-bg-layer-2,#ffffff)}
body[data-ds-dark-theme] .ti-mp-search:focus{background:var(--dsw-alias-bg-layer-3,#323236)}
.ti-mp-clear{position:absolute;right:5px;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.ti-mp-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08));color:var(--dsw-alias-label-primary)}
.ti-mp-pills{display:flex;flex-wrap:wrap;align-items:center;gap:5px 4px;padding:0 1px}
.ti-mp-pill{display:inline-flex;align-items:center;gap:4px;flex:none;height:23px;padding:0 8px;border:1px solid transparent;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04));color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:14px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background-color 100ms ease,color 100ms ease,border-color 100ms ease}
.ti-mp-pill:hover{color:var(--dsw-alias-label-primary)}
.ti-mp-pill[aria-pressed=true]{border-color:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 55%,transparent);background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 12%,transparent);color:var(--dsw-alias-label-primary)}
.ti-mp-list{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:${ITEM_GAP}px;max-height:${LIST_HEIGHT}px;overflow-y:auto;padding:${LIST_PADDING}px}
.ti-mp-window{flex:none;position:relative;overflow-anchor:none}
.ti-mp-window>.ti-mp-item{position:absolute;left:0}
.ti-mp-window>.ti-mp-rule{position:absolute;left:6px;right:6px;margin:0;height:14px}
.ti-mp-rule{display:flex;align-items:center;gap:6px;margin:6px 6px 3px;flex:none}
.ti-mp-list>.ti-mp-rule:first-child{margin-top:2px}
.ti-mp-rule-name{flex:none;font-size:11px;line-height:14px;font-weight:500;color:var(--dsw-alias-label-tertiary,#91888a);letter-spacing:.02em}
.ti-mp-rule:after{content:"";flex:1;height:0;border-top:1px solid var(--dsw-alias-border-l1,#e9e9e9)}
.ti-mp-item{display:flex;align-items:center;gap:9px;width:100%;min-height:${ITEM_HEIGHT}px;padding:6px 8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:18px;text-align:left;cursor:pointer;box-sizing:border-box;transition:background-color 100ms ease,box-shadow 100ms ease}
.ti-mp-item:hover,.ti-mp-item[aria-selected=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.ti-mp-item[data-highlighted=true]{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.08));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 48%,transparent)}
.ti-mp-item:focus-visible{outline:2px solid var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757));outline-offset:-1px}
.ti-mp-item-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.ti-mp-item-line{display:flex;align-items:center;gap:5px;min-width:0}
.ti-mp-item-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.ti-mp-item-tag{flex:none;padding:0 5px;border-radius:4px;background:var(--dsw-alias-interactive-bg-hover-solid,rgba(0,0,0,.08));color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;line-height:16px}
.ti-mp-item-tag-reason{background:color-mix(in srgb,var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757)) 14%,transparent);color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-item-desc{font-size:11px;line-height:14px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ti-mp-item-check{flex:none;color:var(--ti-accent,var(--dsw-alias-state-business-primary,#d97757))}
.ti-mp-empty{padding:20px 8px;text-align:center;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.ti-mp-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-top:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,.14));font-size:10.5px;line-height:14px;color:var(--dsw-alias-label-tertiary)}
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

function useStoreSubscription(store) {
  return React.useCallback(listener =>
    typeof store?.subscribe === 'function' ? store.subscribe(listener) : () => {}, [store]);
}

function readUiSessionKey(current) {
  if (typeof current?.getSnapshot === 'function') return current.getSnapshot()?.key ?? null;
  return current?.value?.key ?? null;
}

const DEFAULT_PICKER_PREFS = Object.freeze({
  surface: 'solid',
  showVendorPills: true,
  showDescriptions: true,
});

function createPickerPrefsStore(initial = DEFAULT_PICKER_PREFS) {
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
        state.surface === next.surface &&
        state.showVendorPills === next.showVendorPills &&
        state.showDescriptions === next.showDescriptions
      ) {
        return;
      }
      state = next;
      for (const fn of [...listeners]) fn();
    },
  };
}

function indexModels(groups) {
  const vendors = new Set();
  let total = 0;
  const indexed = [];
  for (const group of groups ?? []) {
    if (!Array.isArray(group?.models) || !group.models.length) continue;
    const items = group.models.map(model => {
      const brand = detectModelBrand(model.id, model.name, group.id);
      vendors.add(brand);
      const search = `${model.name ?? ''} ${model.id ?? ''} ${group.name ?? ''} ${group.id ?? ''} ${brand}`.toLowerCase();
      return { model, brand, search, groupId: group.id, key: JSON.stringify([group.id, model.id]) };
    });
    total += items.length;
    indexed.push({ id: group.id, name: group.name, items });
  }
  return { groups: indexed, total, vendors };
}

function filterModels(catalog, keyword, vendor, listboxId, showDescriptions) {
  const options = [];
  let groupCount = 0;
  for (const group of catalog?.groups ?? []) {
    const start = options.length;
    for (const item of group.items) {
      if (vendor !== 'all' && item.brand !== vendor) continue;
      if (keyword && !item.search.includes(keyword)) continue;
      const index = options.length;
      options.push({ item, index, optionId: `${listboxId}-opt-${index}` });
    }
    if (options.length > start) {
      options[start].heading = group;
      groupCount++;
    }
  }
  if (groupCount === 1) options[0].heading = null;
  if (options.length < VIRTUAL_THRESHOLD) return { options, virtualHeight: 0 };

  let offset = 0;
  for (const option of options) {
    if (option.heading) {
      // Match the rule's first/subsequent margin, text line and bottom gap.
      option.headingTop = offset + (option.index === 0 ? 2 : 6);
      offset = option.headingTop + 14 + 3 + ITEM_GAP;
    }
    option.top = offset;
    option.height = showDescriptions && option.item.model.description ? DESCRIBED_HEIGHT : ITEM_HEIGHT;
    offset += option.height + ITEM_GAP;
  }
  return { options, virtualHeight: offset - ITEM_GAP };
}

function firstVisibleIndex(options, scrollTop) {
  let lo = 0;
  let hi = options.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    const option = options[mid];
    if (option.top + option.height < scrollTop) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function visibleOptions(options, first, active) {
  // On open the list has not been measured yet. Start near the selected
  // model so the initial commit doesn't also build a page of unrelated rows.
  if (first === null) {
    const row = options[active];
    first = firstVisibleIndex(options, row.top + row.height - LIST_HEIGHT);
  }
  first = Math.min(first, options.length - 1);
  const start = Math.max(0, first - OVERSCAN);
  const end = first + Math.ceil(LIST_HEIGHT / ITEM_HEIGHT) + 1 + OVERSCAN;
  const rows = options.slice(start, end);
  // Keep aria-activedescendant valid when the user scrolls away with a wheel.
  if (active < start) rows.unshift(options[active]);
  if (active >= end) rows.push(options[active]);
  return rows;
}

// Keep unchanged icons, labels and refs mounted when the highlight moves.
const ModelOption = React.memo(function ModelOption({
  item, index, optionId, top, height, setSize, selected, highlighted, disabled,
  optionRefs, setActiveIndex, selectModel, close, locale, showDescriptions,
}) {
  const { model, brand, groupId } = item;
  const label = formatPickerModelName(model.name || model.id, groupId);
  const hasReasoning = Array.isArray(model?.reasoning?.efforts) && model.reasoning.efforts.length > 0;
  return h('button', {
    id: optionId,
    ref: el => {
      if (el) optionRefs.current.set(optionId, el);
      else optionRefs.current.delete(optionId);
    },
    type: 'button',
    role: 'option',
    className: 'ti-mp-item',
    style: height ? { top, height } : undefined,
    'aria-posinset': index + 1,
    'aria-setsize': setSize,
    tabIndex: height ? -1 : undefined,
    disabled,
    'aria-selected': selected,
    'data-highlighted': highlighted ? 'true' : undefined,
    // Mounting or scrolling the list under a stationary cursor isn't a choice.
    onMouseMove: highlighted ? undefined : () => setActiveIndex(index),
    onClick: () => selectModel(groupId, model, close),
  },
  h(BrandIcon, { brand, size: 18 }),
  h('span', { className: 'ti-mp-item-copy' },
    h('span', { className: 'ti-mp-item-line' },
      h('span', { className: 'ti-mp-item-name' }, label),
      model.fast === true ? h('span', { className: 'ti-mp-item-tag' }, 'Fast') : null,
      hasReasoning ? h('span', { className: 'ti-mp-item-tag ti-mp-item-tag-reason' }, t(locale, 'reasoningTag')) : null),
    showDescriptions && model.description ? h('span', { className: 'ti-mp-item-desc' }, model.description) : null),
  selected ? h(Icon, { name: 'check', size: 14, className: 'ti-mp-item-check' }) : null);
});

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
  prefsStore,
} = {}) {
  useManagedStyle('model-picker', pickerStyles);
  const locale = useUiLocale(ctx);
  const pickerPrefs = React.useSyncExternalStore(
    useStoreSubscription(prefsStore),
    () => prefsStore?.getSnapshot?.() ?? DEFAULT_PICKER_PREFS,
    () => prefsStore?.getSnapshot?.() ?? DEFAULT_PICKER_PREFS,
  );
  const listboxId = React.useId();
  const searchInputRef = React.useRef(null);
  const listRef = React.useRef(null);
  const optionRefs = React.useRef(new Map());
  const [query, setQuery] = React.useState('');
  const [vendorFilter, setVendorFilter] = React.useState('all');
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(null);
  const [firstVisible, setFirstVisible] = React.useState(null);
  const sessionSource = readService(ctx, 'uiSession')?.current;
  const uiSessionKey = React.useSyncExternalStore(
    useStoreSubscription(sessionSource),
    () => readUiSessionKey(sessionSource),
    () => readUiSessionKey(sessionSource),
  );
  const sessionId = propSessionId ?? propSessionKey ?? uiSessionKey;
  const modelDirs = propModelDirs ?? readService(ctx, 'modelDirectories');
  const fallbackDir = !propDirectory?.subscribe && !propDirectory?.store && sessionId ? modelDirs?.directoryFor?.(sessionId) : null;
  const store = typeof propDirectory?.subscribe === 'function' ? propDirectory : (propDirectory?.store ?? fallbackDir?.store ?? null);
  const loadFn = React.useMemo(() => propLoad ?? (fallbackDir?.load
    ? () => fallbackDir.load() : propDirectory?.load ? () => propDirectory.load() : undefined),
  [propLoad, fallbackDir, propDirectory]);
  const selectFn = React.useMemo(() => propSelect ?? (fallbackDir?.select
    ? s => fallbackDir.select(s) : propDirectory?.select ? s => propDirectory.select(s) : undefined),
  [propSelect, fallbackDir, propDirectory]);
  const isDisabled = Boolean(propDisabled || locked || available === false);
  const snapshot = React.useSyncExternalStore(
    useStoreSubscription(store),
    () => store?.getSnapshot?.() ?? null,
    () => store?.getSnapshot?.() ?? null,
  );
  React.useEffect(() => {
    if (loadFn && (!snapshot || snapshot.status === 'idle')) {
      Promise.resolve(loadFn()).catch(() => {});
    }
  }, [loadFn, snapshot?.status]);

  const current = snapshot?.current ?? null;
  const activeModel = React.useMemo(() => {
    if (!current) return null;
    const group = snapshot.groups?.find(group => group?.id === current.provider);
    return group?.models?.find(model => model.id === current.model);
  }, [snapshot?.groups, current?.provider, current?.model]);
  const activeBrand = detectModelBrand(activeModel?.id ?? current?.model, activeModel?.name, current?.provider);
  const rawName = activeModel?.name ?? current?.model ?? (snapshot?.status === 'loading' ? t(locale, 'loadingModels') : t(locale, 'selectModel'));
  const displayName = formatPickerModelName(rawName, current?.provider) || t(locale, 'selectModel');
  const effortState = React.useMemo(() => resolveEffortState(snapshot, locale), [snapshot, locale]);
  const effortAccent = resolveEffortAccent(effortState);

  const catalog = React.useMemo(() => menuOpen ? indexModels(snapshot?.groups) : null, [menuOpen, snapshot?.groups]);
  const keyword = query.trim().toLowerCase();
  const showSearch = catalog?.total > 4 || keyword.length > 0;
  const showVendorPills = pickerPrefs.showVendorPills !== false && catalog?.vendors.size >= 2;
  const showDescriptions = pickerPrefs.showDescriptions !== false;
  const popupSurface = pickerPrefs.surface === 'frosted' ? 'frosted' : 'solid';
  const activeVendorFilter = showVendorPills && catalog.vendors.has(vendorFilter) ? vendorFilter : 'all';
  const { options: flatOptions, virtualHeight } = React.useMemo(
    () => filterModels(catalog, keyword, activeVendorFilter, listboxId, showDescriptions),
    [catalog, keyword, activeVendorFilter, listboxId, showDescriptions],
  );
  const selectedIndex = React.useMemo(() => flatOptions.findIndex(
    ({ item }) => item.groupId === current?.provider && item.model.id === current?.model,
  ), [flatOptions, current?.provider, current?.model]);
  const highlightedIndex = flatOptions.length === 0
    ? -1
    : Math.max(0, Math.min(flatOptions.length - 1, activeIndex ?? selectedIndex));
  const highlightedOption = highlightedIndex >= 0 ? flatOptions[highlightedIndex] : null;

  const scrollOptionIntoView = idx => {
    const option = flatOptions[idx];
    if (!option) return;
    const list = listRef.current;
    if (!list) return;
    if (!virtualHeight) {
      if (!idx) list.scrollTop = 0;
      else optionRefs.current.get(option.optionId)?.scrollIntoView?.({ block: 'nearest' });
      return;
    }
    // Keyboard navigation can jump to an option that has no DOM node yet.
    const top = idx === 0 ? 0 : option.top;
    const bottom = option.top + option.height + 2 * LIST_PADDING;
    if (list.scrollTop > top) list.scrollTop = top;
    else if (list.scrollTop + list.clientHeight < bottom) list.scrollTop = bottom - list.clientHeight;
    setFirstVisible(firstVisibleIndex(flatOptions, list.scrollTop));
  };

  const selectModel = React.useCallback((provider, model, close) => {
    if (isDisabled) return;
    const defaultEffort = model?.reasoning?.defaultEffort;
    Promise.resolve(selectFn?.({
      provider,
      model: model.id,
      ...(defaultEffort === undefined ? {} : { reasoningEffort: defaultEffort }),
    })).catch(() => {});
    // Native details emits toggle asynchronously. Unmount before clearing
    // the search, otherwise the entire unfiltered list renders once on close.
    setMenuOpen(false);
    setQuery('');
    setVendorFilter('all');
    close?.();
  }, [isDisabled, selectFn]);

  const handleModelOpenChange = open => {
    setMenuOpen(open);
    setActiveIndex(null);
    setFirstVisible(null);
    if (!open) {
      setQuery('');
      setVendorFilter('all');
    }
  };

  const resetListPosition = () => {
    setActiveIndex(0);
    setFirstVisible(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  };

  // The directory can arrive after opening. Focus once the options are mounted.
  const readyToFocus = menuOpen && !isDisabled && catalog.total > 0;
  React.useLayoutEffect(() => {
    if (!readyToFocus) return;
    const initial = optionRefs.current.get(highlightedOption?.optionId);
    (searchInputRef.current ?? initial)?.focus?.({ preventScroll: true });
  }, [readyToFocus]);

  // Reposition after filtering or replacing the directory, never on hover.
  React.useLayoutEffect(() => {
    if (readyToFocus) scrollOptionIntoView(highlightedIndex);
  }, [readyToFocus, flatOptions]);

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
      selectModel(highlightedOption.item.groupId, highlightedOption.item.model, close);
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
  const showHeader = showSearch || showVendorPills;

  const renderOptions = close => {
    if (!flatOptions.length) {
      return h('div', { className: 'ti-mp-empty' }, t(locale, catalog.total
        ? 'noMatchingModels' : snapshot?.status === 'loading' ? 'loadingModels' : 'noAvailableModels'));
    }
    const visible = virtualHeight
      ? visibleOptions(flatOptions, firstVisible, highlightedIndex)
      : flatOptions;
    const rows = [];
    for (const option of visible) {
      const { heading, item, index, optionId, top, height } = option;
      if (heading) {
        rows.push(h('div', {
          key: 'g:' + heading.id, className: 'ti-mp-rule', role: 'presentation',
          style: virtualHeight ? { top: option.headingTop } : undefined,
        }, h('span', { className: 'ti-mp-rule-name' }, heading.name || heading.id)));
      }
      rows.push(h(ModelOption, {
        key: item.key, item, index, optionId, top, height, setSize: flatOptions.length,
        selected: index === selectedIndex,
        highlighted: index === highlightedIndex,
        disabled: isDisabled,
        optionRefs, setActiveIndex, selectModel, close, locale, showDescriptions,
      }));
    }
    return virtualHeight
      ? h('div', { className: 'ti-mp-window', role: 'presentation', style: { height: virtualHeight } }, rows)
      : rows;
  };

  return h('span', { className: 'ti-mp-seat', 'data-ti-enhanced-model-picker': 'true' },
    h(Popup, {
      className: 'ti-mp-model-popup',
      surface: popupSurface,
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
    }, close => menuOpen && h('div', {
      className: 'ti-mp-menu',
      onKeyDown: event => handleMenuKeyDown(event, close),
    },
      showHeader && h('div', { className: 'ti-mp-head' },
        showSearch && h('div', { className: 'ti-mp-search-wrap' },
          h(Icon, { name: 'search', size: 13, className: 'ti-mp-search-icon' }),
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
              resetListPosition();
            },
          }),
          query ? h('button', {
            type: 'button',
            className: 'ti-mp-clear',
            'aria-label': t(locale, 'clearSearchAria'),
            onClick: () => {
              setQuery('');
              resetListPosition();
              searchInputRef.current?.focus?.({ preventScroll: true });
            },
          }, h(Icon, { name: 'x', size: 12 })) : null),
        showVendorPills && h('div', { className: 'ti-mp-pills', role: 'group', 'aria-label': t(locale, 'vendorFilterAria') },
          h('button', {
            type: 'button',
            className: 'ti-mp-pill',
            'aria-pressed': activeVendorFilter === 'all',
            onClick: () => {
              setVendorFilter('all');
              resetListPosition();
            },
          }, t(locale, 'allVendors')),
          ...Array.from(catalog.vendors, brand => h('button', {
            key: brand,
            type: 'button',
            className: 'ti-mp-pill',
            'aria-pressed': activeVendorFilter === brand,
            onClick: () => {
              setVendorFilter(brand);
              resetListPosition();
            },
          },
          h(BrandIcon, { brand, size: 12 }),
          VENDOR_LABELS[brand] ?? brand)))),
      h('div', {
        ref: listRef, id: listboxId, className: 'ti-mp-list', role: 'listbox', 'aria-label': t(locale, 'modelListAria'),
        onScroll: virtualHeight
          ? event => setFirstVisible(firstVisibleIndex(flatOptions, event.currentTarget.scrollTop))
          : undefined,
      }, renderOptions(close)),
      h('div', { className: 'ti-mp-foot' },
        h('span', null, t(locale, 'pickerFooterHint')),
        h('span', null, t(locale, 'pickerCount', { count: flatOptions.length }))))),
    effortState.efforts.length > 0 && h(Popup, {
      className: 'ti-mp-effort-popup',
      surface: popupSurface,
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

    const prefsStore = createPickerPrefsStore();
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
          }, props => h(ModelPicker, { ...props, ctx: child, modelDirectories: modelDirs, prefsStore }));
        });
      } else if (!enabled && unregisterSlot) {
        unregisterSlot();
        unregisterSlot = null;
      }
    };

    const stopWatch = watchThemeConfig(child, cfg => {
      prefsStore.set({
        surface: cfg.pickerSurface === 'frosted' ? 'frosted' : 'solid',
        showVendorPills: cfg.pickerShowVendorPills !== false,
        showDescriptions: cfg.pickerShowDescriptions !== false,
      });
      syncEnabled(cfg.enhancedModelPicker);
    });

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
