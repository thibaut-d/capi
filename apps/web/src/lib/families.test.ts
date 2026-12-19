import { expect, it } from 'vitest';
import { familiesOf } from './families';

const rocoto = { id: 'rocoto', name: { fr: 'Rocoto' }, members: ['rocoto-turbo-pube'] };

it('retrouve la famille par la liste de membres, sans parent déclaré ni correspondance partielle', () => {
  expect(familiesOf('rocoto-turbo-pube', [rocoto])).toEqual([rocoto]);
  expect(familiesOf('rocoto', [rocoto])).toEqual([]);
  expect(familiesOf('rocopica', [rocoto])).toEqual([]);
});

it('conserve tous les liens et ne répète pas une famille pour une forme', () => {
  const series = { id: 'series', name: { fr: 'Série' }, members: ['rocoto-turbo-pube'] };
  expect(familiesOf('rocoto-turbo-pube', [rocoto, series])).toEqual([rocoto, series]);
  expect(familiesOf('rocoto-turbo-pube-red', [rocoto, series])).toEqual([]);
});
