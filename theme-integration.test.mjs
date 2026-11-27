import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { Context, Service } from '../dsh-cursor-integration/node_modules/@deepseek-ai/cordis/lib/index.js';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@deepseek-ai/schemastery') {
      return nextResolve('../dsh-cursor-integration/node_modules/@deepseek-ai/schemastery/lib/index.mjs', {
        ...context,
        parentURL: import.meta.url,
      });
    }
    return nextResolve(specifier, context);
  },
});

const hostPlugin = await import('./src/index.js');
import {
  BRAND_PRESET_META,
  FONT_STYLE_LIST,
  detectModelBrand,
  formatPickerModelName,
  formatEffortLabel,
  resolveBrandIdentity,
  resolveEffortAccent,
  resolveEffortState,
  resolveFontProfile,
  resolveHeroGreeting,
} from './client/model-brands.js';

function createMockElement(tagName = 'span', { className = '', textContent = '', attrs = {} } = {}) {
  const attributes = new Map(Object.entries(attrs));
  if (className) attributes.set('class', className);
  const el = {
    tagName: String(tagName).toUpperCase(),
    className,
    textContent,
    children: [],
    parentElement: null,
    nextElementSibling: null,
    ownerDocument: null,
    append(...kids) {
      for (const kid of kids) {
        kid.parentElement = el;
        el.children.push(kid);
      }
      for (let i = 0; i < el.children.length; i++) {
        el.children[i].nextElementSibling = el.children[i + 1] ?? null;
      }
    },
    appendChild(kid) {
      el.append(kid);
      return kid;
    },
    remove() {
      if (!el.parentElement) return;
      el.parentElement.children = el.parentElement.children.filter(c => c !== el);
    },
    getAttribute(name) {
      if (name === 'class') return el.className || attributes.get('class') || '';
      return attributes.get(name) ?? null;
    },
    setAttribute(name, val) {
      attributes.set(name, String(val));
      if (name === 'class') el.className = String(val);
    },
    removeAttribute(name) {
      attributes.delete(name);
      if (name === 'class') el.className = '';
    },
  };
  return el;
}

test('host plugin registers offline webServer font routes and enforces safe path allowlist', async t => {
  assert.equal(hostPlugin.name, 'theme-integration');

  const routes = [];
  class WebServerService extends Service {
    constructor(c) { super(c, 'webServer'); }
    register(route) {
      routes.push(route);
      return () => {
        const idx = routes.indexOf(route);
        if (idx >= 0) routes.splice(idx, 1);
      };
    }
  }
  const configured = [];
  class SettingsService extends Service {
    constructor(c) { super(c, 'settings'); }
    configure(opts, fiber) {
      configured.push({ opts, fiber });
      return () => {};
    }
  }

  const ctx = new Context();
  t.after(() => ctx.fiber.dispose());
  ctx.plugin(WebServerService);
  ctx.plugin(SettingsService);
  ctx.plugin(hostPlugin);

  await new Promise(resolve => setTimeout(resolve, 60));
  assert.equal(routes.length, 1);
  assert.equal(routes[0].kind, 'prefix');
  assert.equal(routes[0].path, '/dsh-theme-integration/fonts');
  assert.equal(configured.length, 1);

  const callRoute = (url, method = 'GET') => {
    let status = null;
    let headers = {};
    let body = null;
    routes[0].handler(
      { url, method },
      {
        writeHead(s, h = {}) { status = s; headers = h; },
        end(b) { body = b; },
      },
    );
    return { status, headers, body };
  };

  for (const fontFile of ['NotoSerifVariable.woff2', 'InterVariable.woff2', 'JetBrainsMonoVariable.woff2']) {
    const res = callRoute(`/dsh-theme-integration/fonts/${fontFile}`);
    assert.equal(res.status, 200);
    assert.equal(res.headers['content-type'], 'font/woff2');
    assert.ok(Buffer.isBuffer(res.body) && res.body.byteLength > 10000);
  }

  assert.equal(callRoute('/dsh-theme-integration/fonts/../package.json').status, 404);
  assert.equal(callRoute('/dsh-theme-integration/fonts/unknown.woff2').status, 404);
  assert.equal(callRoute('/dsh-theme-integration/fonts/InterVariable.woff2', 'POST').status, 405);
});

