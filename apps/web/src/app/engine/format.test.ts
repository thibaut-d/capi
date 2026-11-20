import { describe, expect, it } from 'vitest';
import type { OutdoorJudgement } from '@capi/domain';
import { i18n } from '../i18n';
import { fortnightText, verdictLine } from './format';

const t = i18n.getFixedT('fr');
const tropical = { name: 'X', country: 'XX', lat: 5, lon: 5, alt: 0, south: false, tn: Array(12).fill(23), tm: Array(12).fill(27), lastFrost: null, firstFrost: null, frostBasis: 'none' as const };
const needs = { season: { value: [70, 80] as [number, number], basis: 'sourced' as const, reason: 'x' } };
const cfg = { season: { gddBaseC: 10, gddPerDay: 15, comfortMargin: 1.25, transplantAfterFrostDays: 14, nightMinC: 10, seedlingAgeDays: 56 } } as never;

describe('mise en mots du moteur', () => {
  it('quinzaine : « début mars »', () => {
    expect(fortnightText(t, 'fr', { month: 3, half: 1 })).toBe('début mars');
  });
  it('! dit pourquoi', () => {
    const j: OutdoorJudgement = { verdict: 'limited', estimated: true, means: [], unlocks: [],
      checks: [{ criterion: 'season', status: 'warn', reason: 'season.short' }, { criterion: 'heat', status: 'ok', reason: 'heat.ok' }] };
    expect(verdictLine(t, 'fr', j, needs, tropical, cfg)).toMatch(/^Possible avec réserves \(estimé\) — saison juste : récolte courte ; sème /);
  });
  it('✕ dit pourquoi et ne donne pas de dates', () => {
    // Revue finale I3 : « ✕ Pas ici — sème début mars » se lisait comme une consigne de semis.
    const j: OutdoorJudgement = { verdict: 'no', estimated: false, means: [], unlocks: [],
      checks: [{ criterion: 'season', status: 'ok', reason: 'season.ripens' }, { criterion: 'heat', status: 'no', reason: 'heat.coldNights' }] };
    expect(verdictLine(t, 'fr', j, needs, tropical, cfg)).toBe('Pas ici — nuits froides');
  });
  it('avec moyens : lesquels', () => {
    const j: OutdoorJudgement = { verdict: 'good', estimated: false, means: ['shelter'], unlocks: [], checks: [] };
    expect(verdictLine(t, 'fr', j, needs, tropical, cfg)).toBe('Adaptée — avec une serre ou un abri');
  });
});
