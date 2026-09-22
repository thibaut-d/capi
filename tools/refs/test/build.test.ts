import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { breedersGeographySchema, climateNormalsSchema, scoresFileSchema, suppliersFileSchema, varietySelectedAtFileSchema } from '@capi/content/schemas';
import { DEFAULT_PATHS, num, run, SCORE_AXES, type RefsPaths } from '../src/build-refs';

describe('num', () => {
  it('case vide -> null', () => { expect(num('')).toBeNull(); });
  it('absente -> null', () => { expect(num(undefined)).toBeNull(); });
  it('zéro réel -> 0, pas null', () => { expect(num('0')).toBe(0); });
  it('décimal -> nombre', () => { expect(num('12.5')).toBe(12.5); });
  it('non numérique -> null', () => { expect(num('abc')).toBeNull(); });
});

const CSV = [
  'ville;pays;zone_capi_groupe_initial;latitude_N;altitude_m;tn_mois_chaud_C;tmin_moyen_mois_froid_C;gdd_base10_ete_12moyennes;gdd_base10_ete_quotidien;jours_sans_gel_mesures;cases;modificateurs;hemisphere',
  'Nice;FR;Méditerranéen nord;43.703;4;20.8;5.8;2159;2150;317;E1×H0;;N',
  '',
].join('\r\n');
const normals = (name: string) => JSON.stringify({ _about: `normales ${name}`, generated: '2026-09-21', cities: [{ name: 'Ville', missing: true }] }, null, 1) + '\n';
const breeder = { id: 'puckerbutt', name: 'PuckerButt', type: 'breeder', place: 'Fort Mill', refCity: 'Rock Hill', zone: 2, environment: 'mixed', varieties: ['carolina-reaper'], verified: '2026-09-19', source: 'https://example.org' };
const environments = { field: 'plein champ', tunnel: 'tunnel', greenhouse: 'serre', indoor: 'intérieur', mixed: 'plusieurs', unknown: 'non documenté' };
const breeders = JSON.stringify({ _about: 'obtenteurs', _environments: environments, breeders: [breeder] }, null, 1) + '\n';
const selectedAt = JSON.stringify({ _about: 'lieux', entries: [{ slug: 'carolina-reaper', confidence: 'breeder', breederId: 'puckerbutt', refCity: 'Rock Hill', zone: 2 }, { slug: 'x', confidence: 'unknown' }] }, null, 1) + '\n';
const suppliers = JSON.stringify({
  $schema: 'suppliers/v1', updated: '2026-09-20',
  suppliers: [{ id: 'fatalii', name: 'Fatalii Seeds', country: 'FI', type: 'producer', shipsTo: ['WORLD'], catalogUrl: 'https://example.org/', seen: '2026-09-19' }],
}, null, 1) + '\n';
/** Un fichier de scores minimal : les champs communs exigés + un champ propre à l'axe (permissif). */
const scoresFile = (axis: string) => JSON.stringify({
  axis: axis.toUpperCase(), generatedFrom: `docs/content/${axis}-evidence.json`, generatedOn: '2026-09-20',
  generator: `scripts/build-${axis}-scores.mjs`, rule: 'ne jamais éditer à la main',
  scores: [{ cultivarId: 'carolina-reaper', score: 3, label: 'Bon', why: '3 — Bon', grade: 'C', caveat: null, estimated: false, tilde: false }],
}, null, 1) + '\n';

