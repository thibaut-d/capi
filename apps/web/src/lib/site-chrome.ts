// Comportements de la navigation commune (Base.astro), sans framework : la langue du menu dans l'application
// et le lien de retour.

export type ChromeLang = 'fr' | 'en';

/**
 * L'application est une seule page française au build, et sa langue n'est connue que du navigateur : le gabarit
 * porte donc les deux versions de ses libellés et de ses liens en attributs `data-*-fr` et `data-*-en`.
 */
export function applyChromeLang(lang: ChromeLang, root: ParentNode = document): void {
  const fill = (name: 'label' | 'href' | 'aria', write: (element: HTMLElement, value: string) => void) => {
    root.querySelectorAll<HTMLElement>(`[data-${name}-${lang}]`).forEach((element) => {
      const value = element.getAttribute(`data-${name}-${lang}`);
      if (value !== null) write(element, value);
    });
  };
  fill('label', (element, value) => { element.textContent = value; });
  fill('href', (element, value) => { element.setAttribute('href', value); });
  fill('aria', (element, value) => { element.setAttribute('aria-label', value); });
}

/** La langue mémorisée par l'application (clé `capi.lang`), sinon celle du navigateur, comme `app/i18n.ts`. */
export function storedChromeLang(stored: string | null, browserLanguage: string): ChromeLang {
  try {
    const lang = (JSON.parse(stored ?? 'null') as { state?: { lang?: unknown } } | null)?.state?.lang;
    if (lang === 'fr' || lang === 'en') return lang;
  } catch {
    // Un stockage illisible ne doit pas bloquer le menu : on retombe sur le navigateur.
  }
  return browserLanguage.startsWith('en') ? 'en' : 'fr';
}

const samePage = (a: URL, b: URL) => a.origin === b.origin && a.pathname.replace(/\/+$/, '') === b.pathname.replace(/\/+$/, '');

/**
 * Vient-on de la page visée par le lien de retour ? Alors on remonte l'historique : le catalogue retrouve ses
 * filtres et sa position, sinon on repartirait du haut d'une liste de cent variétés.
 */
export function comesFromTarget(referrer: string, href: string, location: string): boolean {
  if (!referrer) return false;
  try {
    return samePage(new URL(referrer), new URL(href, location));
  } catch {
    return false;
  }
}

export function setupSiteChrome(): void {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem('capi.lang');
  } catch {
    // Stockage refusé : la langue du navigateur décide.
  }
  if (document.querySelector('[data-label-en]')) applyChromeLang(storedChromeLang(stored, navigator.language));

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-back]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (comesFromTarget(document.referrer, link.getAttribute('href') ?? '', location.href) && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}
