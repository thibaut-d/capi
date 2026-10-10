#!/usr/bin/env node
// Vérifie les descriptions JSON des fiches brouillon (docs/content/draft-cards/*.json) contre le
// schéma du README, puis génère docs/content/draft-cards/index.md.
// Usage : node scripts/check-draft-cards.mjs [--index]

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { validateDraftCard } from './lib/draft-card-schema.mjs';

const dirArg = process.argv.indexOf('--dir');
const dir = path.resolve(dirArg >= 0 ? process.argv[dirArg + 1] : 'docs/content/draft-cards');
const writeIndex = process.argv.includes('--index');

const files = (await fs.readdir(dir)).filter(f => f.endsWith('.json')).sort();
const problems = [];
const rows = [];
for (const f of files) {
  let d;
  try { d = JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')); }
  catch (e) { problems.push(`${f}: JSON invalide (${e.message})`); continue; }
  problems.push(...validateDraftCard(d, f));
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
