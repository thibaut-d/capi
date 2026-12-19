import { useEffect, useMemo, useRef, useState } from 'react';
import { normalizeName, searchVarieties, type SearchEntry } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { useCatalogueSearchStore } from '../store/catalogueSearch';

// Le champ de recherche généraliste (spec catalogue § 3) : un seul composant, réutilisé en grand
// sur `/[lang]/recherche` (les trois portées y rendent leurs résultats) et en barre sous le titre
// des pages Variétés et Guide (décision du propriétaire, 2026-09-27 — même composant, prop `scope`
// présélectionnée, prop `inline`). Aucune chaîne visible en dur : tout vient de `labels`, construit
// côté Astro depuis `i18n/ui.ts` (fr/en).
//
// `apps/web/src/ui` ne connaît pas le contenu (AGENTS.md § 6, règle 5) : ce composant lit l'index
// léger et Pagefind, il vit donc dans `app/islands/`, jamais dans `ui/`.
export type SearchScope = 'all' | 'varieties' | 'guide';

export type SearchBoxLabels = {
  familyLink: string;
  placeholder: string;
  scopeAll: string;
  scopeVarieties: string;
  scopeGuide: string;
  notInCatalogue: string;
  closestIntro: string;
  infoOnly: string;
  noGuideResults: string;
  seeAllVarieties: string;
  seeAllGuide: string;
  seeInGuide: string;
  seeInVarieties: string;
  loading: string;
};

type GuideHitData = { url: string; meta?: { title?: string; summary?: string }; excerpt?: string };
type PagefindResult = { data: () => Promise<GuideHitData> };
export type PagefindModule = { search: (q: string) => Promise<{ results: PagefindResult[] }> };
type GuideHit = { url: string; title: string; excerpt: string };
// Le résumé est du texte : il passe dans le même rendu HTML que l'extrait, donc on l'échappe.
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export type SearchBoxProps = {
  lang: string;
  labels: SearchBoxLabels;
  /** Portée présélectionnée (spec § 3). */
  scope?: SearchScope;
  /**
   * `true` : barre en haut d'une page Variétés ou Guide — la frappe filtre en place (Variétés) ou
   * affiche ses résultats sous le champ (Guide), sans changer de page, et aucune pastille de portée
   * n'est dessinée (la portée est celle de la page). `false` (défaut) : la page `/recherche`
   * elle-même, avec ses trois pastilles Tout · Variétés · Guide.
   */
  inline?: boolean;
  initialQuery?: string;
  indexUrl?: string;
  /** Injectable pour les tests (fetch simulé). */
  fetchIndex?: (url: string) => Promise<VarietyIndexEntry[]>;
  /** Injectable pour les tests (import de Pagefind simulé). */
  loadPagefind?: () => Promise<PagefindModule>;
};

const DEBOUNCE_MS = 150;
const MAX_VARIETY_HITS_ALL = 5;
const MAX_GUIDE_HITS = 5;
const MAX_VARIETY_HITS_DEDICATED = 30;

const defaultFetchIndex = async (url: string): Promise<VarietyIndexEntry[]> => {
  const res = await fetch(url);
  return (await res.json()) as VarietyIndexEntry[];
};
// Chemin construit à l'exécution (jamais littéral) : Pagefind n'existe qu'après son propre build,
// et Vite ne doit jamais tenter de le résoudre à la transformation (dev, tests, bundle).
const PAGEFIND_URL = ['', 'pagefind', 'pagefind.js'].join('/');
const defaultLoadPagefind = (): Promise<PagefindModule> => import(/* @vite-ignore */ PAGEFIND_URL);

const toEntries = (idx: VarietyIndexEntry[]): SearchEntry[] =>
  idx.map((v) => ({
    id: v.id,
    kind: v.kind === 'family' ? 'family' : v.kind === 'infoOnly' ? 'infoOnly' : 'variety',
    names: [v.name.fr, ...(v.name.en && v.name.en !== v.name.fr ? [v.name.en] : [])],
    aliases: v.aliases ?? [],
    forms: v.forms ?? [],
    taste: v.scores.taste,
  }));

const recherchUrl = (lang: string, q: string, scope: SearchScope) =>
  `/${lang}/recherche?q=${encodeURIComponent(q)}&portee=${scope === 'all' ? 'tout' : scope === 'varieties' ? 'varietes' : 'guide'}`;

