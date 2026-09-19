#!/usr/bin/env node
// Dérive le score « productivité » (scores.productivity) : fruits par plant sur une saison, jugés selon
// la classe de taille du fruit. Observations : docs/content/productivity-evidence.json + fruitCount des
// observations de l'axe fenêtre ; classe de taille : pruning-evidence.json › estimates.
// Moteur commun : scripts/lib/evidence-engine.mjs.
//
//   node scripts/build-productivity-scores.mjs [--check]
//
// Bandes par classe (petits / moyens / gros fruits) : 5 ≥ 100 / 40 / 15 · 4 ≥ 50 / 25 / 10 · 3 ≥ 25 / 12 / 5 · 2 ≥ 10 / 5 / 2 · 1 sinon
// Médiane des chiffres indépendants, sinon vendeurs (« annoncé », ≤ 4). Tendance seule : indépendante high 4 / low 2, vendeur 3 « annoncé ».

import { promises as fs } from 'node:fs';
import { runAxis, median } from './lib/evidence-engine.mjs';

const LABELS = { 5: 'Très productif', 4: 'Productif', 3: 'Correct', 2: 'Peu productif', 1: 'Avare' };
const BANDS = { small: [100, 50, 25, 10], medium: [40, 25, 12, 5], large: [15, 10, 5, 2], unknown: [40, 25, 12, 5] };
const band = (n, size) => { const b = BANDS[size] || BANDS.unknown; return n >= b[0] ? 5 : n >= b[1] ? 4 : n >= b[2] ? 3 : n >= b[3] ? 2 : 1; };
const SIGNAL_BY_TYPE = { paper: 'S', institution: 'P', nursery: 'V', guide: 'E', blog: 'E', press: 'E', forum: 'G', growLog: 'G' };

const pv = JSON.parse(await fs.readFile('docs/content/productivity-evidence.json', 'utf8'));
const win = JSON.parse(await fs.readFile('docs/content/window-production-evidence.json', 'utf8'));
const pr = JSON.parse(await fs.readFile('docs/content/pruning-evidence.json', 'utf8'));
const ALIAS = { 'orange-habanero': 'habanero-orange', 'chocolate-habanero': 'habanero-chocolate', 'aji-limon': 'lemon-drop-aji-limon' };
const sizeOf = new Map(pr.estimates.map((e) => [e.cultivarId, e.fruitSize]));

const sources = new Map(pv.sources.map((s) => [s.id, s]));
const observations = [...pv.observations];
for (const o of win.observations) {
  if (o.fruitCount == null || !o.cultivarId || o.fruitCount === 0 || !(o.verified === true || o.verified === 'true')) continue;
  const s = win.sources.find((x) => x.id === (o.sourceIds || [])[0]); if (!s) continue;
  if (!sources.has(s.id)) sources.set(s.id, { id: s.id, url: s.url, type: s.type, publisher: s.grower || s.id, rights: 'inspiration seule', sellsSeeds: s.type === 'nursery' });
  observations.push({
    id: `${o.id}@prod`, cultivarId: ALIAS[o.cultivarId] || o.cultivarId, sourceId: s.id, signal: SIGNAL_BY_TYPE[s.type] || 'G', independent: s.type !== 'nursery',
    verified: o.verified === true || o.verified === 'true', reviewedOn: win.updated, quote: (o.quote?.fr || o.quote || o.limits?.fr || o.limits || o.id).toString().slice(0, 400),
    fruitCount: o.fruitCount, context: o.potL != null ? 'pot' : 'window', potL: o.potL ?? null, limits: (o.limits?.fr || o.limits || '').toString(),
  });
}
const evidence = { ...pv, sources: [...sources.values()], observations, enums: { ...pv.enums, signal: ['O', 'S', 'P', 'E', 'G', 'V'] } };

