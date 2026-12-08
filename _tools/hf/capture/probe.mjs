import { chromium } from 'playwright';
const [w, h, ...urls] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
for (const url of urls) {
  await page.goto(url, { waitUntil: 'load' });
  const r = await page.evaluate(() => {
    const hdr = document.querySelector('header, nav, .navbar');
    return { h: document.documentElement.scrollHeight, hdr: hdr && getComputedStyle(hdr).position, menuBtn: [...document.querySelectorAll('button, .menu-btn, #hamburger')].filter(b=>b.getBoundingClientRect().width>0).map(b=>`${b.tagName}#${b.id}.${b.className} ${b.getAttribute('aria-label')||b.innerText.slice(0,20)}`).slice(0,6),
      heads: [...document.querySelectorAll('h1,h2,h3')].map(e=>`${e.tagName} ${e.innerText.slice(0,40)} @${Math.round(e.getBoundingClientRect().top+scrollY)}`).slice(0,14) };
  });
  console.log('##', url, JSON.stringify(r));
}
await browser.close();
