#!/usr/bin/env node
// Usage : node scripts/variety-batches.mjs [taille=20]      → le prochain lot de fiches à écrire
//         node scripts/variety-batches.mjs --stats           → avancement par priorité
//
// Ordre de l'usine à fiches (docs/superpowers/plans/2026-09-27-variety-factory.md) : priorité de
// docs/content/variety-ids.json (1 courante, 2 spécialité, 3 rare, puis sans priorité), puis nombre
// de semenciers du relevé (docs/content/seed-catalogues-lineages.json) décroissant, puis slug.
// Ne liste que les ids qui ont un dossier sources/guide/varietes/<slug>/sources.md et pas encore de
// fiche packages/content/varieties/<slug>.json. Déterministe : deux appels donnent le même lot.
import { existsSync, readFileSync } from 'node:fs';

const j = (p) => JSON.parse(readFileSync(p, 'utf8'));
const ids = j('docs/content/variety-ids.json').ids;
const suppliersBySlug = new Map();
for (const l of j('docs/content/seed-catalogues-lineages.json').lineages) {
  if (!l.id) continue;
  const set = suppliersBySlug.get(l.id) ?? new Set();
  for (const s of l.suppliers) set.add(s);
  suppliersBySlug.set(l.id, set);
}
const rank = (p) => (p === 1 || p === 2 || p === 3 ? p : 4);
const all = Object.entries(ids)
  .filter(([slug, e]) => e.folder && existsSync(`sources/guide/varietes/${slug}/sources.md`))
  .map(([slug, e]) => ({ slug, priority: rank(e.priority), suppliers: suppliersBySlug.get(slug)?.size ?? 0, done: existsSync(`packages/content/varieties/${slug}.json`) }))
  .sort((a, b) => a.priority - b.priority || b.suppliers - a.suppliers || a.slug.localeCompare(b.slug));

if (process.argv.includes('--stats')) {
  for (const p of [1, 2, 3, 4]) {
    const list = all.filter((x) => x.priority === p);
    console.log(`priorité ${p === 4 ? 'aucune' : p} : ${list.filter((x) => x.done).length} / ${list.length} fiches`);
  }
  process.exit(0);
}
const size = Number(process.argv[2] ?? 20);
for (const x of all.filter((y) => !y.done).slice(0, size)) console.log(`${x.slug}\tpriorité ${x.priority === 4 ? '—' : x.priority}\t${x.suppliers} semencier(s)`);
