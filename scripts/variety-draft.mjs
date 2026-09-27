#!/usr/bin/env node
// Usage : node scripts/variety-draft.mjs <slug>            → brouillon JSON sur la sortie standard
//         node scripts/variety-draft.mjs <slug> --out       → écrit packages/content/varieties/<slug>.json
//                                                             (refuse d'écraser une fiche existante)
//
// L'usine à fiches (docs/content/variety-factory-notes.md, docs/superpowers/plans/2026-09-27-variety-factory.md).
// Ce script ne fait que la partie MÉCANIQUE d'une fiche, celle qu'un rédacteur recopie mal à la main :
//   - les six notes d'axe, recopiées au caractère près de packages/content/refs/scores/*.json ;
//   - market.suppliers depuis docs/content/seed-catalogues-lineages.json : une entrée par semencier,
//     rôle = type du référentiel, URL de la forme de base, seen = date du relevé, rang de meilleures
//     ventes lu dans docs/content/seed-bestsellers.json ; semenciers hors référentiel ÉCARTÉS et listés ;
//   - les chiffres de SHU annoncés par chaque vendeur (vendorRanges), leur union et la note de force
//     qui en découle (table heatScale de packages/content/crops/chili.json, borne basse) ;
//   - les formes candidates, l'espèce annoncée par vendeur, les noms rencontrés (alias candidats).
// Tout le reste (plante, fruit, goût, traits, textes, sources) reste à écrire depuis le sources.md.
// Les clés « _a-relire » sont des notes pour le rédacteur : elles font échouer le chargement tant
// qu'elles restent dans la fiche, c'est voulu. Le niveau (market.tier) est une valeur provisoire :
// pnpm validate:content donne la bonne.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const slug = process.argv[2];
if (!slug) { console.error('usage : node scripts/variety-draft.mjs <slug> [--out]'); process.exit(2); }
const j = (p) => JSON.parse(readFileSync(p, 'utf8'));
const ids = j('docs/content/variety-ids.json').ids;
const idEntry = ids[slug];
if (!idEntry) { console.error(`${slug} : absent de docs/content/variety-ids.json — l'id d'une fiche est le slug d'un dossier sources/guide/varietes/<slug>/`); process.exit(1); }

const linFile = j('docs/content/seed-catalogues-lineages.json');
const seen = linFile.updated;
const lineages = linFile.lineages.filter((l) => l.id === slug);
const refs = j('packages/content/refs/suppliers.json').suppliers;
const refById = new Map(refs.map((s) => [s.id, s]));
const bestsellers = j('docs/content/seed-bestsellers.json').suppliers.filter((s) => s.sort);
const crop = j('packages/content/crops/chili.json');

const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  .replace(/[‘’'`´]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// — Nom affiché : le nom de variety-ids.json, débarrassé d'un titre de dossier (« (… , 2005) »). —
const rawName = idEntry.name;
const name = rawName.replace(/\s*\([^)]*[*,][^)]*\)\s*$/, '').split(' · ')[0].trim();

// — Semenciers —
const items = lineages.flatMap((l) => l.items.map((it) => ({ ...it, lineageKey: l.key })));
const keys = new Set(lineages.map((l) => norm(l.key)));
const bySupplier = new Map();
for (const it of items) bySupplier.set(it.supplier, [...(bySupplier.get(it.supplier) ?? []), it]);
const suppliers = []; const excluded = [];
for (const [sid, its] of bySupplier) {
  const ref = refById.get(sid);
  if (!ref) { excluded.push(`${sid} : absent de refs/suppliers.json (${its[0].url}) — écarté (REDACTION § 3.7, piège 1)`); continue; }
  if (ref.type !== 'producer' && ref.type !== 'reseller') { excluded.push(`${sid} : type ${ref.type}, jamais un fournisseur — écarté`); continue; }
  const base = its.find((i) => i.form === null && keys.has(norm(i.lineageKey)) && norm(i.lineageKey) === norm(name))
    ?? its.find((i) => i.form === null) ?? its[0];
  const entry = { id: sid, role: ref.type, url: base.url, seen };
  const list = bestsellers.find((b) => b.id === sid);
  if (list && ref.type === 'producer') {
    const rank = list.products.findIndex((p) => keys.has(norm(p)) || norm(p) === norm(name));
    if (rank >= 0) entry.bestsellerRank = rank + 1;
  }
  suppliers.push(entry);
}