test('model-brands detects brands, resolves per-tool greetings & typography, and maps effort states', () => {
  assert.equal(detectModelBrand('claude-4.5-sonnet', 'Claude 4.5 Sonnet', 'cursor'), 'claude');
  assert.equal(detectModelBrand('gpt-5.6', 'GPT-5.6', 'cursor'), 'openai');
  assert.equal(detectModelBrand('gemini-2.5-pro', 'Gemini 2.5 Pro', 'cursor'), 'gemini');
  assert.equal(detectModelBrand('antigravity-pro', 'Antigravity Pro', 'antigravity'), 'antigravity');
  assert.equal(detectModelBrand('grok-4', 'Grok 4', 'cursor'), 'grok');
  assert.equal(detectModelBrand('deepseek-reasoner', 'DeepSeek R1', 'deepseek'), 'deepseek');
  assert.equal(detectModelBrand('kimi-k3', 'Cursor Kimi K3', 'cursor'), 'kimi');
  assert.equal(detectModelBrand('glm-5.2', 'Cursor GLM 5.2', 'cursor'), 'glm');
  assert.equal(detectModelBrand('qwen3-coder', 'Qwen3 Coder', 'qwen'), 'qwen');
  assert.equal(detectModelBrand('composer-2.5', 'Cursor Composer 2.5', 'cursor'), 'cursor');

  assert.equal(formatPickerModelName('Cursor Claude 4.5 Sonnet', 'cursor'), 'Claude 4.5 Sonnet');
  assert.equal(formatEffortLabel({ id: 'xhigh', name: 'Max' }), '极高');

  assert.equal(resolveBrandIdentity({ brandPreset: 'deepseek', customTitle: '' }).active, false);
  assert.equal(resolveBrandIdentity({ brandPreset: 'claude', customTitle: '' }).title, 'Claude');
  assert.equal(resolveBrandIdentity({ brandPreset: 'chatgpt', customTitle: '' }).iconBrand, 'openai');
  assert.equal(resolveBrandIdentity({ brandPreset: 'codex', customTitle: '' }).title, 'Codex');
  assert.equal(resolveBrandIdentity({ brandPreset: 'antigravity', customTitle: '' }).iconBrand, 'antigravity');
  assert.equal(resolveBrandIdentity({ brandPreset: 'cursor', customTitle: '' }).iconBrand, 'cursor');
  assert.equal(resolveBrandIdentity({ brandPreset: 'deepseek', customTitle: 'My Studio' }).active, true);
  assert.equal(resolveBrandIdentity({ brandPreset: 'deepseek', customTitle: 'My Studio' }).title, 'My Studio');
  assert.equal(resolveBrandIdentity({ brandPreset: 'deepseek', customGreeting: '你好世界' }).active, true);
  assert.ok(BRAND_PRESET_META.antigravity);

  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'deepseek' }), { isZh: true }), null);
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'claude' }), { isZh: true, hour: 9 }), '早上好，今天想先做点什么？');
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'claude' }), { isZh: false, hour: 23 }), 'Burning the midnight oil?');
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'chatgpt' }), { isZh: true }), '今天有什么可以帮你？');
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'codex' }), { isZh: true }), '接下来要构建什么？');
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'antigravity' }), { isZh: true }), '今天想一起创造什么？');
  assert.equal(resolveHeroGreeting(resolveBrandIdentity({ brandPreset: 'cursor' }), { isZh: true }), '规划、搜索、构建一切');

  // Tool-specific auto font resolution & legacy fallback mapping
  assert.equal(FONT_STYLE_LIST.length, 5);
  const claudeAuto = resolveFontProfile({ fontStyle: 'auto' }, 'claude');
  assert.equal(claudeAuto.effectiveStyle, 'claude');
  assert.match(claudeAuto.brandFont, /DSH Theme Noto Serif/);
  assert.match(claudeAuto.uiFont, /DSH Theme Inter/);
  assert.match(claudeAuto.codeFont, /DSH Theme JetBrains Mono/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'chatgpt').brandFont, /OpenAI Sans/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'antigravity').brandFont, /Google Sans/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'cursor').brandFont, /DSH Theme Inter/);
  assert.equal(resolveFontProfile({ fontStyle: 'serif' }, 'deepseek').effectiveStyle, 'claude');
  assert.equal(resolveFontProfile({ fontStyle: 'sans' }, 'claude').effectiveStyle, 'inter');
  assert.match(resolveFontProfile({ fontStyle: 'mono' }, 'cursor').uiFont, /DSH Theme JetBrains Mono/);
  assert.equal(resolveFontProfile({ fontStyle: 'default' }, 'claude').proseFont, null);

  const eff = resolveEffortState({
    current: { provider: 'cursor', model: 'claude-4.5-sonnet', reasoningEffort: 'high' },
    groups: [{
      id: 'cursor',
      models: [{
        id: 'claude-4.5-sonnet',
        reasoning: {
          defaultEffort: 'medium',
          efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }],
        },
      }],
    }],
  });
  assert.equal(eff.index, 2);
  assert.equal(resolveEffortAccent(eff), 'apex');
  assert.equal(resolveEffortAccent({ ...eff, index: 1 }), 'medium');
  assert.equal(resolveEffortAccent({ ...eff, index: 0 }), 'low');
});

