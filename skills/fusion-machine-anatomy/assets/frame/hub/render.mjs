// Transparent WebP pictures for the hub: the cutaway at 1800, 900 and 240 px, the exploded view and the worked example at 1100 px.
// Shared by every machine: do not edit. The page is changed in memory only.
// Usage: node hub/render.mjs <id>   (the id used in the hub, such as jet)   Needs Node 22, Chrome or Edge (CHROME=<path>), and Python with Pillow.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const OUT = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(OUT, '..');
const ID = process.argv[2];
if (!/^[a-z0-9-]+$/.test(ID || '')) { console.error('usage: node hub/render.mjs <id>'); process.exit(2); }
const W = 1200, H = 1100, DPR = 3;
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
if (!CHROME) throw new Error('No Chrome or Edge found. Set CHROME=<path>.');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

const swap = (s, from, to, label) => { const out = s.replace(from, to); if (out === s) throw new Error(`No match in frame.js for ${label}`); return out; };
function transparent(html) {
  let s = swap(html, '{ canvas, antialias: false, preserveDrawingBuffer: true }', '{ canvas, antialias: false, alpha: true, preserveDrawingBuffer: true }', 'renderer');
  s = swap(s, /function insets\(\)\s*\{[\s\S]*?\r?\n\}/, 'function insets() { return { l: 0, r: 0, t: 0, b: 0 }; }', 'insets');
  s = swap(s, 'renderer.setRenderTarget(output); renderer.render(postScene, postCam);', 'renderer.setRenderTarget(output); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(postScene, postCam);', 'post pass');
  s = swap(s, 'vec3 bg = backgroundAt(px);', 'vec3 bg = vec3(0.0);', 'background');
  s = swap(s, 'backgroundAt(px) * (1.0 - col.a) + col.rgb', 'col.rgb', 'translucent background');
  return swap(s, 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), 1.0);', 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), clamp(col.a, 0.0, 1.0));', 'alpha');
}

const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  const file = path.resolve(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  const data = fs.readFileSync(file);
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(rel === 'frame/frame.js' ? transparent(data.toString('utf8')) : data);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/index.html`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-prof-')), raw = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-raw-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : []), 'about:blank'], { stdio: 'ignore' });
let ws;
try {
  let target;
  for (let i = 0; i < 120 && !target; i++) {
    await sleep(250);
    try {
      const [port] = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n');
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    } catch { /* starting */ }
  }
  if (!target) throw new Error('Chrome did not start');
  ws = new WebSocket(target);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } });
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (js) => {
    const r = await send('Runtime.evaluate', { expression: `(async()=>{${js}})()`, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
    return r.result?.result?.value;
  };
  await send('Page.enable');
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: false });
  await send('Page.navigate', { url });
  let ready = false;
  for (let i = 0; i < 160 && !ready; i++) { await sleep(150); ready = await run('return !!(window.__app&&__app.ready&&__app.ready())').catch(() => false); }
  if (!ready) throw new Error('The page never became ready');
  await run(`document.head.insertAdjacentHTML('beforeend','<style>html,body,.app,#card,#stage,#canvas{background:transparent!important;border:0!important}body>*:not(.app),.app>*:not(#card),#card>*:not(#stage),#stage>*:not(#canvas){display:none!important}.app,#card,#stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;display:block!important;margin:0!important;padding:0!important}#canvas{width:100vw!important;height:100vh!important;display:block!important}</style>');dispatchEvent(new Event('resize'));`);
  const shot = async (name, js) => {
    await run(`${js}; let calm=0; for(let i=0;i<400&&calm<4;i++){await new Promise(r=>requestAnimationFrame(r));calm=__app.still()?calm+1:0;} if(calm<4)throw new Error('not settled')`);
    const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
    if (!r.result?.data) throw new Error(`No capture for ${name}`);
    fs.writeFileSync(path.join(raw, `${name}.png`), Buffer.from(r.result.data, 'base64'));
  };
  await shot('cutaway', `__app.setTheme('lab');__app.setMode('cut');__app.setPlasma(true);__app.homeView()`);
  await shot('exploded', `__app.setMode('explode');__app.setSpread(1.35);__app.homeView()`);
  await shot('detail', `__app.setMode('full');__app.openExample();__app.setGhost(false)`);
  execFileSync('python', ['-c', `
import sys
from PIL import Image
raw, out, ID = sys.argv[1:4]
for name in ('cutaway', 'exploded', 'detail'):
    im = Image.open(raw + '/' + name + '.png').convert('RGBA')
    w, h = im.size
    assert all(im.getpixel(p)[3] == 0 for p in ((0, 0), (w-1, 0), (0, h-1), (w-1, h-1))), name + ' background is not transparent'
    box = im.getbbox()
    assert box[0] > 0 and box[1] > 0 and box[2] < w and box[3] < h, name + ' touches the frame ' + str(box)
    im = im.crop(box); w, h = im.size
    if name == 'cutaway':
        assert w >= 1800, 'cutaway is only %d px wide' % w
        for size, tail in ((1800, ''), (900, '-900'), (240, '-240')):
            im.resize((size, round(h * size / w)), Image.LANCZOS).save(out + '/hero-' + ID + '-cutaway' + tail + '.webp', quality=86, method=6)
    else:
        k = 1040 / max(w, h); im = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
        page = Image.new('RGBA', (1100, 1100), (0, 0, 0, 0)); page.paste(im, ((1100 - im.width) // 2, (1100 - im.height) // 2))
        page.save(out + '/' + ID + '-' + name + '.webp', quality=90, method=6)
    print(name, 'source', w, 'x', h)
`, raw, OUT, ID], { stdio: 'inherit' });
} finally {
  ws?.close(); chrome.kill(); server.close();
  await sleep(600);
  for (const d of [prof, raw]) try { fs.rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* still in use */ }
}
