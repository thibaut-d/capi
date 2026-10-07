import { describe, expect, it } from 'vitest';
import {
  filterCatalogue,
  filtersToQuery,
  queryToFilters,
  sizeOf,
  sortCatalogue,
  type CatalogueFilters,
  type CatalogueItem,
} from '../src/catalogue/filter';

type Item = CatalogueItem & { name: string };
const item = (id: string, scores: Record<string, number>, extra: Partial<Item> = {}): Item => ({
  id,
  name: id,
  scores,
  ...extra,
});

describe('sizeOf', () => {
  it('classe sur le haut de la fourchette', () => {
    expect(sizeOf([20, 50])).toBe('small');
    expect(sizeOf([20, 100])).toBe('medium');
    expect(sizeOf([20, 101])).toBe('large');
  });
});

describe('filterCatalogue', () => {
  it('filtre la force par bandes et le goût par plage', () => {
    const entries = [
      item('doux-bon', { heat: 1, taste: 4 }),
      item('fort-bon', { heat: 3.5, taste: 4 }),
      item('doux-faible', { heat: 1.5, taste: 2 }),
    ];
    expect(filterCatalogue(entries, { heat: ['mild', 'medium'], taste: [3, 5] })).toEqual({
      shown: [entries[0]], unknown: [], hiddenCount: 2,
    });
  });

  it('range une donnée absente dans unknown sans la compter comme masquée', () => {
    const entries = [item('connu', { taste: 4 }), item('inconnu', {}), item('hors-plage', { taste: 2 })];
    expect(filterCatalogue(entries, { taste: [3, 5] })).toEqual({
      shown: [entries[0]], unknown: [entries[1]], hiddenCount: 1,
    });
  });

  it('une valeur hors filtre prime sur une autre donnée absente', () => {
    const entry = item('hors-plage', { taste: 2 });
    expect(filterCatalogue([entry], { taste: [3, 5], size: ['small'] })).toEqual({
      shown: [], unknown: [], hiddenCount: 1,
    });
  });

  it('applique taille, couleurs, arômes, décoratif, notes minimales et tolérances', () => {
    const matching = item('complet', { earliness: 4, ease: 3, productivity: 5, smallContainer: 4 }, {
      heightCm: [30, 50], colors: ['red', 'yellow'], aromas: ['fruity'], decorative: 4,
      tolerances: { cold: 'medium', heat: 'high', shortSeason: 'medium' },
    });
    const wrongColor = item('bleu', { earliness: 4, ease: 3, productivity: 5, smallContainer: 4 }, {
      heightCm: [20, 40], colors: ['purple'], aromas: ['fruity'], decorative: 5,
      tolerances: { cold: 'high', heat: 'high', shortSeason: 'high' },
    });
    const unknown = item('incomplet', { earliness: 4, ease: 3, productivity: 5 });
    const filters: CatalogueFilters = {
      size: ['small'], colors: ['yellow', 'orange'], aromas: ['fruity'], decorative: true,
      earliness: 3, ease: 3, productivity: 4, smallContainer: 3,
      cold: true, heat_tol: true, shortSeason: true,
    };
    expect(filterCatalogue([matching, wrongColor, unknown], filters)).toEqual({
      shown: [matching], unknown: [unknown], hiddenCount: 1,
    });
  });
});

describe('sortCatalogue', () => {
  const entries = [
    item('sans-note', {}, { name: 'Zulu' }),
    item('bon', { taste: 4 }, { name: 'Éclair' }),
    item('excellent', { taste: 5 }, { name: 'Aji' }),
  ];

  it('trie une note décroissante avec les absents en dernier', () => {
    expect(sortCatalogue(entries, 'taste', (x) => x.name, 'fr').map((x) => x.id)).toEqual(['excellent', 'bon', 'sans-note']);
    expect(entries.map((x) => x.id)).toEqual(['sans-note', 'bon', 'excellent']);
  });

  it('trie la force par maximum SHU observé, pas par la note ni par le nom', () => {
    const peppers = [
      item('carolina-reaper', { heat: 5 }, { name: 'Carolina Reaper', heatMaxShu: 2_200_000 }),
      item('pepper-x', {}, { name: 'Pepper X', heatMaxShu: 2_693_000 }),
      item('primotalii', { heat: 5 }, { name: 'Primotalii', heatMaxShu: 2_200_000 }),
      item('sans-mesure', { heat: 5 }, { name: 'Aardvark' }),
    ];

    expect(sortCatalogue(peppers, 'heat', (x) => x.name, 'fr').map((x) => x.id)).toEqual([
      'pepper-x', 'carolina-reaper', 'primotalii', 'sans-mesure',
    ]);
  });

  it('trie le nom avec la locale demandée', () => {
    expect(sortCatalogue(entries, 'name', (x) => x.name, 'fr').map((x) => x.id)).toEqual(['excellent', 'bon', 'sans-note']);
  });
});

describe('filtres dans l’adresse', () => {
  it('fait l’aller-retour d’un état complet', () => {
    const filters: CatalogueFilters = {
      heat: ['mild', 'hot'], taste: [2, 5], size: ['small', 'large'], colors: ['red', 'yellow'],
      aromas: ['fruity', 'citrus'], decorative: true, earliness: 3, ease: 4, productivity: 2,
      smallContainer: 5, cold: true, heat_tol: true, shortSeason: true,
    };
    const query = filtersToQuery(filters, 'earliness');
    expect(query).toContain('force=doux-fort');
    expect(query).toContain('gout=2-5');
    expect(queryToFilters(query)).toEqual({ filters, sort: 'earliness' });
  });

  it('ignore une requête inconnue sans erreur', () => {
    expect(queryToFilters('?zzz=1')).toEqual({ filters: {}, sort: 'taste' });
  });
});
