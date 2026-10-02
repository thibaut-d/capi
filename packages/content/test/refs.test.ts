import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { breedersGeographySchema, climateNormalsSchema, referenceCitySchema, scoresFileSchema, varietySelectedAtFileSchema, type ClimateCityNormals } from '../schemas/refs';
import { suppliersFileSchema } from '../schemas/supplier';
import { loadRefs, SCORE_FILES } from '../src/node';

function load(path: string) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8')) as unknown;
}
// Les effectifs attendus viennent des sources (docs/content), pas de littéraux : ces fichiers
// bougent avec le chantier climat et tools/refs les recopie tels quels.
const DOCS = new URL('../../../docs/content/', import.meta.url);
const csvLines = readFileSync(new URL('climate-reference-cities.csv', DOCS), 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter(Boolean);
const csvRows = csvLines.length - 1;
/** Villes du CSV d'un pays (colonne `pays`, la deuxième ; un nom de ville n'a jamais de « ; »). */
const csvCountryRows = (code: string) => csvLines.slice(1).filter((l) => l.split(';')[1] === code).length;
const normalsCount = (name: string) => (JSON.parse(readFileSync(new URL(`climate-normals-${name}.json`, DOCS), 'utf8')) as { cities: unknown[] }).cities.length;

describe('refs/climate', () => {
  it('valide toutes les villes de référence du CSV', () => {
    const cities = load('../refs/climate/cities.json');
    const parsed = referenceCitySchema.array().parse(cities);
    expect(csvRows).toBeGreaterThan(1000);
    expect(parsed).toHaveLength(csvRows);
  });
  it('valide les normales françaises', () => {
    const fr = climateNormalsSchema.parse(load('../refs/climate/fr.json'));
    expect(fr.cities.length).toBeGreaterThan(0);
    expect(fr.cities).toHaveLength(normalsCount('fr'));
  });
  it('valide les normales allemandes', () => {
    const de = climateNormalsSchema.parse(load('../refs/climate/de.json'));
    expect(de.cities.length).toBeGreaterThan(0);
    expect(de.cities).toHaveLength(normalsCount('de'));
  });
  it('valide les normales britanniques (résolution mensuelle : champs quotidiens null, villes sans station avec leur raison)', () => {
    const uk = climateNormalsSchema.parse(load('../refs/climate/uk.json'));
    expect(uk.cities).toHaveLength(normalsCount('uk'));
    const found = uk.cities.filter((c) => !('missing' in c));
    expect(found.length).toBeGreaterThan(0);
    for (const c of found) expect(c).toMatchObject({ resolution: 'monthly', gddSummerDaily: null, lastSpringFrost: null, frostFreeDays: null });
    for (const c of uk.cities) if ('missing' in c) expect(typeof c.reason).toBe('string');
  });
  it('valide les normales canadiennes (quotidien : GDD quotidien, dates de gelées et jours sans gel présents ; villes sans site avec leur raison)', () => {
    const ca = climateNormalsSchema.parse(load('../refs/climate/ca.json'));
    expect(ca.cities).toHaveLength(normalsCount('ca'));
    const found = ca.cities.filter((c) => !('missing' in c));
    expect(found.length).toBeGreaterThan(0);
    for (const c of found) {
      expect(c).toMatchObject({ resolution: 'daily' });
      expect(c.gddSummerDaily).not.toBeNull();
      expect(c.frostFreeDays).not.toBeNull();
      expect(c.years).toBeGreaterThanOrEqual(20);
    }
    for (const c of ca.cities) if ('missing' in c) expect(typeof c.reason).toBe('string');
  });
  it('valide le filet mondial GHCN-Daily (quotidien ou synoptique, `country` sur chaque ville, villes sans station avec leur raison)', () => {
    const ghcn = climateNormalsSchema.parse(load('../refs/climate/ghcn.json'));
    expect(ghcn.cities).toHaveLength(normalsCount('ghcn'));
    const found = ghcn.cities.filter((c): c is ClimateCityNormals => !('missing' in c));
    expect(found.length).toBeGreaterThan(0);
    for (const c of found) {
      expect(['daily', 'synoptic']).toContain(c.resolution);
      expect(typeof c.country).toBe('string');
      expect(c.gddSummerDaily).not.toBeNull();
      expect(c.years).toBeGreaterThanOrEqual(20);
      if (c.resolution === 'synoptic') {
        // Voie synoptique (TAVG complet, TMIN/TMAX partiels) : gel non mesuré ; pluie null si PRCP incomplet — jamais à moitié.
        expect(c).toMatchObject({ frostDays: null, lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null });
        expect(c.rrYear === null).toBe(c.dryMonths === null);
        expect(c.monthly.every((m) => (m.rr === null) === (c.rrYear === null))).toBe(true);
        expect(c.source).toMatch(/voie synoptique/);
      } else {
        expect(c.frostDays).not.toBeNull();
        expect(c.rrYear).not.toBeNull();
        // Jours sans gel : null seulement quand une des deux gelées moyennes manque (Honolulu, Miami… : pas de gel).
        if (c.frostFreeDays === null) expect(c.lastSpringFrost === null || c.firstAutumnFrost === null).toBe(true);
      }
    }
    for (const c of ghcn.cities) if ('missing' in c) { expect(typeof c.reason).toBe('string'); expect(typeof c.country).toBe('string'); }
    // Pilote États-Unis (2026-09-22) : chaque ville US du CSV a une entrée (normales ou missing).
    expect(ghcn.cities.filter((c) => c.country === 'US')).toHaveLength(csvCountryRows('US'));
  });
});

// Incohérences connues des données (à vider au fil des corrections) : aucune au 2026-09-22.
const KNOWN_MISSING_BREEDERS: string[] = [];
const KNOWN_MISSING_CITIES: string[] = [];

describe('refs sélectionneurs', () => {
  const breeders = breedersGeographySchema.parse(load('../refs/breeders-geography.json'));
  const selectedAt = varietySelectedAtFileSchema.parse(load('../refs/variety-selected-at.json'));
  const cityNames = new Set(referenceCitySchema.array().parse(load('../refs/climate/cities.json')).map((c) => c.name));
  it('breeders-geography : 39 obtenteurs, ids uniques, les six environnements décrits', () => {
    expect(breeders.breeders.length).toBeGreaterThanOrEqual(39);
    expect(new Set(breeders.breeders.map((b) => b.id)).size).toBe(breeders.breeders.length);
    expect(Object.keys(breeders._environments).sort()).toEqual(['field', 'greenhouse', 'indoor', 'mixed', 'tunnel', 'unknown']);
  });
  it('variety-selected-at : slugs uniques ; « breeder » a un breederId, « terroir » une ville et une zone', () => {
    const e = selectedAt.entries;
    expect(new Set(e.map((x) => x.slug)).size).toBe(e.length);
    for (const x of e) {
      if (x.confidence === 'breeder') expect(x.breederId, x.slug).toBeDefined();
      if (x.confidence === 'terroir') { expect(x.refCity, x.slug).toBeDefined(); expect(x.zone, x.slug).toBeDefined(); }
    }
  });
  it('chaque breederId de variety-selected-at existe dans breeders-geography', () => {
    const ids = new Set(breeders.breeders.map((b) => b.id));
    const missing = selectedAt.entries.filter((x) => x.breederId !== undefined && !ids.has(x.breederId)).map((x) => `${x.slug} -> ${x.breederId}`);
    expect(missing).toEqual(KNOWN_MISSING_BREEDERS);
  });
  it('chaque refCity des deux fichiers existe dans cities.json', () => {
    const missing = [
      ...breeders.breeders.filter((b) => !cityNames.has(b.refCity)).map((b) => `breeder ${b.id} -> ${b.refCity}`),
      ...selectedAt.entries.filter((x) => x.refCity !== undefined && !cityNames.has(x.refCity)).map((x) => `${x.slug} -> ${x.refCity}`),
    ];
    expect(missing).toEqual(KNOWN_MISSING_CITIES);
  });
  it('la zone d’une entrée « breeder » est celle de son obtenteur', () => {
    const byId = new Map(breeders.breeders.map((b) => [b.id, b]));
    const off = selectedAt.entries.filter((x) => x.breederId !== undefined && x.zone !== undefined && byId.get(x.breederId)?.zone !== x.zone).map((x) => x.slug);
    expect(off).toEqual([]);
  });
  it('loadRefs() renvoie les référentiels typés, semenciers et notes compris', () => {
    const refs = loadRefs();
    expect(refs.breeders).toHaveLength(breeders.breeders.length);
    expect(refs.selectedAt).toHaveLength(selectedAt.entries.length);
    expect(refs.cities).toHaveLength(csvRows);
    expect(refs.suppliers.length).toBeGreaterThan(40);
    expect(Object.keys(refs.scores).sort()).toEqual(Object.keys(SCORE_FILES).sort());
  });
});

describe('refs semenciers et notes (structure v4 § 4.7)', () => {
  const suppliers = suppliersFileSchema.parse(load('../refs/suppliers.json')).suppliers;
  const docsSuppliers = (JSON.parse(readFileSync(new URL('suppliers.json', DOCS), 'utf8')) as { suppliers: unknown[] }).suppliers;
  it('recopie les semenciers de docs/content, ids uniques', () => {
    expect(suppliers).toHaveLength(docsSuppliers.length);
    expect(new Set(suppliers.map((s) => s.id)).size).toBe(suppliers.length);
  });
  it('les places de marché n’ont ni catalogue ni date de lecture : elles ne comptent jamais', () => {
    for (const s of suppliers.filter((x) => x.type === 'marketplace')) expect(s.catalogUrl).toBeNull();
  });
  it('refuse une date de lecture hors format AAAA-MM-JJ', () => {
    const file = JSON.parse(readFileSync(new URL('../refs/suppliers.json', import.meta.url), 'utf8')) as { suppliers: Record<string, unknown>[] };
    const broken = { ...file, suppliers: file.suppliers.map((s, i) => (i === 0 ? { ...s, seen: '19 septembre 2026' } : s)) };
    const r = suppliersFileSchema.safeParse(broken);
    expect(r.success).toBe(false);
    expect(r.success ? [] : r.error.issues.map((x) => x.path.join('.'))).toContain('suppliers.0.seen');
  });
  it('chaque axe noté a son fichier, avec un identifiant par ligne et les champs communs', () => {
    for (const [axis, file] of Object.entries(SCORE_FILES)) {
      const scores = scoresFileSchema.parse(load(`../refs/scores/${file}.json`));
      expect(scores.scores.length, axis).toBeGreaterThan(0);
      expect(new Set(scores.scores.map((s) => s.cultivarId)).size, axis).toBe(scores.scores.length);
      // Une note sans libellé (« non noté ») n'a pas de score : jamais un 3 par défaut (§ 3.1).
      for (const s of scores.scores) expect(s.score === null, `${axis}/${s.cultivarId}`).toBe(s.label === null);
    }
  });
  it('les notes des fiches du catalogue viennent bien de ces fichiers', () => {
    const scores = loadRefs().scores;
    const reaper = scores.taste.scores.find((s) => s.cultivarId === 'carolina-reaper');
    expect(reaper).toMatchObject({ score: 3, grade: 'B' });
    // La précocité n'a pas d'observation pour cette variété : la note est absente, c'est permis.
    expect(scores.earliness.scores.some((s) => s.cultivarId === 'carolina-reaper')).toBe(false);
  });
});
