import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  backupSources,
  inspectStatus,
  restoreSources,
  saveConfiguration,
} from '../src/sync.js';

const temporaryDirectories: string[] = [];

async function fixture(): Promise<{ backup: string; root: string }> {
  const parent = await mkdtemp(path.join(tmpdir(), 'capi-source-sync-'));
  temporaryDirectories.push(parent);
  const root = path.join(parent, 'repository');
  const backup = path.join(parent, 'drive', 'Capi-sources');
  await mkdir(path.join(root, 'sources', 'guide'), { recursive: true });
  execFileSync('git', ['init', '--quiet'], { cwd: root });
  await writeFile(path.join(root, '.gitignore'), 'sources/**/*.png\nsources/**/*.pdf\n');
  await writeFile(path.join(root, 'sources', 'guide', 'sources.md'), '# URL suivie par Git\n');
  execFileSync('git', ['add', '.gitignore', 'sources/guide/sources.md'], { cwd: root });
  await saveConfiguration(root, backup);
  return { backup, root };
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((directory) => rm(directory, { recursive: true })));
});

describe('synchronisation des sources hors Git', () => {
  it('sauvegarde seulement les fichiers ignorés et restaure un fichier local manquant', async () => {
    const { backup, root } = await fixture();
    const image = path.join(root, 'sources', 'guide', 'fiche.png');
    await writeFile(image, 'image-v1');

    const backedUp = await backupSources(root, () => undefined);
    expect(backedUp.copied).toBe(1);
    expect(await readFile(path.join(backup, 'files', 'sources', 'guide', 'fiche.png'), 'utf8')).toBe(
      'image-v1',
    );
    await expect(readFile(path.join(backup, 'files', 'sources', 'guide', 'sources.md'))).rejects.toThrow();

    await rm(image);
    const status = await inspectStatus(root);
    expect(status.remoteOnly).toEqual(['sources/guide/fiche.png']);
    const restored = await restoreSources(root, false, () => undefined);
    expect(restored.copied).toBe(1);
    expect(await readFile(image, 'utf8')).toBe('image-v1');
  });

  it('ne supprime pas de Drive un fichier supprimé localement', async () => {
    const { backup, root } = await fixture();
    const document = path.join(root, 'sources', 'guide', 'reference.pdf');
    await writeFile(document, 'document');
    await backupSources(root, () => undefined);
    await rm(document);

    const backedUpAgain = await backupSources(root, () => undefined);
    expect(backedUpAgain.preservedRemoteOnly).toBe(1);
    expect(await readFile(path.join(backup, 'files', 'sources', 'guide', 'reference.pdf'), 'utf8')).toBe(
      'document',
    );
  });

  it('signale un conflit et archive la copie locale avant un remplacement explicite', async () => {
    const { backup, root } = await fixture();
    const image = path.join(root, 'sources', 'guide', 'fiche.png');
    await writeFile(image, 'version-drive');
    await backupSources(root, () => undefined);
    await writeFile(image, 'version-locale-differente');

    const safeRestore = await restoreSources(root, false, () => undefined);
    expect(safeRestore.conflicts).toEqual(['sources/guide/fiche.png']);
    expect(await readFile(image, 'utf8')).toBe('version-locale-differente');

    const forcedRestore = await restoreSources(root, true, () => undefined);
    expect(forcedRestore.overwritten).toBe(1);
    expect(await readFile(image, 'utf8')).toBe('version-drive');
    const history = path.join(backup, 'history');
    expect(await readFile((await findFile(history, 'fiche.png')), 'utf8')).toBe('version-locale-differente');
  });
});

async function findFile(directory: string, name: string): Promise<string> {
  const { readdir } = await import('node:fs/promises');
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const candidate = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      try {
        return await findFile(candidate, name);
      } catch {
        // Continuer dans le dossier suivant.
      }
    } else if (entry.name === name) {
      return candidate;
    }
  }
  throw new Error(`${name} absent de ${directory}`);
}
