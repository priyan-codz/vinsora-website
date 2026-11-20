import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const [dir, outFile, cols = '3', width = '600'] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
const html = `<body style="margin:0;background:#222;font:14px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(${cols},${width}px);gap:8px;padding:8px">${files
  .map((f) => `<div><div>${f}</div><img src="${pathToFileURL(path.resolve(dir, f)).href}" style="width:${width}px;display:block"></div>`)
  .join('')}</body>`;
const tmp = path.resolve(dir, '_sheet.html');
fs.writeFileSync(tmp, html);
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: Number(cols) * (Number(width) + 8) + 8, height: 600 } });
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await page.screenshot({ path: outFile, fullPage: true, type: 'jpeg', quality: 70 });
await browser.close();
fs.unlinkSync(tmp);
