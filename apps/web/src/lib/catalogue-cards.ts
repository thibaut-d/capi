// Catalogue léger (spec du 2026-11-20) : la page /varietes/ ne porte que le premier lot de cartes. Les autres
// viennent de /varietes/toutes/, une seule fois par page, et rejoignent la grille sans toucher aux cartes déjà là
// (leurs boutons de graines et de comparaison restent branchés). Les îlots qui s'accrochent aux cartes
// (graines, comparaison) se recalent sur l'événement CARDS_ADDED.
//
// Depuis le lot 30 de l'usine à fiches (≈ 620 fiches, 1,2 Mo de HTML pour une seule page), la liste complète
// est coupée en parties de ALL_CARDS_PART cartes : /varietes/toutes/, /varietes/toutes/2/… La première dit
// combien il y en a (`data-catalogue-parts`) ; les suivantes sont téléchargées ensemble, puis versées dans
// l'ordre.

export const CARDS_ADDED = 'capi:cards-added';

/** Nombre de cartes pleines par partie de la liste complète. */
export const ALL_CARDS_PART = 100;

let pending: Promise<number> | null = null;

/** Adresse d'une partie de la liste complète (1 = la première). */
export const allCardsUrl = (lang: string, part = 1) => (part <= 1 ? `/${lang}/varietes/toutes/` : `/${lang}/varietes/toutes/${part}/`);

/** Nombre de parties qu'annonce une page de la liste complète (1 si elle ne le dit pas). */
export function catalogueParts(source: Document): number {
  const parts = Number(source.querySelector<HTMLElement>('[data-catalogue-source]')?.dataset.catalogueParts);
  return Number.isInteger(parts) && parts > 1 ? parts : 1;
}

/** Ajoute à `target` les cartes de `source` qui lui manquent ; renvoie le nombre de cartes ajoutées. */
export function mergeCards(target: Document | HTMLElement, source: Document): number {
  const root = target.querySelector<HTMLElement>('[data-catalogue-source]');
  const incoming = source.querySelector<HTMLElement>('[data-catalogue-source]');
  if (!root || !incoming) return 0;
  const grid = root.querySelector<HTMLElement>('.card-grid');
  const incomingGrid = incoming.querySelector<HTMLElement>('.card-grid');
  if (!grid || !incomingGrid) return 0;
  const present = new Set([...root.querySelectorAll<HTMLElement>('[data-id]')].map((card) => card.dataset.id));
  let added = 0;
  // Les cartes arrivent masquées : c'est l'îlot de filtres qui montre le bon lot, sinon les centaines de
  // cartes paraîtraient une image avant d'être rangées.
  for (const card of [...incomingGrid.children] as HTMLElement[]) {
    if (!card.dataset.id || present.has(card.dataset.id)) continue;
    const copy = grid.ownerDocument.importNode(card, true);
    copy.hidden = true;
    grid.append(copy);
    added += 1;
  }
  // Les fiches « information seulement » : la section entière, après l'emplacement du bouton « Voir plus ».
  const infoOnly = incoming.querySelector<HTMLElement>('[data-info-only]');
  if (infoOnly && !root.querySelector('[data-info-only]')) {
    const section = root.ownerDocument.importNode(infoOnly, true);
    section.hidden = true;
    section.querySelectorAll<HTMLElement>('[data-id]').forEach((card) => { card.hidden = true; });
    root.append(section);
    added += section.querySelectorAll('[data-id]').length;
  }
  root.removeAttribute('data-catalogue-partial');
  return added;
}

async function fetchPart(lang: string, part: number, fetcher: typeof fetch): Promise<Document> {
  const response = await fetcher(allCardsUrl(lang, part));
  if (!response.ok) throw new Error(`${response.status}`);
  return new DOMParser().parseFromString(await response.text(), 'text/html');
}

/** Télécharge la liste complète et l'ajoute à la page ; une seule fois, même appelé plusieurs fois. */
export function loadAllCards(lang: string, fetcher: typeof fetch = fetch): Promise<number> {
  pending ??= (async () => {
    const first = await fetchPart(lang, 1, fetcher);
    const others = await Promise.all(
      Array.from({ length: catalogueParts(first) - 1 }, (_, i) => fetchPart(lang, i + 2, fetcher)),
    );
    // Rien n'est versé avant que toutes les parties soient là : la grille ne reste jamais à moitié remplie.
    // Les cartes versées sont masquées, donc invisibles à moitié versées ; mais les verser toutes d'un coup
    // faisait une seule tâche longue (≈ 130 ms, Lighthouse /fr/varietes/ 2026-12-04). Une partie par tâche :
    // le navigateur garde la main entre deux (défilement, saisie dans la recherche).
    let added = 0;
    for (const [i, part] of [first, ...others].entries()) {
      if (i > 0) await new Promise<void>((resolve) => setTimeout(resolve, 0));
      added += mergeCards(document, part);
    }
    window.dispatchEvent(new CustomEvent(CARDS_ADDED, { detail: { added } }));
    return added;
  })().catch((error: unknown) => {
    // Une autre tentative reste possible (réseau revenu) ; la page garde son premier lot en attendant.
    pending = null;
    throw error;
  });
  return pending;
}

/** Pour les tests : oublie le chargement en cours. */
export function resetAllCards(): void {
  pending = null;
}
