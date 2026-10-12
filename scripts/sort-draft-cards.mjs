#!/usr/bin/env node
// Prépare puis applique le versement d'un lot de fiches brouillon dans sources/guide.
// La simulation est le mode par défaut. Elle vérifie chaque empreinte et refuse toute collision.
//
// Lot figé par manifeste :
//   node scripts/sort-draft-cards.mjs --manifest tmp/lot.json --target sources/guide \
//     --routing docs/content/draft-card-routing.json --report tmp/plan.json
//
// Répertoire de descriptions d'un seul lot :
//   node scripts/sort-draft-cards.mjs --descriptions tmp/descriptions --source Téléchargements \
//     --target sources/guide --routing docs/content/draft-card-routing.json
//
// Ajouter --apply seulement après un essai à blanc sans erreur.

import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { constants, promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_DESCRIPTIONS = 'docs/content/draft-cards';
const DEFAULT_ROUTING = 'docs/content/draft-card-routing.json';
const SEGMENT = /^(?:_a-classer|[a-z0-9][a-z0-9-]*)$/;

function usage() {
  return [
    'Usage :',
    '  node scripts/sort-draft-cards.mjs --manifest <manifest.json> --target <dossier> [options]',
    '  node scripts/sort-draft-cards.mjs --descriptions <dossier> --source <dossier> --target <dossier> [options]',
    '',
    'Options :',
    `  --descriptions <dossier>  descriptions JSON (défaut : ${DEFAULT_DESCRIPTIONS})`,
    `  --routing <fichier>       table de routage auditée (défaut : ${DEFAULT_ROUTING})`,
    '  --source <dossier>        remplace la racine source du manifeste',
    '  --batch <identifiant>     sélectionne un lot dans un répertoire de descriptions',
    '  --report <fichier>        écrit le plan détaillé de simulation en JSON',
    '  --details                 affiche aussi chaque total par sujet',
    '  --apply                   copie, vérifie puis retire les images source',
  ].join('\n');
}

export function parseArgs(argv) {
  const options = {
    descriptions: DEFAULT_DESCRIPTIONS,
    routing: DEFAULT_ROUTING,
    apply: false,
    details: false,
  };
  const values = new Set(['--manifest', '--descriptions', '--routing', '--source', '--target', '--batch', '--report']);
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--apply') options.apply = true;
    else if (arg === '--details') options.details = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (values.has(arg)) {
      const value = argv[index + 1];
      if (!value || value.startsWith('--')) throw new Error(`Valeur manquante après ${arg}`);
      options[arg.slice(2)] = value;
      index += 1;
    } else if (arg.startsWith('--')) throw new Error(`Option inconnue : ${arg}`);
    else positional.push(arg);
  }

  // Compatibilité avec l'ancien appel : <source> <cible>.
  if (positional.length) {
    if (positional.length !== 2 || options.source || options.target) {
      throw new Error('Les arguments positionnels attendent exactement <source> <cible>');
    }
    [options.source, options.target] = positional;
  }
  if (!options.help && !options.target) throw new Error('Le dossier --target est obligatoire');
  if (!options.help && !options.manifest && !options.source) {
    throw new Error('--source est obligatoire sans --manifest');
  }
  return options;
}

async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    throw new Error(`JSON illisible ${file} : ${error.message}`);
  }
}

async function jsonFiles(root) {
  const found = [];
  async function visit(directory) {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else if (entry.isFile() && entry.name.endsWith('.json')) found.push(absolute);
    }
  }
  await visit(root);
  return found.sort((a, b) => a.localeCompare(b, 'fr'));
}

function inside(root, candidate, label) {
  const relative = path.relative(root, candidate);
  if (relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative))) {
    return candidate;
  }
  throw new Error(`${label} sort de la racine autorisée : ${candidate}`);
}

function safeTarget(root, domain, subject) {
  if (!SEGMENT.test(domain) || !SEGMENT.test(subject)) {
    throw new Error(`Cible invalide : ${domain}/${subject}`);
  }
  return inside(root, path.resolve(root, domain, subject), 'La cible');
}

