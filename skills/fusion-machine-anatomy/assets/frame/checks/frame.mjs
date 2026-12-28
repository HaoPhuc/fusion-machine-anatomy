// The shared frame stays shared.
//   node checks/frame.mjs                     every shared file is as it came, and index.html differs inside its SLOT marks only
//   node checks/frame.mjs --release           also: nothing of the example is left in the slots
//   node <skill>/assets/frame/checks/frame.mjs --update <machine folder>   bring a newer frame into a machine; its slots stay
//   node checks/frame.mjs --seal 1.1          for the skill's own copy only, after a change to the frame
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), list = path.join(root, 'frame/FRAME.json');
const text = (f, at = root) => fs.readFileSync(path.join(at, f), 'utf8').replace(/\r\n/g, '\n');
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const SLOT = /<!-- SLOT (\w+)[\s\S]*?<!-- \/SLOT -->/g, blank = (s) => s.replace(SLOT, '<!-- SLOT -->');
const slots = (s) => Object.fromEntries([...s.matchAll(SLOT)].map((m) => [m[1], m[0]]));
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const OWN = ['config.js', 'data.js', 'machine.js', 'checks/machine.js']; // written per machine, like machine.css and the two slots of index.html
const shared = () => [...walk('frame'), ...walk('checks'), 'hub/render.mjs'].filter((f) => f !== 'frame/FRAME.json' && !OWN.includes(f)).sort();
const now = () => ({ ...Object.fromEntries(shared().map((f) => [f, hash(text(f))])), 'index.html': hash(blank(text('index.html'))) });
const filled = () => ({ ...Object.fromEntries(OWN.map((f) => [f, hash(text(f))])), ...Object.fromEntries(Object.entries(slots(text('index.html'))).map(([k, v]) => [`index.html, slot ${k}`, hash(v)])) });
const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1] || ''; };

if (arg('--seal') !== null) {
  const version = arg('--seal');
  if (!/^\d+\.\d+$/.test(version)) { console.error('usage: node checks/frame.mjs --seal 1.1'); process.exit(2); }
  fs.writeFileSync(list, JSON.stringify({ version, files: now(), example: filled() }, null, 1) + '\n');
  console.log(`Sealed frame ${version}`); process.exit(0);
}
if (arg('--update') !== null) {
  const to = path.resolve(arg('--update') || '.'), old = path.join(to, 'frame/FRAME.json');
  if (to === root || !fs.existsSync(old)) { console.error(`${to} was not built on this frame`); process.exit(2); }
  const was = JSON.parse(fs.readFileSync(old, 'utf8')), { version, files } = JSON.parse(text('frame/FRAME.json'));
  const mine = Object.keys(was.files).filter((f) => { const p = path.join(to, f); if (!fs.existsSync(p)) return false; const s = text(f, to); return hash(f === 'index.html' ? blank(s) : s) !== was.files[f]; });
  if (mine.length) { console.error(`Stopped, nothing copied. These shared files were changed in ${path.basename(to)}: ${mine.join(', ')}`); process.exit(1); }
  const keep = slots(text('index.html', to));
  const page = text('index.html').replace(SLOT, (m, name) => keep[name] ?? m);
  for (const f of [...Object.keys(files).filter((f) => f !== 'index.html'), 'frame/FRAME.json']) { fs.mkdirSync(path.dirname(path.join(to, f)), { recursive: true }); fs.copyFileSync(path.join(root, f), path.join(to, f)); }
  fs.writeFileSync(path.join(to, 'index.html'), page);
  console.log(`Frame ${was.version} to ${version} in ${path.basename(to)}. Repack and run every check.`);
  const gone = Object.keys(was.files).filter((f) => !files[f]); if (gone.length) console.log(`No longer part of the frame: ${gone.join(', ')}`);
  process.exit(0);
}
const { version, files, example } = JSON.parse(text('frame/FRAME.json')), have = now(), bad = [];
for (const f in files) if (!have[f]) bad.push(`${f} is missing`); else if (have[f] !== files[f]) bad.push(`${f} was changed${f === 'index.html' ? ' outside its SLOT marks' : ''}`);
for (const f in have) if (f.startsWith('frame/') && !files[f]) bad.push(`${f} does not belong to the frame: put it beside machine.js`);
if (process.argv.includes('--release')) { const mine = filled(); for (const f in example) if (mine[f] === example[f]) bad.push(`${f} is still the example`); }
for (const b of bad) console.log(`FAIL ${b}`);
if (!bad.length) console.log(`PASS frame ${version}: ${Object.keys(files).length} shared files are unchanged`);
process.exit(bad.length ? 1 : 0);
