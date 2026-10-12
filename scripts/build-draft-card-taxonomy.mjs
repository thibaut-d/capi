#!/usr/bin/env node
// Construit les quatre listes de tri relisibles du lot de fiches brouillon 2026-10-10.
// Usage : node scripts/build-draft-card-taxonomy.mjs [--check]

import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const cardsDir = path.join(root, 'docs/content/draft-cards');
const guideDir = path.join(root, 'sources/guide');
const output = path.join(root, 'docs/content/draft-card-taxonomy.md');
const check = process.argv.includes('--check');

const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });
const compare = (a, b) => collator.compare(a, b);
const escapeCell = (value) => String(value ?? '—').replaceAll('|', '/').replaceAll('\n', ' ');
const relativeLink = (absolute) => path.relative(path.dirname(output), absolute).replaceAll('\\', '/');

async function isDirectory(candidate) {
  try { return (await fs.stat(candidate)).isDirectory(); }
  catch { return false; }
}

function mostCommon(values) {
  const counts = new Map();
  for (const value of values.filter(Boolean)) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || compare(a[0], b[0]))[0]?.[0] ?? '—';
}

function summarizeCards(cards) {
  const editorial = { utile: 0, 'évidente': 0, 'hors sujet': 0 };
  for (const card of cards) editorial[card.sorting.editorial_value] += 1;
  return {
    count: cards.length,
    useful: editorial.utile,
    obvious: editorial['évidente'],
    offTopic: editorial['hors sujet'],
    label: mostCommon(cards.map((card) => card.subtitle || card.plan_page_guess || card.title)),
    variants: new Set(cards.map((card) => card.sorting.variant_group)).size,
  };
}

const filenames = (await fs.readdir(cardsDir)).filter((name) => name.endsWith('.json')).sort(compare);
const cards = [];
const problems = [];
const hashes = new Set();
for (const filename of filenames) {
  const card = JSON.parse(await fs.readFile(path.join(cardsDir, filename), 'utf8'));
  if (!card.sorting) continue; // Les 727 fiches du corpus 2026-09-18 ont déjà été rangées.
  if (card.sorting.visual_reviewed !== true) problems.push(`${filename}: revue visuelle absente`);
  if (hashes.has(card.source_sha256)) problems.push(`${filename}: empreinte répétée ${card.source_sha256}`);
  hashes.add(card.source_sha256);
  cards.push({ ...card, filename });
}

const byTarget = new Map();
for (const card of cards) {
  const target = card.sorting.primary_target;
  const key = `${target.domain}/${target.subject}`;
  const group = byTarget.get(key) ?? { domain: target.domain, subject: target.subject, cards: [], kinds: new Set() };
  group.cards.push(card);
  group.kinds.add(target.kind);
  byTarget.set(key, group);
}

for (const group of byTarget.values()) {
  group.path = path.join(guideDir, group.domain, group.subject);
  group.exists = await isDirectory(group.path);
  Object.assign(group, summarizeCards(group.cards));
}

const groups = [...byTarget.values()].sort((a, b) => compare(a.domain, b.domain) || compare(a.subject, b.subject));
const existing = groups.filter((group) => group.exists || group.kinds.has('existing-page'));
const newFolders = groups.filter((group) => group.kinds.has('new-subject') && !group.exists && group.useful > 0);
const obviousOnly = groups.filter((group) => group.kinds.has('new-subject') && !group.exists && group.useful === 0 && group.obvious > 0);
const missingVarieties = groups.filter((group) => group.kinds.has('variety') && !group.exists);
const unclassified = groups.filter((group) => group.kinds.has('unclassified'));
const offTopic = groups.filter((group) => group.offTopic > 0);
const kindConflicts = groups.filter((group) => group.kinds.size > 1);

// Une même famille visuelle appliquée à plusieurs sujets est un candidat de regroupement, pas une
// décision de fusion. L'audit sémantique de l'étape suivante confirmera ou séparera ces groupes.
const mergeGroups = new Map();
for (const card of cards) {
  const variant = card.sorting.variant_group;
  const item = mergeGroups.get(variant) ?? { id: variant, cards: [], subjects: new Set(), explicitTargets: new Set(), reasons: new Set() };
  item.cards.push(card);
  item.subjects.add(card.sorting.canonical_subject);
  const explicit = card.sorting.merge_candidate;
  if (explicit) {
    item.explicitTargets.add(explicit.subject);
    item.reasons.add(explicit.reason);
  }
  mergeGroups.set(variant, item);
}
const merges = [...mergeGroups.values()]
  .filter((item) => item.subjects.size > 1 || item.explicitTargets.size > 0)
  .sort((a, b) => compare(a.id, b.id));

