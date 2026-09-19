// Rend les maquettes HTML de docs/design/mockups/ en captures PNG (mobile 390 px, pleine page).
// Playwright n'est pas une dépendance du dépôt : il est installé dans tmp/pw (hors git).
//   cd tmp/pw && npm i -D playwright && npx playwright install chromium
//   node ../../scripts/render-mockups.mjs        (depuis tmp/pw)
// ou  node scripts/render-mockups.mjs           (depuis la racine, si tmp/pw existe)
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = fs.existsSync('docs/design/mockups') ? process.cwd() : path.resolve(process.cwd(), '../..');
const require = createRequire(pathToFileURL(path.join(root, 'tmp/pw/package.json')));
const { chromium } = require('playwright');

const dir = path.join(root, 'docs/design/mockups');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
const browser = await chromium.launch();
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
await browser.close();
