import { usePlantNames } from './usePlantNames';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
// Le lien vers une plante passe par le routeur client : `/app/plantes/<id>` n'a pas de page sur le
// serveur et donnait « Page introuvable » tant que le service worker ne contrôlait pas la page.
import { Link } from '@tanstack/react-router';
import { reminderCalendar, plantAgeDays, reminderLine, type GardenCalendar, type PhotoRepo, type Plant, type Seed, type SeedRepo } from '@capi/domain';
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
    const owned = engine.profile?.means ?? {};
    const ids = new Set([...seeds.map(s => s.varietyId), ...active.map(p => p.varietyId)]);
    return engine.data.varieties.filter(v => ids.has(v.id)).flatMap((variety) => {
      const city = engine.city!;
      const cfg = engine.data!.engine;
      const calendar = reminderCalendar(variety.needs, city, owned, cfg);
      if (!calendar) return [];
      return [{ varietyId: variety.id, calendar }];
    });
  }, [engine.city, engine.data, engine.profile, seeds, active]);
  const reminder = reminderLine(seeds, active, calendars, now);
  const names = usePlantNames(active);

  return (
    <section className="stack wall" aria-labelledby="wall-title">
      <h1 id="wall-title" className="text-display">{t('wall.title')}</h1>
      {reminder ? <p className="callout wall__reminder">{t(reminder.key, { name: varieties.get(reminder.params.varietyId)?.name[i18n.resolvedLanguage === 'en' ? 'en' : 'fr'] ?? varieties.get(reminder.params.varietyId)?.name.fr ?? t('plant.unknown') })}</p> : null}
      <div className="wall__actions"><a className="button" href="/app/photo">{t('wall.photo')}</a><a className="button" href="/app/semer">{t('sow.title')}</a></div>
      <ul className="wall__grid">
        {active.map((plant) => {
          const age = plantAgeDays(plant, plants, now);
          return <li key={plant.id} className="card wall__plant"><Link to="/app/plantes/$plantId" params={{ plantId: plant.id }}>{thumbs[plant.id] ? <img src={thumbs[plant.id]} alt="" /> : <span className="wall__fallback" aria-hidden="true"><span className="icon" data-icon="leaf" /></span>}<strong>{names.get(plant.id)}</strong>{age === null ? null : <span>{t('wall.age', { count: age })}</span>}</Link></li>;
        })}
      </ul>
    </section>
  );
}
