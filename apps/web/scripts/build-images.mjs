// Produit les WebP de apps/web/public/images/varieties/ à partir du manifeste packages/content/images.json.
// Pour chaque image libre : interroge l'API Commons, vérifie que licence et auteur correspondent au
// manifeste, télécharge l'original, convertit en WebP (côté le plus long ≤ 1 200 px, qualité 80).
// Usage : pnpm --filter web images [--force]
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { limitImages } from '../../../scripts/lib/dev-lock.mjs';

await limitImages(sharp);

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = resolve(here, '../../../packages/content/images.json');
const outRoot = resolve(here, '../public/images/varieties');
// Les images du guide (`guide/…` au manifeste) vivent sous public/images/, pas sous varieties/ :
// sans ce partage, la commande les recopiait dans images/varieties/guide/ (2026-12-01).
const outOf = (path) => (path.startsWith('guide/') ? resolve(here, '../public/images', path) : resolve(outRoot, path));
const force = process.argv.includes('--force');
const userAgent = 'capi-build-images/0.1 (https://github.com/thibautdeveraux/capi)';
const MAX_SIDE = 1200;
const QUALITY = 80;

const licenseOf = { 'cc-by-sa-4.0': 'CC-BY-SA-4.0', 'cc-by-sa-3.0': 'CC-BY-SA-3.0', 'cc-by-sa-2.0': 'CC-BY-SA-2.0', 'cc-by-sa-3.0-de': 'CC-BY-SA-3.0-DE', 'cc-by-4.0': 'CC-BY-4.0', 'cc-by-3.0': 'CC-BY-3.0', 'cc-by-2.5': 'CC-BY-2.5', 'cc-by-2.0': 'CC-BY-2.0', cc0: 'CC0', pd: 'public-domain' };
const stripHtml = (s) => s.replace(/<[^>]+>/g, '').trim();

async function commonsInfo(sourceUrl) {
  const title = decodeURIComponent(new URL(sourceUrl).pathname.replace(/^\/wiki\//, ''));
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url|extmetadata&format=json`;
  const res = await fetch(api, { headers: { 'user-agent': userAgent } });
  if (!res.ok) throw new Error(`${api} : HTTP ${res.status}`);
  const json = await res.json();
  const page = Object.values(json.query.pages)[0];
  const info = page?.imageinfo?.[0];
  if (!info) throw new Error(`${title} : pas d'imageinfo (fichier introuvable ?)`);
  const meta = info.extmetadata ?? {};
  return { url: info.url, license: licenseOf[(meta.License?.value ?? '').toLowerCase()] ?? meta.License?.value, author: stripHtml(meta.Artist?.value ?? '') };
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
// Une photo peut servir à plusieurs entrées. Conserver au plus le dernier
// original, et vérifier les droits de chaque entrée même en cas de réemploi.
let last;
let failures = 0;
for (const entry of manifest) {
  const out = outOf(entry.path);
  if (existsSync(out) && !force) { console.log(`= ${entry.path} (présent)`); continue; }
  // Les photos des choses du pot (`things/…`) sont conservées de la même façon dans le paquet de contenu.
  // Une image du guide conservée dans le paquet de contenu est servie par src/pages/images/guide/ :
  // la recopier dans public/ créerait un doublon que la construction écarte.
  if (/^(guide|things|organisms)\//.test(entry.path) && existsSync(resolve(here, '../../../packages/content/images', entry.path))) { console.log(`= ${entry.path} (paquet de contenu)`); continue; }
  if (entry.license === 'generated' || !entry.sourceUrl) { console.log(`- ${entry.path} : image générée, rien à télécharger`); continue; }
  try {
    if (last?.source !== entry.sourceUrl) last = undefined;
    const info = last?.info ?? await commonsInfo(entry.sourceUrl);
    if (info.license !== entry.license) throw new Error(`licence Commons « ${info.license} » ≠ manifeste « ${entry.license} »`);
    if (!info.author || !entry.author.includes(info.author)) throw new Error(`auteur Commons « ${info.author} » ≠ manifeste « ${entry.author} »`);
    if (!last) {
      const res = await fetch(info.url, { headers: { 'user-agent': userAgent } });
      if (!res.ok) throw new Error(`${info.url} : HTTP ${res.status}`);
      last = { source: entry.sourceUrl, info, bytes: Buffer.from(await res.arrayBuffer()) };
      console.log(`↓ ${entry.sourceUrl} — ${info.author} · ${info.license}`);
    }
    await mkdir(dirname(out), { recursive: true });
    const webp = await sharp(last.bytes).rotate().resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();
    await writeFile(out, webp);
    const { width, height } = await sharp(webp).metadata();
    console.log(`✓ ${entry.path} ${width}×${height} ${(webp.length / 1024).toFixed(0)} Ko`);
  } catch (err) {
    failures += 1;
    console.error(`✗ ${entry.path} : ${err instanceof Error ? err.message : String(err)}`);
  }
}
process.exit(failures ? 1 : 0);
