const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9373;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tag = process.argv[2] || 'before';

async function main() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cmp-'));
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let list;
  for (let i = 0; i < 40; i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/list`); list = await r.json(); if (list.length) break; } catch {} await sleep(250); }
  const t = list.find((x) => x.type === 'page');
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pending = new Map(); const errors = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; pending.set(n, { resolve, reject }); ws.send(JSON.stringify({ id: n, method, params })); });
  const ev = async (x) => (await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: x })).result.value;
  await send('Page.enable'); await send('Runtime.enable');

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
    await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
    await sleep(2600);
    await ev("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'));document.querySelectorAll('.marquee-track').forEach(e=>e.style.animation='none');document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');true");
    await sleep(900);
    const info = await ev(`(async()=>{await document.fonts.ready;
      const m=(sel)=>{const e=document.querySelector(sel);if(!e)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {w:+r.width.toFixed(2),h:+r.height.toFixed(2),font:cs.fontFamily.split(',')[0],weight:cs.fontWeight,style:cs.fontStyle,size:cs.fontSize}};
      return JSON.stringify({h1:m('h1'),h2:m('#bridal h2'),heroText:m('.hero-text'),tagStrong:m('.media-tag strong'),footerHandle:m('.footer-handle'),booking:m('.booking-head'),faces:[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+'/'+f.weight+'/'+f.style))].sort(),check300:document.fonts.check('300 16px Outfit'),check600:document.fonts.check('600 16px Outfit'),checkP600:document.fonts.check('600 16px "Playfair Display"')})
    })()`);
    console.log(tag, w, info);
    const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: 980, scale: 1 } });
    fs.writeFileSync(path.join(process.env.TEMP, `cmp-${tag}-${w}.jpg`), Buffer.from(s.data, 'base64'));
  }
  console.log(tag, 'errors', JSON.stringify(errors.slice(0, 3)));
  ws.close(); proc.kill();
}
main().catch((e) => { console.error(e); process.exit(1); });