const catalogues = new Map();
for (const card of cards) {
  const target = card.sorting.primary_target;
  const explicit = card.sorting.thematic_catalogue;
  const catalogue = explicit ?? (target.kind === 'computed-collection'
    ? { id: target.subject, label: card.subtitle || card.plan_page_guess || target.subject }
    : null);
  if (!catalogue) continue;
  const item = catalogues.get(catalogue.id) ?? { id: catalogue.id, labels: [], cards: [], subjects: new Set(), explicit: 0 };
  item.labels.push(catalogue.label);
  item.cards.push(card);
  item.subjects.add(card.sorting.canonical_subject);
  if (explicit) item.explicit += 1;
  catalogues.set(catalogue.id, item);
}
const catalogueList = [...catalogues.values()].sort((a, b) => compare(a.id, b.id));

if (obviousOnly.some((group) => newFolders.includes(group))) problems.push('une proposition de nouveau dossier ne contient que des fiches évidentes');
if (cards.length !== hashes.size) problems.push(`${cards.length} fiches mais ${hashes.size} empreintes uniques`);
if (problems.length) {
  for (const problem of problems) console.error(`erreur : ${problem}`);
  process.exit(1);
}

const lines = [
  '# Taxonomie des fiches brouillon du lot 2026-10-10',
  '',
  'Inventaire généré par `node scripts/build-draft-card-taxonomy.mjs`. Il prépare le rangement : il ne modifie ni le plan du guide ni les pages publiées.',
  '',
  `- **${cards.length.toLocaleString('fr-FR')} fiches** relues, toutes avec une empreinte unique.`,
  `- **${groups.length.toLocaleString('fr-FR')} sujets cibles** dans ${new Set(groups.map((group) => group.domain)).size} domaines.`,
  `- **${existing.length.toLocaleString('fr-FR')} sujets existants ou annoncés comme tels** ; ${existing.filter((group) => group.exists).length} ont déjà un dossier au même identifiant.`,
  `- **${newFolders.length.toLocaleString('fr-FR')} nouveaux dossiers hors plan candidats**, après exclusion de ${obviousOnly.length} sujet(s) porté(s) seulement par des fiches évidentes.`,
  `- **${merges.length.toLocaleString('fr-FR')} groupes à auditer pour fusion** et **${catalogueList.length.toLocaleString('fr-FR')} catalogues thématiques candidats**.`,
  `- **${missingVarieties.length.toLocaleString('fr-FR')} identifiants de variété sans dossier exact** à rapprocher des lignées et alias avant versement.`,
  '',
  'Les comptes « utile / évidente / hors sujet » portent sur les fiches, pas sur des faits validés. Un dossier manquant pour un sujet déclaré existant est signalé pour rapprochement sémantique à l’étape suivante.',
  '',
  `## 1. Sujets existants (${existing.length})`,
  '',
  '| Domaine | Sujet cible | Dossier actuel | Fiches | Utile | Évidente | Libellé dominant |',
  '| --- | --- | --- | ---: | ---: | ---: | --- |',
];

for (const group of existing) {
  const folder = group.exists ? `[présent](${relativeLink(group.path)})` : 'à rapprocher';
  lines.push(`| ${group.domain} | \`${group.subject}\` | ${folder} | ${group.count} | ${group.useful} | ${group.obvious} | ${escapeCell(group.label)} |`);
}

lines.push('', `## 2. Nouveaux dossiers hors plan candidats (${newFolders.length})`, '',
  'Une ligne propose un dossier documentaire, pas une nouvelle page du produit. Les affirmations des fiches restent à vérifier contre des sources.', '',
  '| Domaine | Sujet proposé | Fiches | Variantes | Évidentes mêlées | Libellé dominant |',
  '| --- | --- | ---: | ---: | ---: | --- |');
for (const group of newFolders) {
  lines.push(`| ${group.domain} | \`${group.subject}\` | ${group.count} | ${group.variants} | ${group.obvious} | ${escapeCell(group.label)} |`);
}

lines.push('', `## 3. Candidats à fusion (${merges.length})`, '',
  'Ces rapprochements viennent soit d’une proposition explicite de la revue, soit d’un même groupe visuel appliqué à plusieurs sujets. Ils doivent être confirmés par l’audit sémantique.', '',
  '| Groupe | Fiches | Sujets canoniques | Cible explicite | Motif explicite |',
  '| --- | ---: | --- | --- | --- |');