await runAxis({
  evidence, evidencePath: 'docs/content/productivity-evidence.json + window-production-evidence.json (fruitCount)',
  outPath: 'docs/content/productivity-scores.json', notesPath: 'docs/content/productivity-notes.md',
  blockName: 'productivity-scores', generator: 'scripts/build-productivity-scores.mjs', scoreField: 'scores.productivity',

  prepare(o, s, ev, err) {
    if (o.fruitMin != null && o.fruitMax != null) o.fruitCount = (o.fruitMin + o.fruitMax) / 2;
    if (o.fruitCount == null && !o.tendency) err(`${o.id} : ni fruitCount ni tendency`);
    if (o.tendency && !ev.enums.tendency.includes(o.tendency)) err(`${o.id} : tendency ${o.tendency} hors enum`);
  },

  derive(cultivarId, obs, { publishers, isCultivarScoped }) {
    const size = sizeOf.get(cultivarId) || 'unknown';
    const numeric = obs.filter((o) => o.fruitCount != null);
    const indepNum = numeric.filter((o) => o.independent && isCultivarScoped(o));
    const speciesNum = numeric.filter((o) => o.independent && !isCultivarScoped(o));
    const used = indepNum.length ? indepNum : speciesNum.length ? speciesNum : numeric;
    const tend = obs.filter((o) => o.tendency);
    const indepTend = tend.filter((o) => o.independent);
    const strong = indepNum.filter((o) => ['O', 'S'].includes(o.signal));

    let score = null; let count = null; const why = []; let caveat = null; let vendorOnly = false;
    if (used.length) {
      count = Math.round(median(used.map((o) => o.fruitCount))); score = band(count, size);
      vendorOnly = !used.some((o) => o.independent);
      if (vendorOnly) score = Math.min(score, 4);
      why.push(`≈ ${count} fruits par plant (${vendorOnly ? 'vendeur' : [...publishers(used)].join(', ')}), fruits ${size}`);
      const ctx = [...new Set(used.map((o) => o.context).filter(Boolean))];
      if (ctx.includes('field')) caveat = 'plein champ (INIA) : un plant en pot fera moins';
      if (used === speciesNum) caveat = `${caveat ? caveat + ' ; ' : ''}chiffre de l'espèce, pas du cultivar`;
    } else if (tend.length) {
      const pos = indepTend.filter((o) => o.tendency === 'high'); const neg = indepTend.filter((o) => o.tendency === 'low');
      if (indepTend.length) { score = pos.length >= neg.length ? 4 : 2; why.push(`tendance « ${pos.length >= neg.length ? 'productif' : 'peu productif'} » (${[...publishers(indepTend)].join(', ')})`); }
      else { score = 3; vendorOnly = true; why.push(`« productif » de vendeur seulement (${[...publishers(tend)].join(', ')})`); }
      caveat = 'aucun comptage, seulement une tendance';
    }
    if (score !== null && used.length && indepTend.some((o) => o.tendency === 'low')) caveat = `${caveat ? caveat + ' ; ' : ''}avis négatif : ${[...publishers(indepTend.filter((o) => o.tendency === 'low'))].join(', ')}`;

    const grade = strong.length ? 'A' : indepNum.length ? 'B' : (indepTend.length || speciesNum.length) ? 'C' : (numeric.length || tend.length) ? 'D' : 'E';
    if (vendorOnly) caveat = `${caveat ? caveat + ' ; ' : ''}chiffre ou avis de vendeur, souvent optimiste`;
    const missing = [];
    if (!indepNum.length) missing.push('un comptage de fruits par plant par une source indépendante');
    return {
      cultivarId, grade, score, count, size, label: score ? `${LABELS[score]}${vendorOnly ? ' (annoncé)' : ''}` : null,
      why: score ? `${score} — ${LABELS[score]} · ${why.join(' · ')}` : 'non noté', caveat,
      observations: obs.map((o) => o.id), missing,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Fruits / plant | Taille | Pourquoi | Réserve |',
    row: (r) => `| ${r.cultivarId} | ${r.grade} | ${r.score ?? '—'} | ${r.label ?? 'non noté'} | ${r.count ?? '—'} | ${r.size} | ${r.why} | ${r.caveat ?? '—'} |`,
  },
});
