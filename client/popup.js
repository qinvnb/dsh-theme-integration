import React from 'react';

const h = React.createElement;

function attachDismiss(root) {
  const document = root.ownerDocument;
  function close(event) {
    if (event.type === 'keydown') {
      if (event.key !== 'Escape') return;
      root.open = false;
      event.preventDefault();
      root.querySelector('summary')?.focus({ preventScroll: true });
    } else if (!root.contains(event.target)) {
      root.open = false;
    }
    if (!root.open) listen(false);
  }
  function listen(enabled) {
    const method = enabled ? 'addEventListener' : 'removeEventListener';
    for (const type of ['pointerdown', 'focusin', 'keydown']) {
      document[method](type, close, true);
    }
  }
  const toggle = () => listen(root.open);
  root.addEventListener('toggle', toggle);
  toggle();
  return () => {
    root.removeEventListener('toggle', toggle);
    listen(false);
  };
}

function positionPopup(panel, anchor, view) {
  const edge = 12;
  const gap = 8;
  const above = Math.max(0, anchor.top - gap - edge);
  const below = Math.max(0, view.innerHeight - anchor.bottom - gap - edge);
  const useAbove = above >= 100 || above >= below;
  panel.style.maxHeight = Math.max(1, useAbove ? above : below) + 'px';
  panel.style.left = Math.max(
    edge,
    Math.min(view.innerWidth - panel.offsetWidth - edge, (anchor.left + anchor.right - panel.offsetWidth) / 2),
  ) + 'px';
  panel.style.top = (useAbove
    ? Math.max(edge, anchor.top - gap - panel.offsetHeight)
    : anchor.bottom + gap) + 'px';
}

const styles = `
.lt-popup{display:inline-flex;min-width:0;max-width:100%;font:inherit;color:inherit}
.lt-popup>summary{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:26px;box-sizing:border-box;padding:3px 6px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:inherit;font:inherit;font-variant-numeric:tabular-nums;cursor:pointer;list-style:none}
.lt-popup>summary::-webkit-details-marker{display:none}
.lt-popup>summary:hover,.lt-popup[open]>summary{background:var(--dsw-alias-interactive-bg-hover)}
.lt-popup>summary:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.lt-popup>summary svg{flex:none}
.lt-popup-panel{position:fixed;inset:auto;margin:0;z-index:1100;width:300px;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;padding:10px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#ffffff);color:var(--dsw-alias-label-primary,#161616);box-shadow:0 10px 32px rgba(15,23,42,.12),0 2px 8px rgba(15,23,42,.06);font-size:13px;line-height:20px;text-align:left}
body[data-ds-dark-theme] .lt-popup-panel,[data-ds-dark-theme] .lt-popup-panel{background:var(--dsw-alias-bg-layer-2,#262628);border-color:var(--dsw-alias-border-l2,#3a3a3d);box-shadow:0 8px 28px rgba(0,0,0,.65),0 2px 8px rgba(0,0,0,.45)}
`;

export function Popup({ label, trigger, children, className }) {
  const root = React.useRef(null);
  React.useEffect(() => {
    const element = root.current;
    if (!element) return;
    const cleanup = attachDismiss(element);
    const document = element.ownerDocument;
    const view = document.defaultView;
    const panel = element.querySelector('.lt-popup-panel');
    const position = () => {
      if (!element.open) return;
      positionPopup(panel, element.querySelector('summary').getBoundingClientRect(), view);
    };
    const toggle = () => {
      if (element.open) {
        if (!panel.matches(':popover-open')) panel.showPopover();
      } else if (panel.matches(':popover-open')) {
        panel.hidePopover();
      }
      const method = element.open ? 'addEventListener' : 'removeEventListener';
      view[method]('resize', position);
      document[method]('scroll', position, true);
      position();
    };
    element.addEventListener('toggle', toggle);
    return () => {
      cleanup();
      if (panel.matches(':popover-open')) panel.hidePopover();
      element.removeEventListener('toggle', toggle);
      view.removeEventListener('resize', position);
      document.removeEventListener('scroll', position, true);
    };
  }, []);

  return h('details', {
    ref: root,
    className: className ? 'lt-popup ' + className : 'lt-popup',
    name: 'dsh-lite-theme-popup',
  },
  h('style', null, styles),
  h('summary', { 'aria-label': label }, trigger),
  h('div', { className: 'lt-popup-panel', popover: 'manual' },
    typeof children === 'function' ? children(() => {
      if (root.current) {
        root.current.open = false;
        root.current.querySelector('summary')?.focus({ preventScroll: true });
      }
    }) : children));
}
