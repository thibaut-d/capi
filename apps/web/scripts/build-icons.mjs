// Génère les icônes Brindilo (public/icons/) : monogramme « B » ivoire sur rouge piment.
// Le tracé vectoriel rend la génération indépendante des polices installées. La version maskable garde ≥ 20 % de marge
// de sécurité (spec des icônes maskable). Usage ponctuel : node scripts/build-icons.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { limitImages } from '../../../scripts/lib/dev-lock.mjs';

await limitImages(sharp);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../public/icons');
const paper = '#F8F3E8';
const brushRed = '#C5161D';

const icon = (size, { maskable = false } = {}) => {
  const inset = maskable ? 0 : size * 0.06;
  const radius = maskable ? 0 : size * 0.22;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="${maskable ? brushRed : paper}"/>
    ${maskable ? '' : `<rect x="${inset}" y="${inset}" width="${size - inset * 2}" height="${size - inset * 2}" rx="${radius}" fill="${brushRed}"/>`}
    <path transform="scale(${size / 100})" fill="${paper}" fill-rule="evenodd" d="M32 23H51C65 23 71 29 71 37C71 43 68 47 63 49C70 51 74 55 74 62C74 72 66 77 52 77H32ZM44 34V44H51C56 44 59 42 59 39C59 36 56 34 51 34ZM44 55V66H52C59 66 62 64 62 60C62 57 59 55 52 55Z"/>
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
