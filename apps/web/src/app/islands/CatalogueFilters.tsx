import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { VarietyIndexEntry } from '@capi/content';
import {
  HEAT_BANDS,
  filterCatalogue,
  filtersToQuery,
  judgeOutdoor,
  queryToFilters,
  searchVarieties,
  sortCatalogue,
  type CatalogueFilters as FilterState,
  type ClimateCity,
  type EngineConfig,
  type HeatBand,
  type Profile,
  type SearchEntry,
  type SortKey,
  type Verdict,
} from '@capi/domain';
import { loadEngineData } from '../engine/data';
import { profileRepo } from '../repos';
import { useCatalogueSearchStore } from '../store/catalogueSearch';
import { RangeChips } from '../components/RangeChips';
import { PAGE_SIZE, rememberCard, restoreCard, shownFromQuery, withShown } from '../../lib/show-more';
import { loadAllCards } from '../../lib/catalogue-cards';
import { VERDICT_ICON } from '../engine/format';

type Size = 'small' | 'medium' | 'large';
type CatalogueData = {
  varieties: VarietyIndexEntry[];
  cities?: ClimateCity[];
  engine?: EngineConfig;
  profile?: Profile;
};

export type CatalogueFilterLabels = {
  heat: string; taste: string; size: string; colors: string; more: string;
  pepper: string; culture: string; aromas: string; decorative: string;
  earliness: string; ease: string; productivity: string; smallContainer: string;
  cold: string; heatTolerance: string; shortSeason: string; homeOnly: string;
  sort: string; results: string; resultsOne?: string; loading?: string; unknown: string; empty: string; relax: string; showMore: string; close: string; minimum: string;
  heatBands: Record<HeatBand, string>;
  tastes: Record<number, string>;
  sizes: Record<Size, string>;
  colorNames: Record<string, string>;
  aromaNames: Record<string, string>;
  sorts: Record<SortKey, string>;
  home: Record<Verdict, string>;
};

type Props = {
  members?: string[];
  lang: string;
  labels: CatalogueFilterLabels;
  loadData?: () => Promise<CatalogueData>;
  /** Taille d'un lot de cartes ; un test la réduit. */
  pageSize?: number;
  /** Charge les cartes au-delà du premier lot (catalogue léger, spec du 2026-11-20) ; un test la remplace. */
  loadCards?: (lang: string) => Promise<unknown>;
};

const defaultLoadData = async (): Promise<CatalogueData> => {
  const [data, profile] = await Promise.all([loadEngineData(), profileRepo.get().catch(() => undefined)]);
  return { ...data, ...(profile ? { profile } : {}) };
};

const interpolate = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce((text, [key, value]) => text.replace(`{{${key}}}`, String(value)), template);

const toggleList = <T,>(values: T[] | undefined, value: T): T[] | undefined => {
  const next = values?.includes(value) ? values.filter((entry) => entry !== value) : [...(values ?? []), value];
  return next.length > 0 ? next : undefined;
};

const toSearchEntries = (items: VarietyIndexEntry[]): SearchEntry[] => items.map((item) => ({
  id: item.id,
  kind: item.kind === 'infoOnly' ? 'infoOnly' : 'variety',
  names: [item.name.fr, ...(item.name.en ? [item.name.en] : [])],
  aliases: item.aliases ?? [],
  forms: item.forms ?? [],
  taste: item.scores.taste,
}));

const activeFilterKeys = (filters: FilterState): (keyof FilterState)[] =>
  (Object.keys(filters) as (keyof FilterState)[]).filter((key) => {
    const value = filters[key];
    return Array.isArray(value) ? value.length > 0 : value !== undefined && value !== false;
  });

/** Le badge « chez moi » d'une carte : pictogramme dessiné du verdict (masqué aux lecteurs d'écran) puis son mot. */
const homeBadge = (verdict: Verdict, word: string): Node[] => {
  const icon = document.createElement('span');
  icon.className = 'icon icon--inline';
  icon.dataset.icon = VERDICT_ICON[verdict];
  icon.setAttribute('aria-hidden', 'true');
  return [icon, document.createTextNode(word)];
};

