// Packs the page into one HTML file that opens from disk: node checks/pack.mjs   Writes offline.html.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), name = process.argv[2] || 'offline.html';
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const page = read('index.html')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, file) => `<style>\n${read(file)}\n</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (m, file) => `<script>\n${file.includes('/vendor/') ? `/*\n${read('frame/vendor/LICENSE.txt')}\n*/\n` : ''}${read(file).replace(/<\/script/gi, '<\\/script')}\n</script>`);
if (/<script src=|<link rel="stylesheet"/.test(page)) throw new Error('A file was left out');
writeFileSync(resolve(root, name), page);
console.log(`Packed ${name} (${Math.round(Buffer.byteLength(page) / 1024)} KB)`);
