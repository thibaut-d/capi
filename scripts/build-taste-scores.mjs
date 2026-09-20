#!/usr/bin/env node
// Dérive le score « intérêt gustatif » (scores.taste) de chaque variété à partir des observations
// de docs/content/taste-reputation-evidence.json. Le score n'est jamais saisi : il sort d'ici.
// Moteur commun : scripts/lib/evidence-engine.mjs ; ici seulement ce qui est propre au goût.
//
//   node scripts/build-taste-scores.mjs            valide, calcule, écrit docs/content/taste-scores.json,
//                                                   met à jour le tableau généré de taste-reputation-notes.md
//   node scripts/build-taste-scores.mjs --check    valide et compare seulement
//
// Règle (copie exécutable de taste-reputation-evidence.json › rules) :
//   grade  A = un signal O ou S · B = ≥ 2 éditeurs indépendants positifs · C = 1 · D = V seulement · E = rien
//   score  base = meilleur signal positif (O,S,P → 4 ; E,G → 3 ; V → 2) ; +1 si ≥ 3 éditeurs indépendants
//          parlant de ce cultivar (scope) dont un précis ; −1 par éditeur indépendant négatif, sauf s'ils sont moins
//          de la moitié des positifs (avis isolé : réserve seulement) ; borné [1,5] ;
//          ≤ 3 si grade C ou D ; ≤ 4 si grade ≠ A ; ≤ 3 si que du vague ; aucun positif mais un négatif → 1 ;
//          null si E ; score hérité (filiation) ≤ 4
//   label  5 Exceptionnel · 4 Très bon · 3 Bon · 2 Correct · 1 Pour le piquant
//   précision (dérivée) : précise = descripteur du vocabulaire ou signal O/S ; vague sinon
//   caveat : grade, avis négatifs, « réputé séché / cuisiné » (form), « selon la forme » (variant)

import { promises as fs } from 'node:fs';
import { runAxis } from './lib/evidence-engine.mjs';

const STRUCTURE = 'docs/content/variety-card-structure.md';
const BASE = { O: 4, S: 4, P: 4, E: 3, G: 3, V: 2 };
const LABELS = { 5: 'Exceptionnel', 4: 'Très bon', 3: 'Bon', 2: 'Correct', 1: 'Pour le piquant' };
const SIGNAL_NAME = { O: 'cahier des charges officiel', S: 'panel sensoriel / étude', P: 'patrimoine ou cuisine de référence', E: 'site spécialisé', G: 'cultivateur', V: 'semencier', D: 'brouillon' };

// Vocabulaire aromaTag : lu dans la structure de fiche (§ 4.2), source unique de vérité.
const structure = await fs.readFile(STRUCTURE, 'utf8');
const aromaLine = structure.split('\n').find((l) => l.startsWith('| `aromaTag`'));
const AROMA = new Set([...(aromaLine || '').matchAll(/`([a-z]+)`/g)].map((m) => m[1]).filter((t) => t !== 'aromaTag' && t !== 'chili'));
if (!AROMA.size) { console.error(`vocabulaire aromaTag introuvable dans ${STRUCTURE}`); process.exit(1); }

