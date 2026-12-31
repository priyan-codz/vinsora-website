import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { pathToFileURL } from 'url';

const [projectName, modeArg, onlyClip] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const { default: P } = await import(pathToFileURL(path.join(here, 'projects', `${projectName}.mjs`)).href);
const FPS = 30;
const RATE = 0.2;

const devices = {
  desktop: { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 16 / 9 },
  mobile: { viewport: { width: 414, height: 736 }, deviceScaleFactor: 1440 / 414, isMobile: true, hasTouch: true },
};

const baseCss = `html{scroll-behavior:auto!important;scrollbar-width:none!important}::-webkit-scrollbar{display:none!important}*{caret-color:transparent}${P.css || ''}`;

const initScript = ({ css, replace }) => {
  const fixImg = (img) => {
    if (img.dataset.ph) return;
    const words = (img.alt || '').replace(/^(Trainer|Photo of)\s+/i, '').split(/\s+/).filter(Boolean);
    const ini = words.slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2b2e"/><stop offset="1" stop-color="#454549"/></linearGradient></defs><rect width="500" height="600" fill="url(#g)"/><text x="250" y="320" font-family="Arial" font-size="110" font-weight="700" fill="#d9d9d9" text-anchor="middle">${ini}</text></svg>`;
    img.dataset.ph = '1';
    img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    img.style.objectFit = 'cover';
  };
  window.addEventListener('error', (e) => { if (e.target && e.target.tagName === 'IMG') fixImg(e.target); }, true);
  const scrubNode = (n) => {
    let v = n.nodeValue;
    for (const [a, b] of replace) v = v.replace(new RegExp(a, 'g'), b);
    if (v !== n.nodeValue) n.nodeValue = v;
  };
  const scrubAll = (root) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) scrubNode(w.currentNode);
  };
  document.addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
    if (replace.length) {
      scrubAll(document.body);
      new MutationObserver((ms) => ms.forEach((m) => {
        if (m.type === 'characterData') scrubNode(m.target);
        m.addedNodes.forEach((n) => (n.nodeType === 3 ? scrubNode(n) : n.nodeType === 1 && scrubAll(n)));
      })).observe(document.body, { subtree: true, childList: true, characterData: true });
    }
    document.querySelectorAll('img').forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fixImg(img); });
  });
};

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const browser = await chromium.launch({ channel: 'msedge' });
const modes = modeArg && modeArg !== 'all' ? [modeArg] : Object.keys(P.flows);

