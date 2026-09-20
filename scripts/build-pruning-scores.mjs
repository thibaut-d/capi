#!/usr/bin/env node
// Dérive le score « taillé court » (scores.pruning) : peut-on tenir ce piment bas par la taille, et
// produit-il encore après ? Les observations vivent dans docs/content/compact-pruning-evidence.json
// (axe LOW_CANOPY_PRUNED_PRODUCTION, autre session) ; docs/content/pruning-evidence.json les rattache aux
// fiches (observationMap) et porte les estimations par espèce et taille de fruit (estimates).
// Moteur commun : scripts/lib/evidence-engine.mjs.
//
//   node scripts/build-pruning-scores.mjs [--check]
//
// Barème (variety-data-design.md § 7, décision 2026-09-19) :
//   5  observé productif ≤ 35 cm par la taille (A/B, fruits sur la repousse)
//   4  taille tolérée avec fruits (B, hauteur non tenue) · tient ≤ 35 cm sans taille (C) · annuum petits fruits (~)
//   3  taille avec fruits mais récolte réduite (B) · chinense petits ou moyens fruits (~) · frutescens petits fruits (~)
//   2  baccatum (~) · annuum fruits moyens (~) · chinense gros fruits (~)
//   1  gros fruits annuum, pubescens (~)
//   ~  = dérivé de l'espèce (tilde: true) ; un 5 exige une observation B ; heightLever = pot ne prouve rien.

import { promises as fs } from 'node:fs';
import { runAxis } from './lib/evidence-engine.mjs';

const LABELS = { 5: 'Taillé court, observé', 4: 'Tient bas', 3: 'Tolère la coupe', 2: 'Difficile à tenir bas', 1: 'Pas fait pour ça' };
const SIGNAL_BY_TYPE = { paper: 'S', cultivarRelease: 'O', trial: 'O', award: 'O', nursery: 'V', guide: 'E', podcast: 'E', forum: 'G', growLog: 'G', field: 'G' };
const ESTIMATE = {
  annuum: { small: 4, medium: 2, large: 1, unknown: 2 },
  chinense: { small: 3, medium: 3, large: 2, unknown: 3 },
  baccatum: { small: 2, medium: 2, large: 2, unknown: 2 },
  frutescens: { small: 3, medium: 2, large: 2, unknown: 3 },
  pubescens: { small: 1, medium: 1, large: 1, unknown: 1 },
  other: { small: 2, medium: 2, large: 1, unknown: 2 }, unknown: { small: 2, medium: 2, large: 1, unknown: 2 },
};

// --- assemblage : observations de l'axe taille compacte, rattachées aux fiches -----------------------
const compact = JSON.parse(await fs.readFile('docs/content/compact-pruning-evidence.json', 'utf8'));
const pr = JSON.parse(await fs.readFile('docs/content/pruning-evidence.json', 'utf8'));
const compactById = new Map(compact.observations.map((o) => [o.id, o]));
const sources = compact.sources.map((s) => ({
  id: s.id, url: s.url, type: s.type, rights: s.rights || 'inspiration seule', sellsSeeds: s.type === 'nursery',
  publisher: s.author || s.title || s.id,
}));
const observations = [];
for (const [obsId, slugs] of Object.entries(pr.observationMap)) {
  const o = compactById.get(obsId);
  if (!o) { console.error(`observationMap : ${obsId} inconnu dans compact-pruning-evidence.json`); process.exit(1); }
  const src = compact.sources.find((s) => s.id === o.source) || {};
  if (o.verified === 'false') { console.warn(`⚠ ${obsId} : rempli d'après un extrait de recherche (verified: false) — ignoré jusqu'à relecture`); continue; }
  for (const slug of slugs) {
    observations.push({
      id: `${obsId}@${slug}`, cultivarId: slug, sourceId: o.source,
      signal: SIGNAL_BY_TYPE[src.type] || 'E', independent: src.type !== 'nursery',
      verified: o.verified === 'true' || o.verified === 'abstract' || o.verified === true, reviewedOn: compact.updated,   // abstract = résumé lu, accepté avec réserve
      quote: (o.pruningDetail?.fr || o.heightEffect?.fr || o.yieldDetail?.fr || o.caveat?.fr || o.id).slice(0, 400),
      abstractOnly: o.verified === 'abstract', grade: o.grade, heightLever: o.heightLever, heightHeldCm: o.heightHeldCm, fruitAfterPruning: o.fruitAfterPruning,
      yieldVsUnpruned: o.yieldVsUnpruned, species: o.species, fruitSize: o.fruitSize, caveat: o.caveat?.fr || null,
    });
  }
}
// Observations propres à pruning-evidence.json (cas lus après la clôture de l'axe taille compacte).
for (const s of pr.sources || []) sources.push({ ...s });
for (const o of pr.observations || []) observations.push({ ...o, verified: o.verified === true, quote: (o.quote || o.id).slice(0, 400), caveat: o.limits || null });
// Les fiches estimées sans observation reçoivent une observation « estimation » synthétique, source interne.
sources.push({ id: 'estimate-species', url: 'docs/content/pruning-evidence.json', type: 'estimate', publisher: 'estimation par espèce et taille de fruit', rights: 'interne', sellsSeeds: false });
const estimateOf = new Map(pr.estimates.map((e) => [e.cultivarId, e]));
for (const e of pr.estimates) {
  observations.push({
    id: `estimate@${e.cultivarId}`, cultivarId: e.cultivarId, sourceId: 'estimate-species', signal: 'D', independent: false,
    verified: true, reviewedOn: pr.updated, quote: `${e.species}, fruits ${e.fruitSize}${e.why ? ' — ' + e.why : ''}`,
    grade: 'D', estimate: true, species: e.species, fruitSize: e.fruitSize,
  });
}
const evidence = { ...pr, sources, observations, enums: { ...pr.enums, signal: ['O', 'S', 'P', 'E', 'G', 'V', 'D'] } };

