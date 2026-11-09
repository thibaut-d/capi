import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { searchVarieties, type Plant, type PlantRepo, type SearchEntry, type SeedRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { gardenRepo } from '../repos';

type Tab = 'owned' | 'interested' | 'catalogue';

const loadVarieties = async (): Promise<VarietyIndexEntry[]> => {
  const response = await fetch('/varieties.index.json');
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<VarietyIndexEntry[]>;
};

const searchEntries = (items: VarietyIndexEntry[]): SearchEntry[] => items
  .filter((item) => item.kind === 'variety')
  .map((item) => ({
    id: item.id,
    kind: 'variety',
    names: Object.values(item.name).filter((name): name is string => Boolean(name)),
    aliases: item.aliases ?? [],
    forms: item.forms ?? [],
    taste: item.scores.taste,
  }));

export function SowScreen({
  plantRepo = gardenRepo,
  seedRepo = gardenRepo,
  loadIndex = loadVarieties,
  onSaved,
}: {
  plantRepo?: PlantRepo;
  seedRepo?: SeedRepo;
  loadIndex?: () => Promise<VarietyIndexEntry[]>;
  onSaved: (plant: Plant) => void;
}) {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<Tab>('owned');
  const [seeds, setSeeds] = useState<Awaited<ReturnType<SeedRepo['list']>>>([]);
  const [varieties, setVarieties] = useState<VarietyIndexEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [customVariety, setCustomVariety] = useState('');
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(6);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    void Promise.all([seedRepo.list(), loadIndex()]).then(([s, v]) => {
      setSeeds(s);
      setVarieties(v);
      // Un onglet vide en premier écran laisse sans piste : on ouvre celui qui a des variétés à montrer.
      if (!s.some((seed) => seed.status === 'owned')) setTab(s.some((seed) => seed.status === 'interested') ? 'interested' : 'catalogue');
    });
  }, [loadIndex, seedRepo]);

  const byId = useMemo(() => new Map(varieties.map((variety) => [variety.id, variety])), [varieties]);
  const visible = useMemo(() => {
    if (tab !== 'catalogue') return seeds.filter((seed) => seed.status === tab).map((seed) => byId.get(seed.varietyId)).filter((v): v is VarietyIndexEntry => Boolean(v));
    if (query.trim().length < 2) return varieties.filter((variety) => variety.kind === 'variety').slice(0, 12);
    const ids = new Set(searchVarieties(searchEntries(varieties), query, 12).hits.map((hit) => hit.id));
    return varieties.filter((variety) => ids.has(variety.id));
  }, [byId, query, seeds, tab, varieties]);
  const pickName = (variety: VarietyIndexEntry) => i18n.resolvedLanguage === 'en' ? (variety.name.en ?? variety.name.fr) : variety.name.fr;
  const choose = (id: string) => { setSelectedId(id); setCustomVariety(''); };
  const save = async () => {
    const custom = customVariety.trim();
    if (!selectedId && !custom) return;
    const today = new Date().toISOString().slice(0, 10);
    const plant = await plantRepo.sow({
      crop: selectedId ? (byId.get(selectedId)?.crop ?? 'chili') : 'chili',
      ...(selectedId ? { varietyId: selectedId } : { customVariety: custom }),
      count,
      at: date === today ? new Date().toISOString() : `${date}T12:00:00.000Z`,
    });
    onSaved(plant);
  };

  return (
    <section className="stack sow" aria-labelledby="sow-title">
      <h1 id="sow-title" className="text-display">{t('sow.title')}</h1>
      <div className="sow__tabs" role="tablist" aria-label={t('sow.chooseVariety')}>
        {(['owned', 'interested', 'catalogue'] as const).map((value) => (
          <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>{t(`sow.tabs.${value}`)}</button>
        ))}
      </div>
      {tab === 'catalogue' ? <label>{t('sow.search')}<input value={query} onChange={(event) => setQuery(event.target.value)} /></label> : null}
      <div className="sow__varieties">
        {visible.map((variety) => <button key={variety.id} type="button" aria-pressed={selectedId === variety.id} onClick={() => choose(variety.id)}>{pickName(variety)}</button>)}
        {visible.length === 0 ? <p className="text-muted">{t('sow.empty')}</p> : null}
      </div>
      <label>{t('sow.other')}<input value={customVariety} maxLength={80} onChange={(event) => { setCustomVariety(event.target.value); setSelectedId(undefined); }} /></label>
      <fieldset className="counter"><legend>{t('sow.count')}</legend><button type="button" aria-label={t('sow.less')} onClick={() => setCount((value) => Math.max(1, value - 1))}>{t('sow.minusIcon')}</button><output>{count}</output><button type="button" aria-label={t('sow.more')} onClick={() => setCount((value) => value + 1)}>{t('sow.plusIcon')}</button></fieldset>
      <label>{t('sow.date')}<input type="date" max={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => setDate(event.target.value)} /></label>
      <button type="button" className="button" disabled={!selectedId && !customVariety.trim()} onClick={() => void save()}>{t('sow.save')}</button>
    </section>
  );
}
