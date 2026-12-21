import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { slotState, type Candidate, type Phase, type Plant, type PlantRepo, type Seed, type SeedRepo, type SetupRecord, type SetupRepo, type Slot, type SlotRepo } from '@capi/domain';
import { gardenRepo, repo as setupRepo } from '../repos';
import { loadEngineData, type EngineData } from '../engine/data';
import { NotFoundScreen } from './NotFoundScreen';
import { SetupMeasurement, WindowOrientation } from './SetupMeasurement';
import { SlotSheet } from './SlotSheet';

type GardenRepo = SlotRepo & PlantRepo & SeedRepo;

export function SetupScreen({ setupId, setups = setupRepo, garden = gardenRepo, loadData = loadEngineData }: { setupId: string; setups?: SetupRepo; garden?: GardenRepo; loadData?: () => Promise<EngineData> }) {
  const { t } = useTranslation();
  const [setup, setSetup] = useState<SetupRecord | null>();
  const [data, setData] = useState<EngineData>();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [phases, setPhases] = useState<Phase[]>([]);
  const [seeds, setSeeds] = useState<Seed[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [openId, setOpenId] = useState<string>();

  const refresh = useCallback(async () => {
    const place = await setups.get(setupId);
    if (!place) { setSetup(null); return; }
    const places = await garden.ensureSlots(setupId, place.blocks.container?.count ?? 1);
    const [allPlants, allPhases, allSeeds, candidateLists, engineData] = await Promise.all([garden.listPlants(), garden.phases(), garden.list(), Promise.all(places.map((slot) => garden.candidates(slot.id))), loadData()]);
    setSetup(place); setSlots(places); setPlants(allPlants); setPhases(allPhases); setSeeds(allSeeds); setCandidates(candidateLists.flat()); setData(engineData);
  }, [garden, loadData, setupId, setups]);
  useEffect(() => { void refresh(); }, [refresh]);
  if (setup === null) return <NotFoundScreen />;
  if (!setup || !data) return <p className="text-muted">{t('slots.loading')}</p>;

  return <section className="stack setup-screen" aria-labelledby="setup-title">
    <h1 id="setup-title" className="text-display">{setup.name}</h1>
    <SetupMeasurement key={setup.id} field="height" setup={setup} setups={setups} onSaved={setSetup} />
    <SetupMeasurement key={setup.id + '-light'} field="ppfd" setup={setup} setups={setups} onSaved={setSetup} />
    <WindowOrientation key={setup.id + '-window'} setup={setup} setups={setups} onSaved={setSetup} />
    <ul className="slots-grid">{slots.map((slot) => {
      const state = slotState(slot.id, phases, plants, candidates);
      return <li key={slot.id} className="card slot-card"><button type="button" aria-label={t('slots.open', { label: slot.label })} onClick={() => setOpenId(slot.id)}><strong>{t('slots.card', { label: slot.label })}</strong><span>{t(`slots.state.${state}`)}</span></button></li>;
    })}</ul>
    {openId ? <SlotSheet slot={slots.find((slot) => slot.id === openId)!} setup={setup} varieties={data.varieties} engine={data.engine} seeds={seeds} plants={plants} phases={phases} candidates={candidates.filter((candidate) => candidate.slotId === openId)} slots={garden} onChanged={refresh} onClose={() => setOpenId(undefined)} /> : null}
  </section>;
}
