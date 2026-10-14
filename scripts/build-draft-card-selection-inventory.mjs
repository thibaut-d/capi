// Usage : node scripts/build-draft-card-selection-inventory.mjs [--check]
// Construit l'inventaire de sélection du lot 2026-10-10 à partir des descriptions effectivement
// classées et de la table de routage auditée. --check refuse des sorties absentes ou périmées.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const guideRoot = path.join(root, 'sources', 'guide');
const routingPath = path.join(root, 'docs', 'content', 'draft-card-routing.json');
const jsonOutput = path.join(root, 'docs', 'content', 'draft-card-selection-inventory.json');
const markdownOutput = path.join(root, 'docs', 'content', 'draft-card-selection-inventory.md');
const batch = '2026-10-10-downloads';
const check = process.argv.slice(2).includes('--check');

if (process.argv.slice(2).some((argument) => argument !== '--check')) {
  throw new Error('Usage : node scripts/build-draft-card-selection-inventory.mjs [--check]');
}

const compare = (left, right) => left.localeCompare(right, 'fr', { numeric: true });
const unique = (values) => [...new Set(values.filter(Boolean))].sort(compare);
const compact = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const truncate = (value, length = 180) => {
  const text = compact(value);
  if (text.length <= length) return text;
  return `${text.slice(0, length - 1).replace(/\s+\S*$/, '')}…`;
};
const rel = (value) => path.relative(root, value).split(path.sep).join('/');
const keyOf = (domain, subject) => `${domain}/${subject}`;
const humanize = (slug) => slug.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase());

function walk(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(entryPath));
    else files.push(entryPath);
  }
  return files;
}

function counter(values) {
  const result = {};
  for (const value of values) result[value] = (result[value] ?? 0) + 1;
  return Object.fromEntries(Object.entries(result).sort(([left], [right]) => compare(left, right)));
}