await runAxis({
  evidence, evidencePath: 'docs/content/pruning-evidence.json + docs/content/compact-pruning-evidence.json',
  outPath: 'docs/content/pruning-scores.json', notesPath: 'docs/content/pruning-notes.md',
  blockName: 'pruning-scores', generator: 'scripts/build-pruning-scores.mjs', scoreField: 'scores.pruning',

  derive(cultivarId, obs, { publishers }) {
    const direct = obs.filter((o) => !o.estimate);
    const est = obs.find((o) => o.estimate) || null;

    const proven5 = direct.filter((o) => ['A', 'B'].includes(o.grade) && o.heightLever === 'pruning' && o.fruitAfterPruning === true && o.heightHeldCm != null && o.heightHeldCm <= 35);
    const pruned4 = direct.filter((o) => ['A', 'B'].includes(o.grade) && o.heightLever === 'pruning' && o.fruitAfterPruning === true && o.yieldVsUnpruned !== 'lower');
    const pruned3 = direct.filter((o) => ['A', 'B'].includes(o.grade) && o.heightLever === 'pruning' && o.fruitAfterPruning === true && o.yieldVsUnpruned === 'lower');
    const dwarf4 = direct.filter((o) => o.heightLever === 'genetics' && o.heightHeldCm != null && o.heightHeldCm <= 35 && ['A', 'B', 'C'].includes(o.grade));
    const longInternodes = direct.filter((o) => o.grade === 'B' && o.heightLever === 'pruning' && o.fruitAfterPruning == null && o.species === 'baccatum');
    const potOnly = direct.filter((o) => o.heightLever === 'pot');
    const lowerYieldE = direct.filter((o) => o.grade === 'E' && o.yieldVsUnpruned === 'lower');

    let score = null; let tilde = false; const why = [];
    if (proven5.length) { score = 5; why.push(`tenu ≤ 35 cm par la taille avec fruits (${[...publishers(proven5)].join(', ')})`); }
    else if (pruned4.length) { score = 4; why.push(`taille avec fruits sur la repousse (${[...publishers(pruned4)].join(', ')})`); }
    else if (dwarf4.length) { score = 4; why.push(`tient ${Math.min(...dwarf4.map((o) => o.heightHeldCm))} cm sans taille (${[...publishers(dwarf4)].join(', ')})`); }
    else if (pruned3.length) { score = 3; why.push(`taille avec fruits mais récolte réduite (${[...publishers(pruned3)].join(', ')})`); }
    else if (est) {
      score = ESTIMATE[est.species]?.[est.fruitSize] ?? 2; tilde = true;
      why.push(`estimé d'après l'espèce et la taille du fruit (${est.species}, fruits ${est.fruitSize})`);
      if (longInternodes.length) { score = Math.min(score, 2); why.push(`entre-nœuds longs observés (${[...publishers(longInternodes)].join(', ')})`); }
      if (lowerYieldE.length) { score = Math.min(score, 3); why.push(`récolte réduite après taille de tiges en essai (${[...publishers(lowerYieldE)].join(', ')})`); }
    }
    if (score === 5 && !direct.some((o) => ['A', 'B'].includes(o.grade))) score = 4;   // un 5 exige une observation B
    // grade = meilleur grade parmi les observations qui ont compté (une hauteur par le pot ne compte pas)
    const counted = [...proven5, ...pruned4, ...dwarf4, ...pruned3, ...longInternodes, ...lowerYieldE].map((o) => o.grade);
    const grade = ['A', 'B', 'C', 'D', 'E'].find((g) => counted.includes(g)) || 'D';

    let caveat = null;
    if (tilde) caveat = 'note dérivée de l\'espèce (~), aucune observation de taille sur cette variété';
    if (potOnly.length) caveat = `${caveat ? caveat + ' ; ' : ''}hauteur observée obtenue par le pot (${potOnly.map((o) => o.heightHeldCm + ' cm').join(', ')}), pas par la taille`;
    if (score === 4 && dwarf4.length && !pruned4.length) caveat = `${caveat ? caveat + ' ; ' : ''}tient bas sans taille : aucune preuve de production après coupe`;
    if (direct.some((o) => o.abstractOnly)) caveat = `${caveat ? caveat + ' ; ' : ''}résumé seul lu pour une source`;
    const cav = direct.map((o) => o.caveat).filter(Boolean);
    if (cav.length && !tilde) caveat = `${caveat ? caveat + ' ; ' : ''}${cav[0]}`;

    const missing = [];
    if (score !== 5) missing.push('une observation B : plant tenu ≤ 35 cm par la taille, fruits sur la repousse');
    if (tilde) missing.push('toute observation de taille sur cette variété');

    return {
      cultivarId, grade, score, tilde,
      label: score ? `${LABELS[score]}${tilde ? ' ~' : ''}` : null,
      why: score ? `${score}${tilde ? '~' : ''} — ${LABELS[score]} · ${why.join(' · ')}` : 'non noté',
      caveat, observations: direct.map((o) => o.id), missing,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Pourquoi | Réserve |',
    row: (r) => `| ${r.cultivarId} | ${r.grade} | ${r.score ?? '—'}${r.tilde ? ' ~' : ''} | ${r.label ?? 'non noté'} | ${r.why} | ${r.caveat ?? '—'} |`,
  },
  distributionOf: (r) => `${r.score ?? 'non noté'}${r.tilde ? '~' : ''}`,
});
