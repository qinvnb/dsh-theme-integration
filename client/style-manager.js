import React from 'react';

const docRegistries = new WeakMap();

function getRegistry(doc) {
  let registry = docRegistries.get(doc);
  if (!registry) {
    registry = new Map();
    docRegistries.set(doc, registry);
  }
  return registry;
}

export function retainStyle(id, css, docOverride) {
  const doc = docOverride ?? (typeof document !== 'undefined' ? document : null);
  if (!doc?.head || typeof doc.createElement !== 'function') return () => {};
  const registry = getRegistry(doc);
  let entry = registry.get(id);
  if (!entry) {
    const el = doc.createElement('style');
    el.setAttribute?.('data-ti-style', id);
    doc.head.appendChild?.(el);
    entry = { el, count: 0 };
    registry.set(id, entry);
  }
  if (entry.el.textContent !== css) {
    entry.el.textContent = css;
  }
  entry.count += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    entry.count -= 1;
    if (entry.count <= 0) {
      entry.el.remove?.();
      registry.delete(id);
    }
  };
}

export function useManagedStyle(id, css) {
  const useIsoLayoutEffect = React.useLayoutEffect ?? React.useEffect;
  useIsoLayoutEffect(() => retainStyle(id, css), [id, css]);
}
