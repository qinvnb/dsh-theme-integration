import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { registerHooks } from 'node:module';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';

const schemasteryStub = `
function wrap(meta) {
  return {
    ...meta,
    default(value) { return wrap({ ...this, defaultValue: value }); },
    volatile() { return wrap({ ...this, isVolatile: true }); },
  };
}
const z = {
  object(dict) { return wrap({ type: 'object', dict }); },
  union(list) { return wrap({ type: 'union', list }); },
  const(value) { return wrap({ type: 'const', value }); },
  string() { return wrap({ type: 'string' }); },
  number() { return wrap({ type: 'number' }); },
  boolean() { return wrap({ type: 'boolean' }); },
};
export default z;
`;

const reactStub = `
export default {
  createElement() { return null; },
  Fragment: Symbol('Fragment'),
  useState(init) { return [typeof init === 'function' ? init() : init, () => {}]; },
  useRef(init) { return { current: init }; },
  useId() { return 'stub-id'; },
  useEffect() {},
  useLayoutEffect() {},
  useSyncExternalStore(_sub, snap) { return snap(); },
};
`;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@deepseek-ai/schemastery') {
      return {
        shortCircuit: true,
        url: `data:text/javascript;charset=utf-8,${encodeURIComponent(schemasteryStub)}`,
      };
    }
    if (specifier === 'react') {
      return {
        shortCircuit: true,
        url: `data:text/javascript;charset=utf-8,${encodeURIComponent(reactStub)}`,
      };
    }
    return nextResolve(specifier, context);
  },
});

class Service {
  constructor(ctx, name) {
    this.ctx = ctx;
    ctx._provide(name, this);
  }
}

class Context {
  constructor() {
    this._services = new Map();
    this._waiters = [];
    this._disposers = [];
    this._listeners = new Map();
    this.fiber = {
      dispose: () => {
        for (const fn of [...this._disposers].reverse()) {
          try { fn(); } catch {}
        }
        this._disposers.length = 0;
      },
    };
  }

  _provide(name, instance) {
    this._services.set(name, instance);
    this[name] = instance;
    this._flushWaiters();
  }

  _flushWaiters() {
    for (const waiter of [...this._waiters]) {
      if (!waiter.fired && waiter.deps.every(dep => this._services.has(dep))) {
        waiter.fired = true;
        try {
          waiter.cb(this);
        } catch (err) {
          this._emit('internal/error', err);
        }
      }
    }
  }

  get(name) {
    return this._services.get(name);
  }

  on(event, fn) {
    const list = this._listeners.get(event) ?? [];
    list.push(fn);
    this._listeners.set(event, list);
    return () => {
      this._listeners.set(event, (this._listeners.get(event) ?? []).filter(item => item !== fn));
    };
  }

  _emit(event, payload) {
    for (const fn of this._listeners.get(event) ?? []) fn(payload);
  }

  effect(fn) {
    const cleanup = fn();
    if (typeof cleanup === 'function') this._disposers.push(cleanup);
    return cleanup;
  }

  inject(deps, cb) {
    const waiter = { deps: [...deps], cb, fired: false };
    this._waiters.push(waiter);
    this._flushWaiters();
  }

  plugin(target) {
    try {
      if (typeof target === 'function') {
        if (target.prototype instanceof Service) {
          new target(this);
        } else {
          target(this);
        }
      } else if (target && typeof target.apply === 'function') {
        const deps = Array.isArray(target.inject) ? target.inject : [];
        if (deps.length) {
          this.inject(deps, child => target.apply(child));
        } else {
          target.apply(this);
        }
      }
    } catch (err) {
      this._emit('internal/error', err);
    }
  }
}

