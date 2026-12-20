// Produit les vignettes de cartes : public/images/varieties/<id>/hero-640.webp à partir de hero.webp.
// Une carte du catalogue montre sa photo à 400 px de large environ ; servir l'original (jusqu'à 1 200 px,
// 250 Ko) pesait 1,3 Mo d'images au premier écran de /fr/varietes/ et faisait passer le score de
// performance de Lighthouse sous 0,9 (2026-12-04). Les vignettes sont versionnées comme les originaux.
// Seules les photos plus larges que la vignette en reçoivent une (les autres sont déjà légères).
// Usage : pnpm --filter web thumbs [--force]
import { readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { limitImages } from '../../../scripts/lib/dev-lock.mjs';

await limitImages(sharp);

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../public/images/varieties');
const WIDTH = 640;
const QUALITY = 74;
const force = process.argv.includes('--force');

let made = 0;
for (const dir of await readdir(root)) {
  const full = resolve(root, dir, 'hero.webp');
  const thumb = resolve(root, dir, `hero-${WIDTH}.webp`);
  if (!existsSync(full) || !(await stat(resolve(root, dir))).isDirectory()) continue;
  if (existsSync(thumb) && !force) continue;
  const { width } = await sharp(full).metadata();
  if (!width || width <= WIDTH) continue;
  await writeFile(thumb, await sharp(full).resize({ width: WIDTH }).webp({ quality: QUALITY }).toBuffer());
  made += 1;
}
console.log(`${made} vignette(s) écrite(s).`);
