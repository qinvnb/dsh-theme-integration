import { mkdir, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import z from '@deepseek-ai/schemastery';

export const name = 'theme-integration';

export const BRAND_PRESETS = ['deepseek', 'claude', 'chatgpt', 'codex', 'antigravity', 'cursor'];
export const FONT_STYLES = ['auto', 'geist', 'jakarta', 'outfit', 'editorial', 'claude', 'fangsong', 'kaiti', 'inter', 'mono', 'default'];
export const CODE_FONT_STYLES = ['auto', 'jetbrains', 'fira', 'cascadia', 'inherit'];
export const BACKGROUND_MODES = ['none', 'preset', 'image', 'url'];
export const BACKGROUND_PRESETS = ['aurora', 'sunset', 'ocean', 'mist', 'midnight', 'paper', 'sage', 'amber', 'slate'];
export const BACKGROUND_FITS = ['cover', 'contain', 'tile'];
export const PICKER_SURFACES = ['solid', 'frosted'];

const FONT_ROUTE_PREFIX = '/dsh-theme-integration/fonts';
const BG_ROUTE_PREFIX = '/dsh-theme-integration/bg';
const MAX_BG_BYTES = 20 * 1024 * 1024;
const MAX_FONT_BYTES = 35 * 1024 * 1024;
const BG_FILE_ID_RE = /^[a-f0-9-]{36}\.(png|jpe?g|webp|gif|avif)$/;
const CUSTOM_FONT_ID_RE = /^[a-f0-9-]{36}\.(woff2|ttf|otf)$/;

const FONT_MIME_MAP = Object.freeze({
  'NotoSerifVariable.woff2': 'font/woff2',
  'InterVariable.woff2': 'font/woff2',
  'JetBrainsMonoVariable.woff2': 'font/woff2',
  'JetBrainsMonoItalicVariable.woff2': 'font/woff2',
  'GeistVariable.woff2': 'font/woff2',
  'PlusJakartaSansVariable.woff2': 'font/woff2',
  'OutfitVariable.woff2': 'font/woff2',
  'LoraVariable.woff2': 'font/woff2',
  'FiraCodeVariable.woff2': 'font/woff2',
});

const CUSTOM_FONT_MIME_MAP = Object.freeze({
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
});

const BG_MIME_MAP = Object.freeze({
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
});

export const Config = z.object({
  brandPreset: z.union(BRAND_PRESETS.map(id => z.const(id))).default('deepseek').volatile(),
  customTitle: z.string().default('').volatile(),
  customGreeting: z.string().default('').volatile(),
  accentColor: z.string().default('auto').volatile(),
  fontStyle: z.union(FONT_STYLES.map(id => z.const(id))).default('auto').volatile(),
  customFontFamily: z.string().default('').volatile(),
  customFontFile: z.string().default('').volatile(),
  codeFontStyle: z.union(CODE_FONT_STYLES.map(id => z.const(id))).default('auto').volatile(),
  fontSize: z.number().default(0).volatile(),
  fontLineHeight: z.number().default(0).volatile(),
  fontWeight: z.number().default(0).volatile(),
  backgroundMode: z.union(BACKGROUND_MODES.map(id => z.const(id))).default('none').volatile(),
  backgroundPreset: z.union(BACKGROUND_PRESETS.map(id => z.const(id))).default('aurora').volatile(),
  backgroundImage: z.string().default('').volatile(),
  backgroundUrl: z.string().default('').volatile(),
  backgroundFit: z.union(BACKGROUND_FITS.map(id => z.const(id))).default('cover').volatile(),
  backgroundOpacity: z.number().default(82).volatile(),
  backgroundBlur: z.number().default(0).volatile(),
  backgroundMaskColor: z.string().default('auto').volatile(),
  backgroundMaskOpacity: z.number().default(32).volatile(),
  backgroundRegions: z.string().default('main,sidebar,rightPanel,cards').volatile(),
  cardOpacity: z.number().default(82).volatile(),
  cardBlur: z.number().default(12).volatile(),
  enhancedModelPicker: z.boolean().default(true).volatile(),
  pickerSurface: z.union(PICKER_SURFACES.map(id => z.const(id))).default('solid').volatile(),
  pickerShowVendorPills: z.boolean().default(true).volatile(),
  pickerShowDescriptions: z.boolean().default(true).volatile(),
  messageActions: z.boolean().default(true).volatile(),
});

export function detectImageExtension(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return 'png';
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg';
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  const gif = buffer.toString('ascii', 0, 6);
  if (gif === 'GIF87a' || gif === 'GIF89a') return 'gif';
  if (buffer.toString('ascii', 4, 8) === 'ftyp') {
    const brand = buffer.toString('ascii', 8, 12);
    if (brand === 'avif' || brand === 'avis' || brand === 'mif1') return 'avif';
  }
  return null;
}

export function detectFontExtension(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;
  const sig = buffer.toString('ascii', 0, 4);
  if (sig === 'wOF2') return 'woff2';
  if (sig === 'OTTO') return 'otf';
  if (sig === 'true' || (buffer[0] === 0x00 && buffer[1] === 0x01 && buffer[2] === 0x00 && buffer[3] === 0x00)) {
    return 'ttf';
  }
  return null;
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

function guardAssetRequest(ctx, req, method, peer) {
  try {
    // DSH 0.4 authenticates required routes before dispatch. Older hosts pass only req and res.
    if (peer !== undefined) {
      if (peer?.signal?.aborted !== false) return 401;
    } else {
      const connection = ctx.get('connection');
      if (typeof connection?.requestRejection !== 'function') return 503;
      const rejected = connection.requestRejection(req);
      if (rejected !== undefined) {
        return Number.isInteger(rejected) && rejected >= 400 && rejected <= 599 ? rejected : 503;
      }
    }
  } catch {
    return 503;
  }
  if (method !== 'POST' && method !== 'DELETE') return undefined;
  if (req?.headers?.['sec-fetch-site'] === 'cross-site') return 403;
  const origin = req?.headers?.origin;
  if (!origin || origin === 'dsh-app://app') return undefined;
  try {
    const parsed = new URL(origin);
    if (parsed.host === req?.headers?.host && (parsed.protocol === 'http:' || parsed.protocol === 'https:')) {
      return undefined;
    }
  } catch {
    // Reject malformed origins below.
  }
  return 403;
}

async function readRequestBuffer(req, maxBytes) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.byteLength;
    if (total > maxBytes) {
      const err = new Error('file too large');
      err.status = 413;
      throw err;
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks, total);
}

async function statIfFile(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile() ? info : null;
  } catch {
    return null;
  }
}