async function sha256(file) {
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256');
    const stream = createReadStream(file);
    stream.on('error', reject);
    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => resolve(hash.digest('hex')));
  });
}

async function mapLimit(values, limit, worker) {
  const output = new Array(values.length);
  let cursor = 0;
  async function consume() {
    while (cursor < values.length) {
      const index = cursor;
      cursor += 1;
      output[index] = await worker(values[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, values.length) }, consume));
  return output;
}

function routeIndex(routing) {
  const index = new Map();
  for (const route of routing.routes ?? []) {
    for (const hash of route.source_sha256 ?? []) {
      if (index.has(hash)) throw new Error(`Empreinte présente dans plusieurs routes : ${hash}`);
      index.set(hash, route);
    }
  }
  return index;
}

async function loadDescriptions(directory) {
  const descriptions = [];
  for (const file of await jsonFiles(directory)) {
    const value = await readJson(file);
    if (!value.batch && !value.source_sha256 && !value.sorting) continue;
    descriptions.push({ file, value });
  }
  return descriptions;
}

function deriveEntries(descriptions, batch) {
  return descriptions.map(({ value }) => ({
    path: value.source_file,
    source_file: value.source_file,
    sha256: value.source_sha256,
    batch,
  }));
}

function aggregate(operations) {
  const subjects = new Map();
  for (const operation of operations) {
    const key = `${operation.target_domain}/${operation.target_subject}`;
    const item = subjects.get(key) ?? {
      domain: operation.target_domain,
      subject: operation.target_subject,
      cards: 0,
      target_exists: operation.target_exists,
      statuses: new Set(),
    };
    item.cards += 1;
    item.statuses.add(operation.status);
    subjects.set(key, item);
  }
  const subjectRows = [...subjects.values()]
    .map((item) => ({ ...item, statuses: [...item.statuses].sort() }))
    .sort((a, b) => a.domain.localeCompare(b.domain, 'fr') || a.subject.localeCompare(b.subject, 'fr'));
  const domains = new Map();
  for (const subject of subjectRows) {
    const item = domains.get(subject.domain) ?? { domain: subject.domain, cards: 0, subjects: 0, new_subjects: 0 };
    item.cards += subject.cards;
    item.subjects += 1;
    if (!subject.target_exists) item.new_subjects += 1;
    domains.set(subject.domain, item);
  }
  return {
    domains: [...domains.values()].sort((a, b) => a.domain.localeCompare(b.domain, 'fr')),
    subjects: subjectRows,
  };
}

