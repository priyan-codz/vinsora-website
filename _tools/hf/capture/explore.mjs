import { chromium } from 'playwright';
const urls = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
for (const url of urls) {
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  const info = await page.evaluate(() => {
    const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const links = [...document.querySelectorAll('a, button, [role=tab], .menu-tab')].filter(vis).map((a) => `${a.tagName}.${(a.className||'').toString().split(' ')[0]} | ${(a.innerText || a.getAttribute('aria-label') || a.title || '').trim().replace(/\s+/g, ' ').slice(0, 40)} | ${a.getAttribute('href') || ''} @${Math.round(a.getBoundingClientRect().top + scrollY)}`);
    const sections = [...document.querySelectorAll('section, [id]')].filter(vis).map((s) => `${s.tagName}#${s.id}.${(s.className||'').toString().split(' ')[0]} @${Math.round(s.getBoundingClientRect().top + scrollY)} h${Math.round(s.getBoundingClientRect().height)}`).slice(0, 30);
    return { title: document.title, height: document.documentElement.scrollHeight, sb: getComputedStyle(document.documentElement).scrollBehavior, videos: document.querySelectorAll('video').length, anims: document.getAnimations().length, links: [...new Set(links)].slice(0, 60), sections };
  });
  console.log('#####', url, JSON.stringify(info, null, 1));
}
await browser.close();