test('built client bundle traverses SlotOutlet wrapper, enlarges brand/hero UI, loads bundled fonts, and names everything dsh-theme-integration', async t => {
  const code = await readFile(new URL('./src/client.js', import.meta.url), 'utf8');
  assert.equal(code.includes('--dsw-alias-bg-layer-1'), true);
  assert.equal(code.includes('--dsw-alias-bg-overlay'), false);
  assert.equal(code.includes('轻量主题'), false);
  assert.equal(code.includes('font-size:22px!important'), true);
  assert.equal(code.includes('font-size:38px!important'), true);
  assert.equal(code.includes('dsh-theme-integration/fonts/'), true);

  let loaded;
  const h = (type, props, ...rawChildren) => {
    const flat = rawChildren.flat(Infinity).filter(c => c != null && c !== false && c !== true);
    const childProp = rawChildren.length === 1 ? rawChildren[0] : rawChildren.length > 1 ? flat : undefined;
    return { type, props: { ...(props ?? {}), ...(childProp !== undefined ? { children: childProp } : {}) }, children: flat };
  };
  let states = [];
  let stateIndex = 0;
  let refs = [];
  let refIndex = 0;
  let effects = [];
  let uid = 0;
  let nextRefTarget = null;

  const fakeReact = {
    createElement: h,
    Fragment: Symbol('Fragment'),
    useState: init => {
      const idx = stateIndex++;
      if (!(idx in states)) states[idx] = typeof init === 'function' ? init() : init;
      return [states[idx], v => { states[idx] = typeof v === 'function' ? v(states[idx]) : v; }];
    },
    useRef: init => {
      const idx = refIndex++;
      if (!(idx in refs)) refs[idx] = { current: nextRefTarget ?? init };
      else if (nextRefTarget !== null) refs[idx].current = nextRefTarget;
      return refs[idx];
    },
    useId: () => 'ti-test-' + (++uid),
    useEffect: fn => { effects.push(fn); },
    useLayoutEffect: fn => { effects.push(fn); },
    useSyncExternalStore: (_sub, snap) => snap(),
  };
  const fakePrimitives = {
    IconChevronDownOutlineRegular: props => h('span', { className: 'fake-chev', ...props }),
  };

  const headEl = createMockElement('head');
  const fakeDocument = {
    title: 'Chat — DeepSeek Harness',
    baseURI: 'http://127.0.0.1:49999/',
    documentElement: { lang: 'zh-CN' },
    head: headEl,
    querySelectorAll: () => [],
    createElement: tag => {
      const el = createMockElement(tag);
      el.ownerDocument = fakeDocument;
      return el;
    },
  };
  const sandbox = {
    crypto: webcrypto,
    document: fakeDocument,
    URL,
    setInterval,
    clearInterval,
    setTimeout,
    clearTimeout,
    window: { __ModuleLoader__: { load(entry) { loaded = entry; } } },
  };
  vm.runInNewContext(code, sandbox);
  assert.equal(loaded.id, 'dsh-theme-integration');
  const exportsObj = loaded.factory(id => (id === 'react' ? fakeReact : fakePrimitives));

  const slotEntries = new Map([
    ['conversation.input.model', [{ options: { name: 'conversation.input.model' }, component: () => null }]],
    ['sidebar.brand.mark', [{ options: { name: 'sidebar.brand.mark' }, component: () => null }]],
    ['sidebar.brand.name', [{ options: { name: 'sidebar.brand.name' }, component: () => null }]],
    ['conversation.hero.brand.mark', []],
    ['settings.section', []],
    ['settings.section.icon', []],
    ['plugins.bundle.config', []],
  ]);

  class SlotsService extends Service {
    constructor(c) { super(c, 'slots'); }
    entries(n) { return slotEntries.get(n) ?? []; }
    inject(_n, fn) { return fn(); }
    register(meta, component) {
      const list = slotEntries.get(meta.name) ?? [];
      const prio = meta.priority ?? 0;
      if (['conversation.input.model', 'sidebar.brand.mark', 'sidebar.brand.name', 'conversation.hero.brand.mark'].includes(meta.name) &&
          list.some(e => (e.options?.priority ?? 0) === prio)) {
        throw new Error(`duplicate priority ${prio} on ${meta.name}`);
      }
      const entry = { options: meta, component };
      list.push(entry);
      slotEntries.set(meta.name, list);
      return () => {
        slotEntries.set(meta.name, (slotEntries.get(meta.name) ?? []).filter(e => e !== entry));
      };
    }
  }

  let catalogState = {
    status: 'ready',
    current: { provider: 'cursor', model: 'claude-4.5-sonnet', reasoningEffort: 'medium' },
    groups: [{
      id: 'cursor',
      name: 'Cursor',
      models: [
        {
          id: 'claude-4.5-sonnet',
          name: 'Cursor Claude 4.5 Sonnet',
          reasoning: { defaultEffort: 'medium', efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }] },
        },
        { id: 'antigravity-pro', name: 'Antigravity Pro' },
      ],
    }],
  };
  const dir = {
    store: { getSnapshot: () => catalogState, subscribe: () => () => {} },
    load: async () => catalogState,
    select: async payload => {
      catalogState = { ...catalogState, current: { ...catalogState.current, ...payload } };
    },
  };
  class ModelDirectoriesService extends Service {
    constructor(c) { super(c, 'modelDirectories'); }
    directoryFor(sessionId) { return sessionId === 'sess-1' ? dir : null; }
  }
  class SessionsService extends Service {
    constructor(c) { super(c, 'sessions'); }
    subagentAddress() { return undefined; }
  }

  let formSnap = {
    status: 'ready',
    writable: true,
    revision: 1,
    value: { brandPreset: 'deepseek', customTitle: '', customGreeting: '', fontStyle: 'auto', enhancedModelPicker: true },
  };
  const formListeners = new Set();
  const scope = {
    getSnapshot: () => formSnap,
    subscribe: fn => { formListeners.add(fn); return () => formListeners.delete(fn); },
    async mutate(ops) {
      const next = { ...formSnap.value };
      for (const op of ops) next[op.path[0]] = op.value;
      formSnap = { ...formSnap, revision: formSnap.revision + 1, value: next };
      for (const fn of [...formListeners]) fn();
      return true;
    },
  };
  class ConfigFormsService extends Service {
    constructor(c) { super(c, 'configForms'); }
    get(ns) { assert.equal(ns, 'theme-integration'); return scope; }
    whileServed(namespaces, fn) {
      assert.deepEqual([...namespaces], ['theme-integration']);
      const clean = fn(new Set(['theme-integration']));
      return typeof clean === 'function' ? clean : () => {};
    }
  }

  const ctx = new Context();
  t.after(() => ctx.fiber.dispose());
  const errors = [];
  ctx.on('internal/error', err => errors.push(err));
  ctx.plugin(SlotsService);
  ctx.plugin(ConfigFormsService);
  ctx.plugin(SessionsService);
  ctx.plugin(ModelDirectoriesService);
  ctx.plugin(exportsObj);

  await new Promise(resolve => setTimeout(resolve, 120));
  assert.equal(errors.length, 0);

  const styleEl = headEl.children.find(el => el.getAttribute('data-ti-typography') === 'true');
  assert.ok(styleEl, 'typography style element mounted in head');
  assert.match(styleEl.textContent, /http:\/\/127\.0\.0\.1:49999\/dsh-theme-integration\/fonts\/NotoSerifVariable\.woff2/);
  assert.match(styleEl.textContent, /http:\/\/127\.0\.0\.1:49999\/dsh-theme-integration\/fonts\/InterVariable\.woff2/);
  assert.match(styleEl.textContent, /http:\/\/127\.0\.0\.1:49999\/dsh-theme-integration\/fonts\/JetBrainsMonoVariable\.woff2/);

  const settingsEntry = slotEntries.get('settings.section').find(e => e.options.id === 'theme-integration');
  assert.ok(settingsEntry, 'settings section registered as theme-integration');
  assert.equal(settingsEntry.options.label(), 'dsh-theme-integration');

  const winnerOf = name => [...(slotEntries.get(name) ?? [])]
    .sort((a, b) => (a.options.priority ?? 0) - (b.options.priority ?? 0))[0];
  const expand = node => {
    if (node == null || typeof node === 'boolean' || typeof node !== 'object') return node;
    if (Array.isArray(node)) return node.map(expand);
    if (typeof node.type === 'function') return expand(node.type(node.props));
    return { ...node, children: Array.isArray(node.children) ? node.children.map(expand) : node.children };
  };
  const findNodes = (node, pred, out = []) => {
    if (!node || typeof node !== 'object') return out;
    if (Array.isArray(node)) { node.forEach(c => findNodes(c, pred, out)); return out; }
    if (pred(node)) out.push(node);
    if (Array.isArray(node.children)) node.children.forEach(c => findNodes(c, pred, out));
    return out;
  };
  const collectText = (node, out = []) => {
    if (node == null || typeof node === 'boolean') return out;
    if (typeof node === 'string' || typeof node === 'number') { out.push(String(node)); return out; }
    if (Array.isArray(node)) { node.forEach(c => collectText(c, out)); return out; }
    if (node.type === 'style') return out;
    if (Array.isArray(node.children)) node.children.forEach(c => collectText(c, out));
    return out;
  };

  // Real DSH Hero DOM structure including <div data-slot="conversation.hero.brand.mark"> wrapper!
  const headlineEl = createMockElement('div', { className: 'WOwLGG_headline' });
  const hitboxEl = createMockElement('span', { className: 'WOwLGG_fishHitbox' });
  const slotOutletEl = createMockElement('div', { attrs: { 'data-slot': 'conversation.hero.brand.mark' } });
  const heroMarkEl = createMockElement('span', { className: 'ti-hero-brand-mark' });
  slotOutletEl.append(heroMarkEl);
  hitboxEl.append(slotOutletEl);
  const titleGroupEl = createMockElement('span', { className: 'WOwLGG_titleGroup' });
  const titleTextEl = createMockElement('span', { textContent: '探索未至之境' });
  const previewBadgeEl = createMockElement('span', { className: 'WOwLGG_previewBadge', textContent: '预览版' });
  titleTextEl.ownerDocument = fakeDocument;
  titleGroupEl.append(titleTextEl, previewBadgeEl);
  headlineEl.append(hitboxEl, titleGroupEl);

  const renderSettings = () => {
    stateIndex = 0;
    refIndex = 0;
    return expand(settingsEntry.component({ view: 'editor' }));
  };

  const sInit = renderSettings();
  const h2Text = collectText(findNodes(sInit, n => n.type === 'h2')[0]).join('');
  assert.equal(h2Text, 'dsh-theme-integration');

  for (const [label, expectedTitle, expectedBrand] of [
    ['Claude', 'Claude', 'claude'],
    ['ChatGPT', 'ChatGPT', 'openai'],
    ['Codex', 'Codex', 'openai'],
    ['Antigravity', 'Antigravity', 'antigravity'],
    ['Cursor', 'Cursor', 'cursor'],
  ]) {
    states = [];
    const sTree = renderSettings();
    const btn = findNodes(sTree, n => n.type === 'button' && n.props?.className === 'lt-preset' && collectText(n).join('') === label)[0];
    await btn.props.onClick();

    const markTree = expand(winnerOf('sidebar.brand.mark').component({ size: 24 }));
    const markSvg = findNodes(markTree, n => n.type === 'svg')[0];
    assert.equal(markSvg.props.width, 26);
    assert.equal(markSvg.props['data-brand'], expectedBrand);

    const nameTree = expand(winnerOf('sidebar.brand.name').component({}));
    assert.equal(collectText(nameTree).join(''), expectedTitle);

    refIndex = 0;
    effects = [];
    nextRefTarget = heroMarkEl;
    const heroTree = expand(winnerOf('conversation.hero.brand.mark').component({ size: 34 }));
    nextRefTarget = null;
    const cleanup = effects[0]?.();

    const heroSvg = findNodes(heroTree, n => n.type === 'svg')[0];
    assert.equal(heroSvg.props.width, 44);
    assert.notEqual(titleTextEl.textContent, '探索未至之境');
    assert.equal(headlineEl.getAttribute('data-ti-hero-headline'), label.toLowerCase());
    assert.equal(previewBadgeEl.getAttribute('data-ti-hide-preview'), 'true');
    cleanup?.();
    assert.equal(titleTextEl.textContent, '探索未至之境');
    assert.equal(previewBadgeEl.getAttribute('data-ti-hide-preview'), null);
  }
});