export async function buildSortPlan(rawOptions) {
  const options = {
    descriptions: DEFAULT_DESCRIPTIONS,
    routing: DEFAULT_ROUTING,
    ...rawOptions,
  };
  const descriptionsRoot = path.resolve(options.descriptions);
  const targetRoot = path.resolve(options.target);
  const routingFile = path.resolve(options.routing);
  const manifestFile = options.manifest ? path.resolve(options.manifest) : null;
  const manifest = manifestFile ? await readJson(manifestFile) : null;
  const sourceOption = options.source ?? manifest?.root;
  if (!sourceOption) throw new Error('Aucune racine source disponible');
  const sourceRoot = path.resolve(sourceOption);

  const allDescriptions = await loadDescriptions(descriptionsRoot);
  const availableBatches = [...new Set(allDescriptions.map(({ value }) => value.batch).filter(Boolean))].sort();
  const batch = options.batch ?? manifest?.batch ?? (availableBatches.length === 1 ? availableBatches[0] : null);
  if (!batch) throw new Error(`Lot indéterminé parmi : ${availableBatches.join(', ') || 'aucun'}`);
  const descriptions = allDescriptions.filter(({ value }) => value.batch === batch);
  if (!descriptions.length) throw new Error(`Aucune description pour le lot ${batch}`);

  const entries = manifest ? manifest.entries : deriveEntries(descriptions, batch);
  if (!Array.isArray(entries) || !entries.length) throw new Error('Le lot ne contient aucune entrée');
  if (manifest?.batch !== undefined && manifest.batch !== batch) {
    throw new Error(`Le manifeste porte le lot ${manifest.batch}, pas ${batch}`);
  }

  const descriptionByHash = new Map();
  for (const description of descriptions) {
    const hash = description.value.source_sha256;
    if (!/^[a-f0-9]{64}$/.test(hash ?? '')) throw new Error(`Empreinte absente ou invalide : ${description.file}`);
    if (!description.value.sorting?.visual_reviewed) throw new Error(`Description non relue visuellement : ${description.file}`);
    if (descriptionByHash.has(hash)) throw new Error(`Deux descriptions portent l'empreinte ${hash}`);
    descriptionByHash.set(hash, description);
  }

  const routing = await readJson(routingFile);
  if (routing.batch !== batch) throw new Error(`La table de routage porte le lot ${routing.batch}, pas ${batch}`);
  const routes = routeIndex(routing);
  const entryHashes = new Set();
  const errors = [];
  const provisional = [];

  for (const entry of entries) {
    const hash = entry.sha256;
    if (!/^[a-f0-9]{64}$/.test(hash ?? '')) { errors.push(`Empreinte de manifeste invalide : ${hash}`); continue; }
    if (entryHashes.has(hash)) { errors.push(`Empreinte répétée dans le manifeste : ${hash}`); continue; }
    entryHashes.add(hash);
    const description = descriptionByHash.get(hash);
    const route = routes.get(hash);
    if (!description) { errors.push(`Description absente pour ${hash} (${entry.source_file ?? entry.path})`); continue; }
    if (!route) { errors.push(`Route absente pour ${hash} (${entry.source_file ?? entry.path})`); continue; }
    if (route.confidence === 'ambiguous') { errors.push(`Route ambiguë pour ${hash}`); continue; }

    try {
      const relativeSource = entry.path ?? entry.source_file;
      if (!relativeSource) throw new Error(`Chemin source absent pour ${hash}`);
      const imageSource = inside(sourceRoot, path.resolve(sourceRoot, relativeSource), 'La source');
      const targetDirectory = safeTarget(targetRoot, route.target_domain, route.target_subject);
      provisional.push({
        sha256: hash,
        source_file: entry.source_file ?? path.basename(relativeSource),
        image_source: imageSource,
        image_target: path.join(targetDirectory, path.basename(relativeSource)),
        description_source: description.file,
        description_target: path.join(targetDirectory, path.basename(description.file)),
        target_directory: targetDirectory,
        target_domain: route.target_domain,
        target_subject: route.target_subject,
        status: route.status,
      });
    } catch (error) {
      errors.push(error.message);
    }
  }

  const plannedTargets = new Map();
  await mapLimit(provisional, 8, async (operation) => {
    for (const destination of [operation.image_target, operation.description_target]) {
      const key = path.normalize(destination).toLowerCase();
      if (plannedTargets.has(key)) errors.push(`Deux opérations visent ${destination}`);
      else plannedTargets.set(key, operation.sha256);
      try { await fs.access(destination); errors.push(`Écrasement refusé : ${destination}`); } catch (error) {
        if (error.code !== 'ENOENT') errors.push(`Destination incontrôlable ${destination} : ${error.message}`);
      }
    }
    try {
      const stat = await fs.stat(operation.image_source);
      if (!stat.isFile()) errors.push(`Source non fichier : ${operation.image_source}`);
      else {
        const actual = await sha256(operation.image_source);
        if (actual !== operation.sha256) errors.push(`SHA-256 différent pour ${operation.image_source} : ${actual}`);
      }
    } catch (error) {
      errors.push(`Image source introuvable ${operation.image_source} : ${error.message}`);
    }
    try {
      operation.target_exists = (await fs.stat(operation.target_directory)).isDirectory();
    } catch (error) {
      if (error.code === 'ENOENT') operation.target_exists = false;
      else errors.push(`Cible incontrôlable ${operation.target_directory} : ${error.message}`);
    }
  });

  if (entryHashes.size !== provisional.length && !errors.length) {
    errors.push(`${entryHashes.size} entrées mais ${provisional.length} opérations`);
  }
  if (errors.length) {
    throw new Error(`Prévalidation refusée (${errors.length} problème(s)) :\n- ${errors.join('\n- ')}`);
  }

  const { domains, subjects } = aggregate(provisional);
  const unclassified = provisional.filter((item) => item.target_domain === '_a-classer').length;
  const newFolders = subjects.filter((item) => !item.target_exists);
  return {
    version: 1,
    mode: options.apply ? 'apply' : 'dry-run',
    batch,
    manifest: manifestFile,
    source_root: sourceRoot,
    target_root: targetRoot,
    descriptions_directory: descriptionsRoot,
    routing: routingFile,
    totals: {
      input_entries: entries.length,
      matched_descriptions: provisional.length,
      planned_images: provisional.length,
      classified: provisional.length - unclassified,
      unclassified,
      subjects: subjects.length,
      existing_subjects: subjects.length - newFolders.length,
      new_subjects: newFolders.length,
      out_of_plan: newFolders.filter((item) => item.domain !== '_a-classer').reduce((sum, item) => sum + item.cards, 0),
    },
    domains,
    subjects,
    operations: provisional,
  };
}

