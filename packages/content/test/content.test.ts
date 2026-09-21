import { describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { glossarySchema } from '../schemas/glossary';
import { varietySchema } from '../schemas/variety';
import { pick, buildVarietyIndex } from '../src/index';
import { loadContent, getVariety, loadDir } from '../src/node';

describe('contenu', () => {
  it('refuse un fichier dont le nom diffère de son id', () => {
    const dir = mkdtempSync(join(tmpdir(), 'capi-content-'));
    try {
      const term = { term: { fr: 'Capsaïcine' }, definition: { fr: 'La molécule du piquant.' } };
      writeFileSync(join(dir, 'capsaicine.json'), JSON.stringify({ id: 'capsaicine', ...term }));
      writeFileSync(join(dir, 'mal-nomme.json'), JSON.stringify({ id: 'autre-id', ...term }));
      expect(() => loadDir(pathToFileURL(dir), glossarySchema)).toThrow(/mal-nomme\.json.*autre-id/);
      rmSync(join(dir, 'mal-nomme.json'));
      expect(loadDir(pathToFileURL(dir), glossarySchema).map((g) => g.id)).toEqual(['capsaicine']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it('refuse une fiche sans fr ni id', () => {
    const invalid = JSON.parse(readFileSync(new URL('../__fixtures__/invalid-variety.json', import.meta.url), 'utf8'));
    const r = varietySchema.safeParse(invalid);
    expect(r.success).toBe(false);
    const paths = r.success ? [] : r.error.issues.map((i) => i.path.join('.'));
    expect(paths).toContain('name.fr');
  });
  it('charge le contenu de la tranche', () => {
    const c = loadContent();
    expect(c.crops.map((x) => x.id)).toEqual(['chili']);
    expect(getVariety('carolina-reaper')?.crop).toBe('chili');
    expect(c.paths[0]?.id).toBe('commencer');
    expect(c.paths[0]?.pages.every((id) => c.pages.some((p) => p.id === id))).toBe(true);
    expect(c.setups.map((s) => s.id)).toContain('etagere-led-coco');
  });
  it('retombe sur fr', () => {
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'de')).toBe('Piment');
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'en')).toBe('Pepper');
  });
  it('construit un index léger sans les textes longs', () => {
    const idx = buildVarietyIndex(loadContent().varieties);
    expect(idx[0]).toMatchObject({ id: 'carolina-reaper', crop: 'chili', heightCm: [60, 100] });
    expect(JSON.stringify(idx[0])).not.toContain('tagline');
  });
});