const hostPlugin = await import('./src/index.js');
const { buildTypographyCss, replaceLastOccurrence } = await import('./client/brand-identity.js');
const { buildBackgroundCss, isSafeBackgroundUrl, resolveBackgroundSpec } = await import('./client/background.js');
const { positionPopup } = await import('./client/popup.js');
const { retainStyle } = await import('./client/style-manager.js');
import {
  BACKGROUND_PRESET_LIST,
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
  sanitizeCustomFontFamily,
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
    prepend(...kids) {
      for (let i = kids.length - 1; i >= 0; i--) {
        kids[i].parentElement = el;
        el.children.unshift(kids[i]);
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
    hasAttribute(name) {
      return attributes.has(name);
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

test('host plugin registers offline webServer font & background routes with safe validation', async t => {
  assert.equal(hostPlugin.name, 'theme-integration');

  const tempHome = await mkdtemp(path.join(tmpdir(), 'dsh-ti-test-'));
  const prevDshHome = process.env.DSH_HOME;
  process.env.DSH_HOME = tempHome;
  t.after(async () => {
    if (prevDshHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prevDshHome;
    await rm(tempHome, { recursive: true, force: true });
  });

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
  assert.equal(routes.length, 2);
  const fontRoute = routes.find(r => r.path === '/dsh-theme-integration/fonts');
  const bgRoute = routes.find(r => r.path === '/dsh-theme-integration/bg');
  assert.ok(fontRoute && fontRoute.kind === 'prefix');
  assert.ok(bgRoute && bgRoute.kind === 'prefix');
  assert.equal(configured.length, 1);

  const callRoute = async (route, url, method = 'GET', { body: reqBody = null, headers: reqHeaders = {} } = {}) => {
    let status = null;
    let headers = {};
    let body = null;
    const req = {
      url,
      method,
      headers: reqHeaders,
      async *[Symbol.asyncIterator]() {
        if (reqBody !== null) yield reqBody;
      },
    };
    await route.handler(
      req,
      {
        headersSent: false,
        writeHead(s, h = {}) {
          status = s;
          headers = h;
          this.headersSent = true;
        },
        end(b) { body = b; },
      },
    );
    return { status, headers, body };
  };

  for (const fontFile of [
    'NotoSerifVariable.woff2',
    'InterVariable.woff2',
    'JetBrainsMonoVariable.woff2',
    'JetBrainsMonoItalicVariable.woff2',
    'GeistVariable.woff2',
    'PlusJakartaSansVariable.woff2',
    'OutfitVariable.woff2',
    'LoraVariable.woff2',
    'FiraCodeVariable.woff2',
  ]) {
    const res = await callRoute(fontRoute, `/dsh-theme-integration/fonts/${fontFile}`);
    assert.equal(res.status, 200);
    assert.equal(res.headers['content-type'], 'font/woff2');
    assert.equal(res.headers['x-content-type-options'], 'nosniff');
    assert.ok(Buffer.isBuffer(res.body) && res.body.byteLength > 10000);

    // Second request hits in-memory cache and returns identical bytes
    const cachedRes = await callRoute(fontRoute, `/dsh-theme-integration/fonts/${fontFile}`);
    assert.equal(cachedRes.status, 200);
    assert.equal(cachedRes.body, res.body);
  }

  const headRes = await callRoute(fontRoute, '/dsh-theme-integration/fonts/InterVariable.woff2', 'HEAD');
  assert.equal(headRes.status, 200);
  assert.equal(headRes.body, undefined);
  assert.ok(Number(headRes.headers['content-length']) > 10000);

  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/AnthropicSansWebText.ttf')).status, 404);
  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/../package.json')).status, 404);
  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/unknown.woff2')).status, 404);
  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/InterVariable.woff2', 'POST')).status, 405);

  // Custom font upload / serve / delete lifecycle
  const fakeWoff2 = Buffer.from([0x77, 0x4f, 0x46, 0x32, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x20, 0x00, 0x00, 0x00, 0x01]);
  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/upload', 'POST', {
    body: Buffer.from('not-a-valid-font-file'),
  })).status, 415);
  assert.equal((await callRoute(fontRoute, '/dsh-theme-integration/fonts/upload', 'POST', {
    body: fakeWoff2,
    headers: { 'sec-fetch-site': 'cross-site' },
  })).status, 403);
  const fontUploadRes = await callRoute(fontRoute, '/dsh-theme-integration/fonts/upload', 'POST', {
    body: fakeWoff2,
  });
  assert.equal(fontUploadRes.status, 200);
  const uploadedFont = JSON.parse(fontUploadRes.body);
  assert.equal(uploadedFont.ok, true);
  assert.match(uploadedFont.url, /^\/dsh-theme-integration\/fonts\/custom\/[a-f0-9-]{36}\.woff2$/);
  const getCustomFont = await callRoute(fontRoute, uploadedFont.url, 'GET');
  assert.equal(getCustomFont.status, 200);
  assert.equal(getCustomFont.headers['content-type'], 'font/woff2');
  assert.deepEqual(getCustomFont.body, fakeWoff2);
  const delCustomFont = await callRoute(fontRoute, uploadedFont.url, 'DELETE');
  assert.equal(delCustomFont.status, 200);
  assert.equal((await callRoute(fontRoute, uploadedFont.url, 'GET')).status, 404);

  // Background upload / serve / delete lifecycle
  const fakePng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52]);
  const badUpload = await callRoute(bgRoute, '/dsh-theme-integration/bg/upload', 'POST', {
    body: Buffer.from('not-an-image-at-all'),
  });
  assert.equal(badUpload.status, 415);

  const crossSiteUpload = await callRoute(bgRoute, '/dsh-theme-integration/bg/upload', 'POST', {
    body: fakePng,
    headers: { 'sec-fetch-site': 'cross-site' },
  });
  assert.equal(crossSiteUpload.status, 403);

  const uploadRes = await callRoute(bgRoute, '/dsh-theme-integration/bg/upload', 'POST', {
    body: fakePng,
  });
  assert.equal(uploadRes.status, 200);
  const uploaded = JSON.parse(uploadRes.body);
  assert.equal(uploaded.ok, true);
  assert.match(uploaded.url, /^\/dsh-theme-integration\/bg\/file\/[a-f0-9-]{36}\.png$/);

  const getBg = await callRoute(bgRoute, uploaded.url, 'GET');
  assert.equal(getBg.status, 200);
  assert.equal(getBg.headers['content-type'], 'image/png');
  assert.deepEqual(getBg.body, fakePng);

  const headBg = await callRoute(bgRoute, uploaded.url, 'HEAD');
  assert.equal(headBg.status, 200);
  assert.equal(headBg.body, undefined);

  assert.equal((await callRoute(bgRoute, '/dsh-theme-integration/bg/file/../secret.png')).status, 404);

  const delBg = await callRoute(bgRoute, uploaded.url, 'DELETE');
  assert.equal(delBg.status, 200);
  assert.equal((await callRoute(bgRoute, uploaded.url, 'GET')).status, 404);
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
  assert.equal(detectModelBrand('meta-llama/llama-3.3-70b', 'Llama 3.3 70B', 'openrouter'), 'llama');
  assert.equal(detectModelBrand('mistralai/mistral-large', 'Mistral Large', 'openrouter'), 'mistral');
  assert.equal(detectModelBrand('minimax-m1', 'MiniMax M1', 'minimax'), 'minimax');
  assert.equal(detectModelBrand('doubao-seed-1.6', 'Doubao Seed 1.6', 'volcengine'), 'doubao');
  assert.equal(detectModelBrand('composer-2.5', 'Cursor Composer 2.5', 'cursor'), 'cursor');

  assert.equal(formatPickerModelName('Cursor Claude 4.5 Sonnet', 'cursor'), 'Claude 4.5 Sonnet');
  assert.equal(formatPickerModelName('anthropic/claude-3.7-sonnet', 'openrouter'), 'claude-3.7-sonnet');
  assert.equal(formatPickerModelName('meta-llama/llama-3.3-70b', 'openrouter'), 'llama-3.3-70b');
  assert.equal(formatPickerModelName('mistralai/mistral-large', 'openrouter'), 'mistral-large');
  assert.equal(formatPickerModelName('OpenAI GPT-5', 'openai'), 'OpenAI GPT-5');
  assert.equal(formatEffortLabel({ id: 'xhigh', name: 'Max' }), '极高');
  assert.equal(formatEffortLabel({ id: 'xhigh', name: 'Max' }, 'en'), 'Max');
  assert.equal(formatEffortLabel({ id: 'medium', name: 'Medium' }, 'en'), 'Medium');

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

  // Tool-specific auto font resolution, expanded presets & differentiated CJK stacks
  assert.equal(FONT_STYLE_LIST.length, 11);
  const claudeAuto = resolveFontProfile({ fontStyle: 'auto' }, 'claude');
  assert.equal(claudeAuto.effectiveStyle, 'claude');
  assert.match(claudeAuto.brandFont, /DSH Theme Noto Serif/);
  assert.match(claudeAuto.uiFont, /DSH Theme Noto Serif/);
  assert.match(claudeAuto.uiFont, /Noto Serif SC/);
  assert.match(claudeAuto.codeFont, /DSH Theme JetBrains Mono/);
  assert.match(resolveFontProfile({ fontStyle: 'geist' }, 'deepseek').uiFont, /DSH Theme Geist.*Noto Sans SC/);
  assert.match(resolveFontProfile({ fontStyle: 'jakarta' }, 'deepseek').uiFont, /DSH Theme Plus Jakarta Sans.*DengXian/);
  assert.match(resolveFontProfile({ fontStyle: 'outfit' }, 'deepseek').uiFont, /DSH Theme Outfit.*STXihei/);
  assert.match(resolveFontProfile({ fontStyle: 'inter' }, 'deepseek').uiFont, /DSH Theme Inter.*Microsoft YaHei UI/);
  assert.match(resolveFontProfile({ fontStyle: 'editorial' }, 'deepseek').uiFont, /DSH Theme Lora.*STZhongsong/);
  assert.match(resolveFontProfile({ fontStyle: 'fangsong' }, 'deepseek').uiFont, /DSH Theme Lora.*STFangsong/);
  assert.match(resolveFontProfile({ fontStyle: 'kaiti' }, 'deepseek').uiFont, /LXGW WenKai.*STKaiti/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'chatgpt').brandFont, /OpenAI Sans/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'antigravity').brandFont, /Google Sans/);
  assert.match(resolveFontProfile({ fontStyle: 'auto' }, 'cursor').brandFont, /DSH Theme Geist/);
  assert.equal(resolveFontProfile({ fontStyle: 'serif' }, 'deepseek').effectiveStyle, 'claude');
  assert.equal(resolveFontProfile({ fontStyle: 'sans' }, 'claude').effectiveStyle, 'inter');
  assert.match(resolveFontProfile({ fontStyle: 'mono' }, 'cursor').uiFont, /DSH Theme Fira Code/);
  assert.match(resolveFontProfile({ fontStyle: 'geist', codeFontStyle: 'fira' }, 'deepseek').codeFont, /DSH Theme Fira Code/);
  assert.equal(resolveFontProfile({ fontStyle: 'default' }, 'claude').proseFont, null);

  // Independent custom accentColor override works even on default DeepSeek brand
  const accentOnly = resolveBrandIdentity({ brandPreset: 'deepseek', accentColor: '#10a37f' });
  assert.equal(accentOnly.accent, '#10a37f');
  assert.equal(buildTypographyCss(accentOnly).includes('--ti-accent:#10a37f'), true);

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
  assert.equal(code.includes('.ti-mp-model-popup>.ti-popup-panel{width:352px;padding:0;overflow:hidden;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff)'), true);
  assert.equal(code.includes('.ti-mp-effort-popup>.ti-popup-panel{width:272px;padding:10px 12px 11px;border:1px solid var(--dsw-alias-border-l1,#e5e7eb);border-radius:13px;background:var(--dsw-alias-bg-layer-2,#ffffff)'), true);
  assert.equal(code.includes('.ti-mp-pills{display:flex;flex-wrap:wrap;'), true);
  assert.equal(code.includes('--dsw-alias-bg-overlay'), false);
  assert.equal(code.includes('轻量主题'), false);
  assert.equal(code.includes('lite-theme'), false);
  assert.equal(code.includes('lt-mp-'), false);
  assert.equal(code.includes('lt-popup'), false);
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
  const bodyEl = createMockElement('body');
  const htmlEl = createMockElement('html');
  htmlEl.lang = 'zh-CN';
  const fakeDocument = {
    title: 'Chat — DeepSeek Harness',
    baseURI: 'http://127.0.0.1:49999/',
    documentElement: htmlEl,
    head: headEl,
    body: bodyEl,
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

  let localeSnap = { active: 'zh-CN' };
  const localeListeners = new Set();
  class LocaleService extends Service {
    constructor(c) { super(c, 'locale'); }
    getSnapshot() { return localeSnap; }
    subscribe(fn) { localeListeners.add(fn); return () => localeListeners.delete(fn); }
    setActive(next) {
      localeSnap = { active: next };
      for (const fn of [...localeListeners]) fn();
    }
  }

  const ctx = new Context();
  t.after(() => ctx.fiber.dispose());
  const errors = [];
  ctx.on('internal/error', err => errors.push(err));
  ctx.plugin(SlotsService);
  ctx.plugin(LocaleService);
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
  assert.equal(styleEl.textContent.includes(':has('), false, 'default deepseek mode should not inject :has() rules');
  assert.equal(styleEl.textContent.includes('--ti-accent:'), false, 'default deepseek mode should not override --ti-accent');

  const settingsEntry = slotEntries.get('settings.section').find(e => e.options.id === 'theme-integration');
  assert.ok(settingsEntry, 'settings section registered as theme-integration');
  assert.equal(settingsEntry.options.label(), '主题集成');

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
  assert.equal(h2Text, '主题集成');
  assert.equal(findNodes(sInit, n => n.type === 'style').length, 0, 'settings should use managed head styles, not inline <style>');

  for (const [label, expectedTitle, expectedBrand, expectedAccent] of [
    ['Claude', 'Claude', 'claude', '#d97757'],
    ['ChatGPT', 'ChatGPT', 'openai', '#10a37f'],
    ['Codex', 'Codex', 'openai', '#2563eb'],
    ['Antigravity', 'Antigravity', 'antigravity', '#4285f4'],
    ['Cursor', 'Cursor', 'cursor', '#6366f1'],
  ]) {
    states = [];
    const sTree = renderSettings();
    const btn = findNodes(sTree, n => n.type === 'button' && n.props?.className === 'ti-preset' && collectText(n).join('') === label)[0];
    await btn.props.onClick();

    assert.equal(styleEl.textContent.includes(`--ti-accent:${expectedAccent}`), true, `${label} should set --ti-accent`);

    const markTree = expand(winnerOf('sidebar.brand.mark').component({ size: 24 }));
    const markSvg = findNodes(markTree, n => n.type === 'svg')[0];
    assert.equal(markSvg.props.width, 26);
    assert.equal(markSvg.props['data-brand'], expectedBrand);

    const nameTree = expand(winnerOf('sidebar.brand.name').component({}));
    assert.equal(collectText(nameTree).join(''), expectedTitle);
    assert.equal(findNodes(nameTree, n => n.type === 'style').length, 0, 'brand wordmark should not inline <style>');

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

  // Verify window title replaces only the trailing brand suffix when session title contains brand word
  await scope.mutate([{ op: 'set', path: ['brandPreset'], value: 'deepseek' }]);
  fakeDocument.title = 'Cursor 调试 — DeepSeek Harness';
  await scope.mutate([{ op: 'set', path: ['brandPreset'], value: 'cursor' }]);
  assert.equal(fakeDocument.title, 'Cursor 调试 — Cursor');
  await scope.mutate([{ op: 'set', path: ['brandPreset'], value: 'claude' }]);
  assert.equal(fakeDocument.title, 'Cursor 调试 — Claude');
  await scope.mutate([{ op: 'set', path: ['brandPreset'], value: 'deepseek' }]);
  assert.equal(fakeDocument.title, 'Cursor 调试 — DeepSeek Harness');

  // Verify failed settings mutation preserves user title & greeting drafts
  const originalMutate = scope.mutate;
  scope.mutate = async () => false;
  states = [];
  let settingsTree = renderSettings();
  const titleInput = findNodes(settingsTree, n => n.type === 'input' && n.props?.['aria-label'] === '自定义标题')[0];
  const greetingInput = findNodes(settingsTree, n => n.type === 'input' && n.props?.['aria-label'] === '新对话欢迎语')[0];
  titleInput.props.onChange({ target: { value: 'My Unsaved Title' } });
  greetingInput.props.onChange({ target: { value: 'My Unsaved Greeting' } });

  settingsTree = renderSettings();
  const applyTitleBtn = findNodes(settingsTree, n => n.type === 'button' && collectText(n).join('') === '应用标题')[0];
  await applyTitleBtn.props.onClick();
  settingsTree = renderSettings();
  assert.equal(
    findNodes(settingsTree, n => n.type === 'input' && n.props?.['aria-label'] === '自定义标题')[0].props.value,
    'My Unsaved Title',
    'title draft should remain when save fails',
  );
  assert.match(collectText(findNodes(settingsTree, n => n.props?.role === 'status')[0]).join(''), /保存失败/);

  const applyGreetingBtn = findNodes(settingsTree, n => n.type === 'button' && collectText(n).join('') === '应用欢迎语')[0];
  await applyGreetingBtn.props.onClick();
  settingsTree = renderSettings();
  assert.equal(
    findNodes(settingsTree, n => n.type === 'input' && n.props?.['aria-label'] === '新对话欢迎语')[0].props.value,
    'My Unsaved Greeting',
    'greeting draft should remain when save fails',
  );

  // When save succeeds, drafts clear cleanly
  scope.mutate = originalMutate;
  settingsTree = renderSettings();
  await findNodes(settingsTree, n => n.type === 'button' && collectText(n).join('') === '应用标题')[0].props.onClick();
  settingsTree = renderSettings();
  assert.equal(formSnap.value.customTitle, 'My Unsaved Title');
  assert.equal(states[1], null, 'titleDraft state resets to null after successful save');

  // Verify refactored 4-tab settings menu navigation (brand / font / background / picker)
  const tabButtons = findNodes(settingsTree, n => n.type === 'button' && n.props?.role === 'tab');
  assert.equal(tabButtons.length, 4);

  // Switch to Global Fonts tab and set custom system font
  tabButtons[1].props.onClick();
  settingsTree = renderSettings();
  const customFontInput = findNodes(settingsTree, n => n.type === 'input' && n.props?.['aria-label'] === '自定义系统字体')[0];
  assert.ok(customFontInput, 'font tab renders custom system font input');
  customFontInput.props.onChange({ target: { value: 'LXGW WenKai' } });
  settingsTree = renderSettings();
  await findNodes(settingsTree, n => n.type === 'button' && collectText(n).join('') === '应用字体')[0].props.onClick();
  assert.equal(formSnap.value.customFontFamily, 'LXGW WenKai');
  assert.equal(styleEl.textContent.includes('"LXGW WenKai"'), true, 'custom system font injected globally');
  assert.equal(styleEl.textContent.includes('html,body,body #root'), true, 'complete global UI font rule injected');
  assert.equal(styleEl.textContent.includes('--dsw-font-markdown-code-font-family:'), true, 'code font token overridden');

  // Switch to Custom Background tab, enable preset background, verify DOM layer, mask, regions & teardown
  settingsTree = renderSettings();
  findNodes(settingsTree, n => n.type === 'button' && n.props?.role === 'tab')[2].props.onClick();
  settingsTree = renderSettings();
  const presetModeBtn = findNodes(settingsTree, n => n.type === 'button' && n.props?.className === 'ti-seg-btn' && collectText(n).join('') === '内置渐变')[0];
  await presetModeBtn.props.onClick();
  assert.equal(formSnap.value.backgroundMode, 'preset');
  assert.equal(htmlEl.getAttribute('data-ti-bg-active'), 'true');
  assert.ok(bodyEl.children.some(el => el.getAttribute('data-ti-bg-layer') === 'true'), 'background layer mounted');
  assert.ok(bodyEl.children.some(el => el.getAttribute('data-ti-bg-mask') === 'true'), 'background mask layer mounted');
  const bgStyleEl = headEl.children.find(el => el.getAttribute('data-ti-bg-style') === 'true');
  assert.ok(bgStyleEl && bgStyleEl.textContent.includes('.dshDesktopSidebarSurface'));

  // Select sidebar-only region and dark mask via UI buttons
  settingsTree = renderSettings();
  const sidebarOnlyChip = findNodes(settingsTree, n => n.type === 'button' && n.props?.className === 'ti-chip' && collectText(n).join('') === '仅侧边栏')[0];
  await sidebarOnlyChip.props.onClick();
  assert.equal(formSnap.value.backgroundRegions, 'sidebar');
  assert.equal(htmlEl.getAttribute('data-ti-bg-regions'), 'sidebar');
  assert.equal(bgStyleEl.textContent.includes('--dsw-alias-bg-base:transparent!important'), false, 'main canvas stays opaque when only sidebar selected');

  settingsTree = renderSettings();
  const darkMaskBtn = findNodes(settingsTree, n => n.type === 'button' && n.props?.className === 'ti-seg-btn' && collectText(n).join('') === '深色暗幕')[0];
  await darkMaskBtn.props.onClick();
  assert.equal(formSnap.value.backgroundMaskColor, 'dark');
  assert.equal(bgStyleEl.textContent.includes('rgba(0,0,0,0.32)'), true, 'dark mask tint applied');

  // Disable background and verify clean teardown of both background & mask layers
  settingsTree = renderSettings();
  const offModeBtn = findNodes(settingsTree, n => n.type === 'button' && n.props?.className === 'ti-seg-btn' && collectText(n).join('') === '关闭背景')[0];
  await offModeBtn.props.onClick();
  assert.equal(htmlEl.getAttribute('data-ti-bg-active'), null);
  assert.equal(bodyEl.children.some(el => el.getAttribute('data-ti-bg-layer') === 'true'), false);
  assert.equal(bodyEl.children.some(el => el.getAttribute('data-ti-bg-mask') === 'true'), false);

  // Switch to Model Picker tab and verify accessible toggle switch
  settingsTree = renderSettings();
  findNodes(settingsTree, n => n.type === 'button' && n.props?.role === 'tab')[3].props.onClick();
  settingsTree = renderSettings();
  const pickerSwitch = findNodes(settingsTree, n => n.type === 'button' && n.props?.role === 'switch')[0];
  assert.ok(pickerSwitch, 'picker tab renders role=switch toggle');
  assert.equal(pickerSwitch.props['aria-checked'], true);

  // Verify ModelPicker disabled state propagation & EffortSlider no-op click guard
  const modelEntry = winnerOf('conversation.input.model');
  assert.ok(modelEntry, 'model picker slot registered');
  const selectCalls = [];
  const origSelect = dir.select;
  dir.select = async payload => {
    selectCalls.push(payload);
    return origSelect(payload);
  };

  states = [];
  refs = [];
  const renderModelPicker = (overrideProps = {}) => {
    stateIndex = 0;
    refIndex = 0;
    return expand(modelEntry.component({ ...modelEntry.options.inject('sess-1'), ...overrideProps }));
  };
  let enabledPicker = renderModelPicker();
  assert.equal(findNodes(enabledPicker, n => n.type === 'style').length, 0, 'model picker and popups should not inline <style>');
  const effortButtons = findNodes(enabledPicker, n => n.type === 'button' && n.props?.className === 'ti-mp-step');
  assert.equal(effortButtons.length, 3);
  // Active effort is index 1 ('medium'): clicking index 1 should NOT fire selectFn
  effortButtons[1].props.onClick();
  assert.equal(selectCalls.length, 0);
  // Clicking index 2 ('high') should fire selectFn once
  effortButtons[2].props.onClick();
  assert.equal(selectCalls.length, 1);
  assert.equal(selectCalls[0].reasoningEffort, 'high');

  // Verify ARIA listbox/option semantics & keyboard navigation (ArrowDown + Enter)
  const optionsBefore = findNodes(enabledPicker, n => n.type === 'button' && n.props?.role === 'option');
  assert.equal(optionsBefore.length, 2);
  assert.equal(optionsBefore[0].props['aria-selected'], true);
  assert.equal(optionsBefore[0].props['data-highlighted'], 'true');
  assert.equal(optionsBefore[1].props['aria-selected'], false);

  const menuEl = findNodes(enabledPicker, n => n.props?.className === 'ti-mp-menu')[0];
  let downPrevented = false;
  menuEl.props.onKeyDown({ key: 'ArrowDown', preventDefault() { downPrevented = true; }, stopPropagation() {} });
  assert.equal(downPrevented, true);

  enabledPicker = renderModelPicker();
  const optionsAfterDown = findNodes(enabledPicker, n => n.type === 'button' && n.props?.role === 'option');
  assert.equal(optionsAfterDown[1].props['data-highlighted'], 'true');

  const menuElAfter = findNodes(enabledPicker, n => n.props?.className === 'ti-mp-menu')[0];
  let enterPrevented = false;
  menuElAfter.props.onKeyDown({ key: 'Enter', preventDefault() { enterPrevented = true; }, stopPropagation() {} });
  assert.equal(enterPrevented, true);
  assert.equal(selectCalls.length, 2);
  assert.equal(selectCalls[1].model, 'antigravity-pro');

  // ArrowUp + Enter selects claude-4.5-sonnet again (which has reasoning efforts)
  enabledPicker = renderModelPicker();
  findNodes(enabledPicker, n => n.props?.className === 'ti-mp-menu')[0].props.onKeyDown({
    key: 'ArrowUp',
    preventDefault() {},
    stopPropagation() {},
  });
  enabledPicker = renderModelPicker();
  findNodes(enabledPicker, n => n.props?.className === 'ti-mp-menu')[0].props.onKeyDown({
    key: 'Enter',
    preventDefault() {},
    stopPropagation() {},
  });
  assert.equal(selectCalls.length, 3);
  assert.equal(selectCalls[2].model, 'claude-4.5-sonnet');

  // Verify refactored model picker vendor filter pills & footer count
  const vendorPills = findNodes(enabledPicker, n => n.type === 'button' && n.props?.className === 'ti-mp-pill');
  assert.equal(vendorPills.length, 3, 'renders All + Claude + Antigravity vendor filter pills');
  vendorPills[2].props.onClick(); // filter to Antigravity
  enabledPicker = renderModelPicker();
  const filteredOpts = findNodes(enabledPicker, n => n.type === 'button' && n.props?.role === 'option');
  assert.equal(filteredOpts.length, 1);
  assert.match(collectText(filteredOpts[0]).join(''), /Antigravity Pro/);
  vendorPills[0].props.onClick(); // reset to All
  enabledPicker = renderModelPicker();

  // Verify Model Picker surface & visibility preferences propagate reactively
  await scope.mutate([
    { op: 'set', path: ['pickerSurface'], value: 'frosted' },
    { op: 'set', path: ['pickerShowVendorPills'], value: false },
  ]);
  enabledPicker = renderModelPicker();
  const frostedDetails = findNodes(enabledPicker, n => n.type === 'details');
  assert.equal(frostedDetails[0].props['data-surface'], 'frosted');
  assert.equal(frostedDetails[1].props['data-surface'], 'frosted');
  assert.equal(findNodes(enabledPicker, n => n.type === 'button' && n.props?.className === 'ti-mp-pill').length, 0);
  await scope.mutate([
    { op: 'set', path: ['pickerSurface'], value: 'solid' },
    { op: 'set', path: ['pickerShowVendorPills'], value: true },
  ]);

  // Disabled picker (e.g. subagent session where available=false) marks Popup triggers disabled
  states = [];
  refs = [];
  const disabledPicker = renderModelPicker({ available: false });
  const detailsNodes = findNodes(disabledPicker, n => n.type === 'details');
  assert.equal(detailsNodes.length, 2);
  for (const details of detailsNodes) {
    assert.equal(details.props['data-disabled'], 'true');
    assert.equal(details.props.name, 'dsh-theme-integration-popup');
    const summary = findNodes(details, n => n.type === 'summary')[0];
    assert.equal(summary.props['aria-disabled'], 'true');
    assert.equal(summary.props.title, '当前会话不支持切换模型');
    let prevented = false;
    summary.props.onClick({ preventDefault() { prevented = true; }, stopPropagation() {} });
    assert.equal(prevented, true, 'disabled summary click must prevent opening details');
  }

  // Verify DSH LocaleService snapshot { active: 'zh-CN' } stays Chinese even if <html lang="en">
  fakeDocument.documentElement.lang = 'en';
  assert.equal(settingsEntry.options.label(), '主题集成');

  // Verify English UI localization only when DSH locale service actually switches to en-US
  ctx.get('locale').setActive('en-US');
  assert.equal(settingsEntry.options.label(), 'Theme Integration');
  states = [];
  refs = [];
  const enSettings = renderSettings();
  assert.equal(collectText(findNodes(enSettings, n => n.type === 'h2')[0]).join(''), 'Theme Integration');

  states = [];
  refs = [];
  const enDisabledPicker = renderModelPicker({ available: false });
  const enSummary = findNodes(enDisabledPicker, n => n.type === 'summary')[0];
  assert.equal(enSummary.props.title, 'Model switching is unavailable in this session');
  const enSteps = findNodes(enDisabledPicker, n => n.type === 'button' && n.props?.className === 'ti-mp-step');
  assert.deepEqual(enSteps.map(btn => collectText(btn).join('')), ['Low', 'Medium', 'High']);
  ctx.get('locale').setActive('zh-CN');
  fakeDocument.documentElement.lang = 'zh-CN';
  assert.equal(settingsEntry.options.label(), '主题集成');
});

