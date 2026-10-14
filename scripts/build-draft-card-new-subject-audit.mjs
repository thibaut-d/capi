// Usage : node scripts/build-draft-card-new-subject-audit.mjs [--check]
// Produit l'audit UX et d'architecture de l'information des 971 nouveaux sujets du lot
// 2026-10-10. Les fiches restent des sources de travail : cet audit ne valide pas leurs faits.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inventoryPath = path.join(root, 'docs', 'content', 'draft-card-selection-inventory.json');
const jsonOutput = path.join(root, 'docs', 'content', 'draft-card-new-subject-audit.json');
const markdownOutput = path.join(root, 'docs', 'content', 'draft-card-new-subject-audit.md');
const check = process.argv.slice(2).includes('--check');

if (process.argv.slice(2).some((argument) => argument !== '--check')) {
  throw new Error('Usage : node scripts/build-draft-card-new-subject-audit.mjs [--check]');
}

const compare = (left, right) => left.localeCompare(right, 'fr', { numeric: true });
const count = (values) => Object.fromEntries(
  [...new Set(values)].sort(compare).map((value) => [value, values.filter((item) => item === value).length]),
);
const markdownCell = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');

// Rapprochements supplémentaires repérés pendant la revue des 61 planches. Ils sont proposés,
// jamais appliqués automatiquement : le dossier source reste intact jusqu'à la rédaction.
const visualMergeCandidates = new Map([
  ['13-living-soil-et-no-till/amendements-surface', {
    target: '13-living-soil-et-no-till/amendements-du-sol',
    rationale: 'Même promesse utilisateur et même couverture sur les amendements déposés en surface.',
  }],
  ['21-cuisine/fermentation-lactique', {
    target: '21-cuisine/fermentation-piments',
    rationale: 'Le mécanisme lactique est le cœur explicatif de la page générale sur la fermentation des piments.',
  }],
  ['27-science-du-piquant/capsaicine-definition', {
    target: '27-science-du-piquant/arome-et-piquant',
    rationale: 'Les deux sujets distinguent la capsaïcine, la sensation de chaleur et les arômes.',
  }],
  ['28-biologie-de-la-plante/reponses-environnement', {
    target: '28-biologie-de-la-plante/reponses-plante',
    rationale: 'Même réponse utilisateur et composition visuelle presque identique sur les réactions au milieu.',
  }],
  ['collections/catalogue-lampes-horticoles', {
    target: 'collections/collection-lampes-horticoles',
    rationale: 'Même collection de marques et de gammes de lampes horticoles.',
  }],
  ['collections/duree-cycle-varietes', {
    target: 'collections/collection-precocite',
    rationale: 'Même comparaison des durées de cycle ; une seule collection de précocité suffit.',
  }],
]);

const sensitiveDomains = new Set([
  '02-graines-et-germination',
  '09-ph-et-ec',
  '10-nutrition',
  '13-living-soil-et-no-till',
  '18-fleurs-et-pollinisation',
  '22-securite',
  '23-diagnostic-lire-la-plante',
  '24-maladies-ravageurs-lutte',
  '26-reproduction-bouturage-hybridation',
  '27-science-du-piquant',
  '28-biologie-de-la-plante',
  '29-botanique',
]);

const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const candidates = inventory.subjects.filter((subject) => subject.status === 'new-candidate');
if (candidates.length !== 971) throw new Error(`971 nouveaux sujets attendus, ${candidates.length} trouvés`);

const subjects = candidates.sort((left, right) => compare(left.path, right.path)).map((subject) => {
  const useful = subject.editorial_values.utile ?? 0;
  const obvious = subject.editorial_values['évidente'] ?? 0;
  const offTopic = (subject.editorial_values['hors sujet'] ?? 0) > 0;
  const manualMerge = visualMergeCandidates.get(subject.path);
  const mergeProposal = subject.grouping_proposals.find((proposal) => proposal.action === 'merge-page');
  const catalogueProposal = subject.grouping_proposals.find((proposal) => proposal.action === 'catalogue');

  let decision = 'retain';
  let rationale = 'Le sujet répond à une question distincte ou fournit un sous-angle exploitable.';
  if (offTopic) {
    decision = 'exclude-off-topic';
    rationale = 'Planche historique sans contenu pédagogique autonome ; conserver seulement pour traçabilité.';
  } else if (subject.path === '_a-classer/piment-oiseau') {
    decision = 'hold-identity';
    rationale = 'La fiche est utile, mais le nom vernaculaire ne suffit pas à identifier une lignée.';
  } else if (useful === 0 && obvious > 0) {
    decision = 'keep-deprioritized';
    rationale = 'Contenu évident ou simple couverture : le conserver, sans en déduire un nouveau chapitre.';
  }

  let architecture = 'source-topic';
  let target = null;
  let architectureRationale = 'Sous-angle à conserver dans son domaine ; la forme finale sera décidée à la rédaction.';
  if (offTopic) {
    architecture = 'trace-only';
    architectureRationale = 'À exclure de l’architecture éditoriale ; conservation uniquement comme preuve du lot.';
  } else if (subject.path === '_a-classer/piment-oiseau') {
    architecture = 'unresolved-identity';
    architectureRationale = 'Aucun rattachement variétal avant validation du taxon, de la lignée ou des alias.';
  } else if (manualMerge) {
    architecture = 'merge-candidate';
    target = manualMerge.target;
    architectureRationale = manualMerge.rationale;
  } else if (mergeProposal) {
    architecture = 'merge-page';
    target = mergeProposal.target;
    architectureRationale = mergeProposal.rationale;
  } else if (catalogueProposal || subject.catalogues.length > 0) {
    architecture = 'collection-member';
    target = catalogueProposal?.target ?? subject.catalogues[0];
    architectureRationale = catalogueProposal?.rationale ?? 'Membre d’une série à comparer sans fusionner ses données propres.';
  } else if (subject.domain === 'collections') {
    architecture = 'collection';
    architectureRationale = 'Comparatif ou sélection transversale utile comme collection, pas comme règle générale.';
  } else if (subject.domain === 'varietes') {
    architecture = 'variety-candidate';
    architectureRationale = 'Fiche de lignée candidate ; identité et alias doivent être vérifiés avant intégration au catalogue.';
  }

  const reviewFlags = [];
  if (!offTopic) reviewFlags.push('facts-not-validated');
  if (sensitiveDomains.has(subject.domain)) reviewFlags.push('high-factual-risk');
  if (obvious > 0) reviewFlags.push('contains-obvious-card');
  if (subject.domain === 'varietes' || subject.path === '_a-classer/piment-oiseau') reviewFlags.push('identity-check');
  if (manualMerge) reviewFlags.push('visual-near-duplicate');

  return {
    path: subject.path,
    label: subject.label,
    cards: subject.card_count,
    editorial_values: subject.editorial_values,
    decision,
    rationale,
    architecture,
    target,
    architecture_rationale: architectureRationale,
    review_flags: reviewFlags,
  };
});