await runAxis({
  evidencePath: 'docs/content/taste-reputation-evidence.json',
  outPath: 'docs/content/taste-scores.json',
  notesPath: 'docs/content/taste-reputation-notes.md',
  blockName: 'taste-scores',
  generator: 'scripts/build-taste-scores.mjs',
  scoreField: 'scores.taste',

  prepare(o, s, ev, err) {
    if (!ev.enums.polarity.includes(o.polarity)) err(`${o.id} : polarity ${o.polarity} hors enum`);
    // Descripteurs : ceux du vocabulaire comptent ; les autres sont gardés dans freeDescriptors, jamais perdus, jamais comptés.
    const kept = []; const free = [...(o.freeDescriptors || [])];
    for (const d of o.descriptors || []) (AROMA.has(d) ? kept : free).push(d);
    o.descriptors = kept; if (free.length) o.freeDescriptors = free;
    if (!o.form) o.form = 'unspecified';
    if (!ev.enums.form.includes(o.form)) err(`${o.id} : form ${o.form} hors enum (${ev.enums.form.join(', ')})`);
    // Précision, dérivée : précise = descripteur du vocabulaire, ou signal O / S ; vague = jugement nu.
    o.precision = (kept.length || o.signal === 'O' || o.signal === 'S') ? 'precise' : 'vague';
  },

  derive(cultivarId, obs, { publishers, isCultivarScoped }) {
    const usable = obs.filter((o) => o.signal !== 'D');
    const positive = usable.filter((o) => o.polarity === '+');
    const indepPos = positive.filter((o) => o.independent);
    const indepNeg = usable.filter((o) => o.independent && o.polarity === '-');
    const nPos = publishers(indepPos).size;
    const nNeg = publishers(indepNeg).size;
    const hasStrong = positive.some((o) => o.signal === 'O' || o.signal === 'S');
    const nPrecise = publishers(indepPos.filter((o) => o.precision === 'precise')).size;
    const nCultivar = publishers(indepPos.filter(isCultivarScoped)).size;   // les sources d'espèce ne font pas le +1

    let grade;
    if (hasStrong) grade = 'A';
    else if (nPos >= 2) grade = 'B';
    else if (nPos === 1) grade = 'C';
    else if (positive.length) grade = 'D';
    else if (nNeg >= 2) grade = 'B';        // aucun avis positif, mais des avis négatifs indépendants : noté 1
    else if (nNeg === 1) grade = 'C';
    else grade = 'E';

    let score = null;
    if (!positive.length && nNeg) score = 1;
    else if (grade !== 'E') {
      score = Math.max(...positive.map((o) => BASE[o.signal]));
      if (nCultivar >= 3 && nPrecise >= 1) score += 1;        // trois éditeurs parlant de ce cultivar, dont un précis
      if (nNeg * 2 >= nPos) score -= nNeg;                    // un avis négatif isolé face à ≥ 3 positifs reste en réserve, ne retire rien
      score = Math.max(1, Math.min(5, score));
      if (grade === 'C' || grade === 'D') score = Math.min(score, 3);   // une source unique ne fait jamais un 4
      if (grade !== 'A') score = Math.min(score, 4);                    // un 5 exige un signal officiel ou sensoriel
      if (!nPrecise) score = Math.min(score, 3);                        // que des avis vagues : jamais plus de 3
    }

    const descriptors = [...new Set(usable.flatMap((o) => o.descriptors || []))];
    const signals = [...new Set(positive.map((o) => o.signal))].sort((a, b) => 'OSPEGV'.indexOf(a) - 'OSPEGV'.indexOf(b));
    const whyParts = signals.map((s) => `${SIGNAL_NAME[s]} (${[...publishers(positive.filter((o) => o.signal === s))].join(', ')})`);

    let caveat = null;
    if (grade === 'E') caveat = usable.length ? `${usable.length} source(s) lue(s), aucune ne juge le goût (descriptif seulement) : non noté` : 'aucune source indépendante lue : non noté';
    else if (grade === 'D') caveat = 'seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine';
    else if (grade === 'C' && !positive.length) caveat = `un seul avis indépendant, négatif (${[...publishers(indepNeg)][0]})`;
    else if (grade === 'C') caveat = `une seule source indépendante (${[...publishers(indepPos)][0]}) ; pas de panel ni d'appellation`;
    else if (grade === 'B') caveat = `${nPos} sources indépendantes concordantes, pas de panel ni d'appellation`;
    else if (nPos === 1) caveat = `un seul éditeur indépendant (${[...publishers(indepPos)][0]}), même s'il est de premier rang`;
    if (indepNeg.length && positive.length) caveat = `${caveat ? caveat + ' ; ' : ''}avis négatif : ${[...publishers(indepNeg)].join(', ')}`;

    // Forme goûtée : si la majorité des avis positifs indépendants portent sur du séché ou du cuisiné, la fiche le dit.
    const formCount = {};
    for (const o of indepPos) formCount[o.form] = (formCount[o.form] || 0) + 1;
    const known = Object.entries(formCount).filter(([f]) => f !== 'unspecified');
    let reputedForm = null;
    if (known.length) {
      const [top, n] = known.sort((a, b) => b[1] - a[1])[0];
      if ((top === 'dried' || top === 'cooked') && n * 2 > indepPos.length) reputedForm = top;
    }
    // Formes cultivées : des avis qui divergent sur des formes différentes → « selon la forme », jamais une moyenne.
    const withVariant = usable.filter((o) => o.variant);
    const variants = [...new Set(withVariant.map((o) => o.variant))];
    const polarityDiffers = new Set(withVariant.map((o) => o.polarity)).size > 1;
    const sets = withVariant.filter((o) => (o.descriptors || []).length).map((o) => new Set(o.descriptors));
    const disjoint = sets.some((a, i) => sets.some((b, k) => k > i && ![...a].some((d) => b.has(d))));
    const variantConflict = variants.length >= 2 && (polarityDiffers || disjoint);
    if (reputedForm) caveat = `${caveat ? caveat + ' ; ' : ''}réputé ${reputedForm === 'dried' ? 'séché' : 'cuisiné'}, pas cru`;
    if (variantConflict) caveat = `${caveat ? caveat + ' ; ' : ''}profil différent selon la forme (${variants.join(' / ')})`;

    const missing = [];
    if (!hasStrong) missing.push('signal O ou S');
    if (nCultivar < 3 && score !== null && score < 5 && positive.length) missing.push(`${3 - nCultivar} éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1`);
    if (!hasStrong && nPos >= 3 && score === 4) missing.push('un signal O ou S pour 5');
    if (!descriptors.length) missing.push('descripteurs aromatiques');
    if (nPos && !nPrecise) missing.push('un avis précis (arômes nommés) : les avis vagues plafonnent à 3');

    return {
      cultivarId, grade, score, label: score ? LABELS[score] : null, signals,
      why: score ? `${score} — ${LABELS[score]} · ${whyParts.length ? whyParts.join(' · ') : 'avis négatif seulement (' + [...publishers(indepNeg)].join(', ') + ')'}` : 'non noté',
      caveat, descriptors, freeDescriptors: [...new Set(usable.flatMap((o) => o.freeDescriptors || []))],
      reputedForm, variants: variantConflict ? variants : [], precisePublishers: nPrecise, vaguePublishers: nPos - nPrecise,
      independentPublishers: nPos, negativePublishers: nNeg,
      observations: usable.map((o) => o.id), missing,
    };
  },

  inherit(parent, f) {
    const inherited = parent.score === null ? null : Math.min(parent.score, 4);   // un score hérité n'est jamais « exceptionnel »
    return {
      score: inherited, label: inherited ? `Estimé — ${LABELS[inherited]}` : null,
      why: `estimé d'après ${f.fromCultivarId} : ${parent.why}`,
      caveat: `${parent.caveat ? parent.caveat + ' ; ' : ''}aucune source propre à cette fiche, score hérité de ${f.fromCultivarId}`,
    };
  },

  table: {
    header: '| Fiche | Grade | Score | Label | Éditeurs indép. (précis / vagues) | Forme | Descripteurs | Réserve | Il manque |',
    row: (r) => `| ${r.cultivarId}${r.estimated ? ' *(estimé)*' : ''} | ${r.grade} | ${r.score ?? '—'} | ${r.label ?? 'non noté'} | ${r.independentPublishers} (${r.precisePublishers} / ${r.vaguePublishers})${r.negativePublishers ? ` (−${r.negativePublishers})` : ''} | ${r.reputedForm ?? '—'} | ${r.descriptors.join(', ') || '—'} | ${r.caveat ?? '—'} | ${r.missing.join(' ; ') || '—'} |`,
  },
});