test('replaceLastOccurrence, upward popup repositioning, and singleton style manager handle edge cases accurately', () => {
  assert.equal(
    replaceLastOccurrence('Cursor — Cursor', 'Cursor', 'Claude'),
    'Cursor — Claude',
  );
  assert.equal(
    replaceLastOccurrence('No match here', 'Cursor', 'Claude'),
    'No match here',
  );

  // Upward popup stays flush 8px above anchor as panel height shrinks during search filtering
  const panel = { offsetWidth: 296, offsetHeight: 260, style: {} };
  const anchor = { left: 200, right: 360, top: 500, bottom: 528 };
  const view = { innerWidth: 1280, innerHeight: 600 };

  positionPopup(panel, anchor, view);
  assert.equal(panel.style.top, '232px'); // 500 - 8 - 260

  panel.offsetHeight = 80;
  positionPopup(panel, anchor, view);
  assert.equal(panel.style.top, '412px'); // 500 - 8 - 80

  // Singleton style manager deduplicates shared styles and cleans up when last consumer unmounts
  const mockHead = createMockElement('head');
  const mockDoc = {
    head: mockHead,
    createElement: tag => createMockElement(tag),
  };
  const release1 = retainStyle('popup', '.ti-popup{}', mockDoc);
  const release2 = retainStyle('popup', '.ti-popup{}', mockDoc);
  assert.equal(mockHead.children.length, 1);
  assert.equal(mockHead.children[0].getAttribute('data-ti-style'), 'popup');
  release1();
  assert.equal(mockHead.children.length, 1, 'style stays mounted while another consumer retains it');
  release1(); // idempotent double release must not drop count early
  assert.equal(mockHead.children.length, 1);
  release2();
  assert.equal(mockHead.children.length, 0, 'style removed when refcount reaches zero');
});

