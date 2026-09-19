#!/usr/bin/env node
// Dérive le score « petit pot » (scores.smallContainer) : le plus petit pot dans lequel la variété a
// donné des fruits mûrs. Observations : docs/content/window-production-evidence.json (potL + F/N/G/M) et
// docs/content/compact-pruning-evidence.json (potL + hauteur) ; alias, observations propres et ancres dans
// docs/content/small-container-evidence.json ; estimations d'espèce dans pruning-evidence.json.
// Moteur commun : scripts/lib/evidence-engine.mjs.
//
//   node scripts/build-small-container-scores.mjs [--check]
//
// Bandes (plus petit pot avec fruits mûrs, grade A/B) : ≤ 2 L → 5 · ≤ 5 L → 4 · ≤ 10 L → 3 · ≤ 20 L → 2 · sinon 1
// Fruits vus sans maturité (G sans M) : même bande, ≤ 3, réserve. Recommandation C : ≤ 3 « annoncé ».
// Sans observation : estimation espèce × taille de fruit, marquée ~.

import { promises as fs } from 'node:fs';
import { runAxis } from './lib/evidence-engine.mjs';

const LABELS = { 5: 'Minuscule pot', 4: 'Petit pot', 3: 'Pot moyen', 2: 'Gros pot', 1: 'Bac ou pleine terre' };
const band = (l) => (l <= 2 ? 5 : l <= 5 ? 4 : l <= 10 ? 3 : l <= 20 ? 2 : 1);
const ESTIMATE = {
  annuum: { small: 4, medium: 3, large: 2, unknown: 3 }, chinense: { small: 3, medium: 3, large: 2, unknown: 3 },
  baccatum: { small: 2, medium: 2, large: 2, unknown: 2 }, frutescens: { small: 4, medium: 3, large: 2, unknown: 3 },
  pubescens: { small: 1, medium: 1, large: 1, unknown: 1 }, other: { small: 3, medium: 2, large: 1, unknown: 2 }, unknown: { small: 3, medium: 2, large: 1, unknown: 2 },
};
const SIGNAL_BY_TYPE = { paper: 'S', cultivarRelease: 'O', trial: 'O', award: 'O', institution: 'P', nursery: 'V', guide: 'E', blog: 'E', press: 'E', podcast: 'E', forum: 'G', growLog: 'G', field: 'G' };

const sc = JSON.parse(await fs.readFile('docs/content/small-container-evidence.json', 'utf8'));
const win = JSON.parse(await fs.readFile('docs/content/window-production-evidence.json', 'utf8'));
const compact = JSON.parse(await fs.readFile('docs/content/compact-pruning-evidence.json', 'utf8'));
const pr = JSON.parse(await fs.readFile('docs/content/pruning-evidence.json', 'utf8'));
const alias = (id) => sc.aliases?.[id] || id;

const sources = new Map();
const addSource = (s, pub) => { if (!sources.has(s.id)) sources.set(s.id, { id: s.id, url: s.url, type: s.type, publisher: pub, rights: s.rights || 'inspiration seule', sellsSeeds: s.type === 'nursery' }); };
const observations = [];

// Fenêtre : chaque observation avec un volume de pot ; M = fruits mûrs, G = fruits en croissance.
for (const o of win.observations) {
  if (o.potL == null) continue;
  const srcId = (o.sourceIds || [])[0]; const s = win.sources.find((x) => x.id === srcId);
  if (!s) continue;
  addSource(s, s.grower || s.id);
  observations.push({
    id: `${o.id}@pot`, cultivarId: alias(o.cultivarId), sourceId: s.id, signal: SIGNAL_BY_TYPE[s.type] || 'G', independent: s.type !== 'nursery',
    verified: o.verified === true || o.verified === 'true', reviewedOn: win.updated, quote: (o.quote?.fr || o.quote || o.limits?.fr || o.limits || o.id).toString().slice(0, 400),
    potL: o.potL, grade: o.grade, ripe: o.events?.M === true || (o.fruitCount != null && o.fruitCount > 0), growing: o.events?.G === true, fruitCount: o.fruitCount ?? null,
    limits: (o.limits?.fr || o.limits || '').toString(), origin: 'fenêtre',
  });
}
// Taille compacte : observations avec pot ; fruits si yieldDetail les compte.
for (const o of compact.observations) {
  if (o.potL == null) continue;
  const s = compact.sources.find((x) => x.id === o.source); if (!s || o.verified === 'false') continue;
  addSource(s, s.author || s.id);
  const slugs = pr.observationMap?.[o.id] || [];
  const counted = /(\d+)\s*fruits?/.exec(o.yieldDetail?.fr || '');
  for (const slug of slugs) observations.push({
    id: `${o.id}@pot@${slug}`, cultivarId: slug, sourceId: s.id, signal: SIGNAL_BY_TYPE[s.type] || 'G', independent: s.type !== 'nursery',
    verified: true, reviewedOn: compact.updated, quote: (o.heightEffect?.fr || o.pruningDetail?.fr || o.id).slice(0, 400),
    potL: o.potL, grade: o.grade, ripe: false, growing: !!counted, fruitCount: counted ? +counted[1] : null, limits: o.caveat?.fr || '', origin: 'taille compacte',   // fruits comptés sans maturité dite
  });
}
// Observations propres à l'axe (fichier small-container-evidence.json) et estimations.
for (const s of sc.sources || []) sources.set(s.id, s);
for (const o of sc.observations || []) observations.push(o);
sources.set('estimate-species', { id: 'estimate-species', url: 'docs/content/pruning-evidence.json', type: 'estimate', publisher: 'estimation par espèce et taille de fruit', rights: 'interne', sellsSeeds: false });
for (const e of pr.estimates) observations.push({ id: `estimate@${e.cultivarId}`, cultivarId: e.cultivarId, sourceId: 'estimate-species', signal: 'D', independent: false, verified: true, reviewedOn: pr.updated, quote: `${e.species}, fruits ${e.fruitSize}`, estimate: true, species: e.species, fruitSize: e.fruitSize });

