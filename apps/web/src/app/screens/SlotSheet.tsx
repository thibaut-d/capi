import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { judgeSetup, setupForSlot, type Candidate, type EngineConfig, type Phase, type Plant, type Seed, type SetupRecord, type Slot, type SlotRepo } from '@capi/domain';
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
  const [tab, setTab] = useState<Tab>('owned');
  const [selectedId, setSelectedId] = useState<string>();
  const occupiedPhase = phases.find((phase) => phase.slotId === slot.id && !phase.endedAt);
  const occupiedPlant = plants.find((plant) => plant.id === occupiedPhase?.plantId);
  const perSlot = useMemo(() => setupForSlot(setup.blocks, slot.overrides?.volumeL), [setup.blocks, slot.overrides?.volumeL]);
  const visible = useMemo(() => {
    const statuses = new Map(seeds.map((seed) => [seed.varietyId, seed.status]));
    return varieties.filter((variety) => variety.kind === 'variety' && (tab === 'catalogue' || statuses.get(variety.id) === tab))
      .map((variety) => ({ variety, judgement: judgeSetup(variety.needs, perSlot, engine) }))
      .sort((a, b) => verdictRank[b.judgement.verdict] - verdictRank[a.judgement.verdict]);
  }, [engine, perSlot, seeds, tab, varieties]);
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
      <div className="sow__tabs" role="tablist" aria-label={t('slots.chooseVariety')}>{(['owned', 'interested', 'catalogue'] as const).map((value) => <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>{t(`sow.tabs.${value}`)}</button>)}</div>
      <div className="slot-sheet__varieties">{visible.map(({ variety, judgement }) => <button key={variety.id} type="button" aria-label={nameOf(variety)} aria-pressed={selectedId === variety.id} onClick={() => setSelectedId(variety.id)}><strong>{nameOf(variety)}</strong><span>{verdictText(t, judgement.verdict, judgement.estimated)}</span><span>{worstReason(t, judgement.checks)}</span></button>)}</div>
      {selectedId ? <div className="slot-sheet__actions"><button type="button" disabled={candidates.some((c) => c.varietyId === selectedId)} onClick={() => void change(() => slots.addCandidate(slot.id, selectedId))}>{t('slots.addCandidate')}</button><button type="button" onClick={() => addToBasket(selectedId)}>{t('compare.add')}</button><button type="button" onClick={() => void change(() => slots.plan(slot.id, selectedId))}>{t('slots.planned')}</button></div> : null}
      {candidates.length > 0 ? <p className="text-muted">{t('slots.candidateCount', { count: candidates.length })} · {candidates.map((c) => varietyName(c.varietyId)).join(', ')}</p> : null}
      {unplaced.map((plant) => <button key={plant.id} type="button" onClick={() => void change(() => slots.plant(slot.id, plant.id, new Date().toISOString()))}>{t('slots.transplant', { name: plant.customVariety ?? varietyName(plant.varietyId) })}</button>)}
    </> : null}
  </div>;
}
