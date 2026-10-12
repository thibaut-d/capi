import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { applySortPlan, buildSortPlan, parseArgs } from '../../../scripts/sort-draft-cards.mjs';

const roots: string[] = [];

async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), 'capi-sort-draft-cards-'));
  roots.push(root);
  const source = path.join(root, 'source');
  const descriptions = path.join(root, 'descriptions');
  const target = path.join(root, 'target');
  await Promise.all([mkdir(source), mkdir(descriptions), mkdir(target)]);
  const image = Buffer.from('image-fixture');
  const hash = createHash('sha256').update(image).digest('hex');
  await writeFile(path.join(source, 'fiche.png'), image);
  await writeFile(path.join(descriptions, 'fiche.json'), JSON.stringify({
    source_file: 'fiche.png',
    batch: 'lot-test',
    source_sha256: hash,
    sorting: { visual_reviewed: true },
  }));
  await writeFile(path.join(descriptions, 'ancienne.json'), JSON.stringify({ source_file: 'ancienne.png' }));
  const manifest = path.join(root, 'manifest.json');
  await writeFile(manifest, JSON.stringify({
    batch: 'lot-test',
    root: source,
    entries: [{ path: 'fiche.png', source_file: 'fiche.png', sha256: hash }],
  }));
  const routing = path.join(root, 'routing.json');
  await writeFile(routing, JSON.stringify({
    batch: 'lot-test',
    routes: [{
      target_domain: '01-bases',
      target_subject: 'sujet-test',
      status: 'new-subject',
      confidence: 'reviewed',
      source_sha256: [hash],
    }],
  }));
  return { root, source, descriptions, target, manifest, routing, hash, image };
}

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe('sort-draft-cards', () => {
  test('prépare uniquement les empreintes du manifeste et expose les totaux par sujet', async () => {
    const data = await fixture();
    const plan = await buildSortPlan({
      manifest: data.manifest,
      descriptions: data.descriptions,
      routing: data.routing,
      target: data.target,
    });

    expect(plan.totals).toMatchObject({
      input_entries: 1,
      matched_descriptions: 1,
      planned_images: 1,
      subjects: 1,
      new_subjects: 1,
      out_of_plan: 1,
    });
    expect(plan.subjects).toEqual([expect.objectContaining({
      domain: '01-bases', subject: 'sujet-test', cards: 1, target_exists: false,
    })]);
  });

  test('refuse une destination existante avant tout déplacement', async () => {
    const data = await fixture();
    const destination = path.join(data.target, '01-bases', 'sujet-test');
    await mkdir(destination, { recursive: true });
    await writeFile(path.join(destination, 'fiche.png'), 'déjà présent');

    await expect(buildSortPlan({
      manifest: data.manifest,
      descriptions: data.descriptions,
      routing: data.routing,
      target: data.target,
    })).rejects.toThrow(/Écrasement refusé/);
    expect(await readFile(path.join(data.source, 'fiche.png'))).toEqual(data.image);
  });

  test('accepte un répertoire de descriptions de lot et applique une copie vérifiée', async () => {
    const data = await fixture();
    const plan = await buildSortPlan({
      descriptions: data.descriptions,
      source: data.source,
      routing: data.routing,
      target: data.target,
      apply: true,
    });
    await applySortPlan(plan);

    const destination = path.join(data.target, '01-bases', 'sujet-test');
    expect(await readFile(path.join(destination, 'fiche.png'))).toEqual(data.image);
    expect(JSON.parse(await readFile(path.join(destination, 'fiche.json'), 'utf8')).source_sha256).toBe(data.hash);
    await expect(stat(path.join(data.source, 'fiche.png'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  test('garde la compatibilité avec les deux arguments positionnels', () => {
    expect(parseArgs(['source', 'cible'])).toMatchObject({ source: 'source', target: 'cible', apply: false });
  });
});
