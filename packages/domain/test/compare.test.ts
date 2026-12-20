import { expect, it } from 'vitest';
import { setupDifferences } from '../src/setup/compare';

it('distingue une différence, une mesure absente et une limite exacte', () => {
  const choices = { location: 'indoor', environment: 'shelf', container: 'pot', light: 'window', volumeL: 5, heightCm: 40 };
  const shelf = { schemaVersion: 1 as const, environment: { kind: 'shelf' }, container: { kind: 'pot', volumeL: 10 }, light: { sources: [{ kind: 'led' }] } };
  expect(setupDifferences(choices, shelf)).toEqual(['volume', 'heightUnknown', 'light']);
  const measured = { ...shelf, environment: { kind: 'shelf', usableHeightCm: 40 } };
  expect(setupDifferences({ ...choices, light: 'led', volumeL: 10 }, measured)).toEqual([]);
  expect(setupDifferences({ ...choices, heightCm: 39 }, measured)).toContain('height');
  expect(setupDifferences({ ...choices, container: 'ground', heightCm: null }, shelf)).toEqual(['container', 'light']);
});

it('compare uniquement les mesures disponibles pour une même lampe', () => {
  const choices = { location: 'indoor', environment: 'shelf', container: 'pot', light: 'led', volumeL: null, heightCm: null, ppfd: 350 };
  const model = { schemaVersion: 1 as const, container: { kind: 'pot' }, light: { sources: [{ kind: 'led', powerW: 40 }] } };
  expect(setupDifferences(choices, model)).toEqual(['ppfdUnknown']);
  const measured = { ...model, light: { sources: [{ kind: 'led', ppfd: 400 }] } };
  expect(setupDifferences(choices, measured)).toEqual(['ppfd']);
  expect(setupDifferences({ ...choices, ppfd: 400 }, measured)).toEqual([]);
  expect(setupDifferences({ ...choices, light: 'hps' }, measured)).toEqual(['light']);
});
