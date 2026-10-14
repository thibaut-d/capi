// Usage : node scripts/build-draft-card-merge-consolidation.mjs [--check]
// Consolide les 194 propositions de rattachement de l'audit des nouveaux sujets en cibles
// canoniques explicites. Ne déplace aucun fichier source et conserve les faux rapprochements séparés.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inventoryPath = path.join(root, 'docs', 'content', 'draft-card-selection-inventory.json');
const auditPath = path.join(root, 'docs', 'content', 'draft-card-new-subject-audit.json');
const jsonOutput = path.join(root, 'docs', 'content', 'draft-card-merge-consolidation.json');
const markdownOutput = path.join(root, 'docs', 'content', 'draft-card-merge-consolidation.md');
const check = process.argv.slice(2).includes('--check');

if (process.argv.slice(2).some((argument) => argument !== '--check')) {
  throw new Error('Usage : node scripts/build-draft-card-merge-consolidation.mjs [--check]');
}

const compare = (left, right) => left.localeCompare(right, 'fr', { numeric: true });
const unique = (values) => [...new Set(values.filter(Boolean))].sort(compare);
const markdownCell = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');

// Quand un même slug existe dans plusieurs domaines, le choix suit la question principale du
// lecteur, pas l'emplacement historique des images. Une page peut ensuite être liée depuis plusieurs
// chapitres sans dupliquer son contenu.
const canonicalOverrides = new Map([
  ['amendements-du-sol', '15-pleine-terre-et-sol/amendements-du-sol'],
  ['anatomie-fleur-piment', '29-botanique/anatomie-fleur'],
  ['arroser-sans-noyer', '08-eau-et-arrosage/arroser-sans-noyer'],
  ['augmentation-progressive', '10-nutrition/augmentation-progressive'],
  ['automatisation-irrigation', '25-materiel-et-equipement/automatisation-irrigation'],
  ['bases-npk', '10-nutrition/bases-npk'],
  ['capsicum-pubescens', '29-botanique/capsicum-pubescens'],
  ['capsicum-sauvages', '29-botanique/capsicum-sauvages'],
  ['choix-varietes', 'collections/choix-varietes'],
  ['collection-faible-lumiere', 'collections/collection-faible-lumiere'],
  ['comparaison-milieux', '01-bases/comparaison-milieux'],
  ['conditions-culture', '01-bases/conditions-culture'],
  ['diagnostic-lumiere', '23-diagnostic-lire-la-plante/diagnostic-lumiere'],
  ['equilibre-air-eau-racines', '04-racines/equilibre-air-eau-racines'],
  ['faune-sol', '13-living-soil-et-no-till/faune-sol'],
  ['fin-saison', '20-recolte-et-conservation/fin-saison'],
  ['goutte-a-goutte', '08-eau-et-arrosage/goutte-a-goutte'],
  ['interactions-nutriments', '10-nutrition/interactions-nutriments'],
  ['lumiere-fenetre', '16-environnements/lumiere-fenetre'],
  ['mycorhizes', '04-racines/mycorhizes'],
  ['reseau-irrigation', '25-materiel-et-equipement/reseau-irrigation'],
  ['reservoir-irrigation', '25-materiel-et-equipement/reservoir-irrigation'],
  ['subirrigation', '25-materiel-et-equipement/subirrigation'],
  ['taille-plants', '29-botanique/taille-plants'],
  ['terreau-coco-hydro', '11-terreau/terreau-coco-hydro'],
  ['transport-eau-plante', '28-biologie-de-la-plante/transport-eau-plante'],
  ['tri-fruits', '22-securite/tri-fruits'],
  ['trop-plein-reservoir', '08-eau-et-arrosage/trop-plein-reservoir'],
  ['types-fertilisation', '10-nutrition/types-fertilisation'],
]);

