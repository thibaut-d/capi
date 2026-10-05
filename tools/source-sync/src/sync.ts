import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import {
  copyFile,
  mkdir,
  open,
  readFile,
  rename,
  rm,
  stat,
  utimes,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const CONFIG_NAME = 'capi-source-sync.json';
const MANIFEST_NAME = 'manifest.json';
const FILES_DIRECTORY = 'files';
const HISTORY_DIRECTORY = 'history';
const SUPPORTED_ROOT = 'sources/';

type Log = (message: string) => void;

interface Configuration {
  backupDirectory: string;
  version: 1;
}

interface ManifestEntry {
  bytes: number;
  path: string;
  sha256: string;
  sourceModifiedAt: string;
}

interface Manifest {
  files: ManifestEntry[];
  repository: 'capsicum';
  updatedAt: string;
  version: 1;
}

interface LocalFile {
  absolutePath: string;
  bytes: number;
  modifiedAt: string;
  path: string;
}

export interface SyncStatus {
  conflicts: string[];
  localOnly: string[];
  missingFromBackup: string[];
  remoteOnly: string[];
  synchronized: number;
}

export interface BackupResult {
  copied: number;
  preservedRemoteOnly: number;
  skipped: number;
}

export interface RestoreResult {
  conflicts: string[];
  copied: number;
  overwritten: number;
  skipped: number;
}

function git(root: string, args: string[]): string {
  const result = spawnSync('git', args, {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || 'Commande Git impossible').trim());
  }
  return result.stdout;
}

export function findRepositoryRoot(cwd = process.cwd()): string {
  return path.resolve(git(cwd, ['rev-parse', '--show-toplevel']).trim());
}

function configurationPath(root: string): string {
  const rawGitDirectory = git(root, ['rev-parse', '--git-dir']).trim();
  const gitDirectory = path.isAbsolute(rawGitDirectory)
    ? rawGitDirectory
    : path.resolve(root, rawGitDirectory);
  return path.join(gitDirectory, CONFIG_NAME);
}