export function CatalogueFilters({ lang, labels, members, loadData = defaultLoadData, pageSize = PAGE_SIZE, loadCards = loadAllCards }: Props) {
  const initial = typeof window === 'undefined' ? { filters: {}, sort: 'taste' as SortKey } : queryToFilters(window.location.search);
  const [filters, setFilters] = useState<FilterState>(initial.filters);
  const [sort, setSort] = useState<SortKey>(initial.sort);
  const [homeOnly, setHomeOnly] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('chez-moi') === '1');
  const [data, setData] = useState<CatalogueData | null>(null);
  const [open, setOpen] = useState<'heat' | 'taste' | 'size' | 'colors' | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const unknownRef = useRef<HTMLDivElement | null>(null);
  const query = useCatalogueSearchStore((state) => state.query);
  // Un lot de cartes, puis « Voir plus » : la liste entière faisait près de cent écrans au téléphone.
  const [shownCount, setShownCount] = useState(() => (typeof window === 'undefined' ? pageSize : shownFromQuery(window.location.search, pageSize)));
  const [moreSlot, setMoreSlot] = useState<HTMLElement | null>(null);
  useEffect(() => { setMoreSlot(document.querySelector<HTMLElement>('[data-catalogue-more]')); }, []);
  // La position au retour d'une fiche : c'est le catalogue qui la remet, d'après la carte ouverte.
  const restored = useRef(false);
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const remember = (event: MouseEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('[data-catalogue-source] [data-id]');
      if (card && (event.target as Element).closest('a')) rememberCard(card);
    };
    document.addEventListener('click', remember, true);
    return () => {
      document.removeEventListener('click', remember, true);
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    };
  }, []);
  // Une nouvelle recherche, un nouveau filtre ou un nouveau tri repart du premier lot ; pas au premier rendu, qui
  // reprend la longueur gardée dans l'adresse.
  const firstSelection = useRef(true);
  useEffect(() => {
    if (firstSelection.current) { firstSelection.current = false; return; }
    setShownCount(pageSize);
  }, [filters, sort, homeOnly, query, pageSize]);

  useEffect(() => {
    let live = true;
    loadData().then((next) => { if (live) setData(next); }).catch(() => { if (live) setData({ varieties: [] }); });
    return () => { live = false; };
  }, [loadData]);

  // Catalogue léger (spec du 2026-11-20) : la page ne porte que le premier lot. Le reste arrive au repos du
  // navigateur, ou tout de suite si l'on demande plus que ce lot (filtre, recherche, tri, « Voir plus », adresse).
  const [cardsReady, setCardsReady] = useState(() => typeof document === 'undefined' || !document.querySelector('[data-catalogue-partial]'));
  const wantsAll = activeFilterKeys(filters).length > 0 || query.trim().length >= 2 || sort !== 'taste' || homeOnly || shownCount > pageSize;
  useEffect(() => {
    if (cardsReady) return;
    let live = true;
    const start = () => { loadCards(lang).then(() => { if (live) setCardsReady(true); }).catch(() => { /* réseau absent : le premier lot reste, une action relancera */ }); };
    if (wantsAll) {
      start();
      return () => { live = false; };
    }
    const idle = typeof window.requestIdleCallback === 'function'
      ? { id: window.requestIdleCallback(start, { timeout: 3000 }), cancel: (id: number) => window.cancelIdleCallback(id) }
      : { id: window.setTimeout(start, 1500), cancel: (id: number) => window.clearTimeout(id) };
    return () => { live = false; idle.cancel(idle.id); };
  }, [cardsReady, wantsAll, loadCards, lang]);

  useEffect(() => {
    const onPopState = () => {
      const next = queryToFilters(window.location.search);
      setFilters(next.filters);
      setSort(next.sort);
      setHomeOnly(new URLSearchParams(window.location.search).get('chez-moi') === '1');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const base = activeFilterKeys(filters).length === 0 && sort === 'taste' && !homeOnly
      ? new URLSearchParams()
      : new URLSearchParams(filtersToQuery(filters, sort));
    if (homeOnly) base.set('chez-moi', '1');
    const params = withShown(base, shownCount, pageSize).toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${params ? `?${params}` : ''}${window.location.hash}`);
  }, [filters, sort, homeOnly, shownCount, pageSize]);

  const city = useMemo(() => {
    if (!data?.profile?.city || !data.cities) return undefined;
    return data.cities.find((entry) => entry.name === data.profile!.city!.name && entry.country === data.profile!.city!.country);
  }, [data]);

  const judgements = useMemo(() => {
    const byId = new Map<string, Verdict>();
    if (!data?.profile || !city || !data.engine) return byId;
    for (const item of data.varieties) byId.set(item.id, judgeOutdoor(item.needs, city, data.profile.means, data.engine).verdict);
    return byId;
  }, [data, city]);

  const result = useMemo(() => {
    const index = data?.varieties ?? [];
    const all = members ? index.filter(v => members.includes(v.id)) : index;
    let candidates = all;
    if (query.trim().length >= 2) {
      const ids = new Set(searchVarieties(toSearchEntries(all), query, all.length).hits.map((hit) => hit.id));
      candidates = all.filter((item) => ids.has(item.id));
    }
    const filtered = filterCatalogue(candidates, filters);
    const possibleAtHome = (item: VarietyIndexEntry) => {
      if (!homeOnly) return true;
      const verdict = judgements.get(item.id);
      return verdict === 'great' || verdict === 'good' || verdict === 'limited';
    };
    const shown = sortCatalogue(filtered.shown.filter(possibleAtHome), sort, (item) => item.name[lang as 'fr' | 'en'] ?? item.name.fr, lang);
    const unknown = sortCatalogue(filtered.unknown.filter(possibleAtHome), sort, (item) => item.name[lang as 'fr' | 'en'] ?? item.name.fr, lang);
    const homeHidden = homeOnly ? filtered.shown.length + filtered.unknown.length - shown.length - unknown.length : 0;
    return { shown, unknown, hiddenCount: filtered.hiddenCount + homeHidden, candidates };
  }, [data, members, query, filters, sort, lang, homeOnly, judgements]);

  useEffect(() => {
    // Tant que l'index n'est pas là, aucune carte n'est « hors filtres » : les cartes du serveur restent
    // affichées, sinon le catalogue entier disparaît puis revient à chaque chargement.
    if (!data) return;
    const cards = [...document.querySelectorAll<HTMLElement>('[data-catalogue-source] [data-id]')];
    const shownOrder = new Map(result.shown.map((item, index) => [item.id, index]));
    // Le lot porte sur les cartes pleines, dans l'ordre affiché ; les fiches « information seulement » suivent la
    // liste entière et n'apparaissent qu'une fois tout montré.
    const fullShown = result.shown.filter((item) => item.kind !== 'infoOnly');
    const withinLot = new Set(fullShown.slice(0, shownCount).map((item) => item.id));
    const allShown = shownCount >= fullShown.length;
    const unknownIds = new Set(result.unknown.map((item) => item.id));
    for (const card of cards) {
      const id = card.dataset.id ?? '';
      const order = shownOrder.get(id);
      const infoOnly = card.classList.contains('vcard--compact');
      card.hidden = order === undefined || (infoOnly ? !allShown : !withinLot.has(id));
      card.style.order = order === undefined ? '' : String(order);
      const slot = card.querySelector<HTMLElement>('[data-slot="home"]');
      const verdict = judgements.get(id);
      if (slot) {
        slot.replaceChildren(...(verdict ? homeBadge(verdict, labels.home[verdict]) : []));
        slot.dataset.verdict = verdict ?? '';
      }
    }
    const target = unknownRef.current;
    if (target) {
      target.replaceChildren(...cards.filter((card) => unknownIds.has(card.dataset.id ?? '')).map((card) => {
        const clone = card.cloneNode(true) as HTMLElement;
        clone.hidden = false;
        clone.style.order = '';
        return clone;
      }));
    }
    document.querySelectorAll<HTMLElement>('[data-search-group]').forEach((group) => {
      const own = [...group.querySelectorAll<HTMLElement>('[data-id]')];
      group.hidden = own.length > 0 && own.every((card) => card.hidden);
    });
    // Au retour d'une fiche au-delà du premier lot, la carte n'existe qu'une fois la liste complète arrivée.
    if (!restored.current && (cardsReady || shownCount <= pageSize)) {
      restored.current = true;
      requestAnimationFrame(() => { restoreCard(); });
    }
  }, [data, result, judgements, labels.home, shownCount, cardsReady, pageSize]);

  const fullCount = result.shown.filter((item) => item.kind !== 'infoOnly').length;
  const left = Math.max(0, fullCount - shownCount);
  const showMore = () => {
    const firstNew = result.shown.filter((item) => item.kind !== 'infoOnly')[shownCount]?.id;
    setShownCount((count) => count + pageSize);
    // Le premier nouvel élément prend le focus : au clavier comme au lecteur d'écran, on reprend là où on en était.
    if (firstNew) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-catalogue-source] [data-id="${CSS.escape(firstNew)}"] a`)?.focus({ preventScroll: true }));
  };

  const setFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    setFilters((current) => {
      const next = { ...current };
      if (value === undefined || value === false || (Array.isArray(value) && value.length === 0)) delete next[key];
      else next[key] = value;
      return next;
    });

  const removeMostRestrictive = () => {
    const items = result.candidates;
    const countVisible = (candidate: FilterState, keepHome: boolean) => {
      const next = filterCatalogue(items, candidate);
      if (!keepHome) return next.shown.length + next.unknown.length;
      const possible = (item: VarietyIndexEntry) => {
        const verdict = judgements.get(item.id);
        return verdict === 'great' || verdict === 'good' || verdict === 'limited';
      };
      return next.shown.filter(possible).length + next.unknown.filter(possible).length;
    };
    const choices: { key?: keyof FilterState; count: number; home: boolean }[] = activeFilterKeys(filters).map((key) => {
      const candidate = { ...filters };
      delete candidate[key];
      return { key, count: countVisible(candidate, homeOnly), home: false };
    });
    if (homeOnly) choices.push({ count: countVisible(filters, false), home: true });
    choices.sort((a, b) => b.count - a.count);
    if (choices[0]?.home) setHomeOnly(false);
    else if (choices[0]?.key) setFilter(choices[0].key, undefined);
  };

  const rangeButton = (kind: 'heat' | 'taste', title: string) => (
    <button type="button" className="catalogue-filters__trigger" aria-expanded={open === kind} onClick={() => setOpen(open === kind ? null : kind)}>{title}</button>
  );

  const scoreFilters = [
    ['earliness', labels.earliness], ['ease', labels.ease], ['productivity', labels.productivity], ['smallContainer', labels.smallContainer],
  ] as const;

  return (
    <section className="catalogue-filters" aria-label={labels.more}>
      <div className="catalogue-filters__primary">
        {rangeButton('heat', labels.heat)}
        {rangeButton('taste', labels.taste)}
        <button type="button" className="catalogue-filters__trigger" aria-expanded={open === 'size'} onClick={() => setOpen(open === 'size' ? null : 'size')}>{labels.size}</button>
        <button type="button" className="catalogue-filters__trigger" aria-expanded={open === 'colors'} onClick={() => setOpen(open === 'colors' ? null : 'colors')}>{labels.colors}</button>
      </div>

      {open === 'heat' && (
        <RangeChips legend={labels.heat} value={filters.heat} options={HEAT_BANDS.map((band) => ({ value: band, label: labels.heatBands[band] }))}
          onChange={(value) => setFilter('heat', value)} closeLabel={labels.close} onClose={() => setOpen(null)} className="catalogue-filters__panel" />
      )}
      {open === 'taste' && (
        <RangeChips legend={labels.taste} value={filters.taste} options={[1, 2, 3, 4, 5].map((taste) => ({ value: taste, label: labels.tastes[taste]! }))}
          onChange={(value) => setFilter('taste', value)} closeLabel={labels.close} onClose={() => setOpen(null)} className="catalogue-filters__panel" />
      )}
      {open === 'size' && (
        <fieldset className="catalogue-filters__panel"><legend>{labels.size}</legend>
          {(['small', 'medium', 'large'] as const).map((size) => <label key={size}><input type="checkbox" checked={filters.size?.includes(size) ?? false} onChange={() => setFilter('size', toggleList(filters.size, size))} />{labels.sizes[size]}</label>)}
        </fieldset>
      )}
      {open === 'colors' && (
        <fieldset className="catalogue-filters__panel catalogue-filters__colors"><legend>{labels.colors}</legend>
          {Object.entries(labels.colorNames).map(([color, name]) => <label key={color} title={name}><input type="checkbox" aria-label={name} checked={filters.colors?.includes(color) ?? false} onChange={() => setFilter('colors', toggleList(filters.colors, color))} /><span className="catalogue-filters__swatch" data-color={color} aria-hidden="true" /></label>)}
        </fieldset>
      )}

      <div className="catalogue-filters__actions">
        <button type="button" className="button button--secondary" aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)}>{labels.more}</button>
        <label className="catalogue-filters__sort">{labels.sort}<select aria-label={labels.sort} value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>{Object.entries(labels.sorts).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
      </div>

      {moreOpen && (
        <div className="catalogue-filters__more">
          <fieldset><legend>{labels.pepper}</legend>
            <span className="catalogue-filters__field-label">{labels.aromas}</span>
            <div className="catalogue-filters__choices">{Object.entries(labels.aromaNames).map(([aroma, name]) => <label key={aroma}><input type="checkbox" checked={filters.aromas?.includes(aroma) ?? false} onChange={() => setFilter('aromas', toggleList(filters.aromas, aroma))} />{name}</label>)}</div>
            <label><input type="checkbox" checked={filters.decorative ?? false} onChange={() => setFilter('decorative', !filters.decorative)} />{labels.decorative}</label>
          </fieldset>
          <fieldset><legend>{labels.culture}</legend>
            {scoreFilters.map(([key, name]) => <label key={key}>{name}<select aria-label={name} value={filters[key] ?? ''} onChange={(event) => setFilter(key, event.target.value ? Number(event.target.value) : undefined)}><option value="">—</option>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{interpolate(labels.minimum, { value })}</option>)}</select></label>)}
            <div className="catalogue-filters__choices">
              <label><input type="checkbox" checked={filters.cold ?? false} onChange={() => setFilter('cold', !filters.cold)} />{labels.cold}</label>
              <label><input type="checkbox" checked={filters.heat_tol ?? false} onChange={() => setFilter('heat_tol', !filters.heat_tol)} />{labels.heatTolerance}</label>
              <label><input type="checkbox" checked={filters.shortSeason ?? false} onChange={() => setFilter('shortSeason', !filters.shortSeason)} />{labels.shortSeason}</label>
              {city && <label><input type="checkbox" checked={homeOnly} onChange={() => setHomeOnly(!homeOnly)} />{labels.homeOnly}</label>}
            </div>
          </fieldset>
        </div>
      )}

      <p className="catalogue-filters__count" aria-live="polite">{!cardsReady && wantsAll && labels.loading
        ? labels.loading
        : interpolate(result.shown.length === 1 && labels.resultsOne ? labels.resultsOne : labels.results, { shown: result.shown.length, hidden: result.hiddenCount })}</p>
      {result.shown.length === 0 && result.unknown.length === 0 && data && (activeFilterKeys(filters).length > 0 || homeOnly) && (
        <div className="catalogue-filters__empty"><p>{labels.empty}</p><button type="button" className="button" onClick={removeMostRestrictive}>{labels.relax}</button></div>
      )}
      {data && moreSlot && left > 0 && createPortal(
        <button type="button" className="button button--secondary show-more" onClick={showMore}>
          {interpolate(labels.showMore, { n: Math.min(pageSize, left), left })}
        </button>,
        moreSlot,
      )}
      {result.unknown.length > 0 && (
        <details className="catalogue-filters__unknown"><summary>{interpolate(labels.unknown, { count: result.unknown.length })}</summary><div ref={unknownRef} className="card-grid" /></details>
      )}
    </section>
  );
}