// — Force : chiffres vendeurs par semencier, forme de base seulement —
const parseShu = (t) => {
  if (!t) return undefined;
  const cleaned = t.replace(/(\d)[ .,  ](?=\d{3}\b)/g, '$1').replace(/(\d)[ .,  ](?=\d{3}\b)/g, '$1');
  const nums = (cleaned.match(/\d+/g) ?? []).map(Number).filter((n) => n >= 100);
  if (!nums.length) return undefined;
  return [Math.min(...nums), Math.max(...nums)];
};
const vendorRanges = []; const formShu = [];
for (const it of items) {
  const r = parseShu(it.shuText);
  if (!r || !refById.has(it.supplier)) continue;
  if (it.form === null) { if (!vendorRanges.some((v) => v.supplierId === it.supplier)) vendorRanges.push({ supplierId: it.supplier, range: r }); }
  else formShu.push(`${it.name} (${it.supplier}) : ${it.shuText}`);
}
const fmt = (n) => n.toLocaleString('fr-FR').replace(/ /g, ' ');
const nameOf = (sid) => refById.get(sid)?.name ?? sid;
let chiliShu; let heat;
if (vendorRanges.length) {
  const lo = Math.min(...vendorRanges.map((v) => v.range[0])); const hi = Math.max(...vendorRanges.map((v) => v.range[1]));
  chiliShu = { range: [lo, hi], basis: 'vendor', vendorRanges };
  const step = [...crop.heatScale].sort((a, b) => a.minShu - b.minShu).filter((s) => lo >= s.minShu).pop();
  heat = {
    score: step.score, label: { fr: step.label.fr },
    why: { fr: `${fmt(lo)} – ${fmt(hi)} SHU annoncés (${vendorRanges.map((v) => nameOf(v.supplierId)).join(', ')})` },
    grade: 'D',
    caveat: { fr: vendorRanges.length > 1 ? 'chiffres de vendeurs, jamais mesurés ; ils divergent d\'un vendeur à l\'autre' : 'chiffre d\'un seul vendeur, jamais mesuré' },
    estimated: false,
  };
}

// — Notes d'axe : six clés recopiées, rien d'autre —
const AXES = { taste: 'taste', earliness: 'earliness', ease: 'ease', productivity: 'productivity', smallContainer: 'small-container', pruning: 'pruning' };
const scores = {};
for (const [key, file] of Object.entries(AXES)) {
  const row = j(`packages/content/refs/scores/${file}.json`).scores.find((r) => r.cultivarId === slug);
  if (!row || row.score === null || row.label === null) continue;
  scores[key] = { score: row.score, label: { fr: row.label }, why: { fr: row.why }, grade: row.grade, caveat: row.caveat === null ? null : { fr: row.caveat }, estimated: row.estimated };
}
if (heat) scores.heat = heat;

// — Formes, espèces, noms —
const COLORS = { red: 'red', rouge: 'red', rojo: 'red', orange: 'orange', yellow: 'yellow', jaune: 'yellow', amarillo: 'yellow', lemon: 'yellow', mustard: 'yellow', green: 'green', vert: 'green', purple: 'purple', violet: 'purple', chocolate: 'chocolate', chocolat: 'chocolate', brown: 'chocolate', white: 'white', blanc: 'white', cream: 'white', peach: 'peach', black: 'black', noir: 'black' };
const forms = new Map();
for (const it of items) {
  if (it.form === null || !refById.has(it.supplier)) continue;
  const k = norm(it.form);
  const color = k.split(' ').map((w) => COLORS[w]).find(Boolean);
  const f = forms.get(k) ?? { form: it.form, color, suppliers: new Set(), names: new Set() };
  f.suppliers.add(it.supplier); f.names.add(it.name); forms.set(k, f);
}
const species = {};
for (const it of items) if (it.species) species[it.species] = (species[it.species] ?? 0) + 1;
const names = [...new Set(items.map((i) => i.name))];

const draft = {
  '_a-relire': {
    regle: 'Supprime toutes les clés « _a-relire » avant de valider. Rien ici n\'est une valeur de fiche.',
    nomDuReferentiel: rawName,
    especesAnnonceesParVendeur: species,
    nomsRencontres: names,
    aliasDuReferentiel: idEntry.aliases,
    formesCandidates: [...forms.values()].map((f) => ({ form: f.form, color: f.color ?? null, suppliers: [...f.suppliers], names: [...f.names] })),
    shuDesFormes: formShu,
    semenciersEcartes: excluded,
    lignees: lineages.map((l) => `${l.key} (known: ${l.known}, priorité ${l.priority})`),
  },
  id: slug,
  crop: 'chili',
  kind: 'variety',
  access: 'free',
  name: { fr: name },
  highlights: [{ icon: '<picto>', text: { fr: '<particularité sourcée>' } }],
  aliases: [],
  related: [],
  scores,
  market: { stability: 'unknown', proprietary: false, suppliers, tier: 'specialty' },
  chili: { species: Object.entries(species).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '<espèce>', ...(chiliShu ? { scovilleShu: chiliShu } : {}), bellPepper: false },
};
const text = `${JSON.stringify(draft, null, 2)}\n`;
if (process.argv.includes('--out')) {
  const path = `packages/content/varieties/${slug}.json`;
  if (existsSync(path)) { console.error(`${path} existe déjà : on n'écrase jamais une fiche`); process.exit(1); }
  writeFileSync(path, text);
  console.error(`écrit ${path}`);
} else process.stdout.write(text);