for (const mode of modes) {
  const dev = devices[mode];
  const scale = dev.deviceScaleFactor;
  const outDir = path.join(here, '..', 'projects', projectName, 'footage', mode);
  const tmpRoot = path.join(here, 'frames', projectName, mode);
  fs.mkdirSync(outDir, { recursive: true });
  const ctx = await browser.newContext({ ...dev, reducedMotion: 'no-preference' });
  await ctx.addInitScript(initScript, { css: baseCss, replace: P.replace || [] });
  for (const [dead, live] of Object.entries(P.images || {})) {
    await ctx.route((u) => u.href.includes(dead), (route) => route.continue({ url: route.request().url().replace(dead, live) }));
  }
  const page = await ctx.newPage();
  page.on('response', (res) => { if (res.request().resourceType() === 'image' && res.status() >= 400) console.warn(`MISSING IMAGE ${res.status()} ${res.url()}`); });
  page.on('requestfailed', (req) => { if (req.resourceType() === 'image' && !/ERR_ABORTED/.test(req.failure()?.errorText || '')) console.warn(`MISSING IMAGE ${req.failure()?.errorText} ${req.url()}`); });
  const cdp = await ctx.newCDPSession(page);
  if (P.setup) await P.setup(page, mode);
  const loc = (s) => (typeof s === 'string' ? page.locator(s) : s.role ? page.getByRole(s.role, { name: s.name, exact: s.exact ?? false }) : s.placeholder ? page.getByPlaceholder(s.placeholder) : s.title ? page.getByTitle(s.title) : page.locator(s.css)).filter({ visible: true }).nth(s.nth ?? 0);
  const box = async (sel) => {
    const b = await loc(sel).boundingBox();
    return b && { x: Math.round(b.x * scale), y: Math.round(b.y * scale), w: Math.round(b.width * scale), h: Math.round(b.height * scale) };
  };
  const slow = async () => {
    await cdp.send('Animation.enable');
    await cdp.send('Animation.setPlaybackRate', { playbackRate: RATE });
    await page.evaluate((r) => document.querySelectorAll('video').forEach((v) => { v.playbackRate = r; v.muted = true; v.play().catch(() => {}); }), RATE);
  };
  const settle = async (ms = 600) => {
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(ms);
  };
  const scrollY = () => page.evaluate(() => scrollY);
  const maxY = () => page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const resolveY = async (s, from) => {
    const max = await maxY();
    let y;
    if (typeof s.y === 'number') y = s.y;
    else if (typeof s.by === 'number') y = from + s.by;
    else y = await page.evaluate((sel) => { const el = document.querySelector(sel); return el.getBoundingClientRect().top + scrollY; }, s.to);
    return Math.max(0, Math.min(max, Math.round(y + (s.offset || 0))));
  };

  const meta = [];
  for (const clip of P.flows[mode]) {
    if (onlyClip && clip.name !== onlyClip) {
      if (clip.start?.goto) await page.goto(new URL(clip.start.goto, P.url).href, { waitUntil: 'load' });
      if (clip.start?.clickNav) await Promise.all([page.waitForNavigation(), loc(clip.start.clickNav).click()]);
      continue;
    }
    if (clip.start?.goto) {
      await page.goto(new URL(clip.start.goto, P.url).href, { waitUntil: 'load' });
      if (clip.start.y) await page.evaluate((y) => scrollTo(0, y), clip.start.y);
      await settle(clip.start.wait ?? 1500);
      if (clip.start.prepare) await clip.start.prepare(page);
    } else if (clip.start?.clickNav) {
      await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }), loc(clip.start.clickNav).click()]);
      await slow();
      await settle(clip.start.wait ?? 0);
    }
    if (clip.start?.prepare && !clip.start.goto) await clip.start.prepare(page);
    await slow();
    const frames = Math.round(clip.dur * FPS);
    const dir = path.join(tmpRoot, clip.name);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const events = [...(clip.events || [])].sort((a, b) => a.at - b.at);
    const done = new Set();
    const scrolls = [];
    const typing = [];
    const out = [];
    const t0 = Date.now();
    for (let f = 0; f < frames; f++) {
      const vt = f / FPS;
      for (const [i, e] of events.entries()) {
        if (done.has(i) || e.at > vt + 1e-6) continue;
        done.add(i);
        const t = Math.round(e.at * FPS) / FPS;
        if (e.scroll) {
          const from = await scrollY();
          scrolls.push({ start: e.at, dur: e.scroll.dur ?? 1.5, from, to: await resolveY(e.scroll, from) });
          out.push({ t, type: 'scroll', dur: e.scroll.dur ?? 1.5 });
        } else if (e.hover) {
          const l = loc(e.hover);
          const b = await box(e.hover);
          if (mode === 'desktop') await l.hover({ force: true });
          out.push({ t, type: 'hover', name: e.name, box: b });
        } else if (e.click) {
          const from = await scrollY();
          const b = await box(e.click);
          if (e.pointer) await loc(e.click).dispatchEvent('click');
          else await loc(e.click).click({ force: true, noWaitAfter: true });
          if (e.glide) {
            await page.waitForTimeout(50);
            const to = await scrollY();
            await page.evaluate((y) => scrollTo(0, y), from);
            scrolls.push({ start: e.at, dur: e.glide, from, to: to + (e.offset || 0) });
          }
          await slow();
          out.push({ t, type: 'click', name: e.name, box: b });
        } else if (e.mark) {
          out.push({ t, type: 'mark', name: e.mark, box: await box(e.sel) });
        } else if (e.type) {
          await loc(e.type.sel).focus();
          const b = await box(e.type.sel);
          typing.push({ start: e.at, text: e.type.text, cps: e.type.cps ?? 18, n: 0 });
          out.push({ t, type: 'type', name: e.name, box: b, text: e.type.text });
        } else if (e.run) {
          await e.run(page);
        }
      }
      for (const s of scrolls) {
        if (vt < s.start) continue;
        const p = Math.min(1, (vt - s.start) / s.dur);
        await page.evaluate((y) => scrollTo(0, y), Math.round(s.from + (s.to - s.from) * ease(p)));
      }
      for (const ty of typing) {
        const want = Math.min(ty.text.length, Math.floor((vt - ty.start) * ty.cps));
        while (ty.n < want) { await page.keyboard.type(ty.text[ty.n]); ty.n += 1; }
      }
      const due = t0 + (vt / RATE) * 1000;
      const wait = due - Date.now();
      if (wait > 0) await page.waitForTimeout(wait);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
      fs.writeFileSync(path.join(dir, `${String(f).padStart(4, '0')}.jpg`), Buffer.from(data, 'base64'));
    }
    const file = path.join(outDir, `${clip.name}.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-g', '15', '-movflags', '+faststart', file]);
    fs.copyFileSync(path.join(dir, '0000.jpg'), path.join(outDir, `${clip.name}-first.jpg`));
    fs.copyFileSync(path.join(dir, `${String(frames - 1).padStart(4, '0')}.jpg`), path.join(outDir, `${clip.name}-last.jpg`));
    meta.push({ name: clip.name, file: `assets/footage/${mode}/${clip.name}.mp4`, dur: frames / FPS, w: Math.round(dev.viewport.width * scale), h: Math.round(dev.viewport.height * scale), caption: clip.caption, events: out });
    console.log(mode, clip.name, `${frames}f`, `${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  const metaFile = path.join(outDir, 'clips.json');
  let all = meta;
  if (onlyClip && fs.existsSync(metaFile)) {
    const prev = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
    all = P.flows[mode].map((c) => meta.find((m) => m.name === c.name) || prev.find((m) => m.name === c.name)).filter(Boolean);
  }
  fs.writeFileSync(metaFile, JSON.stringify(all, null, 2));
  await ctx.close();
}
await browser.close();