const evidence = { ...sc, sources: [...sources.values()], observations, enums: { ...sc.enums, signal: ['O', 'S', 'P', 'E', 'G', 'V', 'D'] } };

await runAxis({
  evidence, evidencePath: 'docs/content/small-container-evidence.json + window-production-evidence.json + compact-pruning-evidence.json',
  outPath: 'docs/content/small-container-scores.json', notesPath: 'docs/content/small-container-notes.md',
  blockName: 'small-container-scores', generator: 'scripts/build-small-container-scores.mjs', scoreField: 'scores.smallContainer',

  derive(cultivarId, obs, { publishers }) {
    const direct = obs.filter((o) => !o.estimate && o.potL != null);
    const est = obs.find((o) => o.estimate) || null;
    const ab = direct.filter((o) => ['A', 'B'].includes(o.grade));
    const ripe = ab.filter((o) => o.ripe);
    const growing = ab.filter((o) => !o.ripe && o.growing);
    const claims = direct.filter((o) => o.grade === 'C');
    let score = null; let tilde = false; let potL = null; const why = []; let caveat = null;
    if (ripe.length) {
      const best = ripe.reduce((a, b) => (a.potL <= b.potL ? a : b));
      potL = best.potL; score = band(potL);
      why.push(`fruits mûrs en ${potL} L (${[...publishers([best])][0]}${best.fruitCount ? `, ${best.fruitCount} fruits` : ''})`);
    } else if (growing.length) {
      const best = growing.reduce((a, b) => (a.potL <= b.potL ? a : b));
      potL = best.potL; score = Math.min(band(potL), 3);
      why.push(`fruits en croissance en ${potL} L (${[...publishers([best])][0]})`); caveat = 'maturité non vue dans ce pot';
    } else if (claims.length) {
      const best = claims.reduce((a, b) => (a.potL <= b.potL ? a : b));
      potL = best.potL; score = Math.min(band(potL), 3);
      why.push(`recommandé en ${potL} L (${[...publishers([best])][0]})`); caveat = 'recommandation, pas une observation : « annoncé »';
    } else if (est) {
      score = ESTIMATE[est.species]?.[est.fruitSize] ?? 2; tilde = true;
      why.push(`estimé d'après l'espèce et la taille du fruit (${est.species}, fruits ${est.fruitSize})`);
      caveat = 'note dérivée de l\'espèce (~), aucune observation en pot sur cette variété';
    }
    const counted = ripe.length ? ripe : growing.length ? growing : claims;
    const grade = ['A', 'B', 'C', 'D', 'E'].find((g) => counted.some((o) => o.grade === g)) || 'D';
    const others = direct.filter((o) => !counted.includes(o));
    if (ripe.length && others.some((o) => o.potL < potL)) caveat = `${caveat ? caveat + ' ; ' : ''}plus petit pot vu (${Math.min(...others.map((o) => o.potL))} L) sans fruits mûrs documentés`;
    const missing = [];
    if (!ripe.length) missing.push('une observation de fruits mûrs en pot chiffré (grade B)');
    else if (score < 5) missing.push(`des fruits mûrs dans moins de ${potL} L pour monter`);
    return {
      cultivarId, grade, score, tilde, potL, label: score ? `${LABELS[score]}${tilde ? ' ~' : ''}${claims.length && !ripe.length && !growing.length ? ' (annoncé)' : ''}` : null,
      why: score ? `${score}${tilde ? '~' : ''} — ${LABELS[score]} · ${why.join(' · ')}` : 'non noté',
      caveat, observations: direct.map((o) => o.id), missing,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Plus petit pot (fruits mûrs) | Pourquoi | Réserve |',
    row: (r) => `| ${r.cultivarId} | ${r.grade} | ${r.score ?? '—'}${r.tilde ? ' ~' : ''} | ${r.label ?? 'non noté'} | ${r.potL != null ? r.potL + ' L' : '—'} | ${r.why} | ${r.caveat ?? '—'} |`,
  },
  distributionOf: (r) => `${r.score ?? 'non noté'}${r.tilde ? '~' : ''}`,
});
