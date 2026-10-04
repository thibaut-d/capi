import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Plant, PlantRepo, SetupRepo, Slot, SlotRepo } from '@capi/domain';
import { gardenRepo, repo as setupRepo } from '../repos';

type Place = Slot & { setupName: string };

const loadPlaces = async (setups: SetupRepo, slots: SlotRepo): Promise<Place[]> => {
  const active = (await setups.list()).filter((setup) => !setup.archived);
  const lists = await Promise.all(active.map(async (setup) => (await slots.listSlots(setup.id)).map((slot) => ({ ...slot, setupName: setup.name }))));
  return lists.flat();
};

export function SplitSheet({
  sowingId,
  plantRepo = gardenRepo,
  slotRepo = gardenRepo,
  setups = setupRepo,
  onSaved,
}: {
  sowingId: string;
  plantRepo?: PlantRepo;
  slotRepo?: SlotRepo;
  setups?: SetupRepo;
  onSaved: (plants: Plant[]) => void;
}) {
  const { t } = useTranslation();
  const [sowing, setSowing] = useState<Plant>();
  const [places, setPlaces] = useState<Place[]>([]);
  const [keep, setKeep] = useState(1);
  const [slotIds, setSlotIds] = useState<(string | undefined)[]>([undefined]);

  useEffect(() => { void Promise.all([plantRepo.getPlant(sowingId), loadPlaces(setups, slotRepo)]).then(([plant, loaded]) => { setSowing(plant); setPlaces(loaded); }); }, [plantRepo, setups, slotRepo, sowingId]);
  const setCount = (next: number) => {
    const bounded = Math.max(1, Math.min(sowing?.count ?? 1, next));
    setKeep(bounded);
    setSlotIds((current) => Array.from({ length: bounded }, (_, index) => current[index]));
  };
  const save = async () => onSaved(await plantRepo.split(sowingId, keep, slotIds));

  if (!sowing) return <p className="text-muted">{t('sow.loading')}</p>;
  return (
    <section className="stack split" aria-labelledby="split-title">
      <h1 id="split-title" className="text-display">{t('sow.sowingTitle')}</h1>
      <p>{t('sow.sownCount', { count: sowing.count })}</p>
      <fieldset className="counter"><legend>{t('sow.keep')}</legend><button type="button" aria-label={t('sow.less')} onClick={() => setCount(keep - 1)}>{t('sow.minusIcon')}</button><output>{keep}</output><button type="button" aria-label={t('sow.more')} onClick={() => setCount(keep + 1)}>{t('sow.plusIcon')}</button></fieldset>
      <div className="stack">
        {slotIds.map((slotId, index) => (
          <label key={index}>{t('sow.plantNumber', { count: index + 1 })}
            <select value={slotId ?? ''} onChange={(event) => setSlotIds((current) => current.map((value, place) => place === index ? (event.target.value || undefined) : value))}>
              <option value="">{t('sow.later')}</option>
              {places.map((place) => <option key={place.id} value={place.id}>{place.setupName} · {place.label}</option>)}
            </select>
          </label>
        ))}
      </div>
      <button type="button" className="button" onClick={() => void save()}>{t('sow.split')}</button>
    </section>
  );
}
