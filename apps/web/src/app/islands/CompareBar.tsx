import { useEffect, useState } from 'react';
import { addToBasket, getBasket, onBasketChange, removeFromBasket } from '../compare/basket';
import type { CompareData } from '../compare/types';
import { CARDS_ADDED } from '../../lib/catalogue-cards';

type Lang = 'fr' | 'en';
type Labels = { add: string; added: string; bar: string; replace: string };

const nameOf = async (id: string, lang: Lang): Promise<string> => {
  const button = document.querySelector<HTMLElement>(`[data-compare="${CSS.escape(id)}"]`);
  if (button?.dataset.compareName) return button.dataset.compareName;
  try {
    const response = await fetch(`/compare/${encodeURIComponent(id)}.json`);
    if (response.ok) {
      const name = (await response.json() as CompareData).name;
      return name[lang] ?? name.fr;
    }
  } catch {
    // Le nom technique reste plus utile qu'une confirmation sans cible.
  }
  return id;
};

export function CompareBar({ lang, labels }: { lang: Lang; labels: Labels }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(getBasket());
    return onBasketChange(setIds);
  }, []);

  useEffect(() => {
    const mark = () => {
      const selected = new Set(ids);
      document.querySelectorAll<HTMLButtonElement>('[data-compare]').forEach((button) => {
        const active = selected.has(button.dataset.compare ?? '');
        button.setAttribute('aria-pressed', String(active));
        button.textContent = active ? labels.added : labels.add;
      });
    };
    mark();
    // Catalogue léger : les cartes au-delà du premier lot arrivent après coup, leurs boutons aussi.
    window.addEventListener(CARDS_ADDED, mark);
    return () => window.removeEventListener(CARDS_ADDED, mark);
  }, [ids, labels]);

  useEffect(() => {
    const click = async (event: MouseEvent) => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-compare]');
      const id = button?.dataset.compare;
      if (!id) return;
      // Relire le panier au clic : deux ajouts rapides ne doivent pas lire un état d'avant le rendu.
      const current = getBasket();
      if (current.includes(id)) {
        removeFromBasket(id);
        return;
      }
      if (current.length >= 4) {
        const oldest = current[0]!;
        if (!window.confirm(labels.replace.replace('{name}', await nameOf(oldest, lang)))) return;
      }
      addToBasket(id);
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, [labels, lang]);

  if (ids.length < 2) return null;
  return (
    <aside className="compare-bar" aria-live="polite">
      <a href={`/${lang}/varietes/comparer/?ids=${ids.join(',')}`}>{labels.bar.replace('{count}', String(ids.length))}</a>
    </aside>
  );
}
