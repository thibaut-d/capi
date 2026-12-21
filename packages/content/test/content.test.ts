import { describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { glossarySchema } from '../schemas/glossary';
import { varietySchema } from '../schemas/variety';
import { pick, buildVarietyIndex } from '../src/index';
import { loadContent, getVariety, loadDir } from '../src/node';
import { searchVarieties, type EngineConfig, type SearchEntry } from '@capi/domain';
import type { Family } from '../src/index-light';

describe('index léger et moteur', () => {
  const c = loadContent();
  const index = buildVarietyIndex(c.varieties, c.crops);
  it('chaque entrée porte ses besoins', () => {
    const reaper = index.find((e) => e.id === 'carolina-reaper')!;
    expect(reaper.needs.season).toBeDefined();
    expect(['sourced', 'estimated']).toContain(reaper.needs.season!.basis);
  });
  it("une fiche information seulement n'a aucun besoin", () => {
    expect(index.find((e) => e.id === 'pepper-x')!.needs).toEqual({});
  });
});

describe('crop.engine', () => {
  const chili = loadContent().crops.find((c) => c.id === 'chili')!;
  it('existe et chaque valeur dit sa raison', () => {
    const e = chili.engine!;
    for (const k of ['season', 'frost', 'heat', 'earlyStart', 'shelter', 'lateSeason', 'overwinter', 'potFromSmallContainerScore', 'lightLevels'] as const) {
      expect(e[k].reason.length, k).toBeGreaterThan(10);
    }
    for (const row of e.estimates) expect(row.reason.length, row.species).toBeGreaterThan(10);
  });
  it('a la forme attendue par le domaine', () => {
    const e: EngineConfig = chili.engine!;
    expect(e.season.gddBaseC).toBe(10);
  });
  it('ancres : les valeurs sourcées ne bougent pas par accident', () => {
    const e = chili.engine!;
    expect(e.season.nightMinC).toBe(10);        // Mercado 1997, Pressman 1998
    expect(e.heat.warnBelowC).toBe(15);         // Rylski & Spigelman 1982
    expect(e.overwinter.needGdd).toEqual([700, 900]); // Wubs 2010 : 88 j à 18 °C, 64 j à 24 °C
  });
});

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
  it('nomme le fichier quand le JSON est mal formé', () => {
    const dir = mkdtempSync(join(tmpdir(), 'capi-content-'));
    try {
      writeFileSync(join(dir, 'casse.json'), '{ "id": "casse", }');
      // Sans le nom du fichier, une virgule en trop ne se retrouve pas dans 1 500 fiches.
      expect(() => loadDir(pathToFileURL(dir), glossarySchema)).toThrow(/casse\.json : JSON mal formé/);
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
    // Relatif au contenu : le catalogue et le guide grossissent, ces assertions ne doivent pas
    // dépendre de leur volume ni de l'ordre alphabétique des fichiers.
    const commencer = c.paths.find((p) => p.id === 'commencer');
    expect(commencer).toBeDefined();
    expect(commencer?.pages.every((id) => c.pages.some((p) => p.id === id))).toBe(true);
    expect(c.setups.map((s) => s.id)).toContain('etagere-led-coco');
  });
  it('garde les écrans de Commencer, leurs renvois directs et leurs illustrations disponibles en anglais', () => {
    const { pages, paths, varieties, images } = loadContent();
    const start = paths.find(p => p.id === 'commencer')!.pages;
    const linked = pages.filter(p => start.includes(p.id)).flatMap(p => p.related);
    const ids = new Set([...start, ...linked]);
    const descriptions = new Map(images.map(image => [image.path, image.alt]));
    function checkText(value: unknown, path: string) {
      if (!value || typeof value !== 'object') return;
      if ('fr' in value) expect('en' in value && value.en, path).toBeTruthy();
      for (const [key, child] of Object.entries(value)) {
        if (key === 'image' && typeof child === 'string') expect(descriptions.get(child)?.en, child).toBeTruthy();
        checkText(child, path + '.' + key);
      }
    }
    for (const page of pages.filter(p => ids.has(p.id))) {
      checkText([page.title, page.summary, page.screens], page.id);
    }
    for (const variety of varieties.filter(v => ids.has(v.id))) {
      checkText(variety, variety.id);
      for (const image of Object.values(variety.images ?? {})) {
        if (typeof image === 'string') expect(descriptions.get(image)?.en, image).toBeTruthy();
      }
    }
  });
  it('retombe sur fr', () => {
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'de')).toBe('Piment');
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'en')).toBe('Pepper');
  });
  it('construit un index léger sans les textes longs', () => {
    const idx = buildVarietyIndex(loadContent().varieties, loadContent().crops);
    const reaper = idx.find((v) => v.id === 'carolina-reaper')!;
    expect(reaper).toMatchObject({ crop: 'chili', kind: 'variety', species: 'chinense', heightCm: [60, 100], tier: 'common', heatMaxShu: 2_200_000 });
    expect(JSON.stringify(reaper)).not.toContain('tagline');
    // Une fiche « information seulement » n'a ni plante, ni traits, ni notes : l'index le montre.
    const info = idx.find((v) => v.id === 'pepper-x')!;
    expect(info).toMatchObject({ kind: 'infoOnly', scores: {}, heatMaxShu: 2_693_000 });
    expect(info.heightCm).toBeUndefined();
  });
  it('index léger : champs de filtre et de recherche (catalogue § 8)', () => {
    const idx = buildVarietyIndex(loadContent().varieties, loadContent().crops);
    const reaperRaw = JSON.parse(readFileSync(new URL('../varieties/carolina-reaper.json', import.meta.url), 'utf8')) as Record<string, unknown>;
    const reaper = idx.find((v) => v.id === 'carolina-reaper')!;
    // Autres noms et formes : recherche (§ 3). Non vide puisque la fiche en porte.
    expect(reaper.aliases).toEqual((reaperRaw.aliases as string[]));
    expect(reaper.aliases!.length).toBeGreaterThan(0);
    expect(reaper.forms).toEqual(((reaperRaw.forms as { name: string }[]) ?? []).map((f) => f.name));
    // Couleurs et arômes : filtres (§ 4).
    expect(reaper.colors).toEqual((reaperRaw.fruit as { color: { tags: string[] } }).color.tags);
    expect(reaper.aromas).toEqual((reaperRaw.taste as { aromas: { tags: string[] } }).aromas.tags);
    // Tolérances : filtres « froid », « chaleur », « saison courte ».
    expect(reaper.tolerances).toMatchObject({ cold: 'low', shortSeason: 'low' });
    expect(reaper.tolerances?.heat).toBeUndefined();
    // Grade et estimée, par note, pour l'honnêteté des classements (§ 5).
    expect(reaper.scoreMeta!.taste).toEqual({ grade: 'B', estimated: false });
    // Pas de famille sur cette fiche : le champ est absent, pas `undefined` sérialisé.
    expect(reaper.family).toBeUndefined();
    expect(JSON.stringify(reaper)).not.toContain('"family"');
    // Une fiche « information seulement » n'a ni couleurs, ni arômes, ni tolérances : rien à filtrer.
    const info = idx.find((v) => v.id === 'pepper-x')!;
    expect(info.colors).toBeUndefined();
    expect(info.tolerances).toBeUndefined();
  });
  it('ajoute une famille à la recherche et la place avant ses membres pour son nom exact', () => {
    const family = JSON.parse(readFileSync(new URL('../__fixtures__/families/rocoto.json', import.meta.url), 'utf8')) as Family;
    const idx = buildVarietyIndex(loadContent().varieties, loadContent().crops, [family]);
    const entries: SearchEntry[] = idx.map((entry) => ({
      id: entry.id,
      kind: entry.kind === 'family' ? 'family' : entry.kind === 'infoOnly' ? 'infoOnly' : 'variety',
      names: [entry.name.fr],
      aliases: entry.aliases ?? [],
      forms: entry.forms ?? [],
      taste: entry.scores.taste,
    }));
    expect(searchVarieties(entries, 'rocoto').hits[0]).toEqual({ id: 'rocoto', kind: 'family', match: 'family' });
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
  // Audit du 2026-11-28 : un nom hors du vocabulaire s'affichait en carré noir plein.
  it('refuse un picto hors de ICON_NAMES', () => {
    refuse({ highlights: [{ icon: 'carre-noir', text: { fr: 'Un point' } }] }, 'highlights.0.icon');
  });
  it('exige le bloc de culture et le marché sur une fiche variety', () => {
    refuse({ chili: undefined }, 'chili');
    refuse({ market: undefined }, 'market');
  });
  // Décision du 2026-09-22 : presque aucune variété n'a cinq photos libres. Une fiche se publie
  // sans photo ; c'est le validateur qui le signale (« publiable, mais pauvre »), pas le schéma.
  it('accepte une fiche sans photo, et un emplacement de photo vide', () => {
    expect(varietySchema.safeParse({ ...reaper(), images: undefined, annotations: [] }).success).toBe(true);
    expect(varietySchema.safeParse({ ...reaper(), images: { fruit: 'carolina-reaper/fruit.webp' }, annotations: [] }).success).toBe(true);
  });
  it('accepte 0 à 2 highlights (facultatifs), refuse 3, et accepte 0 à 4 related', () => {
    expect(varietySchema.safeParse({ ...reaper(), highlights: [] }).success).toBe(true);
    expect(varietySchema.safeParse({ ...reaper(), highlights: undefined }).success).toBe(true);
    const h = { icon: 'trophy', text: { fr: 'x' } };
    refuse({ highlights: [h, h, h] }, 'highlights');
    expect(varietySchema.safeParse({ ...reaper(), related: ['a'] }).success).toBe(true);
    refuse({ related: ['a', 'b', 'c', 'd', 'e'] }, 'related');
  });
  it('accepte les informations inconnues sans valeur de remplissage', () => {
    const market = reaper()['market'] as Record<string, unknown>;
    expect(varietySchema.safeParse({
      ...reaper(),
      plant: {}, fruit: {}, taste: {},
      market: { ...market, proprietary: undefined },
    }).success).toBe(true);
  });
  it('exige un obtenteur nommé quand la variété est « maison », une génération quand elle est en sélection', () => {
    const market = reaper()['market'] as Record<string, unknown>;
    refuse({ market: { ...market, proprietary: true, breeder: undefined } }, 'market.breeder');
    refuse({ market: { ...market, stability: 'selection' } }, 'market.generation');
  });
  it('exige une source explicite pour affirmer qu’une variété n’est pas propriétaire', () => {
    const market = reaper()['market'] as Record<string, unknown>;
    refuse({ market: { ...market, proprietary: false } }, 'market.proprietary');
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
