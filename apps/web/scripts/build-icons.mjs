// Génère les icônes PWA (public/icons/) à partir des jetons de marque : carré pinceau rouge sur
// fond papier, lettre « C » blanche. La version maskable est en plein cadre avec ≥ 20 % de marge
// de sécurité (spec des icônes maskable). Usage ponctuel : node scripts/build-icons.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../public/icons');
const paper = '#F4EFE6';
const brushRed = '#D2261C';

const icon = (size, { maskable = false } = {}) => {
  const inset = maskable ? 0 : size * 0.06;
  const radius = maskable ? 0 : size * 0.22;
  const safe = maskable ? size * 0.2 : inset; // marge de sécurité maskable : ≥ 20 % du côté
  const fontSize = (size - safe * 2) * 0.6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="${maskable ? brushRed : paper}"/>
    ${maskable ? '' : `<rect x="${inset}" y="${inset}" width="${size - inset * 2}" height="${size - inset * 2}" rx="${radius}" fill="${brushRed}"/>`}
    <text x="${size / 2}" y="${size / 2}" font-family="Georgia, serif" font-weight="700" font-size="${fontSize}" fill="${paper}" text-anchor="middle" dominant-baseline="central">C</text>
  </svg>`;
};

await mkdir(outDir, { recursive: true });
const targets = [
  ['icon-192.png', icon(192)],
  ['icon-512.png', icon(512)],
  ['maskable-512.png', icon(512, { maskable: true })],
];
for (const [name, svg] of targets) {
  await writeFile(resolve(outDir, name), await sharp(Buffer.from(svg)).png().toBuffer());
  console.log(`✓ ${name}`);
}
