#!/usr/bin/env node
// Dérive le score « précocité » (scores.earliness) de chaque variété à partir des observations de
// docs/content/earliness-evidence.json. Moteur commun : scripts/lib/evidence-engine.mjs.
//
//   node scripts/build-earliness-scores.mjs [--check]
//
// Règle (copie exécutable de earliness-evidence.json › rules) :
//   définition : jours entre la plantation (repiquage) et le premier fruit MÛR.
//   chaque observation garde son chiffre et sa base (from: sowing | transplant ; to: green | ripe | harvest) ;
//   normalisation → plantation→mûr : from sowing → −60 j ; to green → +20 j ; to harvest → +0 (base non dite,
//   signalée) ; une valeur convertie est marquée.
//   valeur retenue = médiane des chiffres normalisés des sources indépendantes ; s'il n'y en a pas, médiane des
//   vendeurs (label « annoncé », grade D). Une observation sans chiffre (« early », « late ») compte pour la
//   présence et, à défaut de chiffre, donne un score par tendance (early 4, mid 3, late 2).
//   bandes (jours plantation→mûr) : ≤ 65 → 5 · 66-80 → 4 · 81-95 → 3 · 96-110 → 2 · > 110 → 1
//   grade : A = essai officiel (O) ou étude (S) chiffrés · B = ≥ 2 éditeurs indépendants · C = 1 · D = vendeurs seuls · E = rien
//   réserve : écart entre sources (> 15 j), conversions, base non dite, source unique, chiffres écartés (doubtful, ou < 40 j
//          après conversion) ; un 5 obtenu par conversion depuis le semis est plafonné à 4 ; filiation : score hérité ≤ 4
//   label : 5 Très précoce · 4 Précoce · 3 Mi-saison · 2 Tardif · 1 Très tardif

import { runAxis, median } from './lib/evidence-engine.mjs';

const LABELS = { 5: 'Très précoce', 4: 'Précoce', 3: 'Mi-saison', 2: 'Tardif', 1: 'Très tardif' };
const SOWING_TO_TRANSPLANT = 60;
const GREEN_TO_RIPE = 20;
const TENDENCY_SCORE = { early: 4, mid: 3, late: 2 };
const band = (d) => (d <= 65 ? 5 : d <= 80 ? 4 : d <= 95 ? 3 : d <= 110 ? 2 : 1);

