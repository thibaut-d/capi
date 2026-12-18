import { searchEntries } from './gardenSearch';
import { GardenPortrait, usePortraits } from './GardenPortrait';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { searchVarieties, judgeSetup, setupForSlot, type Candidate, type EngineConfig, type Phase, type Plant, type Seed, type SetupRecord, type Slot, type SlotRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { Link } from '@tanstack/react-router';
import { verdictText, worstReason } from '../engine/format';
import { addToBasket } from '../compare/basket';

type Tab = 'owned' | 'interested' | 'catalogue';
const verdictRank = { great: 4, good: 3, limited: 2, no: 1, unknown: 0 } as const;

export function SlotSheet({ slot, setup, varieties, engine, seeds, plants, phases, candidates, slots, onChanged, onClose }: {
  slot: Slot; setup: SetupRecord; varieties: VarietyIndexEntry[]; engine: EngineConfig; seeds: Seed[];
  plants: Plant[]; phases: Phase[]; candidates: Candidate[]; slots: SlotRepo;
  onChanged: () => Promise<void>; onClose: () => void;
}) {
  const { t, i18n } = useTranslation();
  const portraits = usePortraits();
  const [tab, setTab] = useState<Tab>('owned');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(12);
  const [selectedId, setSelectedId] = useState<string>();
  const selectedChoice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    selectedChoice.current?.scrollIntoView?.({ block: 'nearest' });
  }, [selectedId]);
  const occupiedPhase = phases.find((phase) => phase.slotId === slot.id && !phase.endedAt);
  const occupiedPlant = plants.find((plant) => plant.id === occupiedPhase?.plantId);
  const perSlot = useMemo(() => setupForSlot(setup.blocks, slot.overrides?.volumeL), [setup.blocks, slot.overrides?.volumeL]);
  const entries = useMemo(() => searchEntries(varieties), [varieties]);
  const visible = useMemo(() => {
    const statuses = new Map(seeds.map((seed) => [seed.varietyId, seed.status]));
    const matches = query.trim().length >= 2
      ? new Set(searchVarieties(entries, query, entries.length).hits.map((hit) => hit.id))
      : undefined;
    return varieties.filter((variety) => variety.kind === 'variety' && (!matches || matches.has(variety.id)) && (tab === 'catalogue' || statuses.get(variety.id) === tab))
      .map((variety) => ({ variety, judgement: judgeSetup(variety.needs, perSlot, engine) }))
      .sort((a, b) => verdictRank[b.judgement.verdict] - verdictRank[a.judgement.verdict]);
  }, [engine, entries, perSlot, query, seeds, tab, varieties]);
  const nameOf = (variety: VarietyIndexEntry) => i18n.resolvedLanguage === 'en' ? (variety.name.en ?? variety.name.fr) : variety.name.fr;
  const varietyName = (id?: string) => {
    const item = varieties.find((v) => v.id === id);
    return item ? nameOf(item) : id;
  };
  const change = async (action: () => Promise<unknown>) => { await action(); await onChanged(); onClose(); };
  const unplaced = plants.filter((plant) => plant.status === 'active' && plant.count === 1 && !phases.some((phase) => phase.plantId === plant.id && !phase.endedAt && phase.slotId));

  return <div className="slot-sheet stack" role="dialog" aria-label={t('slots.sheetTitle', { label: slot.label })}>
    <div className="slot-sheet__head"><h2 className="text-title">{t('slots.slot', { label: slot.label })}</h2><button type="button" onClick={onClose}>{t('slots.close')}</button></div>
    {occupiedPlant && (occupiedPlant.status === 'active'
      ? <Link to="/app/plantes/$plantId" params={{ plantId: occupiedPlant.id }}>{occupiedPlant.nickname ?? occupiedPlant.customVariety ?? varietyName(occupiedPlant.varietyId)}</Link>
      : <strong>{varietyName(occupiedPlant.varietyId)}</strong>)}
    {occupiedPlant?.status === 'planned' ? <button type="button" className="button" onClick={() => void change(() => slots.plant(slot.id, occupiedPlant.id, new Date().toISOString()))}>{t('slots.planted')}</button> : null}
    {!occupiedPlant ? <>
      <div className="sow__tabs" role="tablist" aria-label={t('slots.chooseVariety')}>{(['owned', 'interested', 'catalogue'] as const).map((value) => <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => { setSelectedId(undefined); setQuery(''); setLimit(12); setTab(value); }}>{t(`sow.tabs.${value}`)}</button>)}</div>
      <label className="field">{t('garden.search')}
        <input className="field__input" type="search" value={query} onChange={(event) => {
          setQuery(event.target.value); setLimit(12); setSelectedId(undefined);
        }} />
      </label>
      <div className="slot-sheet__varieties">
        {visible.slice(0, limit).map(({ variety, judgement }) => (
          <div className="slot-choice" key={variety.id} ref={selectedId === variety.id ? selectedChoice : null}>
            <button type="button" className="slot-choice__select" aria-label={nameOf(variety)}
              aria-pressed={selectedId === variety.id} onClick={() => setSelectedId(variety.id)}>
              {portraits[variety.id] && <GardenPortrait portrait={portraits[variety.id]!} />}
              <span><strong>{nameOf(variety)}</strong>
                <span>{verdictText(t, judgement.verdict, judgement.estimated)}</span>
                <span>{worstReason(t, judgement.checks)}</span>
              </span>
            </button>
            {selectedId === variety.id && (
              <div className="slot-sheet__actions">
                <a href={`/${i18n.resolvedLanguage === 'en' ? 'en' : 'fr'}/varietes/${variety.id}/`}>{t('garden.card')}</a>
                <button type="button" disabled={candidates.some((c) => c.varietyId === variety.id)} onClick={() => void change(() => slots.addCandidate(slot.id, variety.id))}>{t('slots.addCandidate')}</button>
                <button type="button" onClick={() => addToBasket(variety.id)}>{t('compare.add')}</button>
                <button type="button" onClick={() => void change(() => slots.plan(slot.id, variety.id))}>{t('slots.planned')}</button>
              </div>
            )}
          </div>
        ))}
        {visible.length === 0 && <p className="text-muted">{t('sow.empty')}</p>}
      </div>
      {visible.length > limit && <button type="button" onClick={() => setLimit(limit + 12)}>{t('garden.more')}</button>}
      {candidates.length > 0 ? <p className="text-muted">{t('slots.candidateCount', { count: candidates.length })} · {candidates.map((c) => varietyName(c.varietyId)).join(', ')}</p> : null}
      {unplaced.map((plant) => <button key={plant.id} type="button" onClick={() => void change(() => slots.plant(slot.id, plant.id, new Date().toISOString()))}>{t('slots.transplant', { name: plant.customVariety ?? varietyName(plant.varietyId) })}</button>)}
    </> : null}
  </div>;
}
