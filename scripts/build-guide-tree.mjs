#!/usr/bin/env node
// Construit (ou complète) dans <cible> l'arborescence complète du plan du guide et écrit un readme.md
// dans chaque dossier :
//   <cible>/<NN-domaine>/readme.md                 liste des pages du domaine
//   <cible>/<NN-domaine>/<page>/readme.md          titre, niveau, portée, résumé attendu, fiches brouillon présentes
//   <cible>/collections/<collection>/readme.md     requête de la collection
//   <cible>/varietes/<variété>/readme.md           fiches brouillon de la variété
// Les dossiers de pages sont créés même vides. Les résumés viennent de docs/content/guide-plan-pages.json ;
// les fiches brouillon sont les copies JSON déposées par sort-draft-cards.mjs.
//
// Usage : node scripts/build-guide-tree.mjs "<cible>"

import { promises as fs } from 'node:fs';
import path from 'node:path';

const dst = process.argv[2];
if (!dst) { console.error('Usage : node scripts/build-guide-tree.mjs "<cible>"'); process.exit(1); }

const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/₃/g, '3').replace(/₂/g, '2')
  .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
const LEVELS = { 1: "niveau 1 (débutant, l'enfant)", 2: 'niveau 2 (confirmé)', 3: 'niveau 3 (expert)' };
const SCOPES = { '★': 'portée universelle (toute plante, bloc « pour le piment »)', '🌶': 'portée piment' };

