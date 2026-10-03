import { describe, expect, it } from 'vitest';
import { compareBadges } from '../src/catalogue/compare';
import type { RankingItem } from '../src/catalogue/rankings';

const item = (
  id: string,
  scores: Record<string, number>,
  extra: Partial<RankingItem> = {},
): RankingItem => ({ id, scores, ...extra });

describe('compareBadges', () => {
  it('attribue le goût seulement avec un point entier d’écart', () => {
    const clearWinner = [item('gagnant', { taste: 5 }), item('second', { taste: 4 }), item('troisieme', { taste: 4 })];
    expect(compareBadges(clearWinner).badges).toContainEqual({ id: 'gagnant', kind: 'tastiest', estimated: false });

    const close = [item('gagnant', { taste: 5 }), item('second', { taste: 4.5 }), item('troisieme', { taste: 4 })];
    expect(compareBadges(close).badges).not.toContainEqual(expect.objectContaining({ kind: 'tastiest' }));
  });

  it('n’attribue aucun badge sur un axe si une donnée manque', () => {
    const entries = [item('gagnant', { taste: 5 }), item('inconnu', {})];
    expect(compareBadges(entries).badges).not.toContainEqual(expect.objectContaining({ kind: 'tastiest' }));
  });

  it('compare la force par bandes et recopie le caractère estimé du gagnant', () => {
    const entries = [
      item('doux', { heat: 1 }),
      item('superhot', { heat: 5 }, { scoreMeta: { heat: { estimated: true } } }),
    ];
    expect(compareBadges(entries).badges).toContainEqual({ id: 'superhot', kind: 'hottest', estimated: true });
  });

  it('compare la taille sur le haut de la fourchette avec vingt centimètres d’écart', () => {
    const entries = [item('compact', {}, { heightCm: [30, 45] }), item('grand', {}, { heightCm: [60, 100] })];
    expect(compareBadges(entries).badges).toContainEqual({ id: 'compact', kind: 'smallest', estimated: false });
  });

  it('signale les notes arrondies identiques', () => {
    const entries = [item('a', { taste: 4.1 }), item('b', { taste: 4.4 })];
    expect(compareBadges(entries).identical).toContain('taste');
  });

  it('attribue les badges précocité, petit pot et facilité avec un palier d’écart', () => {
    const entries = [
      item('gagnant', { earliness: 5, smallContainer: 5, ease: 5 }),
      item('second', { earliness: 4, smallContainer: 4, ease: 4 }),
    ];
    expect(compareBadges(entries).badges).toEqual(expect.arrayContaining([
      { id: 'gagnant', kind: 'earliest', estimated: false },
      { id: 'gagnant', kind: 'bestSmallPot', estimated: false },
      { id: 'gagnant', kind: 'easiest', estimated: false },
    ]));
  });
});