test('global typography CSS, custom font sanitizer, and custom background mask/regions work accurately', () => {
  assert.equal(sanitizeCustomFontFamily('LXGW WenKai, "PingFang SC"; color:red'), '"LXGW WenKai", "PingFang SC"');
  assert.equal(sanitizeCustomFontFamily('Inter'), 'Inter');
  assert.equal(BACKGROUND_PRESET_LIST.length, 9);

  const claudeCustomIdentity = resolveBrandIdentity({
    brandPreset: 'claude',
    fontStyle: 'editorial',
    customFontFamily: 'LXGW WenKai',
    customFontFile: '/dsh-theme-integration/fonts/custom/123e4567-e89b-12d3-a456-426614174000.woff2',
    codeFontStyle: 'fira',
    fontSize: 16,
    fontLineHeight: 175,
    fontWeight: 500,
  });
  // Verify sub-route baseURI still resolves font URLs from host root (not relative /session/...)
  const css = buildTypographyCss(claudeCustomIdentity, { baseURI: 'http://127.0.0.1:49999/session/abc123' });
  assert.equal(css.includes('http://127.0.0.1:49999/dsh-theme-integration/fonts/GeistVariable.woff2'), true);
  assert.equal(css.includes('http://127.0.0.1:49999/dsh-theme-integration/fonts/LoraVariable.woff2'), true);
  assert.equal(css.includes('http://127.0.0.1:49999/dsh-theme-integration/fonts/custom/123e4567-e89b-12d3-a456-426614174000.woff2'), true);
  assert.equal(css.includes('"DSH Theme Custom"'), true);
  assert.equal(css.includes('"LXGW WenKai"'), true);
  assert.equal(css.includes(':where(html,body,body #root'), true);
  assert.equal(css.includes(':not(.katex):not(.katex *):not(.ti-font-sample)'), true);
  assert.equal(css.includes('html body :is(code,pre,pre *,kbd,samp,tt'), true);
  assert.equal(css.includes('font-size:16px!important'), true);
  assert.equal(css.includes('line-height:1.75!important'), true);
  assert.equal(css.includes('font-weight:500!important'), true);

  assert.equal(isSafeBackgroundUrl('https://example.com/bg.webp'), true);
  assert.equal(isSafeBackgroundUrl('/dsh-theme-integration/bg/file/123e4567-e89b-12d3-a456-426614174000.png'), true);
  assert.equal(isSafeBackgroundUrl('javascript:alert(1)'), false);
  assert.equal(isSafeBackgroundUrl('/dsh-theme-integration/bg/file/../etc/passwd'), false);

  const presetSpec = resolveBackgroundSpec({
    backgroundMode: 'preset',
    backgroundPreset: 'aurora',
    backgroundOpacity: 75,
    backgroundBlur: 8,
    backgroundMaskColor: '#1e293b',
    backgroundMaskOpacity: 45,
    backgroundRegions: 'main,rightPanel',
  });
  assert.equal(presetSpec.active, true);
  assert.deepEqual(presetSpec.regions, ['main', 'rightPanel']);
  const bgCss = buildBackgroundCss(presetSpec);
  assert.equal(bgCss.includes('div:has(> [data-shell-overlay])'), true, 'clears Windows DSH Desktop AppFrame opaque layer');
  assert.equal(bgCss.includes('blur(8px)'), true);
  assert.equal(bgCss.includes('opacity:0.75'), true);
  assert.equal(bgCss.includes('rgba(30,41,59,0.45)'), true);
  assert.equal(bgCss.includes('--dsw-alias-bg-base:transparent!important'), true);
  assert.equal(bgCss.includes('[data-sidebar-right-panel]'), true);
  assert.equal(bgCss.includes('.dshDesktopSidebarSurface,aside:not([data-sidebar-right-panel]),[data-sidebar-collapsed]){--dsw-specific-sidebar-fill:transparent!important'), false);

  // Legacy saved backgroundOpacity: 0 must not hide an active background image
  const zeroOpacitySpec = resolveBackgroundSpec({
    backgroundMode: 'image',
    backgroundImage: '/dsh-theme-integration/bg/file/123e4567-e89b-12d3-a456-426614174000.jpg',
    backgroundOpacity: 0,
    backgroundMaskOpacity: 0,
  });
  assert.equal(zeroOpacitySpec.active, true);
  assert.equal(zeroOpacitySpec.opacity, 82);

  // Cards region applies customizable opacity/blur while keeping floating popovers opaque
  const cardsSpec = resolveBackgroundSpec({
    backgroundMode: 'preset',
    backgroundPreset: 'paper',
    backgroundRegions: 'main,sidebar,cards',
    cardOpacity: 85,
    cardBlur: 14,
  });
  const cardsCss = buildBackgroundCss(cardsSpec);
  assert.equal(cardsCss.includes('--dsw-alias-bg-layer-1:rgba(255,255,255,0.85)!important'), true);
  assert.equal(cardsCss.includes('backdrop-filter:blur(14px)'), true);
  assert.equal(cardsCss.includes(':is([popover],.ti-popup-panel,.ci-popup-panel,[role="menu"],[role="listbox"]){--dsw-alias-bg-layer-1:#ffffff!important}'), true);

  // Empty regions disables active background cleanly
  const emptyRegionsSpec = resolveBackgroundSpec({
    backgroundMode: 'preset',
    backgroundPreset: 'aurora',
    backgroundRegions: '',
  });
  assert.equal(emptyRegionsSpec.active, false);

  const offSpec = resolveBackgroundSpec({ backgroundMode: 'none' });
  assert.equal(offSpec.active, false);
  assert.equal(buildBackgroundCss(offSpec), '');
});
