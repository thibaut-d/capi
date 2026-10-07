import { HEAT_BANDS, type HeatBand } from '../profile/schema';
import { heatBandOf } from '../recommend/rank';

export type Level = 'low' | 'medium' | 'high';
export type CatalogueItem = {
  id: string;
  scores: Record<string, number>;
  /** Maximum SHU retenu par la fiche ; le tri de force ne départage pas les superhots par leur nom. */
  heatMaxShu?: number;
  heightCm?: [number, number];
  colors?: string[];
  aromas?: string[];
  decorative?: number;
  tolerances?: { cold?: Level; heat?: Level; shortSeason?: Level };
};

export type CatalogueFilters = {
  heat?: [HeatBand, HeatBand];
  taste?: [number, number];
  size?: ('small' | 'medium' | 'large')[];
  colors?: string[];
  aromas?: string[];
  decorative?: boolean;
  earliness?: number;
  ease?: number;
  productivity?: number;
  smallContainer?: number;
  cold?: boolean;
  heat_tol?: boolean;
  shortSeason?: boolean;
};

export type SortKey = 'taste' | 'heat' | 'earliness' | 'ease' | 'productivity' | 'name';

export const sizeOf = (heightCm: [number, number]): 'small' | 'medium' | 'large' =>
  heightCm[1] <= 50 ? 'small' : heightCm[1] <= 100 ? 'medium' : 'large';

const inHeatRange = (score: number, range: [HeatBand, HeatBand]) => {
  const value = HEAT_BANDS.indexOf(heatBandOf(score));
  return value >= HEAT_BANDS.indexOf(range[0]) && value <= HEAT_BANDS.indexOf(range[1]);
};

const overlaps = (actual: string[], wanted: string[]) => actual.some((value) => wanted.includes(value));
const levelAtLeastMedium = (level: Level) => level === 'medium' || level === 'high';

export function filterCatalogue<T extends CatalogueItem>(items: T[], filters: CatalogueFilters) {
  const shown: T[] = [];
  const unknown: T[] = [];
  let hiddenCount = 0;

  for (const item of items) {
    let missing = false;
    let outside = false;
    const check = <V>(active: boolean, value: V | undefined, accepts: (known: V) => boolean) => {
      if (!active) return;
      if (value === undefined) missing = true;
      else if (!accepts(value)) outside = true;
    };

    check(filters.heat !== undefined, item.scores.heat, (value) => inHeatRange(value, filters.heat!));
    check(filters.taste !== undefined, item.scores.taste, (value) => value >= filters.taste![0] && value <= filters.taste![1]);
    check((filters.size?.length ?? 0) > 0, item.heightCm, (value) => filters.size!.includes(sizeOf(value)));
    check((filters.colors?.length ?? 0) > 0, item.colors, (value) => value.length > 0 && overlaps(value, filters.colors!));
    check((filters.aromas?.length ?? 0) > 0, item.aromas, (value) => value.length > 0 && overlaps(value, filters.aromas!));
    check(filters.decorative === true, item.decorative, (value) => value >= 4);

    const minimumScores = [
      ['earliness', filters.earliness],
      ['ease', filters.ease],
      ['productivity', filters.productivity],
      ['smallContainer', filters.smallContainer],
    ] as const;
    for (const [key, minimum] of minimumScores) {
      check(minimum !== undefined, item.scores[key], (value) => value >= minimum!);
    }

    check(filters.cold === true, item.tolerances?.cold, levelAtLeastMedium);
    check(filters.heat_tol === true, item.tolerances?.heat, levelAtLeastMedium);
    check(filters.shortSeason === true, item.tolerances?.shortSeason, levelAtLeastMedium);

    if (outside) hiddenCount++;
    else if (missing) unknown.push(item);
    else shown.push(item);
  }

  return { shown, unknown, hiddenCount };
}

export function sortCatalogue<T extends CatalogueItem>(items: T[], key: SortKey, nameOf: (item: T) => string, lang: string): T[] {
  const collator = new Intl.Collator(lang, { sensitivity: 'base', numeric: true });
  return [...items].sort((a, b) => {
    if (key !== 'name') {
      // La note de force est une tranche calculée depuis la borne basse. Pour le tri, l'utilisateur
      // attend au contraire le maximum observé retenu dans la fiche (décision du 2026-10-07).
      const left = key === 'heat' ? a.heatMaxShu : a.scores[key];
      const right = key === 'heat' ? b.heatMaxShu : b.scores[key];
      if (left === undefined && right !== undefined) return 1;
      if (left !== undefined && right === undefined) return -1;
      if (left !== undefined && right !== undefined && left !== right) return right - left;
    }
    return collator.compare(nameOf(a), nameOf(b));
  });
}

