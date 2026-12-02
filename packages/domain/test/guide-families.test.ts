import { describe, expect, it } from 'vitest';
import { CHAPTER_IDS, FAMILY_IDS, GUIDE_FAMILIES } from '../src/guide/families';

describe('GUIDE_FAMILIES', () => {
  const placed = GUIDE_FAMILIES.flatMap((family) => family.chapters);

  it('compte seize chapitres', () => {
    expect(CHAPTER_IDS).toHaveLength(16);
    expect(placed).toHaveLength(16);
  });

  it('range chaque chapitre dans une seule famille', () => {
    expect(new Set(placed).size).toBe(placed.length);
    expect([...placed].sort()).toEqual([...CHAPTER_IDS].sort());
  });

  it('donne les cinq familles dans l’ordre du plan', () => {
    expect(GUIDE_FAMILIES.map((family) => family.id)).toEqual([...FAMILY_IDS]);
    expect(GUIDE_FAMILIES.map((family) => family.chapters.length)).toEqual([3, 7, 2, 1, 3]);
  });
});
