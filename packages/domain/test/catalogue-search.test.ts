import { describe, expect, it } from 'vitest';
import { editDistance, normalizeName, searchVarieties, type SearchEntry } from '../src/catalogue/search';

const E: SearchEntry[] = [
  { id: 'carolina-reaper', kind: 'variety', names: ['Carolina Reaper'], aliases: ['HP22B'], forms: ['Carolina Reaper Chocolate'], taste: 3 },
  { id: 'bishops-crown', kind: 'variety', names: ["Bishop's Crown", 'Bonnet d’évêque'], aliases: [], forms: [], taste: 4 },
  { id: 'aji-charapita', kind: 'variety', names: ['Ají Charapita'], aliases: ['Charapita'], forms: [], taste: 5 },
  { id: 'aji-dulce', kind: 'variety', names: ['Ají dulce'], aliases: [], forms: [], taste: 4 },
  { id: 'habanero-orange', kind: 'variety', names: ['Habanero Orange'], aliases: ['orange habanero'], forms: [], taste: 4 },
  { id: '7-pot-primo', kind: 'variety', names: ['7 Pot Primo'], aliases: ['7-Pot Primo'], forms: [], taste: 3 },
  { id: 'pepper-x', kind: 'infoOnly', names: ['Pepper X'], aliases: [], forms: [] },
  { id: 'rocoto', kind: 'family', names: ['Rocoto'], aliases: [], forms: [] },
  { id: 'rocoto-turbo-pube', kind: 'variety', names: ['Rocoto Turbo Pube'], aliases: [], forms: [], taste: 4 },
];
const ids = (q: string) => searchVarieties(E, q).hits.map((h) => h.id);

describe('normalizeName', () => {
  it('accents, casse, ponctuation', () => {
    expect(normalizeName("Bishop's Crown")).toBe('bishops crown');
    expect(normalizeName('Habanéro')).toBe('habanero');
    expect(normalizeName('7-Pot  Primo')).toBe('7 pot primo');
  });
  it('mots vides, mais « ají » seulement quand il est seul à retirer', () => {
    expect(normalizeName('Piment Carolina Reaper')).toBe('carolina reaper');
    expect(normalizeName('Ají Charapita')).toBe('charapita');
    expect(normalizeName('Ají')).toBe('aji');
  });
});

describe('editDistance', () => {
  it('Damerau : une transposition coûte 1', () => {
    expect(editDistance('reaper', 'raeper')).toBe(1);
    expect(editDistance('reaper', 'reeper')).toBe(1);
    expect(editDistance('abc', 'abc')).toBe(0);
  });
});

describe('searchVarieties', () => {
  it('nom exact d’abord', () => expect(ids('carolina reaper')[0]).toBe('carolina-reaper'));
  it('fautes : une jusqu’à 5 lettres, deux au-delà', () => {
    expect(ids('carolina reeper')).toContain('carolina-reaper');
    expect(ids('charapitta')).toContain('aji-charapita');
    expect(ids('habanéro orange')).toContain('habanero-orange');
  });
  it('sans ponctuation ni accent', () => {
    expect(ids('bishops crown')).toContain('bishops-crown');
    expect(ids('7 pot primo')).toContain('7-pot-primo');
    expect(ids('aji dulce')).toContain('aji-dulce');
  });
  it('autre nom et forme', () => {
    expect(searchVarieties(E, 'hp22b').hits[0]).toMatchObject({ id: 'carolina-reaper', match: 'alias' });
    expect(searchVarieties(E, 'reaper chocolate').hits[0]).toMatchObject({ id: 'carolina-reaper', match: 'form' });
  });
  it('une base de famille ouvre la famille avant ses membres', () => {
    expect(searchVarieties(E, 'rocoto').hits[0]).toMatchObject({ id: 'rocoto', match: 'family' });
  });
  it('préfixe de 3 lettres', () => expect(ids('cha')).toContain('aji-charapita'));
  it('fiche information seulement trouvée', () => expect(ids('pepper x')).toEqual(['pepper-x']));
  it('« pepper » n’est un mot vide dans « Pepper X » que par repli : il ne doit pas se faire passer pour un mot du nom face à une autre requête', () => {
    // « reaper » est à deux substitutions de « pepper » (tolérance d'un mot de six lettres) : sans
    // garde-fou, la fiche « information seulement » apparaîtrait dans une recherche sur la Reaper.
    expect(ids('reaper')).not.toContain('pepper-x');
  });
  it('rien : les 3 plus proches', () => {
    const r = searchVarieties(E, 'carolina ghost');
    expect(r.hits).toEqual([]);
    expect(r.closest).toHaveLength(3);
    expect(r.closest[0]).toBe('carolina-reaper');
  });
  it('un mot du nom à deux fautes ne correspond que s’il commence par la même lettre', () => {
    const withLantern: SearchEntry[] = [...E, { id: 'hot-paper-lantern', kind: 'variety', names: ['Hot Paper Lantern'], aliases: [], forms: [], taste: 3 }];
    expect(searchVarieties(withLantern, 'reaper').hits.map((h) => h.id)).toEqual(['carolina-reaper']);
    expect(searchVarieties(withLantern, 'lanterm').hits.map((h) => h.id)).toEqual(['hot-paper-lantern']);
    expect(ids('charapitta')).toContain('aji-charapita');
  });
  it('requête vide ou d’une lettre : rien, sans erreur', () => {
    expect(searchVarieties(E, '').hits).toEqual([]);
    expect(searchVarieties(E, 'c').closest).toEqual([]);
  });
});
