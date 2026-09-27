// L'avancement dans un parcours, posé sur le HTML statique (spec « guide en écrans », § 3.2) :
// - sur une page (`pageId`) : coche les points des pages déjà lues, et marque la page lue quand la
//   fin de page (`[data-path-end]`) entre dans la vue ;
// - sur la page du parcours (sans `pageId`) : coche les cartes lues (`[data-step-id]`) et affiche le
//   bouton « Commencer » / « Reprendre à l'étape N » (`[data-path-cta]`, rendu par la page).
// L'îlot ne rend rien lui-même : il n'écrit aucune chaîne (les libellés viennent de la page).
import { useEffect } from 'react';
import { firstUnread, markRead, readPages } from '../progress/pathProgress';

type Props = { pathId: string; pageId?: string };

function paint(read: string[]) {
  const done = new Set(read);
  document.querySelectorAll<HTMLElement>('[data-page-id]').forEach((el) => {
    el.classList.toggle('is-read', done.has(el.dataset.pageId ?? ''));
  });
  document.querySelectorAll<HTMLElement>('[data-step-id]').forEach((el) => {
    el.classList.toggle('is-read', done.has(el.dataset.stepId ?? ''));
  });
}

export function PathProgress({ pathId, pageId }: Props) {
  useEffect(() => {
    paint(readPages(pathId));
    if (!pageId) {
      // Page du parcours : « Reprendre à l'étape N » si une étape a déjà été lue.
      const cta = document.querySelector<HTMLAnchorElement>('[data-path-cta]');
      const order = [...document.querySelectorAll<HTMLElement>('[data-step-id][data-published]')].map((el) => el.dataset.stepId ?? '');
      const read = readPages(pathId);
      const next = firstUnread(order, read);
      if (cta && read.length > 0 && next) {
        const n = order.indexOf(next) + 1;
        cta.href = cta.dataset.hrefTemplate?.replace('{id}', next) ?? cta.href;
        cta.textContent = (cta.dataset.resumeLabel ?? '').replace('{n}', String(n));
      }
      return;
    }
    const end = document.querySelector('[data-path-end]');
    if (!end || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        paint(markRead(pathId, pageId));
        io.disconnect();
      }
    });
    io.observe(end);
    return () => io.disconnect();
  }, [pathId, pageId]);
  return null;
}
