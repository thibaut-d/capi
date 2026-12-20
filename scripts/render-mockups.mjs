// Rend les maquettes HTML de docs/design/mockups/ en captures PNG (mobile 390 px, pleine page).
// Depuis la racine : node scripts/render-mockups.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

import { acquire, root } from './lib/dev-lock.mjs';
const require = createRequire(pathToFileURL(path.join(root, 'apps/web/package.json')));
const { chromium } = require('@playwright/test');
await acquire();

const dir = path.join(root, 'docs/design/mockups');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
const browser = await chromium.launch();
try {
  await capture();
} finally {
  await browser.close();
}

async function capture() {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const f of files) {
    await page.goto(pathToFileURL(path.join(dir, f)).href);
    await page.waitForTimeout(200);
    const out = path.join(dir, f.replace(/\.html$/, '.png'));
    await page.screenshot({ path: out, fullPage: true });
    const h = await page.evaluate(() => document.body.scrollHeight);
    // tranches de relecture pour les pages longues (hors git, préfixe _slice)
    if (h > 3000) {
      const step = 2100;
      for (let y = 0, i = 1; y < h; y += step, i++) {
        await page.screenshot({ path: path.join(dir, f.replace(/\.html$/, `_slice-${i}.png`)), clip: { x: 0, y, width: 390, height: Math.min(step, h - y) }, fullPage: true });
      }
    }
    console.log(`${f} → ${path.basename(out)} (${h} px de haut, ≈ ${Math.round(h / 844 * 10) / 10} écrans)`);
  }
  // ordinateur : deux captures par page (haut, puis milieu de fiche) à 1280 px
  const desk = await browser.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });
  for (const f of files) {
    await desk.goto(pathToFileURL(path.join(dir, f)).href);
    await desk.waitForTimeout(200);
    await desk.screenshot({ path: path.join(dir, f.replace(/\.html$/, '-desktop.png')) });
    const h = await desk.evaluate(() => document.body.scrollHeight);
    if (h > 2500) { await desk.evaluate(() => window.scrollTo(0, 2600)); await desk.waitForTimeout(100);
      await desk.screenshot({ path: path.join(dir, f.replace(/\.html$/, '-desktop-2.png')) }); }
  }
}
