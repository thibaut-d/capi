// Importe les reçus d'images générées et relues : WebP, manifeste, fiche et backlog.
// Usage : node scripts/import-generated-images.mjs tmp/generated-remaining/000.json [...]
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { limitImages } from './lib/dev-lock.mjs';

const root = process.cwd();
const require = createRequire(join(root, 'apps/web/package.json'));
const sharp = require('sharp');
await limitImages(sharp);
const files = process.argv.slice(2);
if (!files.length) throw new Error('Donne au moins un reçu JSON d’image relue.');
const manifestFile = 'packages/content/images.json';
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
let todo = readFileSync('TODO-IMAGES.md', 'utf8').replaceAll('\r\n', '\n');
const startMarker = '<!-- prompts-photoreal:debut -->';
const endMarker = '<!-- prompts-photoreal:fin -->';
const retiredFiles = [];
for (const file of files) {
  const receipt = JSON.parse(readFileSync(file, 'utf8'));
  const { path, source, prompt, width, height } = receipt;
  if (!/^(guide\/)?[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(path)) throw new Error(`Chemin invalide : ${path}`);
  if (!prompt?.startsWith('Use case: photorealistic')) throw new Error(`Prompt incomplet : ${file}`);
  if (!existsSync(source) || ![900, 1200].includes(height)) throw new Error(`Reçu incomplet : ${file}`);
  const guide = path.startsWith('guide/');
  const oldPath = guide ? path : path.replace('/hero.webp', '/hero-illustration.webp');
  let index = manifest.findIndex(entry => entry.path === oldPath);
  if (index < 0) index = manifest.findIndex(entry => entry.path === path);
  if (index < 0 || manifest[index].license !== 'generated') throw new Error(`Image libre ou entrée absente : ${path}`);
  const target = resolve(root, 'apps/web/public/images', guide ? path : `varieties/${path}`);
  mkdirSync(dirname(target), { recursive: true });
  await sharp(source).resize(width, height, { fit: 'cover' }).webp({ quality: 80 }).toFile(target);
  const originalAlt = manifest[index].alt;
  const cleanAlt = text => text.replace(/Illustration botanique générée\s*:\s*/gi, '').replace(/Generated botanical illustration of /gi, 'Photorealistic image of ').replace(/d’enfant|d'enfant/g, 'd’adulte').replace(/child[’']s/gi, 'adult’s').replace(/illustration/gi, 'image');
  const alt = receipt.alt ?? Object.fromEntries(Object.entries(originalAlt).map(([lang, text]) => [lang, cleanAlt(text)]));
  manifest[index] = { path, alt, license: 'generated', author: 'Brindilo', prompt, width, height };
  if (!guide) {
    const varietyFile = `packages/content/varieties/${path.split('/')[0]}.json`;
    const varietySource = readFileSync(varietyFile, 'utf8');
    const variety = JSON.parse(varietySource);
    if (![oldPath, path].includes(variety.images?.hero)) throw new Error(`Héros modifié ailleurs : ${varietyFile}`);
    // Ne reformate pas une fiche éditée par une autre session : seule sa référence change.
    writeFileSync(varietyFile, varietySource.replace(JSON.stringify(variety.images.hero), JSON.stringify(path)));
    retiredFiles.push(oldPath);
  }
  const blockStart = todo.indexOf(startMarker);
  const blockEnd = todo.indexOf(endMarker);
  const head = `### ${path}\n`;
  const pos = todo.indexOf(head, blockStart);
  if (pos < 0 || pos >= blockEnd) throw new Error(`Entrée de backlog absente : ${path}`);
  const next = todo.indexOf('\n### ', pos + head.length);
  const end = next < 0 || next > blockEnd ? blockEnd : next;
  const section = todo.slice(pos, end).replace(/^- Statut : .+$/m, '- Statut : done — 2026-11-06, photoréaliste relu').replace(/^- Prompt : .+$/m, () => `- Prompt : ${prompt.replaceAll('\n', ' ')}`);
  todo = todo.slice(0, pos) + section + todo.slice(end);
  console.log(`${path} — ${width} × ${height}`);
}
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
const varieties = readdirSync('packages/content/varieties').filter(f => f.endsWith('.json')).map(f => readFileSync(join('packages/content/varieties', f), 'utf8'));
for (const oldPath of retiredFiles) {
  if (!JSON.stringify(manifest).includes(oldPath) && !varieties.some(text => text.includes(oldPath))) {
    const oldFile = resolve(root, 'apps/web/public/images/varieties', oldPath);
    if (existsSync(oldFile)) unlinkSync(oldFile);
  }
}
const block = todo.split(startMarker)[1].split(endMarker)[0];
const pending = block.split('\n### ').slice(1).filter(s => /^- Statut : todo$/m.test(s));
const guides = pending.filter(s => s.startsWith('guide/')).length;
const varietiesLeft = pending.length - guides;
todo = todo.replace(/\*\*Lot initial de 94 images[^\n]+/, `**Lot initial de 94 images : ${94 - pending.length} livrées le 2026-11-06, ${pending.length} restent à produire : ${guides} pour le guide, ${varietiesLeft} fiches de variétés.** Une vraie photo libre a déjà été cherchée sur Wikimedia Commons, sans résultat retenu. Toutes les images sont photoréalistes, avec des proportions réalistes, et relues avant livraison.`);
writeFileSync('TODO-IMAGES.md', todo);
console.log(`Reste : ${guides} guide + ${varietiesLeft} variétés = ${pending.length}`);
