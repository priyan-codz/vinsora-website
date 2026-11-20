import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const [configPath, outRoot] = process.argv.slice(2);
const { default: cfg } = await import(pathToFileURL(path.resolve(configPath)).href);

const devices = {
  desktop: { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 },
  mobile: { viewport: { width: 390, height: 693 }, deviceScaleFactor: 1080 / 390, isMobile: true, hasTouch: true },
};

const browser = await chromium.launch({ channel: 'msedge' });

for (const mode of Object.keys(cfg.flows)) {
  const dev = devices[mode];
  const scale = dev.deviceScaleFactor;
  const out = path.resolve(outRoot, mode);
  fs.mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ ...dev, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  if (cfg.css) await page.addInitScript((css) => {
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); });
  }, cfg.css);
  await page.goto(cfg.url, { waitUntil: 'load' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);

  const scrub = () => cfg.replace && page.evaluate((pairs) => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { let v = w.currentNode.nodeValue; for (const [a, b] of pairs) v = v.replace(new RegExp(a, 'g'), b); w.currentNode.nodeValue = v; }
    document.title = document.title;
  }, cfg.replace);
  const box = async (loc) => {
    const b = await loc.boundingBox();
    return b && { x: Math.round(b.x * scale), y: Math.round(b.y * scale), w: Math.round(b.width * scale), h: Math.round(b.height * scale) };
  };
  const loc = (s) => (s.role ? page.getByRole(s.role, { name: s.name, exact: s.exact ?? false }) : page.locator(s.css)).nth(s.nth ?? 0);

  const flow = [];
  let n = 0;
  for (const s of cfg.flows[mode]) {
    let clicked = null;
    if (s.action === 'click') {
      const l = loc(s.target);
      await l.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      clicked = { label: s.label, box: await box(l) };
      await l.click();
    } else if (s.action === 'goto') {
      await page.goto(new URL(s.path, cfg.url).href, { waitUntil: 'load' });
    } else if (s.action === 'scroll') {
      if (s.to) await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'start' }), s.to);
      else await page.evaluate((by) => scrollBy(0, by), s.by * 1);
    }
    await page.waitForTimeout(s.wait ?? 1400);
    if (s.offset) await page.evaluate((o) => scrollBy(0, o), s.offset);
    if (s.offset) await page.waitForTimeout(500);
    await scrub();
    const fixed = await page.evaluate(() => {
      let count = 0;
      document.querySelectorAll('img').forEach((img) => {
        if (img.complete && img.naturalWidth === 0 && !img.dataset.ph) {
          const words = (img.alt || '').replace(/^(Trainer|Photo of)\s+/i, '').split(/\s+/).filter(Boolean);
          const ini = words.slice(0, 2).map((w) => w[0].toUpperCase()).join('');
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2b2e"/><stop offset="1" stop-color="#454549"/></linearGradient></defs><rect width="500" height="600" fill="url(#g)"/><text x="250" y="320" font-family="Arial" font-size="110" font-weight="700" fill="#d9d9d9" text-anchor="middle">${ini}</text></svg>`;
          img.dataset.ph = '1';
          img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
          img.style.objectFit = 'cover';
          count += 1;
        }
      });
      return count;
    });
    if (fixed) { await page.waitForTimeout(300); console.log(`  placeholder for ${fixed} broken image(s)`); }
    n += 1;
    const file = `${String(n).padStart(2, '0')}-${s.name}.png`;
    await page.screenshot({ path: path.join(out, file) });
    flow.push({ step: n, file, action: s.action, clicked, caption: s.caption });
    console.log(mode, file, s.label ?? s.action);
  }
  fs.writeFileSync(path.join(out, 'flow.json'), JSON.stringify(flow, null, 2));
  await ctx.close();
}
await browser.close();
