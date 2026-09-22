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
    const reaper = idx.find((v) => v.id === 'carolina-reaper')!;
    expect(reaper).toMatchObject({ crop: 'chili', kind: 'variety', species: 'chinense', heightCm: [60, 100], tier: 'common' });
    expect(JSON.stringify(reaper)).not.toContain('tagline');
    // Une fiche « information seulement » n'a ni plante, ni traits, ni notes : l'index le montre.
    const info = idx.find((v) => v.id === 'pepper-x')!;
    expect(info).toMatchObject({ kind: 'infoOnly', scores: {} });
    expect(info.heightCm).toBeUndefined();
  });
});

// docs/content/variety-card-structure.md § 4.1 : ce que le schéma refuse tout seul, sans référentiel.
describe('schéma v4 d’une fiche', () => {
  const reaper = (): Record<string, unknown> => JSON.parse(readFileSync(new URL('../varieties/carolina-reaper.json', import.meta.url), 'utf8'));
  const refuse = (patch: Record<string, unknown>, path: string) => {
    const r = varietySchema.safeParse({ ...reaper(), ...patch });
    expect(r.success).toBe(false);
    expect(r.success ? [] : r.error.issues.map((i) => i.path.join('.'))).toContain(path);
  };
  it('accepte la fiche migrée', () => { expect(varietySchema.safeParse(reaper()).success).toBe(true); });
  it('exige le bloc de culture, les images et le marché sur une fiche variety', () => {
    refuse({ chili: undefined }, 'chili');
    refuse({ images: undefined }, 'images');
    refuse({ market: undefined }, 'market');
  });
  it('exige 1 à 2 highlights et 2 à 4 related', () => {
    refuse({ highlights: [] }, 'highlights');
    refuse({ related: ['a'] }, 'related');
    refuse({ related: ['a', 'b', 'c', 'd', 'e'] }, 'related');
  });
  it('exige un obtenteur nommé quand la variété est « maison », une génération quand elle est en sélection', () => {
    const market = reaper()['market'] as Record<string, unknown>;
    refuse({ market: { ...market, proprietary: true, breeder: undefined } }, 'market.breeder');
    refuse({ market: { ...market, stability: 'selection' } }, 'market.generation');
  });
  it('refuse une annotation sur un emplacement d’image inexistant ou nul, et un related sur soi-même', () => {
    refuse({ annotations: [{ image: 'poster', text: { fr: 'Là' } }] }, 'annotations');
    // `potScale` est déclaré mais vaut null : rien à annoter.
    refuse({ annotations: [{ image: 'potScale', text: { fr: 'Là' } }] }, 'annotations');
    refuse({ related: ['carolina-reaper', 'pepper-x'] }, 'related');
  });
  it('exige une date de lecture au format AAAA-MM-JJ sur un fournisseur', () => {
    const market = reaper()['market'] as { suppliers: Record<string, unknown>[] };
    const suppliers = market.suppliers.map((s, i) => (i === 0 ? { ...s, seen: '20/09/2026' } : s));
    refuse({ market: { ...market, suppliers } }, 'market.suppliers.0.seen');
  });
  it('refuse une espèce, un arôme ou une couleur hors énumération', () => {
    const chili = reaper()['chili'] as Record<string, unknown>;
    refuse({ chili: { ...chili, species: 'capsicum-inconnu' } }, 'chili.species');
    const taste = reaper()['taste'] as { aromas: Record<string, unknown> };
    refuse({ taste: { ...taste, aromas: { ...taste.aromas, tags: ['umami'] } } }, 'taste.aromas.tags.0');
  });
});
