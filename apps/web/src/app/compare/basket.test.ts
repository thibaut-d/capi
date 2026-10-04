import { afterEach, describe, expect, it, vi } from 'vitest';
import { addToBasket, getBasket, removeFromBasket } from './basket';

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('panier de comparaison', () => {
  it('garde quatre variétés et remplace la plus ancienne au cinquième ajout', () => {
    for (const id of ['a', 'b', 'c', 'd']) addToBasket(id);
    expect(addToBasket('e')).toEqual({ ids: ['b', 'c', 'd', 'e'], replaced: 'a' });
    expect(getBasket()).toEqual(['b', 'c', 'd', 'e']);
  });

  it('retire une variété sans toucher aux autres', () => {
    for (const id of ['a', 'b', 'c']) addToBasket(id);
    expect(removeFromBasket('b')).toEqual(['a', 'c']);
  });

  it('rend un panier vide quand le stockage refuse la lecture ou l’écriture', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('refusé'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('refusé'); });
    expect(getBasket()).toEqual([]);
    expect(() => addToBasket('a')).not.toThrow();
    expect(addToBasket('a')).toEqual({ ids: [] });
  });
});