await runAxis({
  evidencePath: 'docs/content/earliness-evidence.json',
  outPath: 'docs/content/earliness-scores.json',
  notesPath: 'docs/content/earliness-notes.md',
  blockName: 'earliness-scores',
  generator: 'scripts/build-earliness-scores.mjs',
  scoreField: 'scores.earliness',

  prepare(o, s, ev, err) {
    const hasDays = o.days != null || (o.daysMin != null && o.daysMax != null);
    if (!hasDays && !o.tendency) err(`${o.id} : ni days / daysMin+daysMax ni tendency`);
    if (o.tendency && !ev.enums.tendency.includes(o.tendency)) err(`${o.id} : tendency ${o.tendency} hors enum`);
    if (hasDays) {
      if (!o.from) o.from = 'unspecified';
      if (!o.to) o.to = 'harvest';
      if (!ev.enums.from.includes(o.from)) err(`${o.id} : from ${o.from} hors enum`);
      if (!ev.enums.to.includes(o.to)) err(`${o.id} : to ${o.to} hors enum`);
      const raw = o.days != null ? o.days : (o.daysMin + o.daysMax) / 2;
      let d = raw; const conv = [];
      if (o.from === 'sowing') { d -= SOWING_TO_TRANSPLANT; conv.push('semis→plantation −60'); }
      if (o.to === 'green') { d += GREEN_TO_RIPE; conv.push('vert→mûr +20'); }
      if (o.from === 'unspecified' || o.to === 'harvest') conv.push('base non dite');
      o.normalizedDays = Math.round(d);
      o.conversions = conv;
    }
  },

  derive(cultivarId, obs, { publishers, isCultivarScoped }) {
    const doubtful = obs.filter((o) => o.normalizedDays != null && (o.doubtful || o.normalizedDays < 40));   // écartés de la médiane, jamais du dossier
    const numeric = obs.filter((o) => o.normalizedDays != null && !doubtful.includes(o));
    const indep = numeric.filter((o) => o.independent);
    const strong = indep.filter((o) => o.signal === 'O' || o.signal === 'S');
    const used = indep.length ? indep : numeric;                       // vendeurs seulement à défaut
    const nIndep = publishers(indep).size;
    const nCultivarIndep = publishers(indep.filter(isCultivarScoped)).size;
    const tendencies = obs.filter((o) => o.tendency);

    let grade;
    if (strong.length) grade = 'A';
    else if (nIndep >= 2) grade = 'B';
    else if (nIndep === 1) grade = 'C';
    else if (numeric.length) grade = 'D';
    else if (tendencies.some((o) => o.independent)) grade = tendencies.filter((o) => o.independent).length >= 2 ? 'B' : 'C';
    else if (tendencies.length) grade = 'D';
    else grade = 'E';

    let score = null; let days = null; let spread = null; let fromTendency = false;
    if (used.length) {
      const values = used.map((o) => o.normalizedDays);
      days = Math.round(median(values));
      spread = [Math.min(...values), Math.max(...values)];
      score = band(days);
    } else if (tendencies.length) {
      const ts = tendencies.map((o) => TENDENCY_SCORE[o.tendency]);
      score = Math.round(median(ts)); fromTendency = true;
    }

    const conversions = [...new Set(used.flatMap((o) => o.conversions || []))];
    const vendorOnly = used.length > 0 && !indep.length;
    const label = score ? `${LABELS[score]}${vendorOnly || (fromTendency && grade === 'D') ? ' (annoncé)' : ''}` : null;

    let caveat = null;
    if (grade === 'E') caveat = obs.length ? 'seules des sources écartées comme douteuses : non noté' : 'aucune source lue : non noté';
    else if (vendorOnly) caveat = `chiffre de vendeur${publishers(used).size > 1 ? 's' : ''} seulement (${[...publishers(used)].join(', ')}), souvent optimiste`;
    else if (fromTendency) caveat = `aucun chiffre, seulement une tendance (« ${tendencies.map((o) => o.tendency).join(', ')} »)`;
    else if (grade === 'C') caveat = `une seule source indépendante (${[...publishers(indep)][0]})`;
    if (spread && spread[1] - spread[0] > 15) caveat = `${caveat ? caveat + ' ; ' : ''}de ${spread[0]} à ${spread[1]} j selon les sources`;
    if (conversions.length) caveat = `${caveat ? caveat + ' ; ' : ''}${conversions.join(', ')}`;
    if (doubtful.length) caveat = `${caveat ? caveat + ' ; ' : ''}écarté comme douteux : ${doubtful.map((o) => `${o.normalizedDays} j (${publishers([o]).values().next().value})`).join(', ')}`;
    if (score !== null && conversions.some((c) => c.startsWith('semis')) && !strong.length) score = Math.min(score, 4);   // un 5 obtenu par conversion depuis le semis n'est pas un 5

    const missing = [];
    if (!strong.length) missing.push('un essai officiel ou une étude chiffrée');
    if (nCultivarIndep < 2 && !strong.length) missing.push(`${2 - nCultivarIndep} source(s) indépendante(s) chiffrée(s)`);
    if (conversions.includes('base non dite')) missing.push('une source qui dit sa base (semis ou plantation, vert ou mûr)');

    const whyParts = [];
    if (days !== null) whyParts.push(`≈ ${days} j plantation → mûr (médiane de ${used.length} chiffre${used.length > 1 ? 's' : ''}${vendorOnly ? ', vendeurs' : ''})`);
    if (fromTendency) whyParts.push(`tendance « ${tendencies.map((o) => o.tendency).join(', ')} » (${[...publishers(tendencies)].join(', ')})`);

    return {
      cultivarId, grade, score, label, days, spread, vendorOnly, fromTendency,
      why: score ? `${score} — ${LABELS[score]} · ${whyParts.join(' · ')}` : 'non noté',
      caveat, independentPublishers: nIndep, numericObservations: numeric.length,
      observations: obs.map((o) => o.id), missing,
    };
  },

  inherit(parent, f) {
    const inherited = parent.score === null ? null : Math.min(parent.score, 4);
    return {
      score: inherited, label: inherited ? `Estimé — ${LABELS[inherited]}` : null,
      why: `estimé d'après ${f.fromCultivarId} : ${parent.why}`,
      caveat: `${parent.caveat ? parent.caveat + ' ; ' : ''}aucune source propre à cette fiche, score hérité de ${f.fromCultivarId}`,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Jours plantation→mûr | Écart | Sources indép. / chiffres | Réserve | Il manque |',
    row: (r) => `| ${r.cultivarId}${r.estimated ? ' *(estimé)*' : ''} | ${r.grade} | ${r.score ?? '—'} | ${r.label ?? 'non noté'} | ${r.days ?? '—'} | ${r.spread ? `${r.spread[0]}-${r.spread[1]}` : '—'} | ${r.independentPublishers} / ${r.numericObservations} | ${r.caveat ?? '—'} | ${r.missing.join(' ; ') || '—'} |`,
  },
});