const output = {
  version: 1,
  reviewed: '2026-10-14',
  batch: inventory.batch,
  scope: {
    subjects: subjects.length,
    contact_sheets: 61,
    representative_review: 'une fiche représentative par sujet, complétée par l’inventaire de toutes les variantes',
  },
  method: 'Revue visuelle exhaustive des 971 sujets candidats, orientée vers la question utilisateur, l’utilité en trois secondes et la place dans l’architecture de l’information.',
  limit: 'L’audit décide quoi conserver et comment le regrouper. Il ne transforme pas les images en sources factuelles : chaque affirmation devra être validée avant rédaction.',
  policies: {
    obvious: 'Conserver, mais ne jamais utiliser seul comme signal pour créer un chapitre.',
    collections: 'Les matières premières, recettes, équipements et variétés forment des collections comparables ; leurs membres restent distincts.',
    merges: 'Une cible de fusion signifie une future page commune, pas la suppression des fiches sources.',
    factual_validation: 'Toutes les fiches retenues restent non validées factuellement ; les domaines sensibles portent en plus high-factual-risk.',
  },
  totals: {
    decisions: count(subjects.map((subject) => subject.decision)),
    architecture: count(subjects.map((subject) => subject.architecture)),
    with_obvious_cards: subjects.filter((subject) => subject.review_flags.includes('contains-obvious-card')).length,
    high_factual_risk: subjects.filter((subject) => subject.review_flags.includes('high-factual-risk')).length,
    proposed_manual_merges: visualMergeCandidates.size,
  },
  subjects,
};

const rows = subjects.map((subject) => [
  subject.path,
  subject.cards,
  subject.decision,
  subject.architecture,
  subject.target ?? '—',
  subject.review_flags.join(', ') || '—',
]);
const markdown = `# Audit des 971 nouveaux sujets\n\n` +
  `Audit visuel exhaustif du ${output.reviewed}. Il porte sur l’utilité UX et le classement, pas sur la vérité factuelle des fiches.\n\n` +
  `## Résultat\n\n` +
  `- ${subjects.length} sujets examinés sur ${output.scope.contact_sheets} planches ;\n` +
  `- décisions : ${Object.entries(output.totals.decisions).map(([key, value]) => `${key} ${value}`).join(' · ')} ;\n` +
  `- architecture : ${Object.entries(output.totals.architecture).map(([key, value]) => `${key} ${value}`).join(' · ')} ;\n` +
  `- ${output.totals.with_obvious_cards} sujets contiennent au moins une fiche évidente ;\n` +
  `- ${output.totals.proposed_manual_merges} rapprochements supplémentaires ont été repérés visuellement.\n\n` +
  `Les contenus évidents sont gardés mais ne justifient pas, seuls, un nouveau chapitre. Les matières premières, recettes, équipements et variétés sont traités comme des collections. Toute fiche retenue exige encore une validation factuelle avant rédaction.\n\n` +
  `## Sujets\n\n` +
  `| Sujet | Fiches | Décision | Architecture | Cible | Vigilance |\n` +
  `| --- | ---: | --- | --- | --- | --- |\n` +
  rows.map((row) => `| ${row.map(markdownCell).join(' | ')} |`).join('\n') + '\n';

const json = `${JSON.stringify(output, null, 2)}\n`;
if (check) {
  for (const [filePath, expected] of [[jsonOutput, json], [markdownOutput, markdown]]) {
    if (!fs.existsSync(filePath) || fs.readFileSync(filePath, 'utf8') !== expected) {
      throw new Error(`${path.relative(root, filePath)} absent ou périmé`);
    }
  }
  console.log(`Audit des nouveaux sujets à jour : ${subjects.length} sujets.`);
} else {
  fs.writeFileSync(jsonOutput, json);
  fs.writeFileSync(markdownOutput, markdown);
  console.log(`Audit généré : ${subjects.length} sujets.`);
}
