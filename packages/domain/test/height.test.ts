import { describe, expect, it } from 'vitest';
import { usablePlantHeightCm, checkHeight } from '../src/recommend/height';

const shelf = {
  schemaVersion: 1 as const,
  environment: { kind: 'shelf', heightCm: 60 },
  light: { sources: [{ kind: 'led', fixtureHeightCm: 4, distanceCm: 20 }] },
  container: { kind: 'pot', volumeL: 10, heightCm: 22 },
};
const reaper = { heightCm: [60, 100] as [number, number], pruningTolerance: 'high' as const };
const apache = { heightCm: [30, 45] as [number, number], pruningTolerance: 'medium' as const };

describe('usablePlantHeightCm', () => {
  it('ne remplace pas les dimensions manquantes par zéro', () => {
    const partial = { ...shelf, container: { kind: 'pot' }, light: { sources: [{ kind: 'window' }, { kind: 'led' }] } };
    expect(usablePlantHeightCm(partial).missing).toEqual(['container.heightCm', 'light.sources.1.fixtureHeightCm', 'light.sources.1.distanceCm']);
    expect(checkHeight(apache, partial, false).status).toBe('unknown');
    expect(usablePlantHeightCm({ ...partial, environment: { ...shelf.environment, usableHeightCm: 32 } }).valueCm).toBe(32);
    expect(usablePlantHeightCm({ ...shelf, light: { sources: [{ kind: 'window' }] } }).valueCm).toBe(38);
    expect(usablePlantHeightCm({ ...shelf, light: { sources: [...shelf.light.sources, { kind: 'hps', distanceCm: 25, fixtureHeightCm: 5 }] } }).valueCm).toBe(8);
  });
  it('soustrait pot, lampe et distance de la hauteur totale', () => {
    expect(usablePlantHeightCm(shelf)).toEqual({ valueCm: 14, confidence: 'computed', missing: [] });
  });
  it('préfère la hauteur utile saisie', () => {
    expect(
      usablePlantHeightCm({ ...shelf, environment: { kind: 'shelf', heightCm: 60, usableHeightCm: 30 } }),
    ).toMatchObject({ valueCm: 30, confidence: 'measured' });
  });
  it('nomme ce qui manque', () => {
    expect(usablePlantHeightCm({ schemaVersion: 1, environment: { kind: 'shelf' } })).toEqual({
      valueCm: Number.POSITIVE_INFINITY,
      confidence: 'unknown',
      missing: ['environment.heightCm'],
    });
  });
  it('en plein air, la hauteur est illimitée', () => {
    expect(usablePlantHeightCm({ schemaVersion: 1, environment: { kind: 'openAir' } })).toMatchObject({
      valueCm: Number.POSITIVE_INFINITY,
      confidence: 'computed',
    });
  });
});

describe('checkHeight', () => {
  it('refuse un Reaper sur une étagère de 14 cm utiles, même taillé', () => {
    expect(checkHeight(reaper, shelf, true)).toMatchObject({ status: 'no', reason: 'height.tooTall' });
  });
  it('accepte Apache dans 60 cm utiles avec marge', () => {
    const tall = { ...shelf, environment: { kind: 'shelf', heightCm: 100 } };
    expect(checkHeight(apache, tall, false)).toMatchObject({ status: 'ok', reason: 'height.fitsWithMargin' });
  });
  it('accepte Apache tout juste dans 50 cm utiles (fitsTight)', () => {
    const tight = { ...shelf, environment: { kind: 'shelf', usableHeightCm: 50 } };
    expect(checkHeight(apache, tight, false)).toMatchObject({ status: 'ok', reason: 'height.fitsTight' });
  });
  it('avertit quand ça passe seulement avec la taille', () => {
    const mid = { ...shelf, environment: { kind: 'shelf', usableHeightCm: 70 } };
    expect(checkHeight(reaper, mid, true)).toMatchObject({ status: 'warn', reason: 'height.fitsIfPruned' });
    expect(checkHeight(reaper, mid, false)).toMatchObject({ status: 'no' });
  });
  it('hauteur inconnue : unknown, pas warn', () => {
    expect(checkHeight(reaper, { schemaVersion: 1, environment: { kind: 'shelf' } }, false))
      .toMatchObject({ criterion: 'height', status: 'unknown', reason: 'height.unknown' });
  });
  it('taille acceptée mais tolérance inconnue : unknown', () => {
    expect(checkHeight({ heightCm: [60, 100] }, shelf, true))
      .toMatchObject({ status: 'unknown', expert: { missing: 'pruningTolerance' } });
  });
  it('marge confortable : ok strong', () => {
    expect(checkHeight(apache, { ...shelf, environment: { kind: 'shelf', usableHeightCm: 80 } }, false))
      .toMatchObject({ status: 'ok', strong: true });
  });
  it('sans tolérance à la taille sourcée, ne tranche pas : il nomme le trait qui manque', () => {
    // Un trait sans source ne s'écrit pas (2026-09-23) : la fiche peut n'avoir aucune
    // `pruningTolerance`. On ne doit ni calculer sur `undefined` (NaN), ni conclure « trop haut ».
    const sansTaille = { heightCm: [60, 100] as [number, number] };
    const mid = { ...shelf, environment: { kind: 'shelf', usableHeightCm: 70 } };
    expect(checkHeight(sansTaille, mid, true)).toMatchObject({
      status: 'unknown',
      reason: 'height.unknown',
      expert: { missing: 'pruningTolerance' },
    });
    // Sans demande de taille, le verdict reste net : la hauteur naturelle suffit à trancher.
    expect(checkHeight(sansTaille, mid, false)).toMatchObject({ status: 'no', reason: 'height.tooTall' });
    const tall = { ...shelf, environment: { kind: 'shelf', heightCm: 200 } };
    expect(checkHeight(sansTaille, tall, true)).toMatchObject({ status: 'ok', reason: 'height.fitsWithMargin' });
  });
});