describe('run : tout refs/', () => {
  let dir: string;
  let paths: RefsPaths;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'capi-refs-'));
    const u = (f: string) => pathToFileURL(join(dir, f));
    writeFileSync(join(dir, 'cities.csv'), CSV);
    writeFileSync(join(dir, 'normals-fr.json'), normals('fr'));
    writeFileSync(join(dir, 'normals-de.json'), normals('de'));
    writeFileSync(join(dir, 'normals-uk.json'), normals('uk'));
    writeFileSync(join(dir, 'normals-ca.json'), normals('ca'));
    writeFileSync(join(dir, 'normals-ghcn.json'), normals('ghcn'));
    writeFileSync(join(dir, 'breeders-geography.json'), breeders);
    writeFileSync(join(dir, 'variety-selected-at.json'), selectedAt);
    writeFileSync(join(dir, 'suppliers.json'), suppliers);
    for (const axis of SCORE_AXES) writeFileSync(join(dir, `${axis}-scores.json`), scoresFile(axis));
    paths = {
      cities: { src: u('cities.csv'), out: u('cities.json') },
      copies: [
        { label: 'climate/fr.json', src: u('normals-fr.json'), out: u('fr.json'), schema: climateNormalsSchema },
        { label: 'climate/de.json', src: u('normals-de.json'), out: u('de.json'), schema: climateNormalsSchema },
        { label: 'climate/uk.json', src: u('normals-uk.json'), out: u('uk.json'), schema: climateNormalsSchema },
        { label: 'climate/ca.json', src: u('normals-ca.json'), out: u('ca.json'), schema: climateNormalsSchema },
        { label: 'climate/ghcn.json', src: u('normals-ghcn.json'), out: u('ghcn.json'), schema: climateNormalsSchema },
        { label: 'breeders-geography.json', src: u('breeders-geography.json'), out: u('out-breeders.json'), schema: breedersGeographySchema },
        { label: 'variety-selected-at.json', src: u('variety-selected-at.json'), out: u('out-selected-at.json'), schema: varietySelectedAtFileSchema },
        { label: 'suppliers.json', src: u('suppliers.json'), out: u('out-suppliers.json'), schema: suppliersFileSchema },
        ...SCORE_AXES.map((axis) => ({ label: `scores/${axis}.json`, src: u(`${axis}-scores.json`), out: u(`out-scores-${axis}.json`), schema: scoresFileSchema })),
      ],
    };
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => { vi.restoreAllMocks(); rmSync(dir, { recursive: true, force: true }); });

  it('écrit cities.json, les normales et les référentiels sélectionneurs, puis --check passe', () => {
    expect(run(false, paths)).toBe(0);
    const cities = JSON.parse(readFileSync(join(dir, 'cities.json'), 'utf8')) as { name: string; alt: number | null }[];
    expect(cities).toHaveLength(1);
    expect(cities[0]).toMatchObject({ name: 'Nice', alt: 4 });
    expect(readFileSync(join(dir, 'fr.json'), 'utf8')).toBe(normals('fr'));
    expect(readFileSync(join(dir, 'de.json'), 'utf8')).toBe(normals('de'));
    expect(readFileSync(join(dir, 'uk.json'), 'utf8')).toBe(normals('uk'));
    expect(readFileSync(join(dir, 'ca.json'), 'utf8')).toBe(normals('ca'));
    expect(readFileSync(join(dir, 'ghcn.json'), 'utf8')).toBe(normals('ghcn'));
    expect(readFileSync(join(dir, 'out-breeders.json'), 'utf8')).toBe(breeders);
    expect(readFileSync(join(dir, 'out-selected-at.json'), 'utf8')).toBe(selectedAt);
    expect(readFileSync(join(dir, 'out-suppliers.json'), 'utf8')).toBe(suppliers);
    for (const axis of SCORE_AXES) expect(readFileSync(join(dir, `out-scores-${axis}.json`), 'utf8')).toBe(scoresFile(axis));
    expect(run(true, paths)).toBe(0);
  });
  it('le référentiel semenciers et les six axes de notes sont recopiés dans refs/', () => {
    const labels = DEFAULT_PATHS.copies.map((c) => c.label);
    expect(labels).toContain('suppliers.json');
    for (const axis of SCORE_AXES) expect(labels).toContain(`scores/${axis}.json`);
  });
  it('refuse un référentiel semenciers invalide (type inconnu) et un fichier de scores sans champ commun', () => {
    writeFileSync(join(dir, 'suppliers.json'), suppliers.replace('"producer"', '"grossiste"'));
    expect(() => run(false, paths)).toThrow(/type/);
    writeFileSync(join(dir, 'suppliers.json'), suppliers);
    writeFileSync(join(dir, 'taste-scores.json'), scoresFile('taste').replace('"grade": "C",', ''));
    expect(() => run(false, paths)).toThrow(/grade/);
  });
  it('--check échoue si une sortie manque ou diffère de sa source', () => {
    expect(run(true, paths)).toBe(1);
    expect(run(false, paths)).toBe(0);
    writeFileSync(join(dir, 'de.json'), normals('de').replace('Ville', 'Autre'));
    expect(run(true, paths)).toBe(1);
    expect(run(false, paths)).toBe(0);
    writeFileSync(join(dir, 'out-breeders.json'), breeders.replace('puckerbutt', 'autre'));
    expect(run(true, paths)).toBe(1);
  });
  it('refuse des normales invalides : la sortie correspondante reste absente', () => {
    writeFileSync(join(dir, 'normals-fr.json'), JSON.stringify({ cities: [] }));
    expect(() => run(false, paths)).toThrow();
    expect(() => readFileSync(join(dir, 'fr.json'))).toThrow();
  });
  it('refuse un référentiel sélectionneurs invalide (clé inconnue, zone hors 1-14)', () => {
    writeFileSync(join(dir, 'breeders-geography.json'), breeders.replace('"zone": 2', '"zone": 15'));
    expect(() => run(false, paths)).toThrow(/zone/);
    writeFileSync(join(dir, 'breeders-geography.json'), breeders);
    writeFileSync(join(dir, 'variety-selected-at.json'), selectedAt.replace('"confidence": "unknown"', '"confidence": "unknown", "ville": "x"'));
    expect(() => run(false, paths)).toThrow(/ville/);
    expect(() => readFileSync(join(dir, 'out-selected-at.json'))).toThrow();
  });
});
