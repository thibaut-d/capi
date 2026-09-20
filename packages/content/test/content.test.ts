import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { varietySchema } from '../schemas/variety';
import { loadContent, getVariety, pick } from '../src/index';
import { buildVarietyIndex } from '../src/index-light';

describe('contenu', () => {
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
