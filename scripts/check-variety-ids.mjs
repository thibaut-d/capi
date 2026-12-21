#!/usr/bin/env node
// Référentiel unique des identifiants de fiches variété : docs/content/variety-ids.json.
//
//   node scripts/check-variety-ids.mjs            vérifie que tout cultivarId des fichiers de preuves et de
//                                                   scores est un identifiant canonique ou un alias connu, que
//                                                   chaque dossier sources/guide/varietes/<slug>/ est enregistré,
//                                                   et signale les doublons probables (slugs qui ne diffèrent que
//                                                   par un suffixe -f1, un ordre de mots, un article)
//   node scripts/check-variety-ids.mjs --sync     ajoute au référentiel les dossiers absents (nom pris dans le
//                                                   titre du sources.md), sans rien retirer
//
// Règle (décision du propriétaire, 2026-09-20) : un identifiant = le slug du dossier
// sources/guide/varietes/<slug>/ ; toute autre écriture est un alias déclaré dans le référentiel ; les
// moteurs d'axes canonicalisent les alias à la lecture ; un identifiant inconnu fait échouer le check.

import { promises as fs } from 'node:fs';
import path from 'node:path';

const REG = 'docs/content/variety-ids.json';
const VARIETES = 'sources/guide/varietes';
const SYNC = process.argv.includes('--sync');

const reg = JSON.parse(await fs.readFile(REG, 'utf8'));
const errors = []; const warnings = [];
const canon = new Map(Object.keys(reg.ids).map(id => [id, id]));
for (const [id, entry] of Object.entries(reg.ids)) {
  for (const alias of entry.aliases || []) {
    if (canon.has(alias)) errors.push(`alias « ${alias} » partagé entre ${canon.get(alias)} et ${id}`);
    else canon.set(alias, id);
  }
}
const excluded = JSON.parse(await fs.readFile('docs/content/varieties-excluded.json', 'utf8'));
const ambiguous = new Set();
for (const { slug, candidates } of excluded.names) {
  if (canon.has(slug) || ambiguous.has(slug)) errors.push(`nom ambigu « ${slug} » déjà attribué`);
  ambiguous.add(slug);
  if (new Set(candidates).size < 2 || candidates.some(id => !Object.hasOwn(reg.ids, id))) {
    errors.push(`candidats invalides pour « ${slug} »`);
  }
}

// --- dossiers ---------------------------------------------------------------------------------------
const folders = (await fs.readdir(VARIETES, { withFileTypes: true })).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name);
for (const f of folders) {
  if (!reg.ids[f]) {
    if (canon.has(f)) { errors.push(`dossier ${f} : ce slug est déclaré alias de ${canon.get(f)} — fusionner les dossiers`); continue; }
    if (ambiguous.has(f)) { errors.push(`dossier ${f} : nom ambigu à préciser`); continue; }
    if (SYNC) {
      let name = f;
      try { const m = /^# Sources — (.+)$/m.exec(await fs.readFile(path.join(VARIETES, f, 'sources.md'), 'utf8')); if (m) name = m[1].trim(); } catch { /* pas de sources.md */ }
      reg.ids[f] = { name, aliases: [], folder: true }; canon.set(f, f);
    } else errors.push(`dossier ${f} : absent du référentiel (--sync pour l'ajouter)`);
  } else reg.ids[f].folder = true;
}
for (const [id, e] of Object.entries(reg.ids)) if (e.folder && !folders.includes(id)) { e.folder = false; warnings.push(`${id} : dossier annoncé mais absent`); }

// --- identifiants utilisés dans les preuves et les scores -------------------------------------------
const files = (await fs.readdir('docs/content')).filter((f) => /-(evidence|scores)\.json$/.test(f));
const used = new Map();
const note = (id, f) => { if (!id) return; if (!used.has(id)) used.set(id, new Set()); used.get(id).add(f); };
for (const f of files) {
  const j = JSON.parse(await fs.readFile(path.join('docs/content', f), 'utf8'));
  for (const o of j.observations || []) note(o.cultivarId, f);
  for (const r of j.scores || []) note(r.cultivarId, f);
  for (const e of j.estimates || []) note(e.cultivarId, f);
  for (const a of j.anchors || []) note(a.cultivarId, f);
  for (const l of j.lineageFallbacks || []) { note(l.cultivarId, f); note(l.fromCultivarId, f); }
  for (const v of Object.values(j.observationMap || {})) for (const x of v) note(x, f);
  for (const v of j.varieties || []) note(v.cultivarId, f);
  for (const k of ['shortlist', 'secondaryCandidates']) for (const v of j[k] || []) note(typeof v === 'string' ? v : v.cultivarId, f);
}
for (const [id, where] of used) {
  if (!canon.has(id)) errors.push(`identifiant inconnu « ${id} » dans ${[...where].join(', ')}`);
  else if (canon.get(id) !== id) warnings.push(`alias « ${id} » utilisé dans ${[...where].join(', ')} → canonique ${canon.get(id)} (les moteurs le canonicalisent ; à corriger à l'occasion)`);
}

// --- doublons probables ---------------------------------------------------------------------------
const norm = (s) => s.replace(/-f1$/, '').replace(/^(aji|capsicum)-/, '').split('-').sort().join('-');
const byNorm = new Map();
for (const id of Object.keys(reg.ids)) { const n = norm(id); if (!byNorm.has(n)) byNorm.set(n, []); byNorm.get(n).push(id); }
for (const [n, list] of byNorm) if (list.length > 1 && !(reg.acceptedTwins || []).some((t) => t.every((x) => list.includes(x)))) warnings.push(`doublons probables : ${list.join(' / ')} — fusionner, ou les déclarer dans acceptedTwins`);

if (SYNC && !errors.length) { reg.updated = new Date().toISOString().slice(0, 10); await fs.writeFile(REG, JSON.stringify(reg, null, 2) + '\n'); console.log(`✓ référentiel synchronisé : ${Object.keys(reg.ids).length} identifiants`); }
for (const w of warnings) console.log(`⚠ ${w}`);
if (errors.length) { console.error(`✗ ${errors.length} erreur(s) :\n- ` + errors.join('\n- ')); process.exit(1); }
console.log(`✓ ${Object.keys(reg.ids).length} identifiants, ${folders.length} dossiers, ${used.size} identifiants cités dans ${files.length} fichiers`);
