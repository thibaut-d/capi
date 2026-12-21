// node scripts/survey-austria.mjs tmp/lot/autriche.tsv
// Prétri par nom. Aucune modification du relevé commun ni des dossiers.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const file = resolve(process.argv[2] ?? '');
if (!file.startsWith(resolve('tmp') + sep) || !file.endsWith('.tsv')) throw Error('Choisir un nouveau TSV dans tmp/');
const sources = [
  ['Samen Maier', 'https://www.samen-maier.at/produkt-kategorie/bio-saatgut/bio-gemuesesamen/bio-paprika-chillis'],
  ['ReinSaat', 'https://www.reinsaat.at/shop/DE/pfefferoni_chili/'],
  ['ReinSaat', 'https://www.reinsaat.at/shop/DE/paprika/'],
];
const clean = name => name.replaceAll('&#039;', "'").replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();
const fold = name => name.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
const ids = JSON.parse(readFileSync('docs/content/variety-ids.json', 'utf8')).ids;
const index = new Map();
for (const [id, entry] of Object.entries(ids)) {
  for (const label of [id, entry.name, ...entry.aliases]) {
    const key = fold(label);
    if (!index.has(key)) index.set(key, new Set());
    index.get(key).add(id);
  }
}
async function request(url) {
  await wait(500);
  const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'CapiCatalogueSurvey/1 (+lecture seule)' } });
  if (!response.ok) throw Error('HTTP ' + response.status);
  return response.text();
}
const rows = [['Catalogue', 'Nom relevé', 'Lecture', 'Tri', 'Pistes', 'Produit']];
const seen = new Set();
for (const [supplier, base] of sources) {
  const html = await request(base);
  const links = supplier === 'ReinSaat'
    ? /<h4>\s*<a href="(\/shop\/DE\/(?:pfefferoni_chili|paprika)\/[^"]+)">([^<]+)<\/a>/gi
    : /<a [^>]*href="(https:\/\/www\.samen-maier\.at\/produkt\/[^"]+)"[^>]*>\s*<h2 class="woocommerce-loop-product__title">([^<]+)<\/h2>/gi;
  const items = [...html.matchAll(links)];
  if (!items.length) throw Error('Aucun produit détecté dans ' + base);
  for (const [, path, raw] of items) {
    const url = new URL(path, base);
    if (url.origin !== new URL(base).origin || seen.has(url.href)) continue;
    seen.add(url.href);
    const name = clean(raw);
    const key = fold(name.replace(/^BIO (?:Chili|Paprika|Pfefferoni) /i, ''));
    const matches = [...(index.get(key) ?? [])];
    let status;
    try {
      const page = await request(url);
      const headings = [...page.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi)].map(m => fold(clean(m[1].replace(/<[^>]+>/g, ''))));
      status = headings.some(h => h.includes(key)) ? 'titre retrouvé' : 'titre à vérifier';
    } catch (error) {
      status = clean(error.message);
    }
    const tri = /\bmix\b|\btrio\b/i.test(name) ? 'assortiment à vérifier'
      : matches.length ? 'nom à comparer' : 'identité à établir';
    rows.push([supplier, name, status, tri, matches.join(', '), url.href]);
  }
  console.log(supplier, items.length, 'produits dans la rubrique');
}
writeFileSync(file, rows.map(row => row.join('\t')).join('\n') + '\n', { flag: 'wx' });
console.log(rows.length - 1, 'produits distincts par URL');