// --- Plan --------------------------------------------------------------------------------------
const plan = await fs.readFile('docs/content/guide-plan.md', 'utf8');
const domains = []; const pages = []; const collections = [];
let dom = null; let inCollections = false;
for (const l of plan.split('\n')) {
  const h = l.match(/^### 2\.(\d+) (.+)$/);
  if (h) { dom = { n: h[1], title: h[2], slug: `${h[1].padStart(2, '0')}-${slugify(h[2])}`, pages: [] }; domains.push(dom); continue; }
  if (l.startsWith('## ')) { dom = null; inCollections = l.startsWith('## 4.'); continue; }
  const m = dom && l.match(/^- (.+?) · ([123]) · (★|🌶)(.*)$/);
  if (m) {
    const title = m[1].replace(/[◆◇◈✎⌂♨✂⚒✿☘⚑]/g, '').replace(/\s+/g, ' ').trim();
    const page = { slug: slugify(title), title, level: +m[2], scope: m[3], note: m[4].replace(/^\s*—\s*/, '').replace(/\*/g, '').trim() };
    dom.pages.push(page); pages.push(page);
  }
  const c = inCollections && l.match(/^\| (.+?) \| (.+?) \|$/);
  if (c && c[1] !== 'Collection' && !c[1].startsWith('---')) collections.push({ title: c[1].replace(/[◆◇◈⌂♨✂⚒✿☘⚑*]/g, '').trim(), query: c[2].trim() });
}

// Résumés attendus (docs/content/guide-plan-pages.json : [{domain, slug, summary}]).
const summaries = new Map();
try {
  for (const p of JSON.parse(await fs.readFile('docs/content/guide-plan-pages.json', 'utf8'))) summaries.set(`${p.domain}/${p.slug}`, p.summary);
} catch { console.warn('guide-plan-pages.json absent : readmes sans résumé'); }

// --- Fiches brouillon présentes dans un dossier ----------------------------------------------------
async function cardsIn(dir) {
  let entries; try { entries = await fs.readdir(dir); } catch { return []; }
  const out = [];
  for (const f of entries.filter((f) => f.endsWith('.json')).sort()) {
    try { out.push(JSON.parse(await fs.readFile(path.join(dir, f), 'utf8'))); } catch { /* ignore */ }
  }
  return out;
}
function cardLines(cards, empty = '*Aucune fiche brouillon pour cette page.*') {
  if (!cards.length) return [empty];
  const lines = [`## Fiches brouillon (${cards.length})`, ''];
  for (const c of cards) {
    lines.push(`- **${c.title || '(sans titre)'}** — \`${c.source_file}\` · ${c.format} · densité ${c.text_density?.verdict ?? '?'}`);
    if (c.summary) lines.push(`  ${c.summary}`);
    if (c.key_messages?.length) lines.push(`  Messages : ${c.key_messages.join(' · ')}`);
  }
  return lines;
}
async function writeReadme(dir, lines) {
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'readme.md'), lines.join('\n') + '\n');
}
async function exists(p) { try { await fs.access(p); return true; } catch { return false; } }
async function subdirs(dir) {
  try { return (await fs.readdir(dir, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name).sort(); } catch { return []; }
}

// --- Reclassement : un dossier de fiches nommé comme une page d'un autre domaine y est déplacé ---------
// (sort-draft-cards.mjs range par famille de la fiche ; le plan met par ex. « Carence en azote » en
// diagnostic alors que la fiche est de famille nutrition.)
const pageDir = new Map();
for (const d of domains) for (const p of d.pages) pageDir.set(p.slug, path.join(dst, d.slug, p.slug));
const ALIASES = { 'plagron-cocos-a-b': 'fiches-produit-et-dosages-plagron-cocos-a-b' };
let moved = 0;
for (const d of domains) {
  const ddir = path.join(dst, d.slug);
  const own = new Set(d.pages.map((p) => p.slug));
  for (const name of await subdirs(ddir)) {
    if (own.has(name) || name === '_sans-page') continue;
    const target = pageDir.get(ALIASES[name] ?? name);
    if (!target) continue;
    const from = path.join(ddir, name);
    await fs.mkdir(target, { recursive: true });
    for (const f of await fs.readdir(from)) if (f !== 'readme.md') { await fs.rename(path.join(from, f), path.join(target, f)); moved++; }
    await fs.rm(from, { recursive: true, force: true });
  }
}
if (moved) console.log(`${moved} fichiers reclassés vers la page du plan correspondante.`);

// --- Domaines et pages ------------------------------------------------------------------------------
let created = 0; let readmes = 0;
for (const d of domains) {
  const ddir = path.join(dst, d.slug);
  for (const p of d.pages) {
    const pdir = path.join(ddir, p.slug);
    if (!(await exists(pdir))) created++;
    const cards = await cardsIn(pdir);
    const lines = [`# ${p.title}`, '', `Domaine ${d.n} — ${d.title} · ${LEVELS[p.level]} · ${SCOPES[p.scope]}`];
    if (p.note) lines.push('', `*${p.note}*`);
    lines.push('', summaries.get(`${d.slug}/${p.slug}`) ?? '*(résumé à écrire)*', '', ...cardLines(cards));
    await writeReadme(pdir, lines); readmes++;
  }
  // Sous-dossiers hors plan (pages devinées par les descriptions, _sans-page) : readme aussi.
  const known = new Set(d.pages.map((p) => p.slug));
  const extra = [];
  for (const name of await subdirs(ddir)) {
    if (known.has(name)) continue;
    const edir = path.join(ddir, name);
    const cards = await cardsIn(edir);
    const head = name === '_sans-page'
      ? ['# Fiches sans page du plan', '', `Fiches de la famille « ${d.title} » dont la description n'a pas pu être rattachée à une page du plan. À reclasser à la main, ou signe qu'il manque une page.`]
      : [`# ${name}`, '', `Page devinée par la description des fiches, mais absente du plan sous ce titre (domaine ${d.n} — ${d.title}). À rattacher à la bonne page ou à ajouter au plan.`];
    await writeReadme(edir, [...head, '', ...cardLines(cards)]); readmes++;
    extra.push({ name, n: cards.length });
  }
  const lines = [`# ${d.n}. ${d.title}`, '', `${d.pages.length} pages du plan (docs/content/guide-plan.md §2.${d.n}). Un dossier par page ; chaque readme dit ce que la page doit contenir et liste les fiches brouillon présentes.`, '', '| Page | Niveau | Portée | Fiches |', '| --- | --- | --- | --- |'];
  for (const p of d.pages) {
    const n = (await cardsIn(path.join(ddir, p.slug))).length;
    lines.push(`| [${p.title}](${p.slug}/readme.md) | ${p.level} | ${p.scope} | ${n || ''} |`);
  }
  if (extra.length) { lines.push('', '## Dossiers hors plan', ''); for (const x of extra) lines.push(`- [${x.name}](${x.name}/readme.md) — ${x.n} fiche(s)`); }
  await writeReadme(ddir, lines); readmes++;
}

// --- Collections ------------------------------------------------------------------------------------
const cdir = path.join(dst, 'collections');
const clines = ['# Collections', '', 'Vues calculées sur les fiches variétés (docs/content/guide-plan.md §4) : jamais une liste écrite à la main. Un dossier par collection ; les fiches brouillon « classement / sélection » restent à la racine, elles illustrent le format, pas une collection précise.', '', '| Collection | Requête |', '| --- | --- |'];
for (const c of collections) {
  const s = slugify(c.title).slice(0, 80) || 'collection';
  clines.push(`| [${c.title}](${s}/readme.md) | ${c.query} |`);
  const sub = path.join(cdir, s);
  if (!(await exists(sub))) created++;
  await writeReadme(sub, [`# ${c.title}`, '', `Collection calculée. Requête : ${c.query}`, '', "Contenu attendu : un titre, une intro d'une à trois lignes, puis les fiches variétés triées ; aucune liste manuelle.", '', ...cardLines(await cardsIn(sub), '*Aucune fiche brouillon rattachée.*')]); readmes++;
}
clines.push('', ...cardLines(await cardsIn(cdir)));
await writeReadme(cdir, clines); readmes++;

// --- Variétés ---------------------------------------------------------------------------------------
const vdir = path.join(dst, 'varietes');
const vlines = ['# Variétés', '', "Fiches brouillon par variété. La structure cible d'une fiche variété est décrite dans docs/content/variety-card-structure.md (v2 : identité, scores, traits universels, goût, culture, lignée…). Ces brouillons ne servent qu'à repérer les informations disponibles et la densité visée.", '', '| Variété | Fiches |', '| --- | --- |'];
for (const name of await subdirs(vdir)) {
  const sub = path.join(vdir, name);
  const cards = await cardsIn(sub);
  vlines.push(`| [${name}](${name}/readme.md) | ${cards.length} |`);
  await writeReadme(sub, [`# ${name}`, '', `${cards.length} fiche(s) brouillon. Contenu attendu de la fiche variété finale : voir docs/content/variety-card-structure.md.`, '', ...cardLines(cards)]); readmes++;
}
await writeReadme(vdir, vlines); readmes++;

// --- À classer et racine ------------------------------------------------------------------------------
const adir = path.join(dst, '_a-classer');
if (await exists(adir)) {
  const alines = ['# À classer', '', 'Couvertures, planches et fiches dont la famille est « autre ». À rattacher à une page, à une variété, ou à ignorer.', ''];
  for (const name of await subdirs(adir)) {
    const sub = path.join(adir, name);
    await writeReadme(sub, [`# ${name}`, '', ...cardLines(await cardsIn(sub))]); readmes++;
    alines.push(`- [${name}](${name}/readme.md)`);
  }
  alines.push('', ...cardLines(await cardsIn(adir), ''));
  await writeReadme(adir, alines); readmes++;
}

await writeReadme(dst, ['# Arborescence du guide', '', `Reproduction du plan docs/content/guide-plan.md (${pages.length} pages en ${domains.length} domaines, ${collections.length} collections) avec, dans chaque dossier, un readme.md qui dit ce que la page doit contenir et liste les fiches brouillon présentes. Généré par scripts/build-guide-tree.mjs ; les fiches ont été rangées par scripts/sort-draft-cards.mjs.`, '', ...domains.map((d) => `- [${d.n}. ${d.title}](${d.slug}/readme.md) — ${d.pages.length} pages`), '- [Collections](collections/readme.md)', '- [Variétés](varietes/readme.md)', '- [À classer](_a-classer/readme.md)']); readmes++;
console.log(`${pages.length} pages, ${collections.length} collections ; ${created} dossiers créés, ${readmes} readme.md écrits dans ${dst}.`);
