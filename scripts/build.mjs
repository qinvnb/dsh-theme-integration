import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

function loadEsbuild() {
  try {
    return require('esbuild');
  } catch {
    const fallback = resolve(__dirname, '../../dsh-cursor-integration/node_modules/esbuild/lib/main.js');
    return require(fallback);
  }
}

const { build } = loadEsbuild();
const result = await build({
  entryPoints: ['client/index.js'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  external: ['react', '@deepseek-ai/dsh-client-ui-primitives'],
  minify: false,
});

await mkdir('src', { recursive: true });
const code = result.outputFiles[0].text;
await writeFile('src/client.js',
  "window.__ModuleLoader__.load({id:'dsh-theme-integration',factory(require){\n" +
  "const module={exports:{}};const exports=module.exports;\n" +
  code +
  "\nreturn module.exports;}});\n");
