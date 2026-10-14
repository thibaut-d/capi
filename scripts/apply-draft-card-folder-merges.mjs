// Usage : node scripts/apply-draft-card-folder-merges.mjs (--check | --apply)
// Applique les fusions de dossiers validées dans draft-card-merge-consolidation.json,
// puis aligne la table de routage. L'opération est relançable et refuse toute collision.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const guideRoot = path.join(root, 'sources', 'guide');
const consolidationPath = path.join(root, 'docs', 'content', 'draft-card-merge-consolidation.json');
const routingPath = path.join(root, 'docs', 'content', 'draft-card-routing.json');
const reportPath = path.join(root, 'docs', 'content', 'draft-card-folder-merges.json');
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const check = args.includes('--check');
const batch = '2026-10-10-downloads';

if (args.length !== 1 || apply === check) {
  throw new Error('Usage : node scripts/apply-draft-card-folder-merges.mjs (--check | --apply)');
}

const compare = (left, right) => left.localeCompare(right, 'fr', { numeric: true });
const toPosix = (value) => value.split(path.sep).join('/');
const fromGuide = (relative) => {
  const resolved = path.resolve(guideRoot, ...relative.split('/'));
  if (!resolved.startsWith(`${guideRoot}${path.sep}`)) throw new Error(`Chemin hors guide : ${relative}`);
  return resolved;
};
const keyOf = (route) => `${route.target_domain}/${route.target_subject}`;
const splitTarget = (target) => {
  const parts = target.split('/');
  if (parts.length !== 2 || parts.some((part) => !part)) throw new Error(`Cible invalide : ${target}`);
  return parts;
};

function batchDescriptions(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter((name) => name.endsWith('.json'))
    .filter((name) => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8')).batch === batch)
    .sort(compare);
}

const consolidation = JSON.parse(fs.readFileSync(consolidationPath, 'utf8'));
const routing = JSON.parse(fs.readFileSync(routingPath, 'utf8'));
if (consolidation.batch !== batch || routing.batch !== batch) throw new Error('Lot inattendu');

const groups = consolidation.groups.filter((group) => group.consolidation === 'merge-folders-later');
if (groups.length !== consolidation.totals.groups_requiring_folder_merge || groups.length !== 35) {
  throw new Error(`35 fusions attendues, ${groups.length} trouvées`);
}

const targetByMember = new Map();
for (const group of groups) {
  splitTarget(group.canonical_path);
  for (const member of group.member_paths) {
    splitTarget(member);
    const previous = targetByMember.get(member);
    if (previous && previous !== group.canonical_path) {
      throw new Error(`${member} est rattaché à deux cibles : ${previous} et ${group.canonical_path}`);
    }
    targetByMember.set(member, group.canonical_path);
  }
}

const changedMembers = [...targetByMember].filter(([member, target]) => member !== target);
if (changedMembers.length !== 47) {
  throw new Error(`47 anciens chemins attendus, ${changedMembers.length} trouvés`);
}

const plannedMoves = [];
for (const group of groups) {
  const targetDirectory = fromGuide(group.canonical_path);
  const names = new Set(fs.existsSync(targetDirectory) ? fs.readdirSync(targetDirectory) : []);
  for (const member of group.member_paths.filter((item) => item !== group.canonical_path)) {
    const sourceDirectory = fromGuide(member);
    if (!fs.existsSync(sourceDirectory)) continue;
    for (const name of fs.readdirSync(sourceDirectory).sort(compare)) {
      if (names.has(name)) throw new Error(`Collision refusée : ${group.canonical_path}/${name}`);
      names.add(name);
      plannedMoves.push({
        group: group.canonical_path,
        from: `${member}/${name}`,
        to: `${group.canonical_path}/${name}`,
      });
    }
  }
}

let changedRoutes = 0;
for (const route of routing.routes) {
  const current = keyOf(route);
  const target = targetByMember.get(current) ?? current;
  if (target === current) continue;
  [route.target_domain, route.target_subject] = splitTarget(target);
  changedRoutes += 1;
}
routing.final_targets = new Set(routing.routes.map(keyOf)).size;
if (routing.final_targets !== 1222) throw new Error(`1 222 cibles finales attendues, ${routing.final_targets} trouvées`);

if (apply) {
  for (const group of groups) fs.mkdirSync(fromGuide(group.canonical_path), { recursive: true });
  for (const move of plannedMoves) {
    fs.renameSync(fromGuide(move.from), fromGuide(move.to));
  }
  for (const [member, target] of changedMembers) {
    const directory = fromGuide(member);
    if (!fs.existsSync(directory)) continue;
    if (fs.readdirSync(directory).length > 0) throw new Error(`Dossier non vide après fusion : ${member}`);
    fs.rmdirSync(directory);
  }
  fs.writeFileSync(routingPath, `${JSON.stringify(routing, null, 2)}\n`);
  if (plannedMoves.length > 0 || !fs.existsSync(reportPath)) {
    const report = {
      version: 1,
      applied: '2026-10-14',
      batch,
      source: toPosix(path.relative(root, consolidationPath)),
      totals: {
        groups: groups.length,
        retired_paths: changedMembers.length,
        moved_files: plannedMoves.length,
        changed_routes: changedRoutes,
        final_targets: routing.final_targets,
      },
      groups: groups.map((group) => ({
        canonical_path: group.canonical_path,
        retired_paths: group.member_paths.filter((member) => member !== group.canonical_path),
        source_cards: group.source_cards,
      })),
      moves: plannedMoves,
    };
    fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  }
}

for (const group of groups) {
  const targetDirectory = fromGuide(group.canonical_path);
  if (!fs.existsSync(targetDirectory)) throw new Error(`Cible absente : ${group.canonical_path}`);
  const cards = batchDescriptions(targetDirectory);
  if (cards.length !== group.source_cards) {
    throw new Error(`${group.canonical_path} : ${group.source_cards} fiches attendues, ${cards.length} trouvées`);
  }
  for (const member of group.member_paths.filter((item) => item !== group.canonical_path)) {
    if (fs.existsSync(fromGuide(member))) throw new Error(`Ancien dossier encore présent : ${member}`);
  }
}

const staleRoutes = routing.routes.filter((route) => {
  const target = keyOf(route);
  return targetByMember.has(target) && targetByMember.get(target) !== target;
});
if (staleRoutes.length > 0) throw new Error(`${staleRoutes.length} routes pointent encore vers un ancien dossier`);

if (!apply) {
  const storedRouting = JSON.parse(fs.readFileSync(routingPath, 'utf8'));
  if (JSON.stringify(storedRouting) !== JSON.stringify(routing)) throw new Error('Table de routage non alignée');
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  if (report.totals.groups !== 35 || report.totals.final_targets !== 1222) {
    throw new Error('Rapport de fusion incomplet');
  }
}

console.log(apply
  ? `Fusion appliquée : ${groups.length} groupes, ${plannedMoves.length} fichiers déplacés, ${routing.final_targets} cibles finales.`
  : `Contrôle vert : ${groups.length} groupes, ${routing.final_targets} cibles finales.`);
