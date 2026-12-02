import { useEffect, useMemo, useState } from 'react';
import { GROWING_MEDIA, THING_USES, filterThings, type GrowingMedium, type ThingCard, type ThingUse } from '@capi/domain';

// Les puces du catalogue « Ce qu'on met dans le pot » (spec « guide visuel », § 2.3). Les cartes sont
// rendues par Astro, toutes visibles : sans JavaScript, rien n'est caché. Ici l'îlot ne fait que
// cacher les cartes non retenues (`hidden`) et montrer « Aucune fiche pour ces choix » quand il ne
// reste rien. Aucune chaîne en dur : tout vient de `labels` (AGENTS.md § 7).
export type ThingFiltersLabels = {
  usesLegend: string;
  mediaLegend: string;
  empty: string;
  showAll: string;
  /** « {n} fiches » : annoncé aux lecteurs d'écran à chaque changement. */
  count: string;
  countOne: string;
  uses: Record<ThingUse, string>;
  media: Record<GrowingMedium, string>;
};

type Props = { labels: ThingFiltersLabels };

const toggle = <T,>(values: T[], value: T): T[] => (values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value]);

/** Une carte du DOM, lue par ses attributs `data-*` (posés par la page Astro). */
const readCards = (): { element: HTMLElement; card: ThingCard }[] =>
  [...document.querySelectorAll<HTMLElement>('[data-thing-card]')].map((element) => ({
    element,
    card: {
      id: element.dataset['id'] ?? '',
      uses: (element.dataset['uses'] ?? '').split(' ').filter(Boolean) as ThingUse[],
      media: (element.dataset['media'] ?? '').split(' ').filter(Boolean) as GrowingMedium[],
    },
  }));

export function ThingFilters({ labels }: Props) {
  const [uses, setUses] = useState<ThingUse[]>([]);
  const [media, setMedia] = useState<GrowingMedium[]>([]);
  // Les cartes n'existent qu'une fois la page montée : lues une fois, puis seulement masquées ou montrées.
  const [cards, setCards] = useState<{ element: HTMLElement; card: ThingCard }[]>([]);
  useEffect(() => { setCards(readCards()); }, []);

  const shown = useMemo(() => new Set(filterThings(cards.map((entry) => entry.card), { uses, media }).map((card) => card.id)), [cards, uses, media]);
  useEffect(() => {
    for (const { element, card } of cards) element.hidden = !shown.has(card.id);
  }, [cards, shown]);

  const filtering = uses.length > 0 || media.length > 0;
  const empty = cards.length > 0 && shown.size === 0;
  const reset = () => { setUses([]); setMedia([]); };

  return (
    <section className="thing-filters">
      <fieldset className="thing-filters__group">
        <legend className="thing-filters__legend">{labels.usesLegend}</legend>
        <div className="thing-filters__chips">
          {THING_USES.map((use) => (
            <button key={use} type="button" className="thing-chip" aria-pressed={uses.includes(use)} onClick={() => setUses(toggle(uses, use))}>{labels.uses[use]}</button>
          ))}
        </div>
      </fieldset>
      <fieldset className="thing-filters__group">
        <legend className="thing-filters__legend">{labels.mediaLegend}</legend>
        <div className="thing-filters__chips">
          {GROWING_MEDIA.map((medium) => (
            <button key={medium} type="button" className="thing-chip" aria-pressed={media.includes(medium)} onClick={() => setMedia(toggle(media, medium))}>{labels.media[medium]}</button>
          ))}
        </div>
      </fieldset>
      <p className="visually-hidden" aria-live="polite">{filtering && cards.length > 0 ? (shown.size === 1 ? labels.countOne : labels.count.replace('{n}', String(shown.size))) : ''}</p>
      {empty && (
        <div className="thing-filters__empty">
          <p>{labels.empty}</p>
          <button type="button" className="button" onClick={reset}>{labels.showAll}</button>
        </div>
      )}
    </section>
  );
}