const rejectedGroups = new Map([
  ['comparer-piments', 'Comparer la force et les sensations ne répond pas à la même question que choisir entre deux variétés.'],
  ['culture-fenetre', 'La méthode de culture à la fenêtre et la collection de variétés adaptées restent deux pages liées.'],
  ['photosynthese', 'Le rôle nutritionnel du magnésium est un sous-sujet distinct du mécanisme de photosynthèse.'],
  ['priorites', 'Arbitrer les derniers fruits et comprendre la réponse biologique au stress sont deux besoins distincts.'],
]);
const targetsCreatedByMerge = new Set([
  'collections/choix-varietes',
  'collections/collection-faible-lumiere',
]);

const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const audit = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const subjectsByPath = new Map(inventory.subjects.map((subject) => [subject.path, subject]));
const pathsBySlug = new Map();
for (const subject of inventory.subjects) {
  if (!pathsBySlug.has(subject.subject)) pathsBySlug.set(subject.subject, []);
  pathsBySlug.get(subject.subject).push(subject.path);
}

const proposals = audit.subjects.filter((subject) =>
  ['merge-page', 'merge-candidate'].includes(subject.architecture),
);
if (proposals.length !== 194) throw new Error(`194 propositions attendues, ${proposals.length} trouvées`);

function resolveCanonical(subject) {
  if (subject.architecture === 'merge-candidate') {
    const targetSlug = subject.target.split('/').at(-1);
    return canonicalOverrides.get(targetSlug) ?? subject.target;
  }
  if (rejectedGroups.has(subject.target)) return subject.path;
  if (canonicalOverrides.has(subject.target)) return canonicalOverrides.get(subject.target);
  const candidates = pathsBySlug.get(subject.target) ?? [];
  if (candidates.length === 1) return candidates[0];
  if (candidates.length === 0) return `${subject.path.split('/')[0]}/${subject.target}`;
  throw new Error(`${subject.path} : cible ambiguë non arbitrée ${subject.target} (${candidates.join(', ')})`);
}

const decisions = proposals.sort((left, right) => compare(left.path, right.path)).map((subject) => {
  const originalGroup = subject.architecture === 'merge-candidate'
    ? subject.target.split('/').at(-1)
    : subject.target;
  const rejected = subject.architecture === 'merge-page' && rejectedGroups.has(originalGroup);
  return {
    source: subject.path,
    original_group: originalGroup,
    proposal_origin: subject.architecture === 'merge-candidate' ? 'visual-review' : 'routing',
    verdict: rejected ? 'keep-separate' : 'consolidate',
    canonical_path: resolveCanonical(subject),
    rationale: rejected
      ? rejectedGroups.get(originalGroup)
      : subject.architecture_rationale,
  };
});

const groupsByCanonical = new Map();
for (const decision of decisions.filter((item) => item.verdict === 'consolidate')) {
  if (!groupsByCanonical.has(decision.canonical_path)) groupsByCanonical.set(decision.canonical_path, []);
  groupsByCanonical.get(decision.canonical_path).push(decision);
}

const groups = [...groupsByCanonical.entries()].sort(([left], [right]) => compare(left, right)).map(
  ([canonicalPath, groupDecisions]) => {
    const canonicalSubject = subjectsByPath.get(canonicalPath);
    const proposalMembers = unique(groupDecisions.map((decision) => decision.source));
    const memberPaths = unique([...proposalMembers, ...(canonicalSubject ? [canonicalPath] : [])]);
    const existingAnchor = canonicalSubject?.status === 'existing';
    return {
      canonical_path: canonicalPath,
      canonical_label: canonicalSubject?.label ?? canonicalPath.split('/').at(-1).replaceAll('-', ' '),
      target_state: targetsCreatedByMerge.has(canonicalPath)
        ? 'created-by-merge'
        : canonicalSubject ? (existingAnchor ? 'existing-folder' : 'new-folder') : 'create-page',
      proposal_count: groupDecisions.length,
      member_paths: memberPaths,
      source_cards: memberPaths.reduce((total, member) => total + (subjectsByPath.get(member)?.card_count ?? 0), 0),
      origins: unique(groupDecisions.map((decision) => decision.proposal_origin)),
      consolidation: memberPaths.length > 1 ? 'merge-folders-later' : 'already-in-one-folder',
    };
  },
);

