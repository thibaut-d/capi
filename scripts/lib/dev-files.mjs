// État privé de chaque copie. Ne jamais rechercher des candidats par motif dans tmp/.
import { createHash, randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import {
  lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync,
  renameSync, rmSync, rmdirSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { git } from './dev-lock.mjs';

export const sha = data => createHash('sha256').update(data).digest('hex');
export const web = root => join(root, 'apps/web');
export const dist = root => join(web(root), 'dist');
export const state = root => join(web(root), '.capi-dev');

export function plainDirectory(path) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isDirectory() || relative(resolve(path), realpathSync.native(path))) {
    throw new Error('Dossier ou parent redirigé, opération refusée : ' + path);
  }
  return true;
}

export function scratch(root, kind) {
  const dir = state(root);
  if (!plainDirectory(dir)) {
    if (!plainDirectory(web(root))) throw new Error('Dossier web absent');
    mkdirSync(dir);
  }
  return mkdtempSync(join(dir, kind + '-'));
}

export function readStamp(file) {
  try {
    if (!lstatSync(file).isFile()) return null;
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

export function writeStamp(file, data) {
  const tmp = file + '.' + randomUUID() + '.new';
  writeFileSync(tmp, JSON.stringify(data), { flag: 'wx' });
  renameSync(tmp, file);
}

// Chemin et empreinte de chaque fichier, y compris les ajouts hors Git.
// Ne suit ni les liens ni les jonctions Windows.
export async function fingerprint(dir, entries = [''], inputs = false) {
  const files = [];
  function walk(name) {
    const path = join(dir, name);
    const info = lstatSync(path);
    if (info.isDirectory()) {
      for (const child of readdirSync(path).sort()) {
        if (inputs && child === 'node_modules') continue;
        if (child.toLowerCase() === '.git') throw new Error('Dépôt imbriqué : ' + path);
        walk(name ? name + '/' + child : child);
      }
    } else if (info.isFile() && (inputs || info.nlink === 1)) {
      files.push({ name, size: info.size });
    } else {
      throw new Error('Lien ou fichier spécial : ' + path);
    }
  }
  for (const name of entries) walk(name);
  // Quatre lectures au maximum. L'ordre des fins de lecture ne change pas la clé.
  const pending = files.values();
  async function consume() {
    for (const file of pending) {
      const data = await readFile(join(dir, file.name));
      if (data.length !== file.size) throw new Error('Taille modifiée : ' + file.name);
      file.hash = sha(data);
    }
  }
  await Promise.all(Array.from({ length: 4 }, consume));
  const hash = createHash('sha256');
  let bytes = 0;
  for (const file of files) {
    hash.update(JSON.stringify([file.name, file.hash]));
    bytes += file.size;
  }
  return { digest: hash.digest('hex'), files, bytes };
}

export function assertUntracked(root, dir) {
  if (git(root, 'ls-files', '-z', '--', relative(root, dir))) {
    throw new Error('Fichiers versionnés, opération refusée : ' + dir);
  }
}

// Seulement pour un répertoire privé alloué par mkdtemp dans la tâche en cours,
// ou un ancien résultat dont la totalité vient d'être vérifiée.
export function discard(root, dir) {
  if (resolve(dir, '..') !== state(root) || !plainDirectory(dir)) throw new Error('Cible refusée : ' + dir);
  rmSync(dir, { recursive: true, maxRetries: 6, retryDelay: 200 });
}

export async function keepReport(root, dir) {
  const { digest } = await fingerprint(dir);
  writeStamp(dir + '.json', { digest });
  console.warn('Rapport conservé :', dir);
}

// Aucun chemin fourni par la ligne de commande ou par le contenu des reçus.
export async function clean(root, { apply, includeBuild, log = console.log }) {
  const dir = state(root);
  let bytes = 0;
  let count = 0;
  async function consider(path, stampPath) {
    const stamp = readStamp(stampPath);
    if (!stamp?.digest || !plainDirectory(path)) return;
    let snapshot;
    try {
      assertUntracked(root, path);
      assertUntracked(root, stampPath);
      snapshot = await fingerprint(path);
      if (snapshot.digest !== stamp.digest) throw new Error('contenu modifié');
    } catch (error) {
      log('Conservé', path, error.message);
      return;
    }
    for (const file of snapshot.files) log(relative(root, join(path, file.name)), file.size, 'octets');
    if (apply) {
      // Ne pas effacer de fichier ajouté entre l'inventaire et la suppression.
      if ((await fingerprint(path)).digest !== stamp.digest) throw new Error('Modification pendant le nettoyage');
      const parents = new Set([path]);
      for (const { name } of snapshot.files) {
        const file = join(path, name);
        unlinkSync(file);
        for (let p = resolve(file, '..'); p !== path; p = resolve(p, '..')) parents.add(p);
      }
      for (const p of [...parents].sort((a, b) => b.length - a.length)) {
        if (!readdirSync(p).length) rmdirSync(p);
      }
      unlinkSync(stampPath);
    }
    bytes += snapshot.bytes;
    count += snapshot.files.length;
  }
  if (plainDirectory(dir)) {
    for (const name of readdirSync(dir).sort()) {
      if (/^(e2e|lighthouse|chrome)-[A-Za-z0-9]{6}$/.test(name)) {
        await consider(join(dir, name), join(dir, name + '.json'));
      }
    }
    if (includeBuild) await consider(dist(root), join(dir, 'build.json'));
  }
  log(apply ? 'Nettoyé' : 'Simulation', count, 'fichier(s),', bytes, 'octets,', (bytes / 2 ** 20).toFixed(2), 'Mio');
  return { bytes, count };
}

// Ancien export LHCI : chaque .report.html est reproductible depuis son JSON.
// En garder la preuve par comparaison intégrale, sans toucher au dernier audit.
export async function legacyHTML(root, { apply, log = console.log }, render) {
  const dir = join(web(root), '.lighthouseci');
  if (!plainDirectory(dir)) return;
  const manifest = readStamp(join(dir, 'manifest.json'));
  if (!Array.isArray(manifest) || !manifest.length) return;
  const current = new Set(manifest.map(entry => basename(entry.htmlPath)));
  const tracked = new Set(git(root, 'ls-files', '-z', '--', relative(root, dir)).split('\0').map(p => basename(p)));
  if (!render) {
    const cli = createRequire(realpathSync(join(web(root), 'node_modules/@lhci/cli/package.json')));
    render = cli('@lhci/utils/src/saved-reports.js').getHTMLReportForLHR;
  }
  let bytes = 0;
  let count = 0;
  for (const name of readdirSync(dir).sort()) {
    if (!/^localhost-(app|fr_varietes(_carolina_reaper)?)_index_html-\d{4}(_\d{2}){5}\.report\.html$/.test(name)
      || current.has(name) || tracked.has(name)) continue;
    const html = join(dir, name);
    const json = html.slice(0, -4) + 'json';
    const original = readStamp(json);
    const stat = lstatSync(html);
    if (!original?.lighthouseVersion || !stat.isFile() || stat.nlink !== 1) continue;
    const expected = Buffer.from(await render(original));
    if (!expected.equals(readFileSync(html))) continue;
    log(relative(root, html), expected.length, 'octets');
    if (apply) {
      if (!plainDirectory(dir) || !lstatSync(json).isFile() || !lstatSync(html).isFile() ||
          !expected.equals(readFileSync(html)) || !expected.equals(Buffer.from(await render(readStamp(json))))) {
        throw new Error('Rapport modifié pendant le nettoyage');
      }
      unlinkSync(html);
    }
    count++;
    bytes += expected.length;
  }
  log(apply ? 'HTML retirés' : 'Simulation HTML', count, 'fichier(s),', bytes, 'octets,', (bytes / 2 ** 20).toFixed(2), 'Mio');
  return { bytes, count };
}