export function SearchBox({
  lang, labels, scope: scopeProp = 'all', inline = false, initialQuery = '', indexUrl = '/varieties.index.json',
  fetchIndex = defaultFetchIndex, loadPagefind = defaultLoadPagefind,
}: SearchBoxProps) {
  // Le site est statique (pas de requête à lire au build, astro.config.mjs) : sur la page
  // `/recherche` (non `inline`), c'est ici, dans le navigateur, que `?q=` et `?portee=` de l'adresse
  // réelle se lisent — jamais côté serveur, où ils sont toujours vides.
  const [query, setQuery] = useState(() => {
    if (initialQuery) return initialQuery;
    if (inline || typeof window === 'undefined') return initialQuery;
    return new URLSearchParams(window.location.search).get('q') ?? initialQuery;
  });
  const [scope, setScope] = useState<SearchScope>(() => {
    if (inline || typeof window === 'undefined') return scopeProp;
    const portee = new URLSearchParams(window.location.search).get('portee');
    if (portee === 'varietes') return 'varieties';
    if (portee === 'guide') return 'guide';
    if (portee === 'tout') return 'all';
    return scopeProp;
  });
  const [index, setIndex] = useState<VarietyIndexEntry[] | null>(null);
  const [guideHits, setGuideHits] = useState<GuideHit[] | null>(null);
  const [guideLoading, setGuideLoading] = useState(false);
  const setSharedQuery = useCatalogueSearchStore((s) => s.setQuery);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // L'index léger sert à chercher (§ 3) même sur la barre en place des Variétés : léger, pré-caché.
  useEffect(() => {
    let cancelled = false;
    fetchIndex(indexUrl).then((data) => {
      if (!cancelled) setIndex(data);
    }).catch(() => {
      if (!cancelled) setIndex([]);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchIndex, indexUrl]);

  const entries = useMemo(() => (index ? toEntries(index) : []), [index]);
  const byId = useMemo(() => new Map((index ?? []).map((v) => [v.id, v])), [index]);

  const varietyResult = useMemo(() => {
    if (query.trim().length < 2 || scope === 'guide') return { hits: [], closest: [] };
    const limit = inline || scope === 'varieties' ? MAX_VARIETY_HITS_DEDICATED : MAX_VARIETY_HITS_ALL;
    return searchVarieties(entries, query, limit);
  }, [entries, query, scope, inline]);

  // Guide (Pagefind), débattu 150 ms après la dernière frappe (spec § 3).
  useEffect(() => {
    if (scope === 'varieties') {
      setGuideHits(null);
      return;
    }
    if (timer.current) clearTimeout(timer.current);
    const q = query.trim();
    if (q.length < 2) {
      setGuideHits(null);
      return;
    }
    setGuideLoading(true);
    timer.current = setTimeout(() => {
      loadPagefind()
        .then((pf) => pf.search(q))
        .then(async (res) => {
          const top = res.results.slice(0, MAX_GUIDE_HITS);
          const data = await Promise.all(top.map((r) => r.data()));
          // Le résumé de la page d'abord (sa description), l'extrait de Pagefind seulement à défaut.
          setGuideHits(data.map((d) => ({ url: d.url, title: d.meta?.title ?? d.url, excerpt: d.meta?.summary ? escapeHtml(d.meta.summary) : d.excerpt ?? '' })));
        })
        .catch(() => setGuideHits([]))
        .finally(() => setGuideLoading(false));
    }, DEBOUNCE_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [query, scope, loadPagefind]);

  // Barre en place des Variétés (spec § 3, décision du 2026-09-27) : publie le texte dans le store
  // partagé. `CatalogueFilters` combine ensuite recherche, filtres et tris avant de toucher aux
  // cartes statiques : une seule autorité décide donc de leur visibilité.
  useEffect(() => {
    if (!inline || scopeProp !== 'varieties') return;
    setSharedQuery(query);
  }, [inline, scopeProp, query, setSharedQuery]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  // Progressive enhancement : `client:only` ne rend rien côté serveur (Astro) — la page sert donc
  // toujours un `<form>` simple à côté (« sans JavaScript, le champ est un formulaire… », spec § 3),
  // que cet îlot masque une fois monté, pour ne jamais afficher les deux à la fois.
  useEffect(() => {
    const wrap = rootRef.current?.closest('[data-search-wrap]');
    const fallback = wrap?.querySelector<HTMLElement>('.search-fallback');
    fallback?.setAttribute('hidden', 'true');
    return () => fallback?.removeAttribute('hidden');
  }, []);

  const onChange = (value: string) => setQuery(value);

  const scopeLabel = (s: SearchScope) => (s === 'all' ? labels.scopeAll : s === 'varieties' ? labels.scopeVarieties : labels.scopeGuide);
  const formAction = `/${lang}/recherche`;
  const hiddenScope = scope === 'all' ? 'tout' : scope === 'varieties' ? 'varietes' : 'guide';

  const showVarietyPanel = !inline && (scope === 'all' || scope === 'varieties') && query.trim().length >= 2;
  // En place sur la page Variétés, le panneau ne sert que le cas « aucun résultat » : la grille
  // statique porte déjà les résultats trouvés (cartes montrées/masquées ci-dessus).
  const showInlineNoResult = inline && scopeProp === 'varieties' && query.trim().length >= 2 && varietyResult.hits.length === 0;
  const family = inline && scopeProp === 'varieties' && query.trim().length >= 2
    ? varietyResult.hits.find(hit => hit.kind === 'family')
    : undefined;
  const group = family && byId.get(family.id);
  const familyName = group && [group.name.fr, group.name.en].some(name => name && normalizeName(name) === normalizeName(query))
    ? group.name[lang as 'fr' | 'en'] ?? group.name.fr : undefined;
  const showGuidePanel = (scope === 'all' || scope === 'guide') && query.trim().length >= 2;

  return (
    <div className="search-box" data-inline={inline ? 'true' : undefined} ref={rootRef}>
      <form action={formAction} method="get" role="search">
        <input type="hidden" name="portee" value={hiddenScope} />
        <input
          type="search"
          name="q"
          role="searchbox"
          aria-label={labels.placeholder}
          placeholder={labels.placeholder}
          value={query}
          onChange={(e) => onChange(e.target.value)}
          data-testid="search-input"
        />
      </form>
      {group && familyName && (
        <p className="family-link">
          <a href={`/${lang}/varietes/familles/${group.id}/`}>{labels.familyLink.replace('{name}', familyName)}</a>
        </p>
      )}

      {!inline && (
        <div className="search-box__scopes" role="radiogroup" aria-label={labels.placeholder}>
          {(['all', 'varieties', 'guide'] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={scope === s}
              className={scope === s ? 'search-box__scope search-box__scope--active' : 'search-box__scope'}
              onClick={() => setScope(s)}
            >
              {scopeLabel(s)}
            </button>
          ))}
        </div>
      )}

      {(showVarietyPanel || showInlineNoResult) && (
        <div className="search-box__varieties">
          {varietyResult.hits.length === 0 ? (
            <p className="search-box__empty">
              <span>{labels.notInCatalogue}</span>
              {varietyResult.closest.length > 0 && (
                <span className="search-box__closest">
                  {labels.closestIntro}
                  {' '}
                  {varietyResult.closest.map((id, i) => {
                    const v = byId.get(id);
                    if (!v) return null;
                    return (
                      <span key={id}>
                        {i > 0 && ', '}
                        <a href={v.kind === 'family' ? `/${lang}/varietes/familles/${id}/` : `/${lang}/varietes/${id}/`}>{v.name[lang as 'fr' | 'en'] ?? v.name.fr}</a>
                      </span>
                    );
                  })}
                </span>
              )}
            </p>
          ) : (
            <ul className="search-box__hits">
              {varietyResult.hits.map((h) => {
                const v = byId.get(h.id);
                if (!v) return null;
                return (
                  <li key={h.id}>
                    <a href={h.kind === 'family' ? `/${lang}/varietes/familles/${h.id}/` : `/${lang}/varietes/${h.id}/`}>{v.name[lang as 'fr' | 'en'] ?? v.name.fr}</a>
                    {h.kind === 'infoOnly' && <span className="search-box__tag">{labels.infoOnly}</span>}
                  </li>
                );
              })}
            </ul>
          )}
          {!inline && scope === 'all' && varietyResult.hits.length > 0 && (
            <a className="search-box__seeAll" href={recherchUrl(lang, query, 'varieties')}>{labels.seeAllVarieties}</a>
          )}
          {inline && scopeProp === 'varieties' && (
            <a className="search-box__seeElsewhere" href={recherchUrl(lang, query, 'guide')}>{labels.seeInGuide}</a>
          )}
        </div>
      )}

      {showGuidePanel && (
        <div className="search-box__guide">
          {guideLoading && <p>{labels.loading}</p>}
          {!guideLoading && guideHits && guideHits.length === 0 && <p className="search-box__empty">{labels.noGuideResults}</p>}
          {!guideLoading && guideHits && guideHits.length > 0 && (
            <ul className="search-box__hits">
              {guideHits.map((g) => (
                <li key={g.url}>
                  <a href={g.url}>{g.title}</a>
                  {g.excerpt && <p dangerouslySetInnerHTML={{ __html: g.excerpt }} />}
                </li>
              ))}
            </ul>
          )}
          {!inline && scope === 'all' && guideHits && guideHits.length > 0 && (
            <a className="search-box__seeAll" href={recherchUrl(lang, query, 'guide')}>{labels.seeAllGuide}</a>
          )}
          {inline && scopeProp === 'guide' && (
            <a className="search-box__seeElsewhere" href={recherchUrl(lang, query, 'varieties')}>{labels.seeInVarieties}</a>
          )}
        </div>
      )}
    </div>
  );
}
