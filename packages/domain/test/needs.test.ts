import { describe, expect, it } from 'vitest';
import { deriveNeeds } from '../src/recommend/needs';
import type { EngineConfig } from '../src/recommend/types';

const r = { reason: 'raison de test assez longue' };
export const cfg: EngineConfig = {
  season: { gddBaseC: 10, gddPerDay: 15, comfortMargin: 1.25, transplantAfterFrostDays: 14, nightMinC: 10, seedlingAgeDays: 56, ...r },
  frost: { tnThresholdC: 4, ...r },
  heat: { warnBelowC: 15, noBelowC: 10, ...r },
  earlyStart: { gddSaved: 150, extraSeedlingDays: 28, ...r },
  shelter: { extendDays: 21, tempGainC: 2, ...r },
  lateSeason: { gddBaseC: 7, ...r },
  overwinter: { needGdd: [700, 900], ...r },
  potFromSmallContainerScore: { byScore: { '5': 2, '4': 5, '3': 10, '2': 20, '1': 30 }, ...r },
  lightLevels: { byLedPpfd: [{ minPpfd: 0, level: 'low' }, { minPpfd: 250, level: 'medium' }, { minPpfd: 400, level: 'high' }, { minPpfd: 700, level: 'veryHigh' }], windowSouth: 'medium', windowOther: 'low', ...r },
  estimates: [
    { species: 'annuum', season: [65, 85], heat: 'medium', lateSeason: false, overwinter: false, heightCm: [40, 80], light: 'medium', reason: 'estimation annuum de test' },
    { species: 'pubescens', season: [120, 160], heat: 'low', lateSeason: true, overwinter: true, heightCm: [100, 200], light: 'medium', reason: 'estimation pubescens de test' },
  ],
};

describe('deriveNeeds', () => {
  it('prend le trait sourcé de la fiche', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [58, 72], from: 'transplant' } } }, cfg);
    expect(n.season).toEqual({ value: [58, 72], basis: 'sourced', reason: 'needs.fromVariety' });
  });
  it('ramène au repiquage un chiffre donné depuis le semis', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [120, 140], from: 'sowing' } } }, cfg);
    expect(n.season?.value).toEqual([64, 84]);
  });
  it('un trait estimé de la fiche reste estimé, avec son pourquoi', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [70, 80], from: 'transplant', estimated: true, why: { fr: 'lignée voisine' } } } }, cfg);
    expect(n.season).toMatchObject({ basis: 'estimated', reason: 'lignée voisine' });
  });
  it("à défaut, estime depuis l'espèce", () => {
    const n = deriveNeeds({ chili: { species: 'pubescens' } }, cfg);
    expect(n.season).toEqual({ value: [120, 160], basis: 'estimated', reason: 'estimation pubescens de test' });
    expect(n.lateSeason?.value).toBe(true);
    expect(n.heat?.value).toBe('low');
  });
  it('coldTolerance de la fiche donne l’exigence en chaleur, inversée', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, traits: { coldTolerance: { level: 'high' } } }, cfg).heat?.value).toBe('low');
  });
  it('pot depuis potMinL, sinon depuis la note petit pot', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, traits: { potMinL: { value: 4 }, potRecommendedL: { range: [8, 12] } } }, cfg).pot?.value).toEqual({ minL: 4, recommendedL: 8 });
    expect(deriveNeeds({ chili: { species: 'annuum' }, scores: { smallContainer: { score: 4 } } }, cfg).pot?.value).toEqual({ minL: 5 });
  });
  it('fenêtre testée si un fruit mûr a été observé (événement M)', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, evidence: { windowProduction: { events: ['F', 'N', 'M'] } } }, cfg).windowTested).toBe(true);
  });
  it('espèce inconnue et aucun trait : aucun besoin', () => {
    expect(deriveNeeds({ chili: { species: 'other' } }, cfg)).toEqual({});
    expect(deriveNeeds({}, cfg)).toEqual({});
  });
});
