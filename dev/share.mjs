// Takes the picture a shared link shows: dev/share.html, 1200 × 630, into public/share.jpg, through
// headless Edge or Chrome (Node's own WebSocket: no dependency). Run it with the dev server up:
//
//   node dev/share.mjs [http://localhost:5173] [public/share.jpg]
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = process.argv[2] ?? 'http://localhost:5173';
const out = process.argv[3] ?? 'public/share.jpg';
const exe = process.env.CHROME_PATH ?? [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((f) => existsSync(f));
if (!exe) throw new Error('No Chrome or Edge found: set CHROME_PATH.');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(join(tmpdir(), 'tg-'));
const browser = spawn(exe, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, '--window-size=1200,630', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let ws;
try {
  const host = await new Promise((ok, no) => {
    let err = '';
    setTimeout(() => no(new Error('The browser did not start.')), 20_000).unref();
    browser.stderr.on('data', (d) => {
      const m = (err += d).match(/DevTools listening on ws:\/\/([^/]+)/);
      if (m) ok(m[1]);
    });
  });
  const page = (await (await fetch('http://' + host + '/json/list')).json()).find((t) => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((ok) => (ws.onopen = ok));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const msg = JSON.parse(String(m.data));
    pending.get(msg.id)?.(msg);
  };
  const send = (method, params = {}) => new Promise((ok) => {
    pending.set(++id, (m) => ok(m.result));
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: base + '/dev/share.html' });
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    await sleep(200);
    ready = (await send('Runtime.evaluate', { expression: 'document.documentElement.dataset.ready === "yes"' }))?.result?.value === true;
  }
  if (!ready) throw new Error('dev/share.html did not finish: is the dev server running at ' + base + '?');
  await sleep(300);
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  const bytes = Buffer.from(data, 'base64');
  await writeFile(out, bytes);
  console.log(out + ': ' + Math.round(bytes.length / 1024) + ' KB');
} finally {
  ws?.close();
  browser.kill();
  await sleep(500);
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