async function resolveFontAsset(fileName, bundledDir, dshHome) {
  const overridePath = path.join(dshHome, 'plugins', 'dsh-theme-integration', 'fonts', fileName);
  const overrideStat = await statIfFile(overridePath);
  if (overrideStat) {
    return { filePath: overridePath, mtimeMs: overrideStat.mtimeMs, size: overrideStat.size, bundled: false };
  }
  const bundledPath = path.join(bundledDir, fileName);
  const bundledStat = await statIfFile(bundledPath);
  if (bundledStat) {
    return { filePath: bundledPath, mtimeMs: bundledStat.mtimeMs, size: bundledStat.size, bundled: true };
  }
  return null;
}

/**
 * Host-side entry point: serves bundled offline webfonts, uploaded custom font
 * files, and persisted custom background images via webServer, and marks config
 * as volatile so live UI changes apply immediately.
 */
export function apply(ctx) {
  const bundledFontsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets/fonts');
  const dshHome = process.env.DSH_HOME || path.join(homedir(), '.dsh');
  const customFontsDir = path.join(dshHome, 'storages', 'dsh-theme-integration', 'fonts');
  const backgroundsDir = path.join(dshHome, 'storages', 'dsh-theme-integration', 'backgrounds');
  const fontCache = new Map();

  const loadFontPayload = async fileName => {
    const asset = await resolveFontAsset(fileName, bundledFontsDir, dshHome);
    if (!asset) {
      fontCache.delete(fileName);
      return null;
    }
    const cached = fontCache.get(fileName);
    if (
      cached &&
      cached.filePath === asset.filePath &&
      cached.mtimeMs === asset.mtimeMs &&
      cached.size === asset.size
    ) {
      return cached.payload;
    }
    const payload = await readFile(asset.filePath);
    fontCache.set(fileName, {
      filePath: asset.filePath,
      mtimeMs: asset.mtimeMs,
      size: asset.size,
      payload,
    });
    return payload;
  };

  ctx.inject(['settings'], child => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
  });

  ctx.inject(['webServer', 'connection'], child => {
    const server = child.get?.('webServer') ?? child.webServer;
    if (!server || typeof server.register !== 'function') return;

    child.effect(() => server.register({
      kind: 'prefix',
      path: FONT_ROUTE_PREFIX,
      auth: 'required',
      handler: async (req, res, peer) => {
        const method = String(req?.method ?? 'GET').toUpperCase();
        const rejected = guardAssetRequest(child, req, method, peer);
        if (rejected !== undefined) {
          sendJson(res, rejected, { error: 'DSH host authentication rejected the request' });
          return;
        }
        const pathname = new URL(String(req?.url ?? '/'), 'http://localhost').pathname;
        const subPath = pathname.startsWith(FONT_ROUTE_PREFIX)
          ? pathname.slice(FONT_ROUTE_PREFIX.length).replace(/^\/+/, '')
          : '';

        if (subPath === 'upload') {
          if (method !== 'POST') {
            res.writeHead(405, { allow: 'POST' });
            res.end();
            return;
          }
          const declaredLen = Number(req?.headers?.['content-length']);
          if (Number.isFinite(declaredLen) && declaredLen > MAX_FONT_BYTES) {
            sendJson(res, 413, { error: 'Font exceeds 35 MB limit' });
            return;
          }
          try {
            const payload = await readRequestBuffer(req, MAX_FONT_BYTES);
            const ext = detectFontExtension(payload);
            if (!ext) {
              sendJson(res, 415, { error: 'Unsupported font format (WOFF2, TTF, OTF only)' });
              return;
            }
            const id = `${randomUUID()}.${ext}`;
            await mkdir(customFontsDir, { recursive: true });
            await writeFile(path.join(customFontsDir, id), payload);
            sendJson(res, 200, {
              ok: true,
              id,
              url: `${FONT_ROUTE_PREFIX}/custom/${id}`,
              bytes: payload.byteLength,
            });
          } catch (error) {
            if (!res.headersSent) {
              sendJson(res, error?.status || 500, { error: error?.status === 413 ? 'Font exceeds 35 MB limit' : 'Upload failed' });
            }
          }
          return;
        }

        if (subPath.startsWith('custom/')) {
          const fileName = subPath.slice('custom/'.length);
          const match = CUSTOM_FONT_ID_RE.exec(fileName);
          if (!match) {
            res.writeHead(404);
            res.end();
            return;
          }
          const filePath = path.join(customFontsDir, fileName);
          if (method === 'DELETE') {
            await unlink(filePath).catch(() => {});
            sendJson(res, 200, { ok: true });
            return;
          }
          if (method !== 'GET' && method !== 'HEAD') {
            res.writeHead(405, { allow: 'GET, HEAD, DELETE' });
            res.end();
            return;
          }
          try {
            const info = await statIfFile(filePath);
            if (!info) {
              res.writeHead(404);
              res.end();
              return;
            }
            const payload = method === 'HEAD' ? null : await readFile(filePath);
            res.writeHead(200, {
              'content-type': CUSTOM_FONT_MIME_MAP[match[1]] ?? 'application/octet-stream',
              'content-length': String(info.size),
              'cache-control': 'private, no-store',
              'x-content-type-options': 'nosniff',
            });
            res.end(method === 'HEAD' ? undefined : payload);
          } catch {
            if (!res.headersSent) {
              res.writeHead(500);
              res.end();
            }
          }
          return;
        }

        if (method !== 'GET' && method !== 'HEAD') {
          res.writeHead(405, { allow: 'GET, HEAD' });
          res.end();
          return;
        }
        const fileName = subPath;
        if (!fileName || fileName.includes('/') || fileName.includes('\\') || fileName.includes('..') || !Object.hasOwn(FONT_MIME_MAP, fileName)) {
          res.writeHead(404);
          res.end();
          return;
        }
        try {
          const payload = await loadFontPayload(fileName);
          if (!payload) {
            res.writeHead(404);
            res.end();
            return;
          }
          res.writeHead(200, {
            'content-type': FONT_MIME_MAP[fileName],
            'content-length': String(payload.byteLength),
            'cache-control': 'public, max-age=86400',
            'x-content-type-options': 'nosniff',
          });
          res.end(method === 'HEAD' ? undefined : payload);
        } catch {
          if (!res.headersSent) {
            res.writeHead(500);
            res.end();
          }
        }
      },
    }));

    child.effect(() => server.register({
      kind: 'prefix',
      path: BG_ROUTE_PREFIX,
      auth: 'required',
      handler: async (req, res, peer) => {
        const method = String(req?.method ?? 'GET').toUpperCase();
        const rejected = guardAssetRequest(child, req, method, peer);
        if (rejected !== undefined) {
          sendJson(res, rejected, { error: 'DSH host authentication rejected the request' });
          return;
        }
        const pathname = new URL(String(req?.url ?? '/'), 'http://localhost').pathname;
        const subPath = pathname.startsWith(BG_ROUTE_PREFIX)
          ? pathname.slice(BG_ROUTE_PREFIX.length).replace(/^\/+/, '')
          : '';

        if (subPath === 'upload') {
          if (method !== 'POST') {
            res.writeHead(405, { allow: 'POST' });
            res.end();
            return;
          }
          const declaredLen = Number(req?.headers?.['content-length']);
          if (Number.isFinite(declaredLen) && declaredLen > MAX_BG_BYTES) {
            sendJson(res, 413, { error: 'Image exceeds 20 MB limit' });
            return;
          }
          try {
            const payload = await readRequestBuffer(req, MAX_BG_BYTES);
            const ext = detectImageExtension(payload);
            if (!ext) {
              sendJson(res, 415, { error: 'Unsupported image format (PNG, JPEG, WebP, GIF, AVIF only)' });
              return;
            }
            const id = `${randomUUID()}.${ext}`;
            await mkdir(backgroundsDir, { recursive: true });
            await writeFile(path.join(backgroundsDir, id), payload);
            sendJson(res, 200, {
              ok: true,
              id,
              url: `${BG_ROUTE_PREFIX}/file/${id}`,
              bytes: payload.byteLength,
            });
          } catch (error) {
            if (!res.headersSent) {
              sendJson(res, error?.status || 500, { error: error?.status === 413 ? 'Image exceeds 20 MB limit' : 'Upload failed' });
            }
          }
          return;
        }

        if (subPath.startsWith('file/')) {
          const fileName = subPath.slice('file/'.length);
          const match = BG_FILE_ID_RE.exec(fileName);
          if (!match) {
            res.writeHead(404);
            res.end();
            return;
          }
          const filePath = path.join(backgroundsDir, fileName);
          if (method === 'DELETE') {
            await unlink(filePath).catch(() => {});
            sendJson(res, 200, { ok: true });
            return;
          }
          if (method !== 'GET' && method !== 'HEAD') {
            res.writeHead(405, { allow: 'GET, HEAD, DELETE' });
            res.end();
            return;
          }
          try {
            const info = await statIfFile(filePath);
            if (!info) {
              res.writeHead(404);
              res.end();
              return;
            }
            const payload = method === 'HEAD' ? null : await readFile(filePath);
            res.writeHead(200, {
              'content-type': BG_MIME_MAP[match[1]] ?? 'application/octet-stream',
              'content-length': String(info.size),
              'cache-control': 'private, no-store',
              'x-content-type-options': 'nosniff',
            });
            res.end(method === 'HEAD' ? undefined : payload);
          } catch {
            if (!res.headersSent) {
              res.writeHead(500);
              res.end();
            }
          }
          return;
        }

        res.writeHead(404);
        res.end();
      },
    }));
  });
}
