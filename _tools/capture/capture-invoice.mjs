import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const out = path.resolve(process.argv[2]);
fs.mkdirSync(out, { recursive: true });
const SCALE = 4 / 3;

const parts = [
  ['PRT-001', 'Synthetic Engine Oil 1L', 450],
  ['PRT-002', 'Premium Oil Filter', 180],
  ['PRT-003', 'Front Brake Pads Set', 950],
  ['PRT-004', 'Spark Plug (Iridium)', 520],
  ['PRT-005', 'Drive Chain Kit', 2400],
  ['PRT-006', 'Air Filter Element', 320],
].map(([code, name, price], i) => ({ id: `p${i}`, code, name, price, uom: 'Nos', quantity: 20 - i * 3 }));
const services = [
  ['SRV-001', 'General Service', 600],
  ['SRV-002', 'Brake Inspection & Adjust', 250],
  ['SRV-003', 'Chain Clean & Lube', 150],
  ['SRV-004', 'Engine Tune-up', 900],
].map(([code, name, hourlyRate], i) => ({ id: `s${i}`, code, name, hourlyRate, uom: 'Hrs' }));

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: SCALE });
await page.addInitScript(([p, s]) => {
  if (!localStorage.getItem('garage_inventory')) localStorage.setItem('garage_inventory', JSON.stringify(p));
  if (!localStorage.getItem('garage_services')) localStorage.setItem('garage_services', JSON.stringify(s));
}, [parts, services]);
await page.addInitScript(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const st = document.createElement('style');
    st.textContent = 'img[alt="Logo"]{filter:blur(7px) grayscale(1)!important}.print-watermark{visibility:hidden!important}';
    document.head.appendChild(st);
  });
});
await page.goto('http://localhost:5173/');
await page.waitForLoadState('networkidle');
await page.evaluate(() => {
  const fakes = [['John Doe', '555-010-0001', 'john@example.com'], ['Jane Smith', '555-010-0002', 'jane@example.com']];
  const inv = JSON.parse(localStorage.getItem('garage_invoices'));
  inv.forEach((v, i) => { [v.clientName, v.clientPhone, v.clientEmail] = fakes[i % 2]; });
  localStorage.setItem('garage_invoices', JSON.stringify(inv));
});
await page.reload();
await page.waitForLoadState('networkidle');
const scrub = () => page.evaluate(() => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const t = w.currentNode;
    t.nodeValue = t.nodeValue.replace(/LAKSHMI NAGAR/gi, '123 SAMPLE STREET').replace(/SANGANOOR, COIMBATORE/gi, 'SPRINGFIELD').replace(/DC MOTO/g, 'Garage Name');
  }
});

const flow = [];
let n = 0;
const box = async (loc) => {
  const b = await loc.boundingBox();
  return b && { x: Math.round(b.x * SCALE), y: Math.round(b.y * SCALE), w: Math.round(b.width * SCALE), h: Math.round(b.height * SCALE) };
};
const shot = async (name, target, action) => {
  n += 1;
  const file = `${String(n).padStart(2, '0')}-${name}.png`;
  await page.waitForTimeout(500);
  await scrub();
  await page.screenshot({ path: path.join(out, file) });
  flow.push({ step: n, file, clicked: target, action });
  console.log(file, target?.label ?? '(start)');
};
const click = async (loc, label, name) => {
  await loc.scrollIntoViewIfNeeded();
  const b = await box(loc);
  await loc.click();
  await shot(name, { label, box: b }, 'click');
};

await shot('dashboard', null, 'start');
await click(page.getByRole('button', { name: 'pending', exact: true }), "'Pending' filter", 'filter-pending');
await click(page.getByTitle('Print / View').first(), "'Print / View' icon on invoice #1002", 'invoice-preview');
await click(page.getByRole('button', { name: 'Invoice', exact: true }), "'Invoice' toggle", 'invoice-view');
await page.getByRole('button', { name: /Back/ }).first().click();
await page.waitForTimeout(300);
await click(page.getByRole('button', { name: 'Create Invoice' }), "'Create Invoice' button", 'new-invoice');
const nameField = page.getByPlaceholder('e.g. John Doe');
const nb = await box(nameField);
await nameField.fill('John Doe');
await page.getByPlaceholder('e.g. 555-019-2831').fill('555-010-0000');
await page.getByPlaceholder('e.g. john@example.com').fill('john@example.com');
await page.getByPlaceholder('e.g. Toyota').fill('Honda');
await page.getByPlaceholder('e.g. Camry').fill('CB350');
await page.getByPlaceholder('e.g. 2018').fill('2022');
await shot('customer-details', { label: 'Customer name field (typed sample details)', box: nb }, 'type');
await page.getByRole('button', { name: 'Cancel' }).first().click();
await page.waitForTimeout(300);
await click(page.getByRole('button', { name: 'Garage Profile' }), "'Garage Profile' button", 'garage-profile');
await page.getByRole('button', { name: 'Cancel' }).last().click();
await page.waitForTimeout(300);
await click(page.getByRole('button', { name: 'Inventory' }), "'Inventory' tab in header", 'inventory-parts');
await click(page.getByRole('button', { name: 'Services', exact: true }), "'Services' tab", 'inventory-services');

fs.writeFileSync(path.join(out, 'flow.json'), JSON.stringify(flow, null, 2));
await browser.close();