const BAND_TO_QUERY: Record<HeatBand, string> = { mild: 'doux', medium: 'moyen', hot: 'fort', superhot: 'superhot' };
const QUERY_TO_BAND: Record<string, HeatBand> = {
  doux: 'mild', mild: 'mild', moyen: 'medium', medium: 'medium', fort: 'hot', hot: 'hot', superhot: 'superhot',
};
const SIZE_TO_QUERY = { small: 'petite', medium: 'moyenne', large: 'grande' } as const;
const QUERY_TO_SIZE: Record<string, 'small' | 'medium' | 'large'> = {
  petite: 'small', small: 'small', moyenne: 'medium', medium: 'medium', grande: 'large', large: 'large',
};
const SORT_TO_QUERY: Record<SortKey, string> = {
  taste: 'gout', heat: 'force', earliness: 'precocite', ease: 'facilite', productivity: 'productivite', name: 'nom',
};
const QUERY_TO_SORT = Object.fromEntries(Object.entries(SORT_TO_QUERY).map(([key, value]) => [value, key])) as Record<string, SortKey>;

const setList = (params: URLSearchParams, key: string, values: string[] | undefined) => {
  if (values && values.length > 0) params.set(key, values.join(','));
};

export function filtersToQuery(filters: CatalogueFilters, sort: SortKey): string {
  const params = new URLSearchParams();
  if (filters.heat) params.set('force', `${BAND_TO_QUERY[filters.heat[0]]}-${BAND_TO_QUERY[filters.heat[1]]}`);
  if (filters.taste) params.set('gout', `${filters.taste[0]}-${filters.taste[1]}`);
  setList(params, 'taille', filters.size?.map((value) => SIZE_TO_QUERY[value]));
  setList(params, 'couleur', filters.colors);
  setList(params, 'arome', filters.aromas);
  if (filters.decorative) params.set('decoratif', '1');
  if (filters.earliness !== undefined) params.set('precocite', String(filters.earliness));
  if (filters.ease !== undefined) params.set('facilite', String(filters.ease));
  if (filters.productivity !== undefined) params.set('productivite', String(filters.productivity));
  if (filters.smallContainer !== undefined) params.set('petit-pot', String(filters.smallContainer));
  if (filters.cold) params.set('froid', '1');
  if (filters.heat_tol) params.set('chaleur', '1');
  if (filters.shortSeason) params.set('saison-courte', '1');
  params.set('tri', SORT_TO_QUERY[sort]);
  return params.toString();
}

const parseScore = (value: string | null): number | undefined => {
  if (!value || !/^[1-5]$/.test(value)) return undefined;
  return Number(value);
};

const parseList = (value: string | null): string[] | undefined => {
  const values = value?.split(',').map((entry) => entry.trim()).filter(Boolean) ?? [];
  return values.length > 0 ? values : undefined;
};

export function queryToFilters(query: string): { filters: CatalogueFilters; sort: SortKey } {
  const params = new URLSearchParams(query.startsWith('?') ? query.slice(1) : query);
  const filters: CatalogueFilters = {};

  const heat = params.get('force')?.split('-');
  if (heat?.length === 2) {
    const from = QUERY_TO_BAND[heat[0]!], to = QUERY_TO_BAND[heat[1]!];
    if (from && to && HEAT_BANDS.indexOf(from) <= HEAT_BANDS.indexOf(to)) filters.heat = [from, to];
  }

  const taste = params.get('gout')?.match(/^([1-5])-([1-5])$/);
  if (taste) {
    const from = Number(taste[1]), to = Number(taste[2]);
    if (from <= to) filters.taste = [from, to];
  }

  const sizes = parseList(params.get('taille'))?.map((value) => QUERY_TO_SIZE[value]).filter((value) => value !== undefined);
  if (sizes && sizes.length > 0) filters.size = sizes;
  const colors = parseList(params.get('couleur'));
  if (colors) filters.colors = colors;
  const aromas = parseList(params.get('arome'));
  if (aromas) filters.aromas = aromas;
  if (params.get('decoratif') === '1') filters.decorative = true;

  const scoreParams = [
    ['precocite', 'earliness'], ['facilite', 'ease'], ['productivite', 'productivity'], ['petit-pot', 'smallContainer'],
  ] as const;
  for (const [queryKey, filterKey] of scoreParams) {
    const value = parseScore(params.get(queryKey));
    if (value !== undefined) filters[filterKey] = value;
  }
  if (params.get('froid') === '1') filters.cold = true;
  if (params.get('chaleur') === '1') filters.heat_tol = true;
  if (params.get('saison-courte') === '1') filters.shortSeason = true;

  return { filters, sort: QUERY_TO_SORT[params.get('tri') ?? ''] ?? 'taste' };
}
