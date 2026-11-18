import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
// Le lien vers une plante passe par le routeur client : `/app/plantes/<id>` n'a pas de page sur le
// serveur et donnait « Page introuvable » tant que le service worker ne contrôlait pas la page.
import { Link } from '@tanstack/react-router';
import { calendarFor, plantAgeDays, reminderLine, type GardenCalendar, type PhotoRepo, type Plant, type Seed, type SeedRepo } from '@capi/domain';
import { gardenRepo, photoRepo } from '../repos';
import { useEngine } from '../engine/useEngine';

export function PlantsWall({ plants, photos = photoRepo, seedsRepo = gardenRepo, now = new Date() }: { plants: Plant[]; photos?: PhotoRepo; seedsRepo?: SeedRepo; now?: Date }) {
  const { t, i18n } = useTranslation();
  const engine = useEngine();
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [seeds, setSeeds] = useState<Seed[]>([]);
  const active = useMemo(() => plants.filter((plant) => plant.status !== 'ended'), [plants]);

  useEffect(() => { void seedsRepo.list().then(setSeeds); }, [seedsRepo]);

  useEffect(() => {
    let live = true;
    void Promise.all(active.map(async (plant) => {
      const latest = (await photos.list(plant.id)).sort((a, b) => b.at.localeCompare(a.at))[0];
      return [plant.id, latest ? await photos.thumbUrl(latest.id) : ''] as const;
    })).then((entries) => { if (live) setThumbs(Object.fromEntries(entries)); });
    return () => { live = false; };
  }, [active, photos]);

  const varieties = useMemo(() => new Map((engine.data?.varieties ?? []).map((variety) => [variety.id, variety])), [engine.data]);
  const calendars = useMemo<GardenCalendar[]>(() => {
    if (!engine.city || !engine.data) return [];
    const means = Object.entries(engine.profile?.means ?? {}).filter(([, enabled]) => enabled).map(([mean]) => mean as 'earlyStart' | 'shelter' | 'overwinter');
    return engine.data.varieties.flatMap((variety) => {
      const calendar = calendarFor(variety.needs, engine.city!, means, engine.data!.engine);
      return calendar ? [{ varietyId: variety.id, calendar }] : [];
    });
  }, [engine.city, engine.data, engine.profile]);
  const reminder = reminderLine(seeds, active, calendars, now);
  const nameOf = (plant: Plant) => {
    if (plant.customVariety) return plant.customVariety;
    const name = plant.varietyId ? varieties.get(plant.varietyId)?.name : undefined;
    return i18n.resolvedLanguage === 'en' ? (name?.en ?? name?.fr ?? plant.varietyId) : (name?.fr ?? plant.varietyId);
  };

  return (
    <section className="stack wall" aria-labelledby="wall-title">
      <h1 id="wall-title" className="text-display">{t('wall.title')}</h1>
      {reminder ? <p className="callout wall__reminder">{t(reminder.key, { name: varieties.get(reminder.params.varietyId)?.name.fr ?? reminder.params.varietyId })}</p> : null}
      <div className="wall__actions"><a className="button" href="/app/photo">{t('wall.photo')}</a><a className="button" href="/app/semer">{t('sow.title')}</a></div>
      <ul className="wall__grid">
        {active.map((plant) => {
          const age = plantAgeDays(plant, plants, now);
          return <li key={plant.id} className="card wall__plant"><Link to="/app/plantes/$plantId" params={{ plantId: plant.id }}>{thumbs[plant.id] ? <img src={thumbs[plant.id]} alt="" /> : <span className="wall__fallback" aria-hidden="true"><span className="icon" data-icon="leaf" /></span>}<strong>{nameOf(plant)}</strong>{age === null ? null : <span>{t('wall.age', { count: age })}</span>}</Link></li>;
        })}
      </ul>
    </section>
  );
}
