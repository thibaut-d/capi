import { describe, expect, it } from 'vitest';
import { verdictOf } from '../src/recommend/verdict';
import type { Check } from '../src/recommend/types';
const c = (status: Check['status'], extra: Partial<Check> = {}): Check => ({ criterion: 'season', status, reason: 'r', ...extra });

describe('verdictOf', () => {
  it('le pire plafonne', () => {
    expect(verdictOf([c('ok', { strong: true }), c('no')]).verdict).toBe('no');
    expect(verdictOf([c('ok', { strong: true }), c('warn')]).verdict).toBe('limited');
  });
  it('tout ok et fort : great ; ok sans marge : good', () => {
    expect(verdictOf([c('ok', { strong: true }), c('ok', { strong: true })]).verdict).toBe('great');
    expect(verdictOf([c('ok', { strong: true }), c('ok')]).verdict).toBe('good');
  });
  it('unknown ne plafonne pas, mais tout unknown ne fait pas un ✅', () => {
    expect(verdictOf([c('ok', { strong: true }), c('unknown')]).verdict).toBe('good');
    expect(verdictOf([c('unknown'), c('unknown')]).verdict).toBe('unknown');
    expect(verdictOf([]).verdict).toBe('unknown');
  });
  it('estimé si un critère connu repose sur une estimation', () => {
    expect(verdictOf([c('ok', { basis: 'estimated' })]).estimated).toBe(true);
    expect(verdictOf([c('ok', { basis: 'sourced' })]).estimated).toBe(false);
  });
});
