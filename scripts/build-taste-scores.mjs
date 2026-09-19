#!/usr/bin/env node
// Dérive le score « intérêt gustatif » (scores.taste) de chaque variété à partir des observations
// de docs/content/taste-reputation-evidence.json. Le score n'est jamais saisi : il sort d'ici.
//
//   node scripts/build-taste-scores.mjs            valide, calcule, écrit docs/content/taste-scores.json,
//                                                   met à jour le tableau généré de taste-reputation-notes.md
//   node scripts/build-taste-scores.mjs --check    valide et compare seulement (sortie 1 si une ancre bouge
//                                                   ou si le fichier de données est invalide)
//
// Règles (copie exécutable de taste-reputation-evidence.json › rules) :
//   grade  A = un signal O ou S · B = ≥ 2 éditeurs indépendants positifs · C = 1 · D = V seulement · E = rien
//   score  base = meilleur signal positif (O,S,P → 4 ; E,G → 3 ; V → 2) ; +1 si ≥ 3 éditeurs indépendants
//          positifs ; −1 par éditeur indépendant négatif ; borné [1,5] ; ≤ 3 si grade C ou D ; null si E ;
//          ≤ 4 si grade ≠ A (un 5 exige O ou S) ; aucun positif mais un négatif indépendant → 1 ;
//          scope species/lineage : compte pour le grade et la base, pas pour le +1 ; score hérité (fallback) ≤ 4
//   label  5 Exceptionnel · 4 Très bon · 3 Bon · 2 Correct · 1 Pour le piquant
//   précision (dérivée) : précise = descripteur du vocabulaire ou signal O/S ; vague sinon. Le vague compte pour le
//          grade et la base, mais : +1 seulement si au moins un des avis est précis ; que du vague → ≤ 3. Rien n'est refusé pour imprécision.
//   caveat obligatoire si grade ≤ B ou un seul éditeur indépendant ; + « réputé séché / cuisiné » (form)
//          et « selon la forme » (variant) ; fiches sans observation : score hérité d'un parent (lineageFallbacks), estimated: true

import { promises as fs } from 'node:fs';

const EVIDENCE = 'docs/content/taste-reputation-evidence.json';
const OUT = 'docs/content/taste-scores.json';
const NOTES = 'docs/content/taste-reputation-notes.md';
const STRUCTURE = 'docs/content/variety-card-structure.md';
const CHECK = process.argv.includes('--check');

const BASE = { O: 4, S: 4, P: 4, E: 3, G: 3, V: 2 };
const LABELS = { 5: 'Exceptionnel', 4: 'Très bon', 3: 'Bon', 2: 'Correct', 1: 'Pour le piquant' };
const SIGNAL_NAME = { O: 'cahier des charges officiel', S: 'panel sensoriel / étude', P: 'patrimoine ou cuisine de référence', E: 'site spécialisé', G: 'cultivateur', V: 'semencier', D: 'brouillon' };

const ev = JSON.parse(await fs.readFile(EVIDENCE, 'utf8'));
const errors = [];
const err = (m) => errors.push(m);

// --- Vocabulaire aromaTag : lu dans la structure de fiche (§ 4.2), source unique de vérité ------------
const structure = await fs.readFile(STRUCTURE, 'utf8');
const aromaLine = structure.split('\n').find((l) => l.startsWith('| `aromaTag`'));
const AROMA = new Set([...(aromaLine || '').matchAll(/`([a-z]+)`/g)].map((m) => m[1]).filter((t) => t !== 'aromaTag' && t !== 'chili'));
if (!AROMA.size) err(`vocabulaire aromaTag introuvable dans ${STRUCTURE}`);

