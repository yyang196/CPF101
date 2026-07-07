import { chromium } from 'playwright-core';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = 'file://' + path.join(__dirname, 'index.html');

const cards = [
  ['card-1-cover', 'pyq-01-cover.png'],
  ['card-2-accounts', 'pyq-02-accounts.png'],
  ['card-3-numbers', 'pyq-03-numbers.png'],
  ['card-4-retirement', 'pyq-04-retirement.png'],
  ['card-5-healthcare', 'pyq-05-healthcare.png'],
  ['card-6-housing', 'pyq-06-housing.png'],
  ['card-7-growing', 'pyq-07-growing.png'],
  ['card-8-legacy', 'pyq-08-legacy.png'],
  ['card-9-immigrants', 'pyq-09-immigrants.png'],
];

// scale 2 → 2160px (high-res), scale 1 → 1080px (compressed-friendly)
const passes = [
  { dsf: 2, dir: 'output' },
  { dsf: 1, dir: 'output/1080' },
];

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--force-color-profile=srgb', '--font-render-hinting=none'],
});

async function injectByline(page) {
  await page.addStyleTag({ content: `
    .byline { position:absolute; right:48px; bottom:34px; z-index:50;
      font-family:var(--mono); font-size:18px; letter-spacing:.1em;
      color:var(--grey-3); }
    .byline.on-dark { color:rgba(255,255,255,.88); }
  ` });
  await page.evaluate(() => {
    document.querySelectorAll('.poster.square').forEach(p => {
      const dark = p.querySelector('.card-accent, .card-ink');
      const b = document.createElement('div');
      b.className = 'byline' + (dark ? ' on-dark' : '');
      b.textContent = '杨阳 · 微信 yy81236667';
      (dark || p).appendChild(b);
    });
  });
}

for (const { dsf, dir } of passes) {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
  const page = await browser.newPage({ deviceScaleFactor: dsf });
  await page.goto(file, { waitUntil: 'networkidle' });
  await injectByline(page);
  await page.waitForTimeout(1200); // fonts + lucide icons
  for (const [id, out] of cards) {
    await page.locator('#' + id).screenshot({ path: path.join(__dirname, dir, out) });
  }
  await page.close();
  console.log('rendered', dir, '(dsf ' + dsf + ')');
}

await browser.close();
