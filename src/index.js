import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import z from '@deepseek-ai/schemastery';

export const name = 'theme-integration';

export const BRAND_PRESETS = ['deepseek', 'claude', 'chatgpt', 'codex', 'antigravity', 'cursor'];
export const FONT_STYLES = ['auto', 'claude', 'inter', 'mono', 'default'];

const FONT_ROUTE_PREFIX = '/dsh-theme-integration/fonts';
const FONT_MIME_MAP = Object.freeze({
  'NotoSerifVariable.woff2': 'font/woff2',
  'InterVariable.woff2': 'font/woff2',
  'JetBrainsMonoVariable.woff2': 'font/woff2',
  'JetBrainsMonoItalicVariable.woff2': 'font/woff2',
  'AnthropicSansWebText.ttf': 'font/ttf',
  'AnthropicSerifWebText.ttf': 'font/ttf',
  'AnthropicMonoWeb.ttf': 'font/ttf',
});

export const Config = z.object({
  brandPreset: z.union(BRAND_PRESETS.map(id => z.const(id))).default('deepseek').volatile(),
  customTitle: z.string().default('').volatile(),
  customGreeting: z.string().default('').volatile(),
  fontStyle: z.union(FONT_STYLES.map(id => z.const(id))).default('auto').volatile(),
  enhancedModelPicker: z.boolean().default(true).volatile(),
});

function resolveFontFile(fileName, bundledDir, dshHome) {
  const candidates = [
    path.join(dshHome, 'plugins', 'dsh-theme-integration', 'fonts', fileName),
    path.join(dshHome, 'plugins', 'dsh-claude-style', 'fonts', fileName),
    path.join(bundledDir, fileName),
  ];
  return candidates.find(candidate => existsSync(candidate)) ?? null;
}

/**
 * Host-side entry point: serves bundled offline webfonts via webServer and
 * marks config as volatile so live UI changes apply immediately.
 */
export function apply(ctx) {
  const bundledFontsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets/fonts');
  const dshHome = process.env.DSH_HOME || path.join(homedir(), '.dsh');

  ctx.inject(['settings'], child => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
  });

  ctx.inject(['webServer'], child => {
    const server = child.get?.('webServer') ?? child.webServer;
    if (!server || typeof server.register !== 'function') return;

    child.effect(() => server.register({
      kind: 'prefix',
      path: FONT_ROUTE_PREFIX,
      handler: (req, res) => {
        const method = String(req?.method ?? 'GET').toUpperCase();
        if (method !== 'GET' && method !== 'HEAD') {
          res.writeHead(405, { allow: 'GET, HEAD' });
          res.end();
          return;
        }
        const pathname = new URL(String(req?.url ?? '/'), 'http://localhost').pathname;
        const fileName = pathname.startsWith(FONT_ROUTE_PREFIX)
          ? pathname.slice(FONT_ROUTE_PREFIX.length).replace(/^\/+/, '')
          : '';
        if (!fileName || fileName.includes('/') || fileName.includes('\\') || fileName.includes('..') || !Object.hasOwn(FONT_MIME_MAP, fileName)) {
          res.writeHead(404);
          res.end();
          return;
        }
        const filePath = resolveFontFile(fileName, bundledFontsDir, dshHome);
        if (!filePath) {
          res.writeHead(404);
          res.end();
          return;
        }
        const payload = readFileSync(filePath);
        res.writeHead(200, {
          'content-type': FONT_MIME_MAP[fileName],
          'content-length': String(payload.byteLength),
          'cache-control': 'public, max-age=86400',
        });
        res.end(method === 'HEAD' ? undefined : payload);
      },
    }));
  });
}