export async function applySortPlan(plan) {
  const created = [];
  try {
    for (const operation of plan.operations) {
      await fs.mkdir(operation.target_directory, { recursive: true });
      await fs.copyFile(operation.image_source, operation.image_target, constants.COPYFILE_EXCL);
      created.push(operation.image_target);
      await fs.copyFile(operation.description_source, operation.description_target, constants.COPYFILE_EXCL);
      created.push(operation.description_target);
      const copiedHash = await sha256(operation.image_target);
      if (copiedHash !== operation.sha256) throw new Error(`Copie corrompue : ${operation.image_target}`);
    }
  } catch (error) {
    await Promise.allSettled(created.map((file) => fs.rm(file)));
    throw new Error(`Versement annulé avant suppression des sources : ${error.message}`);
  }

  const removalErrors = [];
  for (const operation of plan.operations) {
    try { await fs.unlink(operation.image_source); } catch (error) {
      removalErrors.push(`${operation.image_source} : ${error.message}`);
    }
  }
  if (removalErrors.length) {
    throw new Error(`Copies vérifiées, mais ${removalErrors.length} source(s) n'ont pas été retirées :\n- ${removalErrors.join('\n- ')}`);
  }
}

function printablePlan(plan, details) {
  const lines = [
    `${plan.totals.input_entries} entrées, ${plan.totals.planned_images} images planifiées, 0 erreur`,
    `${plan.totals.subjects} sujets : ${plan.totals.existing_subjects} existants, ${plan.totals.new_subjects} nouveaux`,
    `${plan.totals.classified} classées, ${plan.totals.unclassified} à classer, ${plan.totals.out_of_plan} fiches hors plan`,
    '',
    'Totaux par domaine :',
    ...plan.domains.map((item) => `  ${item.domain}: ${item.cards} fiches, ${item.subjects} sujets, ${item.new_subjects} nouveaux`),
  ];
  if (details) {
    lines.push('', 'Totaux par sujet:', ...plan.subjects.map((item) =>
      `  ${item.domain}/${item.subject}: ${item.cards} fiche(s), ${item.target_exists ? 'existant' : 'nouveau'}`));
  }
  return lines.join('\n');
}

export async function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  if (options.help) { console.log(usage()); return; }
  const plan = await buildSortPlan(options);
  console.log(printablePlan(plan, options.details));
  if (options.report) {
    const report = path.resolve(options.report);
    await fs.mkdir(path.dirname(report), { recursive: true });
    await fs.writeFile(report, `${JSON.stringify(plan, null, 2)}\n`);
    console.log(`\nRapport écrit : ${report}`);
  }
  if (!options.apply) {
    console.log('\nEssai à blanc : aucun fichier déplacé. Ajouter --apply après validation.');
    return;
  }
  await applySortPlan(plan);
  console.log(`\nFait : ${plan.operations.length} images déplacées et descriptions copiées dans ${plan.target_root}.`);
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (invoked) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
