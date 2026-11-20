// Catalogue léger (spec du 2026-11-20) : la page /varietes/ ne porte que le premier lot de cartes. Les autres
// viennent de /varietes/toutes/, une seule fois par page, et rejoignent la grille sans toucher aux cartes déjà là
// (leurs boutons de graines et de comparaison restent branchés). Les îlots qui s'accrochent aux cartes
// (graines, comparaison) se recalent sur l'événement CARDS_ADDED.

export const CARDS_ADDED = 'capi:cards-added';

let pending: Promise<number> | null = null;

/** Adresse de la liste complète pour la page courante. */
export const allCardsUrl = (lang: string) => `/${lang}/varietes/toutes/`;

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
  // Les cartes arrivent masquées : c'est l'îlot de filtres qui montre le bon lot, sinon les 250 cartes
  // paraîtraient une image avant d'être rangées.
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

/** Télécharge la liste complète et l'ajoute à la page ; une seule fois, même appelé plusieurs fois. */
export function loadAllCards(lang: string, fetcher: typeof fetch = fetch): Promise<number> {
  pending ??= fetcher(allCardsUrl(lang))
    .then((response) => {
      if (!response.ok) throw new Error(`${response.status}`);
      return response.text();
    })
    .then((html) => {
      const added = mergeCards(document, new DOMParser().parseFromString(html, 'text/html'));
      window.dispatchEvent(new CustomEvent(CARDS_ADDED, { detail: { added } }));
      return added;
    })
    .catch((error: unknown) => {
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
