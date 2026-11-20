import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const VIEWPORTS = [
  { suffix: "desktop", width: 1440, height: 900 },
  { suffix: "mobile", width: 390, height: 844 },
];

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(projectRoot, "review", "shots");

const [url, name] = process.argv.slice(2);

if (!url || !name) {
  console.error("Usage: node scripts/shoot.mjs <url> <name>");
  process.exit(1);
}

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: "msedge" });

try {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const filePath = path.join(outputDir, `${name}-${viewport.suffix}.png`);
    await page.screenshot({ path: filePath, fullPage: true });
    console.log(`Saved ${path.relative(projectRoot, filePath)}`);
    await context.close();
  }
} finally {
  await browser.close();
}