function isInside(parent: string, candidate: string): boolean {
  const relative = path.relative(parent, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

export async function saveConfiguration(root: string, backupDirectory: string): Promise<string> {
  const absoluteBackupDirectory = path.resolve(backupDirectory);
  if (isInside(root, absoluteBackupDirectory)) {
    throw new Error('Le dossier de sauvegarde doit être hors du dépôt Capi.');
  }
  await mkdir(absoluteBackupDirectory, { recursive: true });
  await mkdir(path.join(absoluteBackupDirectory, FILES_DIRECTORY), { recursive: true });
  const configuration: Configuration = { backupDirectory: absoluteBackupDirectory, version: 1 };
  await writeJsonAtomic(configurationPath(root), configuration);
  const manifestPath = path.join(absoluteBackupDirectory, MANIFEST_NAME);
  if (!(await exists(manifestPath))) {
    await writeJsonAtomic(manifestPath, emptyManifest());
  }
  return absoluteBackupDirectory;
}

async function loadConfiguration(root: string): Promise<Configuration> {
  const environmentDirectory = process.env.CAPI_SOURCES_DRIVE_DIR;
  if (environmentDirectory) {
    return { backupDirectory: path.resolve(environmentDirectory), version: 1 };
  }
  try {
    const value = JSON.parse(await readFile(configurationPath(root), 'utf8')) as Configuration;
    if (value.version !== 1 || typeof value.backupDirectory !== 'string') throw new Error();
    return value;
  } catch {
    throw new Error(
      'Sauvegarde non configurée. Lancez pnpm sources:configure -- "G:\\Mon Drive\\Capi-sources".',
    );
  }
}

function emptyManifest(): Manifest {
  return {
    files: [],
    repository: 'capsicum',
    updatedAt: new Date(0).toISOString(),
    version: 1,
  };
}

async function loadManifest(backupDirectory: string): Promise<Manifest> {
  const manifestPath = path.join(backupDirectory, MANIFEST_NAME);
  try {
    const value = JSON.parse(await readFile(manifestPath, 'utf8')) as Manifest;
    if (value.version !== 1 || value.repository !== 'capsicum' || !Array.isArray(value.files)) {
      throw new Error('format inconnu');
    }
    for (const entry of value.files) validateRelativeSourcePath(entry.path);
    return value;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return emptyManifest();
    throw new Error(`Manifeste de sauvegarde illisible : ${String(error)}`);
  }
}

function validateRelativeSourcePath(relativePath: string): void {
  const normalized = relativePath.replaceAll('\\', '/');
  if (
    normalized !== relativePath ||
    !normalized.startsWith(SUPPORTED_ROOT) ||
    normalized.includes('/../') ||
    normalized.endsWith('/..') ||
    path.posix.isAbsolute(normalized)
  ) {
    throw new Error(`Chemin de sauvegarde refusé : ${relativePath}`);
  }
}

async function listLocalIgnoredFiles(root: string): Promise<LocalFile[]> {
  const output = git(root, [
    'ls-files',
    '--others',
    '--ignored',
    '--exclude-standard',
    '-z',
    '--',
    'sources',
  ]);
  const files: LocalFile[] = [];
  for (const relativePath of output.split('\0').filter(Boolean)) {
    validateRelativeSourcePath(relativePath);
    const absolutePath = path.join(root, ...relativePath.split('/'));
    const information = await stat(absolutePath);
    if (!information.isFile()) continue;
    files.push({
      absolutePath,
      bytes: information.size,
      modifiedAt: information.mtime.toISOString(),
      path: relativePath,
    });
  }
  return files.sort((left, right) => left.path.localeCompare(right.path));
}

function backupFilePath(backupDirectory: string, relativePath: string): string {
  validateRelativeSourcePath(relativePath);
  return path.join(backupDirectory, FILES_DIRECTORY, ...relativePath.split('/'));
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await stat(filePath);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}

async function sha256(filePath: string): Promise<string> {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

async function writeJsonAtomic(filePath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  const temporaryPath = `${filePath}.${process.pid}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  await rm(filePath, { force: true });
  await rename(temporaryPath, filePath);
}

async function copyAtomic(source: string, destination: string): Promise<void> {
  await mkdir(path.dirname(destination), { recursive: true });
  const temporaryPath = `${destination}.${process.pid}.tmp`;
  await copyFile(source, temporaryPath);
  await rm(destination, { force: true });
  await rename(temporaryPath, destination);
}

function historyStamp(): string {
  return new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
}

async function archiveExisting(
  backupDirectory: string,
  existingPath: string,
  relativePath: string,
  stamp: string,
  prefix = '',
): Promise<void> {
  if (!(await exists(existingPath))) return;
  const archivePath = path.join(
    backupDirectory,
    HISTORY_DIRECTORY,
    stamp,
    prefix,
    ...relativePath.split('/'),
  );
  await mkdir(path.dirname(archivePath), { recursive: true });
  await copyFile(existingPath, archivePath);
}

async function acquireLock(root: string): Promise<() => Promise<void>> {
  const lockPath = path.join(path.dirname(configurationPath(root)), 'capi-source-sync.lock');
  let handle;
  try {
    handle = await open(lockPath, 'wx');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      throw new Error('Une synchronisation des sources est déjà en cours.');
    }
    throw error;
  }
  await handle.writeFile(`${process.pid}\n`);
  return async () => {
    await handle.close();
    await rm(lockPath, { force: true });
  };
}

export async function inspectStatus(root: string): Promise<SyncStatus> {
  const { backupDirectory } = await loadConfiguration(root);
  const manifest = await loadManifest(backupDirectory);
  const localFiles = await listLocalIgnoredFiles(root);
  const localByPath = new Map(localFiles.map((file) => [file.path, file]));
  const manifestByPath = new Map(manifest.files.map((file) => [file.path, file]));
  const result: SyncStatus = {
    conflicts: [],
    localOnly: [],
    missingFromBackup: [],
    remoteOnly: [],
    synchronized: 0,
  };

  for (const local of localFiles) {
    const saved = manifestByPath.get(local.path);
    if (!saved) {
      result.localOnly.push(local.path);
      continue;
    }
    const remotePath = backupFilePath(backupDirectory, local.path);
    if (!(await exists(remotePath))) {
      result.missingFromBackup.push(local.path);
      continue;
    }
    const remoteInformation = await stat(remotePath);
    if (remoteInformation.size !== saved.bytes) {
      result.missingFromBackup.push(local.path);
      continue;
    }
    if (local.bytes === saved.bytes && local.modifiedAt === saved.sourceModifiedAt) {
      result.synchronized += 1;
      continue;
    }
    const localHash = await sha256(local.absolutePath);
    if (localHash === saved.sha256) result.synchronized += 1;
    else result.conflicts.push(local.path);
  }

  for (const saved of manifest.files) {
    if (!localByPath.has(saved.path)) result.remoteOnly.push(saved.path);
  }
  return result;
}

export async function backupSources(root: string, log: Log = console.log): Promise<BackupResult> {
  const release = await acquireLock(root);
  try {
    const { backupDirectory } = await loadConfiguration(root);
    const manifest = await loadManifest(backupDirectory);
    const oldByPath = new Map(manifest.files.map((file) => [file.path, file]));
    const localFiles = await listLocalIgnoredFiles(root);
    const localPaths = new Set(localFiles.map((file) => file.path));
    const nextByPath = new Map<string, ManifestEntry>();
    const stamp = historyStamp();
    let copied = 0;
    let skipped = 0;

    log(`${localFiles.length} fichier(s) hors Git à examiner.`);
    for (const local of localFiles) {
      const destination = backupFilePath(backupDirectory, local.path);
      const old = oldByPath.get(local.path);
      const destinationExists = await exists(destination);
      if (
        old &&
        destinationExists &&
        local.bytes === old.bytes &&
        local.modifiedAt === old.sourceModifiedAt &&
        (await stat(destination)).size === old.bytes
      ) {
        nextByPath.set(local.path, old);
        skipped += 1;
        continue;
      }

      const hash = await sha256(local.absolutePath);
      if (old && destinationExists && hash === old.sha256 && (await stat(destination)).size === old.bytes) {
        nextByPath.set(local.path, { ...old, sourceModifiedAt: local.modifiedAt });
        skipped += 1;
        continue;
      }

      if (destinationExists) {
        await archiveExisting(backupDirectory, destination, local.path, stamp);
      }
      await copyAtomic(local.absolutePath, destination);
      nextByPath.set(local.path, {
        bytes: local.bytes,
        path: local.path,
        sha256: hash,
        sourceModifiedAt: local.modifiedAt,
      });
      copied += 1;
      log(`Sauvegardé : ${local.path}`);
    }

    let preservedRemoteOnly = 0;
    for (const saved of manifest.files) {
      if (localPaths.has(saved.path)) continue;
      if (await exists(backupFilePath(backupDirectory, saved.path))) {
        nextByPath.set(saved.path, saved);
        preservedRemoteOnly += 1;
      }
    }

    const nextManifest: Manifest = {
      files: [...nextByPath.values()].sort((left, right) => left.path.localeCompare(right.path)),
      repository: 'capsicum',
      updatedAt: new Date().toISOString(),
      version: 1,
    };
    await writeJsonAtomic(path.join(backupDirectory, MANIFEST_NAME), nextManifest);
    return { copied, preservedRemoteOnly, skipped };
  } finally {
    await release();
  }
}

export async function restoreSources(
  root: string,
  overwrite: boolean,
  log: Log = console.log,
): Promise<RestoreResult> {
  const release = await acquireLock(root);
  try {
    const { backupDirectory } = await loadConfiguration(root);
    const manifest = await loadManifest(backupDirectory);
    const stamp = historyStamp();
    const result: RestoreResult = { conflicts: [], copied: 0, overwritten: 0, skipped: 0 };
    log(`${manifest.files.length} fichier(s) dans la sauvegarde.`);

    for (const saved of manifest.files) {
      const source = backupFilePath(backupDirectory, saved.path);
      if (!(await exists(source)) || (await stat(source)).size !== saved.bytes) {
        throw new Error(`Sauvegarde absente ou incomplète : ${saved.path}`);
      }
      const destination = path.join(root, ...saved.path.split('/'));
      if (!(await exists(destination))) {
        await copyAtomic(source, destination);
        const modifiedAt = new Date(saved.sourceModifiedAt);
        await utimes(destination, modifiedAt, modifiedAt);
        result.copied += 1;
        log(`Restauré : ${saved.path}`);
        continue;
      }

      const destinationInformation = await stat(destination);
      if (destinationInformation.size === saved.bytes && (await sha256(destination)) === saved.sha256) {
        result.skipped += 1;
        continue;
      }
      if (!overwrite) {
        result.conflicts.push(saved.path);
        continue;
      }

      await archiveExisting(backupDirectory, destination, saved.path, stamp, 'avant-restauration');
      await copyAtomic(source, destination);
      const modifiedAt = new Date(saved.sourceModifiedAt);
      await utimes(destination, modifiedAt, modifiedAt);
      result.overwritten += 1;
      log(`Remplacé depuis la sauvegarde : ${saved.path}`);
    }
    return result;
  } finally {
    await release();
  }
}