// --- Validation -----------------------------------------------------------------------------------
const sources = new Map();
for (const s of ev.sources) {
  if (sources.has(s.id)) err(`source dupliquée : ${s.id}`);
  for (const k of ['url', 'type', 'publisher', 'rights']) if (!s[k]) err(`source ${s.id} : champ ${k} manquant`);
  if (!ev.enums.sourceType.includes(s.type)) err(`source ${s.id} : type ${s.type} hors enum`);
  if (typeof s.sellsSeeds !== 'boolean') err(`source ${s.id} : sellsSeeds manquant`);
  sources.set(s.id, s);
}
const seen = new Set();
for (const o of ev.observations) {
  if (seen.has(o.id)) err(`observation dupliquée : ${o.id}`);
  seen.add(o.id);
  const s = sources.get(o.sourceId);
  if (!s) { err(`${o.id} : sourceId inconnu ${o.sourceId}`); continue; }
  if (!ev.enums.signal.includes(o.signal)) err(`${o.id} : signal ${o.signal} hors enum`);
  if (!ev.enums.polarity.includes(o.polarity)) err(`${o.id} : polarity ${o.polarity} hors enum`);
  if (o.verified !== true) err(`${o.id} : verified doit être true (source ouverte et lue)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o.reviewedOn || '')) err(`${o.id} : reviewedOn manquant`);
  if (!o.quote) err(`${o.id} : quote absente (une phrase suffit, même vague)`);
  if (o.quote && o.quote.length > 400) err(`${o.id} : quote > 400 caractères — couper avec …`);
  if (!o.cultivarId) err(`${o.id} : cultivarId manquant`);
  if (o.signal === 'V' && o.independent) err(`${o.id} : un signal V n'est jamais indépendant`);
  if (s.sellsSeeds && o.independent) err(`${o.id} : ${s.publisher} vend des graines, independent doit être false`);
  // Descripteurs : ceux du vocabulaire comptent ; les autres sont gardés dans freeDescriptors, jamais perdus, jamais comptés.
  const kept = []; const free = [...(o.freeDescriptors || [])];
  for (const d of o.descriptors || []) (AROMA.has(d) ? kept : free).push(d);
  o.descriptors = kept; if (free.length) o.freeDescriptors = free;
  if (!o.form) o.form = 'unspecified';
  if (!ev.enums.form.includes(o.form)) err(`${o.id} : form ${o.form} hors enum (${ev.enums.form.join(', ')})`);
  // Précision, dérivée : précise = descripteur du vocabulaire, ou signal O / S ; vague = jugement nu (« délicieux », « good flavor »).
  o.precision = (kept.length || o.signal === 'O' || o.signal === 'S') ? 'precise' : 'vague';
}

// --- Dérivation ------------------------------------------------------------------------------------
const byVariety = new Map();
for (const o of ev.observations) {
  if (!byVariety.has(o.cultivarId)) byVariety.set(o.cultivarId, []);
  byVariety.get(o.cultivarId).push(o);
}

function derive(cultivarId, obs) {
  const usable = obs.filter((o) => o.signal !== 'D');
  const positive = usable.filter((o) => o.polarity === '+');
  const indepPos = positive.filter((o) => o.independent);
  const indepNeg = usable.filter((o) => o.independent && o.polarity === '-');
  const publishers = (list) => new Set(list.map((o) => sources.get(o.sourceId).publisher));
  const nPos = publishers(indepPos).size;
  const nNeg = publishers(indepNeg).size;
  const hasStrong = positive.some((o) => o.signal === 'O' || o.signal === 'S');
  const precisePos = indepPos.filter((o) => o.precision === 'precise');
  const nPrecise = publishers(precisePos).size;
  const nCultivar = publishers(indepPos.filter((o) => (o.scope || 'cultivar') === 'cultivar')).size;   // les sources d'espèce ne font pas le +1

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
    if (nCultivar >= 3 && nPrecise >= 1) score += 1;        // le +1 demande trois éditeurs parlant de ce cultivar, dont un précis

    score -= nNeg;
    score = Math.max(1, Math.min(5, score));
    if (grade === 'C' || grade === 'D') score = Math.min(score, 3);   // une source unique ne fait jamais un 4
    if (grade !== 'A') score = Math.min(score, 4);                    // un 5 exige un signal officiel ou sensoriel
    if (!nPrecise) score = Math.min(score, 3);                        // que des avis vagues (« délicieux ») : jamais plus de 3
  }

  const descriptors = [...new Set(usable.flatMap((o) => o.descriptors || []))];
  const signals = [...new Set(positive.map((o) => o.signal))].sort((a, b) => 'OSPEGV'.indexOf(a) - 'OSPEGV'.indexOf(b));
  const whyParts = signals.map((s) => {
    const pubs = [...publishers(positive.filter((o) => o.signal === s))];
    return `${SIGNAL_NAME[s]} (${pubs.join(', ')})`;
  });

  let caveat = null;
  if (grade === 'E') caveat = usable.length ? `${usable.length} source(s) lue(s), aucune ne juge le goût (descriptif seulement) : non noté` : 'aucune source indépendante lue : non noté';
  else if (grade === 'D') caveat = 'seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine';
  else if (grade === 'C' && !positive.length) caveat = `un seul avis indépendant, négatif (${[...publishers(indepNeg)][0]})`;
  else if (grade === 'C') caveat = `une seule source indépendante (${[...publishers(indepPos)][0]}) ; pas de panel ni d'appellation`;
  else if (grade === 'B') caveat = `${nPos} sources indépendantes concordantes, pas de panel ni d'appellation`;
  else if (nPos === 1) caveat = `un seul éditeur indépendant (${[...publishers(indepPos)][0]}), même s'il est de premier rang`;
  if (indepNeg.length && positive.length) caveat = `${caveat ? caveat + ' ; ' : ''}avis négatif : ${[...publishers(indepNeg)].join(', ')}`;

  // Forme goûtée : si la majorité des avis positifs indépendants portent sur du séché ou du cuisiné,
  // la fiche le dit — un fruit cru peut décevoir.
  const formCount = {};
  for (const o of indepPos) formCount[o.form] = (formCount[o.form] || 0) + 1;
  const known = Object.entries(formCount).filter(([f]) => f !== 'unspecified');
  let reputedForm = null;
  if (known.length) {
    const [top, n] = known.sort((a, b) => b[1] - a[1])[0];
    if ((top === 'dried' || top === 'cooked') && n * 2 > indepPos.length) reputedForm = top;
  }
  // Formes cultivées : des avis qui divergent sur des formes différentes → « selon la forme », jamais une moyenne.
  const variants = [...new Set(usable.filter((o) => o.variant).map((o) => o.variant))];
  const withVariant = usable.filter((o) => o.variant);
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
    observations: usable.map((o) => o.id), missing, estimated: false,
  };
}

