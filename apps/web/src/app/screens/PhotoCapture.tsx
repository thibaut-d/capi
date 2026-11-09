import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { PhotoRepo, Plant, PlantRepo } from '@capi/domain';
import { gardenRepo, photoRepo } from '../repos';

export function PhotoCapture({
  plants = gardenRepo,
  photos = photoRepo,
  preferredPlantId,
  onSaved,
}: {
  plants?: PlantRepo;
  photos?: PhotoRepo;
  preferredPlantId?: string | undefined;
  onSaved: (plantId: string) => void;
}) {
  const { t } = useTranslation();
  const [active, setActive] = useState<Plant[]>([]);
  const [selected, setSelected] = useState<string>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    void plants.listPlants().then(async (all) => {
      const living = all.filter((plant) => plant.status !== 'ended');
      const dated = await Promise.all(living.map(async (plant) => ({ plant, last: (await photos.list(plant.id)).at(-1)?.at ?? '' })));
      dated.sort((a, b) => b.last.localeCompare(a.last));
      const sorted = dated.map(({ plant }) => plant);
      setActive(sorted);
      if (preferredPlantId && sorted.some((plant) => plant.id === preferredPlantId)) setSelected(preferredPlantId);
      else if (sorted.length === 1) setSelected(sorted[0]!.id);
    });
  }, [photos, plants, preferredPlantId]);

  const save = async (file: File | undefined) => {
    if (!file || !selected) return;
    setError(undefined);
    try {
      await photos.add(selected, file);
      onSaved(selected);
    } catch (cause) {
      const key = cause instanceof Error && cause.message.startsWith('photo.') ? cause.message : 'photo.unreadable';
      setError(t(key));
    }
  };
  const name = (plant: Plant) => plant.nickname ?? plant.customVariety ?? plant.varietyId ?? t('plant.unknown');

  return (
    <section className="stack photo-capture" aria-labelledby="photo-title">
      <h1 id="photo-title" className="text-display">{t('photo.title')}</h1>
      {active.length > 1 ? <div className="photo-capture__plants">{active.map((plant) => <button type="button" key={plant.id} aria-pressed={selected === plant.id} onClick={() => setSelected(plant.id)}>{name(plant)}</button>)}</div> : null}
      {active.length === 0 ? <p className="empty-state">{t('photo.noPlant')} <a className="button" href="/app/semer">{t('photo.sowFirst')}</a></p> : null}
      {selected ? <label className="button photo-capture__pick">{t('photo.take')}<input type="file" accept="image/*" capture="environment" onChange={(event) => void save(event.target.files?.[0])} /></label> : null}
      {error ? <p role="alert">{error}</p> : null}
    </section>
  );
}
