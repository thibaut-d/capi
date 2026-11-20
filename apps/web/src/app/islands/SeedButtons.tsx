import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Seed, SeedRepo } from '@capi/domain';
import { gardenRepo } from '../repos';
import { CARDS_ADDED } from '../../lib/catalogue-cards';

type Labels = { interested: string; owned: string; interestedIcon: string; ownedIcon: string;
  addedInterested: string; addedOwned: string; removed: string; savedHere: string; viewList: string; error: string };
type Slot = { element: HTMLElement; varietyId: string; crop: string };

export function SeedButtons({
  labels,
  repo = gardenRepo,
}: {
  labels: Labels;
  repo?: SeedRepo;
}) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [seeds, setSeeds] = useState<Seed[]>([]);
  const [saving, setSaving] = useState(false);
  const [messages, setMessages] = useState<Record<string, string>>({});
  const refresh = useCallback(async () => setSeeds(await repo.list()), [repo]);

  useEffect(() => {
    const scan = () => setSlots([...document.querySelectorAll<HTMLElement>('[data-slot="seeds"][data-variety-id][data-crop]')]
      .map((element) => ({
        element,
        varietyId: element.dataset.varietyId!,
        crop: element.dataset.crop!,
      })));
    scan();
    void refresh();
    // Catalogue léger : les cartes au-delà du premier lot arrivent après coup, avec leurs emplacements.
    window.addEventListener(CARDS_ADDED, scan);
    return () => window.removeEventListener(CARDS_ADDED, scan);
  }, [refresh]);

  const choose = async (slot: Slot, status: Seed['status']) => {
    if (saving) return;
    const current = seeds.find((seed) => seed.varietyId === slot.varietyId)?.status;
    const next = current === status ? null : status;
    setSaving(true);
    try {
      await repo.set(slot.varietyId, slot.crop, next);
      await refresh();
      setMessages((previous) => ({ ...previous, [slot.varietyId]: next === null ? labels.removed : next === 'interested' ? labels.addedInterested : labels.addedOwned }));
    } catch {
      setMessages((previous) => ({ ...previous, [slot.varietyId]: labels.error }));
    } finally { setSaving(false); }
  };

  return slots.map((slot) => {
    const status = seeds.find((seed) => seed.varietyId === slot.varietyId)?.status;
    return createPortal(
      <span className="seed-controls">
        <span className="seed-buttons">
          <button type="button" disabled={saving} aria-pressed={status === 'interested'} onClick={() => void choose(slot, 'interested')}><span className="icon" aria-hidden="true" data-icon={labels.interestedIcon} />{labels.interested}</button>
          <button type="button" disabled={saving} aria-pressed={status === 'owned'} onClick={() => void choose(slot, 'owned')}><span className="icon" aria-hidden="true" data-icon={labels.ownedIcon} />{labels.owned}</button>
        </span>
        {slot.element.hasAttribute('data-seeds-detail') && <span className="seed-controls__hint">{labels.savedHere}</span>}
        <span className="seed-controls__feedback" role="status">{messages[slot.varietyId]}</span>
        {(status || slot.element.hasAttribute('data-seeds-detail')) && <a className="seed-controls__link" href="/app/graines">{labels.viewList}</a>}
      </span>,
      slot.element,
      slot.varietyId + slot.element.className,
    );
  });
}
