import { describe, expect, it } from 'vitest';
import { CHAPTER_FOR_MEDIUM, chaptersForMedia, orderChaptersForMedia, setupsMedia } from '../src/guide/media';
import { GUIDE_FAMILIES } from '../src/guide/families';
import { GROWING_MEDIA } from '../src/guide/things';
import { setupSchema, type Setup } from '../src/setup/schema';

const withMedia = (growingMedia?: string[]): Setup => ({ schemaVersion: 1, ...(growingMedia ? { growingMedia } : {}) });

describe('growingMedia dans le setup', () => {
  it('reste facultatif : un setup ancien se charge sans le champ', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, container: { kind: 'pot' } }).success).toBe(true);
  });
  it('accepte plusieurs milieux, une liste vide et une valeur inconnue', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMedia: ['pottingMix', 'coco'] }).success).toBe(true);
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMedia: [] }).success).toBe(true);
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMedia: ['aquaponie'] }).success).toBe(true);
  });
  it('refuse autre chose qu’une liste', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMedia: 'coco' }).success).toBe(false);
  });
});

describe('growingMediaUnknown dans le setup', () => {
  it('enregistre « Je ne sais pas » à part : vrai seulement, jamais faux', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMediaUnknown: true }).success).toBe(true);
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMediaUnknown: false }).success).toBe(false);
    expect(setupSchema.safeParse({ schemaVersion: 1, growingMediaUnknown: 'oui' }).success).toBe(false);
  });
  it('ne désigne aucun chapitre : traité comme aucune réponse', () => {
    expect(setupsMedia([{ schemaVersion: 1, growingMediaUnknown: true }])).toEqual([]);
  });
});

describe('CHAPTER_FOR_MEDIUM', () => {
  it('désigne un chapitre pour chaque milieu, et ce chapitre existe dans Explorer', () => {
    const placed = GUIDE_FAMILIES.flatMap((family) => family.chapters);
    for (const medium of GROWING_MEDIA) expect(placed).toContain(CHAPTER_FOR_MEDIUM[medium]);
  });
  it('suit la décision du 2026-12-02', () => {
    expect(chaptersForMedia(['pottingMix'])).toEqual(['terreau-coco']);
    expect(chaptersForMedia(['coco'])).toEqual(['terreau-coco']);
    expect(chaptersForMedia(['livingSoil'])).toEqual(['sol-vivant-pleine-terre']);
    expect(chaptersForMedia(['ground'])).toEqual(['sol-vivant-pleine-terre']);
    expect(chaptersForMedia(['hydro'])).toEqual(['hydro-aquaponie']);
  });
});

describe('chaptersForMedia', () => {
  it('ne répète pas un chapitre et ignore un milieu inconnu', () => {
    expect(chaptersForMedia(['pottingMix', 'coco', 'aquaponie'])).toEqual(['terreau-coco']);
    expect(chaptersForMedia([])).toEqual([]);
  });
});

describe('setupsMedia', () => {
  it('réunit les milieux de tous les setups, dans l’ordre fixe, sans inconnu', () => {
    expect(setupsMedia([withMedia(['coco']), withMedia(['pottingMix', 'coco']), withMedia(['yourte']), withMedia()])).toEqual(['pottingMix', 'coco']);
    expect(setupsMedia([withMedia([]), withMedia()])).toEqual([]);
  });
});

describe('orderChaptersForMedia', () => {
  const grow = GUIDE_FAMILIES[1]!.chapters;
  it('garde l’ordre du plan sans milieu', () => {
    expect(orderChaptersForMedia(grow, []).map((c) => c.id)).toEqual(grow);
    expect(orderChaptersForMedia(grow, []).some((c) => c.forYou)).toBe(false);
  });
  it('place en tête, avec la marque, le chapitre du milieu', () => {
    const ordered = orderChaptersForMedia(grow, ['hydro']);
    expect(ordered[0]).toEqual({ id: 'hydro-aquaponie', forYou: true });
    expect(ordered.slice(1).map((c) => c.id)).toEqual(grow.filter((id) => id !== 'hydro-aquaponie'));
    expect(ordered.filter((c) => c.forYou)).toHaveLength(1);
  });
  it('garde l’ordre du plan entre plusieurs chapitres marqués', () => {
    const ordered = orderChaptersForMedia(grow, ['ground', 'coco']);
    expect(ordered.slice(0, 2)).toEqual([{ id: 'terreau-coco', forYou: true }, { id: 'sol-vivant-pleine-terre', forYou: true }]);
  });
  it('ne touche pas une famille sans chapitre concerné', () => {
    const care = GUIDE_FAMILIES[2]!.chapters;
    expect(orderChaptersForMedia(care, ['coco']).map((c) => c.id)).toEqual(care);
  });
});
