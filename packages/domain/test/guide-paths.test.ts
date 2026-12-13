import { expect, it } from 'vitest';
import { suggestedPaths } from '../src/guide/paths';

it('ne mélange pas deux lieux et ne déduit rien d’un milieu inconnu', () => {
  expect(suggestedPaths([
    { schemaVersion: 1, environment: { kind: 'shelf' } },
    { schemaVersion: 1, location: { kind: 'window' }, light: { sources: [{ kind: 'led' }] }, growingMediaUnknown: true },
  ])).toEqual([]);
});

it('repère plusieurs parcours pertinents sans doublons', () => {
  expect(suggestedPaths([
    { schemaVersion: 1, environment: { kind: 'shelf' }, light: { sources: [{ kind: 'led' }] }, growingMedia: ['coco'] },
    { schemaVersion: 1, location: { kind: 'balcony' }, container: { kind: 'pot' }, growingMedia: ['coco'] },
  ])).toEqual(['etagere-led', 'en-coco', 'bac-et-pot-dehors']);
});