const rejected = decisions.filter((decision) => decision.verdict === 'keep-separate');
const output = {
  version: 1,
  reviewed: '2026-10-14',
  batch: audit.batch,
  scope: {
    proposals: proposals.length,
    routing: proposals.filter((subject) => subject.architecture === 'merge-page').length,
    visual_review: proposals.filter((subject) => subject.architecture === 'merge-candidate').length,
  },
  method: 'Chaque rattachement est résolu vers un chemin canonique complet. Les collisions de slug sont arbitrées par la question utilisateur ; quatre ressemblances lexicales sans réponse commune sont rejetées.',
  application: 'Appliquée le 2026-10-14 : 35 groupes fusionnés, 47 anciens chemins retirés et table de routage ramenée à 1 222 cibles.',
  totals: {
    consolidated_proposals: decisions.filter((decision) => decision.verdict === 'consolidate').length,
    rejected_proposals: rejected.length,
    canonical_groups: groups.length,
    groups_already_in_one_folder: groups.filter((group) => group.consolidation === 'already-in-one-folder').length,
    groups_requiring_folder_merge: groups.filter((group) => group.consolidation === 'merge-folders-later').length,
    existing_targets: groups.filter((group) => group.target_state === 'existing-folder').length,
    new_targets: groups.filter((group) => group.target_state === 'new-folder').length,
    pages_to_create: groups.filter((group) => group.target_state === 'create-page').length,
    pages_created: groups.filter((group) => group.target_state === 'created-by-merge').length,
  },
  rejected_groups: [...rejectedGroups.entries()].map(([group, rationale]) => ({ group, rationale })),
  groups,
  decisions,
};

const json = `${JSON.stringify(output, null, 2)}\n`;
const groupRows = groups.map((group) => [
  group.canonical_path,
  group.member_paths.length,
  group.source_cards,
  group.target_state,
  group.consolidation,
  group.member_paths.join(' · '),
]);
const rejectedRows = rejected.map((decision) => [
  decision.original_group,
  decision.source,
  decision.rationale,
]);
const markdown = `# Consolidation des 194 regroupements\n\n` +
  `Décision d’architecture du ${output.reviewed}. Les 35 fusions de dossiers ont été appliquées le même jour ; le détail est conservé dans \`docs/content/draft-card-folder-merges.json\`.\n\n` +
  `## Résultat\n\n` +
  `- ${output.scope.proposals} propositions examinées : ${output.totals.consolidated_proposals} confirmées et ${output.totals.rejected_proposals} rejetées ;\n` +
  `- ${output.totals.canonical_groups} groupes canoniques ;\n` +
  `- ${output.totals.groups_already_in_one_folder} groupes déjà réunis dans un seul dossier ;\n` +
  `- ${output.totals.groups_requiring_folder_merge} groupes ont été fusionnés ;\n` +
  `- ${output.totals.pages_created} nouvelles cibles ont été créées.\n\n` +
  `## Faux rapprochements écartés\n\n` +
  `| Groupe initial | Sujet conservé séparément | Motif |\n| --- | --- | --- |\n` +
  rejectedRows.map((row) => `| ${row.map(markdownCell).join(' | ')} |`).join('\n') +
  `\n\n## Groupes canoniques\n\n` +
  `| Cible canonique | Dossiers | Fiches | État de la cible | Action | Membres |\n| --- | ---: | ---: | --- | --- | --- |\n` +
  groupRows.map((row) => `| ${row.map(markdownCell).join(' | ')} |`).join('\n') + '\n';

if (check) {
  for (const [filePath, expected] of [[jsonOutput, json], [markdownOutput, markdown]]) {
    if (!fs.existsSync(filePath) || fs.readFileSync(filePath, 'utf8') !== expected) {
      throw new Error(`${path.relative(root, filePath)} absent ou périmé`);
    }
  }
  console.log(`Consolidation à jour : ${decisions.length} décisions, ${groups.length} groupes.`);
} else {
  fs.writeFileSync(jsonOutput, json);
  fs.writeFileSync(markdownOutput, markdown);
  console.log(`Consolidation générée : ${decisions.length} décisions, ${groups.length} groupes.`);
}
