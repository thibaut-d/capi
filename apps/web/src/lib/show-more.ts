// Listes longues du site (catalogue, classements) : on montre un lot, puis « Voir plus ». Le nombre affiché vit dans
// l'adresse (`?voir=48`), pour qu'un retour depuis une fiche retrouve la même longueur, donc la même position.

export const PAGE_SIZE = 24;
export const SHOW_PARAM = 'voir';

/** Le nombre de cartes à montrer d'après l'adresse : un multiple du lot, jamais moins d'un lot. */
export function shownFromQuery(search: string, pageSize = PAGE_SIZE): number {
  const value = Number(new URLSearchParams(search).get(SHOW_PARAM));
  if (!Number.isFinite(value) || value <= pageSize) return pageSize;
  return Math.ceil(value / pageSize) * pageSize;
}

/** Écrit le nombre affiché dans des paramètres d'adresse ; rien quand c'est le premier lot. */
export function withShown(params: URLSearchParams, shown: number, pageSize = PAGE_SIZE): URLSearchParams {
  const next = new URLSearchParams(params);
  if (shown > pageSize) next.set(SHOW_PARAM, String(shown));
  else next.delete(SHOW_PARAM);
  return next;
}

/**
 * Liste statique sans îlot (classements) : masque au-delà du lot et branche le bouton. Sans JavaScript, tout reste
 * affiché et le bouton reste caché.
 */
export function setupStaticShowMore(list: HTMLElement, button: HTMLButtonElement, template: string, pageSize = PAGE_SIZE): void {
  const items = [...list.children] as HTMLElement[];
  let shown = shownFromQuery(location.search, pageSize);
  const render = () => {
    items.forEach((item, index) => { item.hidden = index >= shown; });
    const left = items.length - shown;
    button.hidden = left <= 0;
    button.textContent = template.replace('{{n}}', String(Math.min(pageSize, left))).replace('{{left}}', String(left));
  };
  button.addEventListener('click', () => {
    const firstNew = items[shown];
    shown += pageSize;
    const params = withShown(new URLSearchParams(location.search), shown, pageSize);
    const query = params.toString();
    history.replaceState(history.state, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
    render();
    // Le premier nouvel élément prend le focus : au clavier comme au lecteur d'écran, on continue là où on en était.
    firstNew?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  });
  render();
}

const RETURN_KEY = 'capi.catalogue.return';
type ReturnPoint = { url: string; id: string; top: number };

/** Retient la carte qu'on ouvre et sa hauteur à l'écran, pour la retrouver au retour. */
export function rememberCard(card: HTMLElement, url = `${location.pathname}${location.search}`): void {
  const point: ReturnPoint = { url, id: card.dataset.id ?? '', top: Math.round(card.getBoundingClientRect().top) };
  try { sessionStorage.setItem(RETURN_KEY, JSON.stringify(point)); } catch { /* stockage refusé : le navigateur fera de son mieux */ }
}

/**
 * Au retour sur la même liste, remet la carte ouverte à la même hauteur. Le navigateur restaure sa position avant
 * que les boutons des cartes ne s'ajoutent, et la liste glissait de plusieurs cartes. Rien si on arrive autrement.
 */
export function restoreCard(url = `${location.pathname}${location.search}`): boolean {
  let point: ReturnPoint | null = null;
  try { point = JSON.parse(sessionStorage.getItem(RETURN_KEY) ?? 'null') as ReturnPoint | null; } catch { return false; }
  if (!point || point.url !== url) return false;
  // Seulement en revenant en arrière : arriver par le menu, c'est repartir du haut de la liste.
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navigation && navigation.type !== 'back_forward') return false;
  try { sessionStorage.removeItem(RETURN_KEY); } catch { /* sans effet */ }
  const card = document.querySelector<HTMLElement>(`[data-catalogue-source] [data-id="${CSS.escape(point.id)}"], [data-show-more-list] [data-id="${CSS.escape(point.id)}"]`);
  if (!card || card.hidden) return false;
  const place = () => window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - point!.top, behavior: 'instant' as ScrollBehavior });
  place();
  // Une seconde fois, une fois les boutons des cartes ajoutés au-dessus.
  setTimeout(place, 400);
  return true;
}
