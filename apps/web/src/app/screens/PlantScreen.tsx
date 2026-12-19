import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { judgeOutdoor, judgeSetup, setupForSlot, plantAgeDays, timelineOf, type GardenEvent, type Phase, type Photo, type PhotoRepo, type Plant, type PlantRepo, type SetupRecord, type SetupRepo, type Slot, type SlotRepo } from '@capi/domain';
import { appLang, verdictText, worstReason } from '../engine/format';
import { useEngine } from '../engine/useEngine';
import { VerdictIcon } from '../components/VerdictIcon';
import { gardenRepo, photoRepo, repo as setupRepo } from '../repos';
import { NotFoundScreen } from './NotFoundScreen';
import { SplitSheet } from './SplitSheet';

type Place = Slot & { setupName: string };
const MOMENTS = ['flower', 'fruitSet', 'ripe', 'harvest', 'prune', 'repot'] as const;

export function PlantScreen({
  plantId,
  plants = gardenRepo,
  photos = photoRepo,
  slots = gardenRepo,
  setups = setupRepo,
  onSplit = () => undefined,
  onEnded = () => undefined,
}: {
  plantId: string;
  plants?: PlantRepo;
  photos?: PhotoRepo;
  slots?: SlotRepo;
  setups?: SetupRepo;
  onSplit?: (children: Plant[]) => void;
  onEnded?: () => void;
}) {
  const { t, i18n } = useTranslation();
  const engine = useEngine();
  const [plant, setPlant] = useState<Plant | null>();
  const [all, setAll] = useState<Plant[]>([]);
  const [events, setEvents] = useState<GardenEvent[]>([]);
  const [plantPhotos, setPlantPhotos] = useState<Photo[]>([]);
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [phases, setPhases] = useState<Phase[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [setupRecords, setSetupRecords] = useState<SetupRecord[]>([]);
  const [destination, setDestination] = useState('');
  const [endReason, setEndReason] = useState<NonNullable<Plant['endReason']>>('season');
  const [harvest, setHarvest] = useState(3);

  const refresh = async () => {
    const [current, every, ev, pics, phaseList, setupList] = await Promise.all([plants.getPlant(plantId), plants.listPlants(), plants.listEvents(plantId), photos.list(plantId), plants.phases(plantId), setups.list()]);
    if (current?.parentId) {
      const [previous, earlierPhotos] = await Promise.all([plants.listEvents(current.parentId), photos.list(current.parentId)]);
      ev.push(...previous);
      pics.push(...earlierPhotos);
    }
    setPlant(current ?? null); setAll(every); setEvents(ev); setPlantPhotos(pics); setPhases(phaseList); setSetupRecords(setupList);
    const placeLists = await Promise.all(setupList.filter((setup) => !setup.archived).map(async (setup) => (await slots.listSlots(setup.id)).map((slot) => ({ ...slot, setupName: setup.name }))));
    setPlaces(placeLists.flat());
    setUrls(Object.fromEntries(await Promise.all(pics.map(async (photo) => [photo.id, await photos.fullUrl(photo.id)]))));
  };
  useEffect(() => { void refresh(); }, [plantId, plants, photos, setups, slots]);

  useEffect(() => () => { for (const url of Object.values(urls)) URL.revokeObjectURL(url); }, [urls]);
  const timeline = useMemo(() => plant ? timelineOf(plant, all, events, plantPhotos) : [], [all, events, plant, plantPhotos]);
  const moment = async (kind: typeof MOMENTS[number]) => {
    if (!plant) return;
    await plants.addEvent({ plantId, at: new Date().toISOString(), kind, data: kind === 'harvest' ? { count: harvest } : {} });
    const updated = await plants.listEvents(plantId);
    setEvents((existing) => [...existing.filter((event) => event.plantId !== plantId), ...updated]);
  };
  const move = async () => {
    const [setupId, slotId] = destination.split('|');
    await plants.move(plantId, { ...(setupId ? { setupId } : {}), ...(slotId ? { slotId } : {}) }, new Date().toISOString());
    setPhases(await plants.phases(plantId));
  };
  const finish = async () => { await plants.end(plantId, endReason, new Date().toISOString()); onEnded(); };

  if (plant === null) return <NotFoundScreen />;
  if (!plant) return <p>{t('plant.loading')}</p>;
  const ended = plant.status === 'ended';
  const currentPhase = [...phases].reverse().find((phase) => !phase.endedAt);
  const currentSetup = setupRecords.find((setup) => setup.id === currentPhase?.setupId);
  const entry = engine.data?.varieties.find((variety) => variety.id === plant.varietyId);
  const label = entry?.name;
  const name = plant.nickname ?? plant.customVariety ?? (appLang(i18n.language) === 'en' ? label?.en : undefined) ?? label?.fr ?? plant.varietyId ?? t('plant.unknown');
  const currentPlace = places.find((place) => place.id === currentPhase?.slotId);
  const judgement = entry && engine.data ? (currentSetup ? judgeSetup(entry.needs, setupForSlot(currentSetup.blocks, currentPlace?.overrides?.volumeL), engine.data.engine) : engine.city ? judgeOutdoor(entry.needs, engine.city, engine.profile?.means ?? {}, engine.data.engine) : undefined) : undefined;

  const reason = judgement && worstReason(t, judgement.checks);

  return (
    <section className="stack plant-screen" aria-labelledby="plant-title">
      <header><h1 id="plant-title" className="text-display">{name}</h1><p>{t('plant.age', { count: plantAgeDays(plant, all, plant.endedAt ? new Date(plant.endedAt) : new Date()) ?? 0 })}</p>{!ended && judgement ? <p className="callout"><VerdictIcon verdict={judgement.verdict} /><span>{verdictText(t, judgement.verdict, judgement.estimated)} {reason}</span></p> : null}</header>
      {currentSetup && <p>{currentSetup.name}</p>}
      {ended ? <p className="text-muted">{t('garden.ended')}</p> : <>
      <a href={`/${appLang(i18n.language)}/guide/mon-plant-a-un-probleme/`}>{t('journey.doctor')}</a>
      <a className="button" href={`/app/photo?plant=${plant.id}`}>{t('photo.take')}</a>
      <section className="stack" aria-labelledby="moments-title"><h2 id="moments-title">{t('plant.moments')}</h2><div className="plant-screen__moments">{MOMENTS.map((kind) => kind === 'harvest' ? <span className="plant-screen__harvest" key={kind}><button type="button" onClick={() => void moment(kind)}>{t(`plant.moment.${kind}`, { count: harvest })}</button><button type="button" aria-label={t('sow.less')} onClick={() => setHarvest((count) => Math.max(1, count - 1))}>{t('sow.minusIcon')}</button><button type="button" aria-label={t('sow.more')} onClick={() => setHarvest((count) => count + 1)}>{t('sow.plusIcon')}</button></span> : <button type="button" key={kind} onClick={() => void moment(kind)}>{t(`plant.moment.${kind}`)}</button>)}</div></section>
      </>}
      <section className="stack" aria-labelledby="timeline-title"><h2 id="timeline-title">{t('plant.timeline')}</h2><ol className="plant-screen__timeline">{timeline.map((item) => <li key={`${item.type}-${item.item.id}`}>{item.type === 'photo' ? <img src={urls[item.item.id]} alt="" /> : <strong>{item.item.kind === 'harvest' && typeof item.item.data.count === 'number'
          ? t('plant.moment.harvest', { count: item.item.data.count })
          : t(`plant.event.${item.item.kind}`)}</strong>}<time dateTime={item.item.at}>{new Intl.DateTimeFormat(appLang(i18n.language), { dateStyle: 'medium' }).format(new Date(item.item.at))}</time></li>)}</ol></section>
      {plant.count > 1 && !plant.parentId && plant.status !== 'ended' ? <SplitSheet sowingId={plant.id} plantRepo={plants} slotRepo={slots} setups={setups} onSaved={onSplit} /> : null}
      {plant.status !== 'ended' ? <details><summary>{t('plant.move')}</summary><div className="stack"><select aria-label={t('plant.destination')} value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">{t('plant.outside')}</option>{setupRecords.filter((setup) => !setup.archived).map((setup) => <option key={setup.id} value={setup.id}>{setup.name}</option>)}{places.map((place) => <option key={place.id} value={`${place.setupId}|${place.id}`}>{place.setupName} · {place.label}</option>)}</select><button type="button" onClick={() => void move()}>{t('plant.move')}</button></div></details> : null}
      {plant.status !== 'ended' ? <details><summary>{t('plant.finish')}</summary><div className="stack"><select aria-label={t('plant.endReason')} value={endReason} onChange={(event) => setEndReason(event.target.value as NonNullable<Plant['endReason']>)}>{['season', 'died', 'given', 'other'].map((reason) => <option key={reason} value={reason}>{t(`plant.reason.${reason}`)}</option>)}</select><button type="button" onClick={() => void finish()}>{t('plant.finish')}</button></div></details> : null}
    </section>
  );
}
