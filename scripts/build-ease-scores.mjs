#!/usr/bin/env node
// Dérive le score « facilité » (scores.ease) : à quel point la variété pardonne. Note composée :
// base par espèce (pruning-evidence.json › estimates), −1 si cycle long (earliness-scores.json, non estimé),
// ±1 par majorité de témoignages indépendants (docs/content/ease-evidence.json).
// Moteur commun : scripts/lib/evidence-engine.mjs.
//
//   node scripts/build-ease-scores.mjs [--check]
//
// base : annuum 4 · baccatum 4 · frutescens 3 · chinense 3 · pubescens 2 · autres 2 ; précocité 1-2 → −1 ;
// majorité d'éditeurs indépendants + → +1, − → −1 ; borné [1,5] ; 5 exige deux éditeurs indépendants + ;
// vendeurs seuls (« difficulté 1 ») : rien, « annoncé facile » ; note d'espèce seule marquée ~.

import { promises as fs } from 'node:fs';
import { runAxis } from './lib/evidence-engine.mjs';

const LABELS = { 5: 'Increvable', 4: 'Facile', 3: 'Demande de l\'attention', 2: 'Délicat', 1: 'Pour experts' };
const BASE = { annuum: 4, baccatum: 4, frutescens: 3, chinense: 3, pubescens: 2, other: 2, unknown: 3 };

const ez = JSON.parse(await fs.readFile('docs/content/ease-evidence.json', 'utf8'));
const pr = JSON.parse(await fs.readFile('docs/content/pruning-evidence.json', 'utf8'));
const earl = JSON.parse(await fs.readFile('docs/content/earliness-scores.json', 'utf8'));
const speciesOf = new Map(pr.estimates.map((e) => [e.cultivarId, e.species]));
const earlinessOf = new Map(earl.scores.filter((r) => !r.estimated && !r.vendorOnly && r.score !== null).map((r) => [r.cultivarId, r]));   // ni estimée ni « annoncée »

// Une fiche par espèce connue reçoit une observation « base » synthétique, pour que la note existe même sans témoignage.
const sources = [...ez.sources, { id: 'base-species', url: 'docs/content/pruning-evidence.json', type: 'estimate', publisher: 'base par espèce', rights: 'interne', sellsSeeds: false }];
const observations = [...ez.observations];
for (const [cultivarId, species] of speciesOf) observations.push({ id: `base@${cultivarId}`, cultivarId, sourceId: 'base-species', signal: 'D', independent: false, verified: true, reviewedOn: pr.updated, quote: `espèce ${species}`, base: true, species });
const evidence = { ...ez, sources, observations, enums: { ...ez.enums, signal: ['O', 'S', 'P', 'E', 'G', 'V', 'D'] } };

await runAxis({
  evidence, evidencePath: 'docs/content/ease-evidence.json + pruning-evidence.json (espèce) + earliness-scores.json (cycle)',
  outPath: 'docs/content/ease-scores.json', notesPath: 'docs/content/ease-notes.md',
  blockName: 'ease-scores', generator: 'scripts/build-ease-scores.mjs', scoreField: 'scores.ease',

  prepare(o, s, ev, err) { if (!o.base && !ev.enums.polarity.includes(o.polarity)) err(`${o.id} : polarity ${o.polarity} hors enum`); },

  derive(cultivarId, obs, { publishers }) {
    const base = obs.find((o) => o.base);
    const species = base?.species || obs.find((o) => o.species)?.species || 'unknown';
    const testimonies = obs.filter((o) => !o.base);
    const indep = testimonies.filter((o) => o.independent);
    const pos = publishers(indep.filter((o) => o.polarity === '+')).size;
    const neg = publishers(indep.filter((o) => o.polarity === '-')).size;
    const vendorPos = testimonies.filter((o) => !o.independent && o.polarity === '+').length;
    const vendorNeg = testimonies.filter((o) => !o.independent && o.polarity === '-').length;
    const e = earlinessOf.get(cultivarId);

    let score = BASE[species] ?? 3; const why = [`espèce ${species} (${score})`]; let tilde = !indep.length;
    if (e && e.score <= 2) { score -= 1; why.push(`cycle long (précocité ${e.score}${e.vendorOnly ? ', annoncée' : ''}) −1`); }
    if (pos > neg) { score += 1; why.push(`témoignages indépendants favorables (${[...publishers(indep.filter((o) => o.polarity === '+'))].join(', ')}) +1`); }
    else if (neg > pos) { score -= 1; why.push(`témoignages indépendants défavorables (${[...publishers(indep.filter((o) => o.polarity === '-'))].join(', ')}) −1`); }
    else if (pos && neg) why.push('témoignages partagés (±0)');
    score = Math.max(1, Math.min(5, score));
    if (score === 5 && pos < 2) score = 4;

    const grade = pos + neg >= 2 ? 'B' : pos + neg === 1 ? 'C' : (vendorPos || vendorNeg) ? 'D' : 'E';
    let caveat = null;
    if (tilde) caveat = `note d'espèce (~)${vendorPos ? ', « facile » annoncé par le vendeur' : ''}${vendorNeg ? ', réserve du vendeur' : ''}`;
    else if (grade === 'C') caveat = `un seul témoignage indépendant (${[...publishers(indep)][0]})`;
    if (neg && pos) caveat = `${caveat ? caveat + ' ; ' : ''}avis partagés (${pos} pour, ${neg} contre)`;
    const negatives = indep.filter((o) => o.polarity === '-').map((o) => o.quote.slice(0, 80));
    if (negatives.length) caveat = `${caveat ? caveat + ' ; ' : ''}ce qui peut mal tourner : ${negatives.join(' / ')}`;
    const missing = [];
    if (!indep.length) missing.push('un témoignage indépendant (facile / capricieux)');
    if (!e) missing.push('une précocité non estimée pour juger le cycle');
    return {
      cultivarId, grade, score, tilde, species, label: `${LABELS[score]}${tilde ? ' ~' : ''}`,
      why: `${score}${tilde ? '~' : ''} — ${LABELS[score]} · ${why.join(' · ')}`, caveat,
      observations: testimonies.map((o) => o.id), missing,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Pourquoi | Réserve |',
    row: (r) => `| ${r.cultivarId} | ${r.grade} | ${r.score}${r.tilde ? ' ~' : ''} | ${r.label} | ${r.why} | ${r.caveat ?? '—'} |`,
  },
  distributionOf: (r) => `${r.score}${r.tilde ? '~' : ''}`,
});