const results = [...byVariety.entries()].map(([id, obs]) => derive(id, obs));

// --- Filiation : fiche sans observation → score du proche parent, marqué « estimé » ----------------
for (const f of ev.lineageFallbacks || []) {
  if (byVariety.has(f.cultivarId)) continue;                 // la fiche a ses propres observations : le fallback s'efface
  const parent = results.find((r) => r.cultivarId === f.fromCultivarId);
  if (!parent) { err(`lineageFallback ${f.cultivarId} : parent ${f.fromCultivarId} sans observation`); continue; }
  const inherited = parent.score === null ? null : Math.min(parent.score, 4);   // un score hérité n'est jamais « exceptionnel »
  results.push({
    ...parent, cultivarId: f.cultivarId, estimated: true, estimatedFrom: f.fromCultivarId, score: inherited,
    label: inherited ? `Estimé — ${LABELS[inherited]}` : null,
    why: `estimé d'après ${f.fromCultivarId} : ${parent.why}`,
    caveat: `${parent.caveat ? parent.caveat + ' ; ' : ''}aucune source propre à cette fiche, score hérité de ${f.fromCultivarId}`,
    observations: [], missing: ['une observation propre à cette fiche'],
  });
}
results.sort((a, b) => a.cultivarId.localeCompare(b.cultivarId));

// --- Ancres -----------------------------------------------------------------------------------------
for (const a of ev.anchors || []) {
  const r = results.find((x) => x.cultivarId === a.cultivarId);
  if (!r) { err(`ancre ${a.cultivarId} : aucune observation`); continue; }
  if (r.score !== a.expectedScore) err(`ancre ${a.cultivarId} : attendu ${a.expectedScore}, dérivé ${r.score} (${r.grade}) — décision datée du propriétaire requise pour bouger`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} erreur(s) :\n- ` + errors.join('\n- '));
  process.exit(1);
}

// --- Sorties -----------------------------------------------------------------------------------------
const table = [
  '| Fiche | Grade | Score | Label | Éditeurs indép. (précis / vagues) | Forme | Descripteurs | Réserve | Il manque |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ...results.map((r) => `| ${r.cultivarId}${r.estimated ? ' *(estimé)*' : ''} | ${r.grade} | ${r.score ?? '—'} | ${r.label ?? 'non noté'} | ${r.independentPublishers} (${r.precisePublishers} / ${r.vaguePublishers})${r.negativePublishers ? ` (−${r.negativePublishers})` : ''} | ${r.reputedForm ?? '—'} | ${r.descriptors.join(', ') || '—'} | ${r.caveat ?? '—'} | ${r.missing.join(' ; ') || '—'} |`),
].join('\n');
console.log(table);
const dist = {};
for (const r of results.filter((x) => !x.estimated)) dist[r.score ?? 'non noté'] = (dist[r.score ?? 'non noté'] || 0) + 1;
console.log(`\n${results.filter((x) => !x.estimated).length} fiches (+ ${results.filter((x) => x.estimated).length} estimées par filiation) · ${ev.observations.length} observations · ${ev.sources.length} sources · distribution : ${Object.entries(dist).map(([k, v]) => `${k} → ${v}`).join(', ')}`);

if (CHECK) { console.log('✓ --check : données valides, ancres stables'); process.exit(0); }

await fs.writeFile(OUT, JSON.stringify({
  axis: ev.axis, generatedFrom: EVIDENCE, generatedOn: new Date().toISOString().slice(0, 10), generator: 'scripts/build-taste-scores.mjs',
  rule: 'scores.taste = ce fichier ; ne jamais éditer à la main',
  scores: results,
}, null, 2) + '\n');

try {
  const notes = await fs.readFile(NOTES, 'utf8');
  const start = '<!-- taste-scores:start -->'; const end = '<!-- taste-scores:end -->';
  if (notes.includes(start) && notes.includes(end)) {
    const block = `${start}\n\n_Généré par \`scripts/build-taste-scores.mjs\` le ${new Date().toISOString().slice(0, 10)} — ne pas éditer._\n\n${table}\n\n${end}`;
    const next = notes.slice(0, notes.indexOf(start)) + block + notes.slice(notes.indexOf(end) + end.length);
    await fs.writeFile(NOTES, next);
  }
} catch { /* notes absentes : on ne crée rien */ }
console.log(`✓ ${OUT} écrit`);
