import { chromium } from 'playwright';
import path from 'path';

const [url, outDir] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const links = [...document.querySelectorAll('a, button')].filter(vis).map((a) => `${a.tagName} | ${(a.innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 50)} | ${a.getAttribute('href') || ''}`);
  const sections = [...document.querySelectorAll('section[id], [id]')].map((s) => `#${s.id} @${Math.round(s.getBoundingClientRect().top + scrollY)}`).slice(0, 40);
  return { title: document.title, height: document.body.scrollHeight, links: [...new Set(links)].slice(0, 70), sections };
});
console.log(JSON.stringify(info, null, 1));
await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, 'full.jpg'), fullPage: true, type: 'jpeg', quality: 50 });
await browser.close();