for (const item of merges) {
  const subjects = [...item.subjects].sort(compare).map((subject) => `\`${subject}\``).join(', ');
  const targets = [...item.explicitTargets].sort(compare).map((subject) => `\`${subject}\``).join(', ') || '—';
  const reasons = [...item.reasons].sort(compare).join(' / ') || 'même groupe de variantes';
  lines.push(`| \`${item.id}\` | ${item.cards.length} | ${subjects} | ${targets} | ${escapeCell(reasons)} |`);
}

lines.push('', `## 4. Catalogues thématiques candidats (${catalogueList.length})`, '',
  'Les collections calculées orientent vers des fiches ou des pages existantes ; elles ne créent pas automatiquement un chapitre.', '',
  '| Catalogue | Libellé | Fiches | Sujets | Origine |',
  '| --- | --- | ---: | --- | --- |');
for (const item of catalogueList) {
  const subjects = [...item.subjects].sort(compare).map((subject) => `\`${subject}\``).join(', ');
  const origin = item.explicit === item.cards.length ? 'déclaré' : item.explicit ? 'mixte' : 'collection calculée';
  lines.push(`| \`${item.id}\` | ${escapeCell(mostCommon(item.labels))} | ${item.cards.length} | ${subjects} | ${origin} |`);
}

lines.push('', '## Contrôles et cas à part', '',
  `### Fiches évidentes sans proposition de page (${obviousOnly.length} sujets)`, '',
  obviousOnly.length ? '| Domaine | Sujet | Fiches | Libellé |\n| --- | --- | ---: | --- |' : 'Aucune.',
);
for (const group of obviousOnly) lines.push(`| ${group.domain} | \`${group.subject}\` | ${group.count} | ${escapeCell(group.label)} |`);

lines.push('', `### Variétés sans dossier exact (${missingVarieties.length})`, '',
  'Ces identifiants ne créent pas encore une nouvelle lignée : ils doivent être comparés aux dossiers et alias de `variety-ids.json`.', '',
  missingVarieties.length ? '| Sujet proposé | Fiches | Variantes | Libellé dominant |\n| --- | ---: | ---: | --- |' : 'Aucune.');
for (const group of missingVarieties) lines.push(`| \`${group.subject}\` | ${group.count} | ${group.variants} | ${escapeCell(group.label)} |`);

lines.push('', `### Destinations non classées (${unclassified.length})`, '',
  unclassified.length ? '| Domaine | Sujet | Fiches | Libellé |\n| --- | --- | ---: | --- |' : 'Aucune.');
for (const group of unclassified) lines.push(`| ${group.domain} | \`${group.subject}\` | ${group.count} | ${escapeCell(group.label)} |`);

lines.push('', `### Fiches hors sujet (${offTopic.reduce((sum, group) => sum + group.offTopic, 0)})`, '',
  offTopic.length ? '| Domaine | Sujet | Fiches hors sujet | Libellé |\n| --- | --- | ---: | --- |' : 'Aucune.');
for (const group of offTopic) lines.push(`| ${group.domain} | \`${group.subject}\` | ${group.offTopic} | ${escapeCell(group.label)} |`);

lines.push('', `### Conflits de type pour une même destination (${kindConflicts.length})`, '',
  'Ces lignes doivent être tranchées avant le déplacement : plusieurs fiches visent le même sujet avec des types de destination différents.', '',
  kindConflicts.length ? '| Domaine | Sujet | Types | Fiches |\n| --- | --- | --- | ---: |' : 'Aucun.');
for (const group of kindConflicts) lines.push(`| ${group.domain} | \`${group.subject}\` | ${[...group.kinds].sort(compare).join(', ')} | ${group.count} |`);

const rendered = `${lines.join('\n')}\n`;
if (check) {
  const current = await fs.readFile(output, 'utf8').catch(() => '');
  if (current !== rendered) {
    console.error('docs/content/draft-card-taxonomy.md n’est pas à jour');
    process.exit(1);
  }
  console.log(`taxonomie à jour : ${cards.length} fiches, ${groups.length} sujets`);
} else {
  await fs.writeFile(output, rendered);
  console.log(`taxonomie écrite : ${cards.length} fiches, ${groups.length} sujets, ${newFolders.length} nouveaux dossiers candidats`);
}
