// Moteur commun des axes de preuves (goût, précocité, taille, petit pot, productivité, facilité…).
// Un axe = un fichier <axe>-evidence.json (sources, observations, règles, ancres, filiations) et une
// règle de score propre. Le moteur fait tout le reste : lecture, validation des champs communs,
// regroupement par fiche, dérivation, filiation, ancres, tableau généré, fichiers de sortie.
//
//   runAxis({
//     evidencePath | evidence, outPath, notesPath, generator,   chemins (ou objet déjà assemblé) et nom du script appelant
//     prepare(o, source, ev, err),                        normalise / valide une observation (champs propres à l'axe)
//     derive(cultivarId, obs, ctx),                       la règle : { grade, score, label, why, caveat, missing, ... }
//     inherit(parent, fallback),                          ce qu'une fiche sans observation hérite d'un parent (facultatif)
//     table: { header, row(result) },                     colonnes du tableau généré
//     distributionOf(result) → clé,                       pour le résumé (facultatif : score)
//   })
//
// Règles communes, identiques pour tous les axes :
//   - une observation sans url, citation, verified: true, reviewedOn ou source connue est refusée ;
//     l'imprécision, elle, n'est jamais refusée (c'est la règle de l'axe qui la classe) ;
//   - un signal V (vendeur) n'est jamais indépendant ; un éditeur qui vend la graine non plus ;
//   - les fiches sans observation listées dans lineageFallbacks héritent d'un parent, marquées estimated ;
//   - une ancre (anchors) qui bouge fait échouer le build : décision datée du propriétaire requise ;
//   - les cultivarId sont canonicalisés d'après docs/content/variety-ids.json (alias → slug du dossier) ;
//   - --check valide et compare sans rien écrire.

import { promises as fs } from 'node:fs';

export const today = () => new Date().toISOString().slice(0, 10);

