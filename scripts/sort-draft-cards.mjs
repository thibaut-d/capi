#!/usr/bin/env node
// Range les fiches brouillon (images) dans une arborescence calquée sur le plan du guide, à partir
// de leurs descriptions JSON (docs/content/draft-cards/*.json) :
//   <cible>/<NN-domaine>/<page-du-plan>/<image> + <description>.json
//   <cible>/varietes/<nom-de-variete>/…      pour les fiches variété
//   <cible>/collections/…                     pour les classements et sélections
//   <cible>/<NN-domaine>/_sans-page/…         quand aucune page du plan n'a été devinée
// Les images sont déplacées, les descriptions copiées (la source de vérité reste dans docs/).
//
// Usage : node scripts/sort-draft-cards.mjs "<dossier source>" "<dossier cible>" [--apply]

import { promises as fs } from 'node:fs';
import path from 'node:path';

const [src, dst] = process.argv.slice(2);
const apply = process.argv.includes('--apply');
if (!src || !dst) {
  console.error('Usage : node scripts/sort-draft-cards.mjs "<source>" "<cible>" [--apply]');
  process.exit(1);
}
const descDir = path.resolve('docs/content/draft-cards');

// Domaines du plan (docs/content/guide-plan.md §2), numérotés comme dans le plan.
const DOMAINS = {
  bases: '01-bases',
  germination: '02-graines-et-germination',
  'jeunes-plants': '03-jeunes-plants',
  racines: '04-racines',
  contenants: '05-contenants-et-rempotage',
  lumiere: '06-lumiere',
  climat: '07-temperature-humidite-et-climat',
  eau: '08-eau-et-arrosage',
  'ph-ec': '09-ph-et-ec',
  nutrition: '10-nutrition',
  terreau: '11-terreau',
  coco: '12-coco',
  'living-soil': '13-living-soil-et-no-till',
  hydroponie: '14-hydroponie',
  'pleine-terre': '15-pleine-terre-et-sol',
  environnements: '16-environnements',
  'taille-conduite': '17-taille-et-conduite',
  'fleurs-pollinisation': '18-fleurs-et-pollinisation',
  fructification: '19-fructification-et-maturation',
  'recolte-conservation': '20-recolte-et-conservation',
  cuisine: '21-cuisine',
  securite: '22-securite',
  diagnostic: '23-diagnostic-lire-la-plante',
  'maladies-ravageurs': '24-maladies-ravageurs-lutte',
  materiel: '25-materiel-et-equipement',
  reproduction: '26-reproduction-bouturage-hybridation',
  'science-piquant': '27-science-du-piquant',
  biologie: '28-biologie-de-la-plante',
  botanique: '29-botanique',
  histoire: '30-histoire',
  variete: 'varietes',
  collection: 'collections',
  autre: '_a-classer',
};

const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/₃/g, '3').replace(/₂/g, '2')
  .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();

// Nom de variété normalisé à partir du titre lu (« Carolina Reaper — Le piment légendaire » → carolina-reaper).
function varietyKey(title) {
  const head = title.split(/[—–\-:/(|]/)[0].replace(/^(fiche|infographie|guide)\s+(du|de la|de|d')\s+piment\s+/i, '').trim();
  const k = slugify(head);
  const aliases = { 'aji-chaparita': 'aji-charapita', 'carolna-reaper': 'carolina-reaper', 'quickfire-f1': 'quickfire', 'thai-compact': 'thai-hot-compact', 'thai-hot': 'thai-hot', 'habanero-mellow': 'habanero-mellow', 'piment-xxxxx-xxxxx': '_gabarit-vide', 'bulgarian-hot-wax': 'hungarian-hot-wax' /* erreur de nom sur trois fiches ChatGPT, confirmée par le propriétaire le 2026-09-19 */ };
  return aliases[k] || k || '_sans-nom';
}

async function findImage(sourceFile) {
  for (const cand of [path.join(src, sourceFile), path.join(src, 'Piments', sourceFile)]) {
    try { await fs.access(cand); return cand; } catch { /* next */ }
  }
  // Tolère un préfixe de format oublié ou ajouté.
  const bare = sourceFile.replace(/^(Mobile|A4) /, '');
  const variants = [bare, bare.replace(/'/g, '’'), bare.replace(/’/g, "'")];
  for (const dir of [src, path.join(src, 'Piments')]) {
    for (const pre of ['', 'Mobile ', 'A4 ']) for (const b of variants) {
      const cand = path.join(dir, pre + b);
      try { await fs.access(cand); return cand; } catch { /* next */ }
    }
  }
  return null;
}

const files = (await fs.readdir(descDir)).filter((f) => f.endsWith('.json')).sort();
const plan = [];
const missing = [];
const counts = {};
for (const f of files) {
  const d = JSON.parse(await fs.readFile(path.join(descDir, f), 'utf8'));
  const domain = DOMAINS[d.family] ?? '_a-classer';
  let sub;
  if (d.family === 'variete') sub = varietyKey(d.title || '');
  else if (d.family === 'collection') sub = '';
  else sub = d.plan_page_guess ? slugify(d.plan_page_guess) : '_sans-page';
  const target = path.join(dst, domain, sub);
  const image = await findImage(d.source_file);
  if (!image) { missing.push(`${f}: image introuvable « ${d.source_file} »`); continue; }
  plan.push({ f, image, target });
  const key = path.join(domain, sub);
  counts[key] = (counts[key] ?? 0) + 1;
}

console.log(`${files.length} descriptions, ${plan.length} images trouvées, ${missing.length} introuvables`);
for (const m of missing) console.log('  ' + m);
const byDomain = {};
for (const [k, v] of Object.entries(counts)) { const dom = k.split(path.sep)[0]; byDomain[dom] = (byDomain[dom] ?? 0) + v; }
for (const [k, v] of Object.entries(byDomain).sort()) console.log(`  ${k}: ${v}`);

if (!apply) { console.log('\nEssai à blanc. Relancer avec --apply.'); process.exit(0); }

for (const { f, image, target } of plan) {
  await fs.mkdir(target, { recursive: true });
  await fs.rename(image, path.join(target, path.basename(image)));
  await fs.copyFile(path.join(descDir, f), path.join(target, f));
}
console.log(`\nFait : ${plan.length} images déplacées et descriptions copiées dans ${dst}.`);
