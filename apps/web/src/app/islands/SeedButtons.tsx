import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Seed, SeedRepo } from '@capi/domain';
import { gardenRepo } from '../repos';

type Labels = { interested: string; owned: string; interestedIcon: string; ownedIcon: string };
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
  const refresh = useCallback(async () => setSeeds(await repo.list()), [repo]);

  useEffect(() => {
    setSlots([...document.querySelectorAll<HTMLElement>('[data-slot="seeds"][data-variety-id][data-crop]')]
      .map((element) => ({
        element,
        varietyId: element.dataset.varietyId!,
        crop: element.dataset.crop!,
      })));
    void refresh();
  }, [refresh]);

  const choose = async (slot: Slot, status: Seed['status']) => {
    const current = seeds.find((seed) => seed.varietyId === slot.varietyId)?.status;
    await repo.set(slot.varietyId, slot.crop, current === status ? null : status);
    await refresh();
  };

  return slots.map((slot) => {
    const status = seeds.find((seed) => seed.varietyId === slot.varietyId)?.status;
    return createPortal(
      <span className="seed-buttons">
        <button type="button" aria-label={labels.interested} aria-pressed={status === 'interested'} onClick={() => void choose(slot, 'interested')}>{labels.interestedIcon}</button>
        <button type="button" aria-label={labels.owned} aria-pressed={status === 'owned'} onClick={() => void choose(slot, 'owned')}>{labels.ownedIcon}</button>
      </span>,
      slot.element,
      slot.varietyId + slot.element.className,
    );
  });
}