export async function runAxis(cfg) {
  const CHECK = process.argv.includes('--check');
  const ev = cfg.evidence || JSON.parse(await fs.readFile(cfg.evidencePath, 'utf8'));   // evidence : objet déjà assemblé (axe qui lit plusieurs fichiers)
  const errors = [];
  const err = (m) => errors.push(m);

  // --- identifiants : canonicalisés d'après docs/content/variety-ids.json (alias → id du dossier) ------
  const canon = await loadCanon();
  for (const o of ev.observations || []) if (o.cultivarId) o.cultivarId = canon(o.cultivarId);
  for (const a of ev.anchors || []) a.cultivarId = canon(a.cultivarId);
  for (const f of ev.lineageFallbacks || []) { f.cultivarId = canon(f.cultivarId); f.fromCultivarId = canon(f.fromCultivarId); }

  // --- sources -----------------------------------------------------------------------------------
  const sources = new Map();
  for (const s of ev.sources || []) {
    if (sources.has(s.id)) err(`source dupliquée : ${s.id}`);
    for (const k of ['url', 'type', 'publisher', 'rights']) if (!s[k]) err(`source ${s.id} : champ ${k} manquant`);
    if (ev.enums?.sourceType && !ev.enums.sourceType.includes(s.type)) err(`source ${s.id} : type ${s.type} hors enum`);
    if (typeof s.sellsSeeds !== 'boolean') err(`source ${s.id} : sellsSeeds manquant`);
    sources.set(s.id, s);
  }

  // --- observations : champs communs ---------------------------------------------------------------
  const seen = new Set();
  for (const o of ev.observations || []) {
    if (seen.has(o.id)) err(`observation dupliquée : ${o.id}`);
    seen.add(o.id);
    const s = sources.get(o.sourceId);
    if (!s) { err(`${o.id} : sourceId inconnu ${o.sourceId}`); continue; }
    if (ev.enums?.signal && !ev.enums.signal.includes(o.signal)) err(`${o.id} : signal ${o.signal} hors enum`);
    if (o.verified !== true) err(`${o.id} : verified doit être true (source ouverte et lue)`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.reviewedOn || '')) err(`${o.id} : reviewedOn manquant`);
    if (!o.quote) err(`${o.id} : quote absente (une phrase suffit, même vague)`);
    if (o.quote && o.quote.length > 400) err(`${o.id} : quote > 400 caractères — couper avec …`);
    if (!o.cultivarId) err(`${o.id} : cultivarId manquant`);
    if (o.signal === 'V' && o.independent) err(`${o.id} : un signal V n'est jamais indépendant`);
    if (s.sellsSeeds && o.independent) err(`${o.id} : ${s.publisher} vend des graines, independent doit être false`);
    if (o.scope && ev.enums?.scope && !ev.enums.scope.includes(o.scope)) err(`${o.id} : scope ${o.scope} hors enum`);
    cfg.prepare?.(o, s, ev, err);
  }

  // --- regroupement et dérivation ----------------------------------------------------------------
  const byVariety = new Map();
  for (const o of ev.observations || []) {
    if (!byVariety.has(o.cultivarId)) byVariety.set(o.cultivarId, []);
    byVariety.get(o.cultivarId).push(o);
  }
  const ctx = {
    ev, sources, err,
    publishers: (list) => new Set(list.map((o) => sources.get(o.sourceId).publisher)),
    isCultivarScoped: (o) => (o.scope || 'cultivar') === 'cultivar',
  };
  const results = [...byVariety.entries()].map(([id, obs]) => ({ estimated: false, ...cfg.derive(id, obs, ctx) }));

  // --- filiation ------------------------------------------------------------------------------------
  for (const f of ev.lineageFallbacks || []) {
    if (byVariety.has(f.cultivarId)) continue;
    const parent = results.find((r) => r.cultivarId === f.fromCultivarId);
    if (!parent) { err(`lineageFallback ${f.cultivarId} : parent ${f.fromCultivarId} sans observation`); continue; }
    const inherited = cfg.inherit ? cfg.inherit(parent, f) : {};
    results.push({
      ...parent, ...inherited, cultivarId: f.cultivarId, estimated: true, estimatedFrom: f.fromCultivarId,
      observations: [], missing: ['une observation propre à cette fiche'],
    });
  }
  results.sort((a, b) => a.cultivarId.localeCompare(b.cultivarId));

  // --- ancres -----------------------------------------------------------------------------------------
  for (const a of ev.anchors || []) {
    const r = results.find((x) => x.cultivarId === a.cultivarId);
    if (!r) { err(`ancre ${a.cultivarId} : aucune observation`); continue; }
    if (r.score !== a.expectedScore) err(`ancre ${a.cultivarId} : attendu ${a.expectedScore}, dérivé ${r.score} (${r.grade}) — décision datée du propriétaire requise pour bouger`);
  }
  if (errors.length) {
    console.error(`✗ ${errors.length} erreur(s) :\n- ` + errors.join('\n- '));
    process.exit(1);
  }

  // --- sorties -----------------------------------------------------------------------------------------
  const table = [cfg.table.header, cfg.table.header.replace(/[^|]+/g, ' --- '), ...results.map(cfg.table.row)].join('\n');
  console.log(table);
  const real = results.filter((x) => !x.estimated);
  const dist = {};
  const keyOf = cfg.distributionOf || ((r) => r.score ?? 'non noté');
  for (const r of real) dist[keyOf(r)] = (dist[keyOf(r)] || 0) + 1;
  console.log(`\n${real.length} fiches (+ ${results.length - real.length} estimées par filiation) · ${(ev.observations || []).length} observations · ${(ev.sources || []).length} sources · distribution : ${Object.entries(dist).map(([k, v]) => `${k} → ${v}`).join(', ')}`);
  if (CHECK) { console.log('✓ --check : données valides, ancres stables'); return results; }

  await fs.writeFile(cfg.outPath, JSON.stringify({
    axis: ev.axis, generatedFrom: cfg.evidencePath, generatedOn: today(), generator: cfg.generator,
    rule: `${cfg.scoreField || 'score'} = ce fichier ; ne jamais éditer à la main`,
    scores: results,
  }, null, 2) + '\n');
  try {
    const notes = await fs.readFile(cfg.notesPath, 'utf8');
    const start = `<!-- ${cfg.blockName}:start -->`; const end = `<!-- ${cfg.blockName}:end -->`;
    if (notes.includes(start) && notes.includes(end)) {
      const block = `${start}\n\n_Généré par \`${cfg.generator}\` le ${today()} — ne pas éditer._\n\n${table}\n\n${end}`;
      await fs.writeFile(cfg.notesPath, notes.slice(0, notes.indexOf(start)) + block + notes.slice(notes.indexOf(end) + end.length));
    }
  } catch { /* notes absentes */ }
  console.log(`✓ ${cfg.outPath} écrit`);
  return results;
}

export async function loadCanon() {
  try {
    const reg = JSON.parse(await fs.readFile('docs/content/variety-ids.json', 'utf8'));
    const map = new Map();
    for (const [id, e] of Object.entries(reg.ids)) { map.set(id, id); for (const a of e.aliases || []) map.set(a, id); }
    return (id) => map.get(id) || id;
  } catch { return (id) => id; }
}

export const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
