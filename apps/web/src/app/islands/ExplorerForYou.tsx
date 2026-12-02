import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { orderChaptersForMedia, setupsMedia, type ChapterId } from '@capi/domain';
import { repo } from '../repos';

/**
 * « Pour toi » dans Explorer : la page est statique et garde l'ordre du plan sans JavaScript. Cet îlot ne
 * rend rien ; il lit le milieu de culture des setups (comme `GuideSuggestion`), remonte en tête de
 * chaque famille les chapitres de ce milieu et y pose la marque. Sans milieu, il remet l'ordre du plan.
 * Le texte de la marque vient de la page (`ui.ts`).
 */
export function ExplorerForYou({ label }: { label: string }) {
  const setups = useLiveQuery(() => repo.list());
  const media = setups ? setupsMedia(setups.filter((setup) => !setup.archived).map((setup) => setup.blocks)) : null;
  const key = media ? media.join(' ') : null;

  useEffect(() => {
    if (key === null) return;
    const lists = [...document.querySelectorAll<HTMLElement>('[data-chapter-list]')];
    for (const list of lists) {
      const items = [...list.querySelectorAll<HTMLElement>('[data-chapter]')];
      for (const item of items) item.querySelectorAll('.chapter__foryou').forEach((mark) => mark.remove());
      const planned = [...items].sort((a, b) => Number(a.dataset['rank']) - Number(b.dataset['rank']));
      const ordered = orderChaptersForMedia(planned.map((item) => item.dataset['chapter'] as ChapterId), key.split(' ').filter(Boolean));
      for (const { id, forYou } of ordered) {
        const item = planned.find((entry) => entry.dataset['chapter'] === id);
        if (!item) continue;
        list.append(item);
        if (forYou) {
          const mark = document.createElement('span');
          mark.className = 'chapter__foryou';
          mark.textContent = label;
          item.append(mark);
        }
      }
    }
  }, [key, label]);

  return null;
}
