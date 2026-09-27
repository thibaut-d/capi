import { afterEach, describe, expect, it, vi } from 'vitest';
import { firstUnread, markRead, readPages } from './pathProgress';

afterEach(() => {
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('avancement dans un parcours', () => {
  it('garde les pages lues par parcours, sans doublon', () => {
    markRead('commencer', 'semer');
    markRead('commencer', 'semer');
    markRead('commencer', 'recolter');
    expect(readPages('commencer')).toEqual(['semer', 'recolter']);
    expect(readPages('autre')).toEqual([]);
  });
  it('la première page non lue, dans l’ordre du parcours', () => {
    expect(firstUnread(['a', 'b', 'c'], ['a', 'c'])).toBe('b');
    expect(firstUnread(['a'], ['a'])).toBeUndefined();
  });
  it('stockage refusé (navigation privée) : rien ne casse, rien n’est lu', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('refusé'); }, setItem: () => { throw new Error('refusé'); } });
    expect(readPages('commencer')).toEqual([]);
    expect(() => markRead('commencer', 'semer')).not.toThrow();
  });
  it('un contenu corrompu est ignoré', () => {
    window.localStorage.setItem('capi.pathProgress', '{pas du json');
    expect(readPages('commencer')).toEqual([]);
  });
});
