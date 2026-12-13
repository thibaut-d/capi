// Atteignabilité du guide (audit du 2026-09-22, § 2.3 et § 6) : aucune page publiée ne doit rester
// orpheline, et une page d'un parcours sait d'où elle vient et où l'on va ensuite.
// Fonctions pures, testées : les pages Astro ne font que les appeler avec leurs collections.
import { pick, type GlossaryTerm, type Lang, type Organism, type Page, type Path, type Thing, type Variety } from '@capi/content';

/** Une page de guide se lit quand son `status` vaut `published` : `draft` n'est pas publié. */
export const isPublished = (page: Pick<Page, 'status'>): boolean => page.status === 'published';

// Les deux parcours historiques ont des liens directs déjà partagés et indexés.
// Les autres gardent la lecture libre et une URL par contexte, même sans JavaScript.
export const directPath = (id: string) => id === 'commencer' || id === 'des-moucherons-au-dessus-du-terreau';
export const stepSlug = (pathId: string, pageId: string) => directPath(pathId) ? pageId : `${pathId}/${pageId}`;
export const stepHref = (lang: Lang, pathId: string, pageId: string) => `/${lang}/guide/page/${stepSlug(pathId, pageId)}/`;

export function stepPage(page: Page, path?: Path): Page {
  const ids = path?.excerpts?.[page.id];
  return ids ? { ...page, screens: page.screens.filter((s) => ids.includes(s.id)) } : page;
}

export type Neighbours = { path: Pick<Path, 'id' | 'title'>; previous?: { id: string }; next?: { id: string } };
/**
 * Le parcours d'une page et ses voisines **publiées**, pour la navigation précédent / suivant. Le contexte vient de l’URL.
 *
 * On saute les pages non publiées au lieu de s'arrêter à la première : « Suivant » doit ouvrir
 * quelque chose à lire, jamais un badge « Bientôt » (même règle que la liste d'étapes du parcours,
 * qui les grise). Un parcours dont aucune voisine n'est publiée ne rend que le retour au parcours.
 */
export function pathNeighbours(pageId: string, path: Path | undefined, pages: Pick<Page, 'id' | 'status'>[] = []): Neighbours | undefined {
  if (!path?.pages.includes(pageId)) return undefined;
  const published = new Set(pages.filter(isPublished).map((p) => p.id));
  const i = path.pages.indexOf(pageId);
  /** La première page publiée dans la direction donnée, ou rien. */
  const towards = (step: -1 | 1) => {
    for (let n = i + step; n >= 0 && n < path.pages.length; n += step) {
      const id = path.pages[n];
      if (id !== undefined && published.has(id)) return { id };
    }
    return undefined;
  };
  const previous = towards(-1);
  const next = towards(1);
  return { path, ...(previous ? { previous } : {}), ...(next ? { next } : {}) };
}

export type RelatedLink = { href: string; icon: string; label: string };
/**
 * Un `related` de page (ou de terme) résolu en lien : une page de guide, une fiche de variété, une
 * chose du pot (`/guide/pot-et-sol/<id>/`), une bête (`/guide/betes/<id>/`), publiées seulement, ou un
 * terme du glossaire, dans cet ordre. Le validateur refuse un id qui n'est aucun des cinq — ici, on ne rend jamais un lien mort.
 */
export function relatedLinks(
  ids: string[],
  content: { pages: Pick<Page, 'id' | 'title'>[]; varieties: Pick<Variety, 'id' | 'name'>[]; glossary: Pick<GlossaryTerm, 'id' | 'term'>[]; things?: Pick<Thing, 'id' | 'title' | 'status'>[]; organisms?: Pick<Organism, 'id' | 'title' | 'status'>[] },
  lang: Lang,
): RelatedLink[] {
  return ids.flatMap((id): RelatedLink[] => {
    const page = content.pages.find((x) => x.id === id);
    if (page) return [{ href: `/${lang}/guide/page/${id}/`, icon: 'book', label: pick(page.title, lang) }];
    const variety = content.varieties.find((x) => x.id === id);
    if (variety) return [{ href: `/${lang}/varietes/${id}/`, icon: 'pepper', label: pick(variety.name, lang) }];
    const thing = content.things?.find((x) => x.id === id && x.status === 'published');
    if (thing) return [{ href: `/${lang}/guide/pot-et-sol/${id}/`, icon: 'pot', label: pick(thing.title, lang) }];
    const organism = content.organisms?.find((x) => x.id === id && x.status === 'published');
    if (organism) return [{ href: `/${lang}/guide/betes/${id}/`, icon: 'eye', label: pick(organism.title, lang) }];
    const term = content.glossary.find((x) => x.id === id);
    if (term) return [{ href: `/${lang}/glossaire/#${id}`, icon: 'glossary', label: pick(term.term, lang) }];
    return [];
  });
}