function markdownCell(value) {
  return String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function differenceSummary(cards, routes) {
  if (cards.length === 1) return truncate(cards[0].summary);
  const labels = unique(routes.map((route) => route.label));
  if (labels.length > 1) {
    const shown = labels.slice(0, 5);
    return `Angles réunis : ${shown.join(' ; ')}${labels.length > shown.length ? ` ; +${labels.length - shown.length}` : ''}.`;
  }
  const titles = unique(cards.map((card) => card.title));
  if (titles.length > 1) {
    const shown = titles.slice(0, 4);
    return `Variantes : ${shown.join(' ; ')}${titles.length > shown.length ? ` ; +${titles.length - shown.length}` : ''}.`;
  }
  return `${cards.length} traitements concurrents du même angle ; comparer structure, densité et illustration.`;
}

function selectionNote({ domain, isExisting, cards, values, catalogues }) {
  if (values['hors sujet']) return 'Écartée : conserver pour traçabilité, sans l’utiliser comme modèle éditorial.';
  if (domain === '_a-classer') return 'Décision d’identité requise avant tout rapprochement.';
  if ((values.utile ?? 0) === 0 && (values['évidente'] ?? 0) > 0) {
    return 'Évidente : faible priorité, à conserver sans en déduire un nouveau chapitre.';
  }
  if (catalogues.length > 0) return 'Collection : comparer les membres sans les fusionner automatiquement.';
  if (cards.length > 1) return 'Comparer les variantes avant rédaction ; aucune gagnante n’est choisie ici.';
  if (!isExisting) return 'Nouveau sujet candidat : valider son utilité UX avant d’en faire une page.';
  return 'Une seule proposition : contrôler les faits avant toute réutilisation.';
}

const routing = JSON.parse(fs.readFileSync(routingPath, 'utf8'));
if (routing.batch !== batch) throw new Error(`Lot de routage inattendu : ${routing.batch}`);

const routesByTarget = new Map();
for (const route of routing.routes) {
  const targetKey = keyOf(route.target_domain, route.target_subject);
  if (!routesByTarget.has(targetKey)) routesByTarget.set(targetKey, []);
  routesByTarget.get(targetKey).push(route);
}

const decisionsByGroup = new Map(routing.group_decisions.map((decision) => [decision.group, decision]));
const cardsByTarget = new Map();
const hashes = new Set();

for (const filePath of walk(guideRoot).filter((file) => file.endsWith('.json')).sort(compare)) {
  let value;
  try {
    value = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    throw new Error(`${rel(filePath)} : JSON illisible : ${error.message}`);
  }
  if (value.batch !== batch) continue;
  if (!value.source_sha256 || hashes.has(value.source_sha256)) {
    throw new Error(`${rel(filePath)} : empreinte absente ou répétée`);
  }
  hashes.add(value.source_sha256);
  const targetDirectory = path.dirname(filePath);
  const targetRelative = path.relative(guideRoot, targetDirectory).split(path.sep);
  if (targetRelative.length !== 2) {
    throw new Error(`${rel(filePath)} : une fiche classée doit être à profondeur domaine/sujet`);
  }
  const [domain, subject] = targetRelative;
  const targetKey = keyOf(domain, subject);
  const card = {
    description: rel(filePath),
    image: rel(path.join(targetDirectory, value.source_file)),
    source_sha256: value.source_sha256,
    title: compact(value.title) || path.basename(value.source_file, path.extname(value.source_file)),
    summary: compact(value.summary),
    editorial_value: value.sorting?.editorial_value,
    canonical_subject: value.sorting?.canonical_subject,
    variant_group: value.sorting?.variant_group,
  };
  if (!cardsByTarget.has(targetKey)) cardsByTarget.set(targetKey, []);
  cardsByTarget.get(targetKey).push(card);
}

if (hashes.size !== 2433) throw new Error(`2 433 fiches attendues, ${hashes.size} trouvées`);
if (cardsByTarget.size !== routing.final_targets) {
  throw new Error(`${routing.final_targets} sujets attendus, ${cardsByTarget.size} trouvés`);
}

const subjects = [];
for (const [targetKey, unsortedCards] of [...cardsByTarget.entries()].sort(([left], [right]) => compare(left, right))) {
  const [domain, subject] = targetKey.split('/');
  const cards = unsortedCards.sort((left, right) => compare(left.title, right.title));
  const routes = (routesByTarget.get(targetKey) ?? []).sort((left, right) => compare(left.source_subject, right.source_subject));
  if (routes.length === 0) throw new Error(`${targetKey} : aucune route auditée`);
  const targetDirectory = path.join(guideRoot, domain, subject);
  const authorityFiles = ['readme.md', 'sources.md'].filter((name) => fs.existsSync(path.join(targetDirectory, name)));
  const values = counter(cards.map((card) => card.editorial_value));
  const variantGroups = unique(cards.map((card) => card.variant_group));
  const decisions = variantGroups.map((group) => decisionsByGroup.get(group)).filter(Boolean);
  const catalogues = unique([
    ...routes.map((route) => route.catalogue),
    ...decisions.filter((decision) => decision.action === 'catalogue').map((decision) => decision.group),
  ]);
  const grouping = decisions.map((decision) => ({
    group: decision.group,
    action: decision.action,
    target: decision.target,
    subjects: decision.subjects,
    rationale: decision.rationale,
  }));
  const isExisting = authorityFiles.length > 0;
  const item = {
    path: targetKey,
    domain,
    subject,
    label: routes.find((route) => route.source_subject === subject)?.label ?? routes[0]?.label ?? humanize(subject),
    status: isExisting ? 'existing' : 'new-candidate',
    authority_files: authorityFiles,
    card_count: cards.length,
    editorial_values: values,
    source_subjects: unique(routes.map((route) => route.source_subject)),
    canonical_subjects: unique(cards.map((card) => card.canonical_subject)),
    variant_groups: variantGroups,
    route_statuses: unique(routes.map((route) => route.status)),
    catalogues,
    grouping_proposals: grouping,
    difference_summary: differenceSummary(cards, routes),
    selection_note: '',
    cards,
  };
  item.selection_note = selectionNote({ domain, isExisting, cards, values, catalogues });
  subjects.push(item);
}

const domains = [];
for (const domain of unique(subjects.map((subject) => subject.domain))) {
  const items = subjects.filter((subject) => subject.domain === domain);
  domains.push({
    domain,
    subjects: items.length,
    cards: items.reduce((sum, item) => sum + item.card_count, 0),
    existing_subjects: items.filter((item) => item.status === 'existing').length,
    new_subject_candidates: items.filter((item) => item.status === 'new-candidate').length,
    subjects_with_variants: items.filter((item) => item.card_count > 1).length,
    obvious_cards: items.reduce((sum, item) => sum + (item.editorial_values['évidente'] ?? 0), 0),
    useful_cards: items.reduce((sum, item) => sum + (item.editorial_values.utile ?? 0), 0),
    max_variants: Math.max(...items.map((item) => item.card_count)),
  });
}

const queues = {
  compare_variants: subjects.filter((item) => item.card_count > 1 && (item.editorial_values.utile ?? 0) > 0),
  single_useful: subjects.filter((item) => item.card_count === 1 && (item.editorial_values.utile ?? 0) === 1),
  obvious_only: subjects.filter((item) => (item.editorial_values.utile ?? 0) === 0 && (item.editorial_values['évidente'] ?? 0) > 0),
  off_topic: subjects.filter((item) => (item.editorial_values['hors sujet'] ?? 0) > 0),
  unresolved: subjects.filter((item) => item.domain === '_a-classer' && (item.editorial_values['hors sujet'] ?? 0) === 0),
};

const groupingCounts = counter(routing.group_decisions.map((decision) => decision.action));
const inventory = {
  version: 1,
  generated: '2026-10-14',
  batch,
  note: 'Inventaire de présélection : il compare les brouillons mais ne valide ni leurs faits ni une fiche gagnante.',
  totals: {
    cards: subjects.reduce((sum, subject) => sum + subject.card_count, 0),
    subjects: subjects.length,
    existing_subjects: subjects.filter((subject) => subject.status === 'existing').length,
    new_subject_candidates: subjects.filter((subject) => subject.status === 'new-candidate').length,
    subjects_with_variants: subjects.filter((subject) => subject.card_count > 1).length,
    singleton_subjects: subjects.filter((subject) => subject.card_count === 1).length,
    useful_cards: subjects.reduce((sum, subject) => sum + (subject.editorial_values.utile ?? 0), 0),
    obvious_cards: subjects.reduce((sum, subject) => sum + (subject.editorial_values['évidente'] ?? 0), 0),
    off_topic_cards: subjects.reduce((sum, subject) => sum + (subject.editorial_values['hors sujet'] ?? 0), 0),
    grouping_proposals: routing.group_decisions.length,
    grouping_actions: groupingCounts,
  },
  queues: Object.fromEntries(Object.entries(queues).map(([name, items]) => [name, {
    subjects: items.length,
    cards: items.reduce((sum, item) => sum + item.card_count, 0),
  }])),
  domains,
  subjects,
};

if (inventory.totals.cards !== 2433 || inventory.totals.subjects !== routing.final_targets) {
  throw new Error(`Réconciliation invalide : ${inventory.totals.cards} fiches, ${inventory.totals.subjects} sujets`);
}

const markdown = [
  '# Inventaire de sélection des fiches A4',
  '',
  '> Généré par `node scripts/build-draft-card-selection-inventory.mjs`. Ne pas modifier à la main.',
  '',
  'Cet inventaire prépare la comparaison des brouillons. Il ne valide pas leurs affirmations et ne',
  'choisit aucune fiche gagnante. Un « nouveau sujet candidat » reste une matière première : il ne',
  'devient une page du guide qu’après validation de son utilité pour le lecteur.',
  '',
  '## Vue d’ensemble',
  '',
  '| Mesure | Total |',
  '| --- | ---: |',
  `| Fiches | ${inventory.totals.cards.toLocaleString('fr-FR')} |`,
  `| Sujets | ${inventory.totals.subjects.toLocaleString('fr-FR')} |`,
  `| Sujets existants | ${inventory.totals.existing_subjects.toLocaleString('fr-FR')} |`,
  `| Nouveaux sujets candidats | ${inventory.totals.new_subject_candidates.toLocaleString('fr-FR')} |`,
  `| Sujets à plusieurs variantes | ${inventory.totals.subjects_with_variants.toLocaleString('fr-FR')} |`,
  `| Sujets à une seule fiche | ${inventory.totals.singleton_subjects.toLocaleString('fr-FR')} |`,
  `| Fiches utiles | ${inventory.totals.useful_cards.toLocaleString('fr-FR')} |`,
  `| Fiches évidentes | ${inventory.totals.obvious_cards.toLocaleString('fr-FR')} |`,
  `| Fiches hors sujet | ${inventory.totals.off_topic_cards.toLocaleString('fr-FR')} |`,
  `| Propositions de regroupement | ${inventory.totals.grouping_proposals.toLocaleString('fr-FR')} |`,
  '',
  '## Files de travail',
  '',
  '| File | Sujets | Fiches | Usage |',
  '| --- | ---: | ---: | --- |',
  `| Comparer des variantes | ${queues.compare_variants.length} | ${queues.compare_variants.reduce((sum, item) => sum + item.card_count, 0)} | choisir plus tard la meilleure structure ou combiner des angles |`,
  `| Fiche utile unique | ${queues.single_useful.length} | ${queues.single_useful.length} | contrôler les faits avant réutilisation |`,
  `| Évidentes seulement | ${queues.obvious_only.length} | ${queues.obvious_only.reduce((sum, item) => sum + item.card_count, 0)} | conserver, faible priorité, ne pas créer de chapitre |`,
  `| Hors sujet | ${queues.off_topic.length} | ${queues.off_topic.reduce((sum, item) => sum + item.card_count, 0)} | traçabilité seulement |`,
  `| Identité indécise | ${queues.unresolved.length} | ${queues.unresolved.reduce((sum, item) => sum + item.card_count, 0)} | résoudre avant rapprochement |`,
  '',
  '## Répartition par domaine',
  '',
  '| Domaine | Sujets | Fiches | Existants | Nouveaux | Avec variantes | Évidentes | Maximum |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...domains.map((domain) => `| \`${domain.domain}\` | ${domain.subjects} | ${domain.cards} | ${domain.existing_subjects} | ${domain.new_subject_candidates} | ${domain.subjects_with_variants} | ${domain.obvious_cards} | ${domain.max_variants} |`),
  '',
  '## Regroupements proposés',
  '',
  `Les ${routing.group_decisions.length} décisions déjà auditées se répartissent ainsi : ${Object.entries(groupingCounts).map(([action, count]) => `\`${action}\` ${count}`).join(' · ')}.`,
  'Elles figurent aussi sur chaque sujet concerné ci-dessous. Une collection rapproche des sujets',
  'dans la navigation sans les fusionner ; une fusion de page réunit plusieurs angles dans une même',
  'future page, sans supprimer leurs brouillons.',
  '',
  '## Inventaire exhaustif',
  '',
];

for (const domain of domains) {
  markdown.push(`### ${domain.domain}`, '');
  markdown.push('| Sujet | Statut | Fiches | Valeur | Différences | Regroupement / suite |');
  markdown.push('| --- | --- | ---: | --- | --- | --- |');
  for (const subject of subjects.filter((item) => item.domain === domain.domain)) {
    const values = Object.entries(subject.editorial_values).map(([value, count]) => `${count} ${value}`).join(' · ');
    const proposals = subject.grouping_proposals.length > 0
      ? unique(subject.grouping_proposals.map((proposal) => `${proposal.action}${proposal.target ? ` → ${proposal.target}` : ` (${proposal.group})`}`)).join(' ; ')
      : subject.selection_note;
    markdown.push(`| \`${markdownCell(subject.subject)}\` | ${subject.status === 'existing' ? 'existant' : 'nouveau candidat'} | ${subject.card_count} | ${markdownCell(values)} | ${markdownCell(subject.difference_summary)} | ${markdownCell(proposals)} |`);
  }
  markdown.push('');
}

const jsonText = `${JSON.stringify(inventory, null, 2)}\n`;
const markdownText = `${markdown.join('\n').trimEnd()}\n`;

function writeOrCheck(filePath, expected) {
  if (check) {
    if (!fs.existsSync(filePath) || fs.readFileSync(filePath, 'utf8') !== expected) {
      throw new Error(`${rel(filePath)} est absent ou périmé`);
    }
    return;
  }
  fs.writeFileSync(filePath, expected, 'utf8');
}

writeOrCheck(jsonOutput, jsonText);
writeOrCheck(markdownOutput, markdownText);
console.log(`${check ? 'Vérifié' : 'Généré'} : ${inventory.totals.cards} fiches, ${inventory.totals.subjects} sujets, ${inventory.totals.subjects_with_variants} comparaisons.`);
