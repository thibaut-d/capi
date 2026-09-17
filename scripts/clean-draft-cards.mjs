#!/usr/bin/env node
// Nettoie un dossier de fiches brouillon (images) :
//  1. déplace les doublons exacts (même contenu, SHA-1) dans <dossier>/_doublons/
//  2. préfixe les fichiers restants selon leur format : "A4 " (portrait ~2:3 à ~1:1.7),
//     "Mobile " (allongé, ratio hauteur/largeur >= 1.7). Paysage et carré sont laissés tels quels.
//
// Usage : node scripts/clean-draft-cards.mjs "<dossier>" [--apply]
// Sans --apply : essai à blanc, rien n'est modifié.

import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const apply = process.argv.includes('--apply');
if (!root) {
  console.error('Usage : node scripts/clean-draft-cards.mjs "<dossier>" [--apply]');
  process.exit(1);
}

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const DUP_DIR = '_doublons';
const PREFIXES = ['A4 ', 'Mobile '];

async function walk(dir, out = []) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === DUP_DIR) continue;
      await walk(full, out);
    } else if (IMAGE_EXT.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}

function webpSize(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  if (chunk === 'VP8L') {
    const b = buf.readUInt32LE(21);
    return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff) };
  }
  if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  return null;
}

function imageSize(buf) {
  return pngSize(buf) ?? jpegSize(buf) ?? webpSize(buf);
}

function classify(size) {
  if (!size || !size.width || !size.height) return 'inconnu';
  const ratio = size.height / size.width;
  if (ratio >= 1.7) return 'Mobile';
  if (ratio >= 1.15) return 'A4';
  if (ratio > 0.85) return 'carré';
  return 'paysage';
}

function stripPrefix(name) {
  for (const p of PREFIXES) if (name.startsWith(p)) return name.slice(p.length);
  return name;
}

async function uniquePath(target) {
  const { dir, name, ext } = path.parse(target);
  let candidate = target;
  for (let n = 2; ; n++) {
    try { await fs.access(candidate); } catch { return candidate; }
    candidate = path.join(dir, `${name} [${n}]${ext}`);
  }
}

// Le nom le plus court d’abord : « x.png » est gardé, « x (1).png » devient le doublon.
const files = (await walk(root)).sort((a, b) => path.basename(a).length - path.basename(b).length || a.localeCompare(b));
console.log(`${files.length} images dans ${root}`);

const seen = new Map(); // sha1 -> première occurrence
const duplicates = [];
const kept = [];
for (const file of files) {
  const buf = await fs.readFile(file);
  const hash = createHash('sha1').update(buf).digest('hex');
  if (seen.has(hash)) { duplicates.push({ file, original: seen.get(hash) }); continue; }
  seen.set(hash, file);
  kept.push({ file, size: imageSize(buf.subarray(0, 64 * 1024)) });
}

const counts = { Mobile: 0, A4: 0, 'carré': 0, paysage: 0, inconnu: 0 };
const renames = [];
for (const { file, size } of kept) {
  const kind = classify(size);
  counts[kind]++;
  if (kind !== 'Mobile' && kind !== 'A4') continue;
  const base = stripPrefix(path.basename(file));
  const wanted = `${kind} ${base}`;
  if (path.basename(file) === wanted) continue;
  renames.push({ file, to: path.join(path.dirname(file), wanted) });
}

console.log(`doublons exacts : ${duplicates.length}`);
console.log(`formats (hors doublons) : Mobile ${counts.Mobile} · A4 ${counts.A4} · carré ${counts['carré']} · paysage ${counts.paysage} · inconnu ${counts.inconnu}`);
console.log(`renommages nécessaires : ${renames.length}`);

if (!apply) {
  console.log('\nEssai à blanc. Exemples :');
  for (const d of duplicates.slice(0, 5)) console.log(`  doublon  ${path.basename(d.file)}  ==  ${path.basename(d.original)}`);
  for (const r of renames.slice(0, 5)) console.log(`  renommer ${path.basename(r.file)}  ->  ${path.basename(r.to)}`);
  console.log('\nRelancer avec --apply pour appliquer.');
  process.exit(0);
}

const dupRoot = path.join(root, DUP_DIR);
await fs.mkdir(dupRoot, { recursive: true });
for (const d of duplicates) {
  const rel = path.relative(root, d.file);
  const target = await uniquePath(path.join(dupRoot, rel));
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.rename(d.file, target);
}
for (const r of renames) {
  await fs.rename(r.file, await uniquePath(r.to));
}
console.log(`\nFait : ${duplicates.length} doublons déplacés dans ${dupRoot}, ${renames.length} fichiers renommés.`);
