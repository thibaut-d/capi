#!/usr/bin/env node
// Vérifie les descriptions JSON des fiches brouillon (docs/content/draft-cards/*.json) contre le
// schéma du README, puis génère docs/content/draft-cards/index.md.
// Usage : node scripts/check-draft-cards.mjs [--index]

import { promises as fs } from 'node:fs';
import path from 'node:path';

const dir = path.resolve('docs/content/draft-cards');
const writeIndex = process.argv.includes('--index');

const FORMATS = new Set(['Mobile', 'A4', 'paysage', 'carré']);
const CHARTERS = new Set(['creme-pinceau', 'enfant-cadres', 'autre']);
const FAMILIES = new Set(['germination', 'jeunes-plants', 'racines', 'contenants', 'lumiere', 'climat', 'eau', 'ph-ec', 'nutrition', 'terreau', 'coco', 'living-soil', 'hydroponie', 'pleine-terre', 'environnements', 'taille-conduite', 'fleurs-pollinisation', 'fructification', 'recolte-conservation', 'cuisine', 'securite', 'diagnostic', 'maladies-ravageurs', 'materiel', 'reproduction', 'science-piquant', 'biologie', 'botanique', 'histoire', 'variete', 'collection', 'autre']);
const BLOCKS = new Set(['definition', 'steps', 'stepGrid', 'stageTable', 'dosageTable', 'doDont', 'keyPoints', 'materials', 'formula', 'examples', 'important', 'progression', 'scale', 'monthCalendar', 'rankingTable', 'map', 'crossSection', 'comparison', 'story', 'hero', 'infoRows', 'ratingRows', 'tintedPanel', 'tagline', 'autre']);
const VERDICTS = new Set(['très faible', 'faible', 'moyenne', 'élevée']);
const REQUIRED = ['source_file', 'format', 'title', 'subtitle', 'charter', 'family', 'plan_page_guess', 'summary', 'sections', 'images', 'text_density', 'key_messages', 'keep', 'avoid', 'issues', 'language'];

const files = (await fs.readdir(dir)).filter(f => f.endsWith('.json')).sort();
const problems = [];
const rows = [];
for (const f of files) {
  let d;
  try { d = JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')); }
  catch (e) { problems.push(`${f}: JSON invalide (${e.message})`); continue; }
  for (const k of REQUIRED) if (!(k in d)) problems.push(`${f}: champ manquant ${k}`);
  if (!FORMATS.has(d.format)) problems.push(`${f}: format inconnu « ${d.format} »`);
  if (!CHARTERS.has(d.charter)) problems.push(`${f}: charter inconnu « ${d.charter} »`);
  if (!FAMILIES.has(d.family)) problems.push(`${f}: family inconnue « ${d.family} »`);
  if (!Array.isArray(d.sections) || d.sections.length === 0) problems.push(`${f}: sections vide`);
  for (const s of d.sections ?? []) if (!BLOCKS.has(s.block_type)) problems.push(`${f}: block_type inconnu « ${s.block_type} » (${s.heading})`);
  if (!d.text_density || !VERDICTS.has(d.text_density.verdict)) problems.push(`${f}: verdict de densité inconnu`);
  rows.push({ f, d });
}

console.log(`${files.length} descriptions, ${problems.length} problème(s)`);
for (const p of problems) console.log('  ' + p);

if (writeIndex) {
  const byFamily = new Map();
  for (const r of rows) (byFamily.get(r.d.family) ?? byFamily.set(r.d.family, []).get(r.d.family)).push(r);
  const lines = ['# Index des descriptions de fiches brouillon', '', `Généré par \`scripts/check-draft-cards.mjs --index\` — ${rows.length} fiches.`, ''];
  const densities = {};
  for (const r of rows) densities[r.d.text_density?.verdict] = (densities[r.d.text_density?.verdict] ?? 0) + 1;
  lines.push('Densité de texte : ' + Object.entries(densities).map(([k, v]) => `${k} ${v}`).join(' · '), '');
  for (const [family, list] of [...byFamily.entries()].sort()) {
    lines.push(`## ${family} (${list.length})`, '', '| Fiche | Format | Page du plan | Densité | Blocs |', '| --- | --- | --- | --- | --- |');
    for (const { f, d } of list.sort((a, b) => a.d.title.localeCompare(b.d.title))) {
      const blocks = [...new Set((d.sections ?? []).map(s => s.block_type))].join(', ');
      lines.push(`| [${d.title.replace(/\|/g, '/')}](${f}) | ${d.format} | ${d.plan_page_guess || '—'} | ${d.text_density?.verdict ?? '?'} | ${blocks} |`);
    }
    lines.push('');
  }
  await fs.writeFile(path.join(dir, 'index.md'), lines.join('\n'));
  console.log('index.md écrit');
}
process.exit(problems.length ? 1 : 0);
