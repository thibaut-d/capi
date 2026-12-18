import { GardenPortrait, usePortraits } from './GardenPortrait';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Seed, SeedRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { gardenRepo } from '../repos';

const loadVarieties = async (): Promise<VarietyIndexEntry[]> => {
  const response = await fetch('/varieties.index.json');
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<VarietyIndexEntry[]>;
};

export function SeedsScreen({
  repo = gardenRepo,
  loadIndex = loadVarieties,
}: {
  repo?: SeedRepo;
  loadIndex?: () => Promise<VarietyIndexEntry[]>;
}) {
  const { t, i18n } = useTranslation();
  const portraits = usePortraits();
  const [seeds, setSeeds] = useState<Seed[]>([]);
  const [varieties, setVarieties] = useState<VarietyIndexEntry[]>([]);
  const refresh = useCallback(async () => setSeeds(await repo.list()), [repo]);

  useEffect(() => {
    void refresh();
    void loadIndex().then(setVarieties);
  }, [loadIndex, refresh]);

  const move = async (seed: Seed, status: Seed['status']) => {
    await repo.set(seed.varietyId, seed.crop, status);
    await refresh();
  };
  const name = (seed: Seed) => varieties.find((variety) => variety.id === seed.varietyId)?.name;
  const label = (seed: Seed) => {
    const n = name(seed);
    return (i18n.resolvedLanguage === 'en' ? n?.en : undefined) ?? n?.fr ?? seed.varietyId;
  };
  const interested = seeds.filter((seed) => seed.status === 'interested');
  const owned = seeds.filter((seed) => seed.status === 'owned');

  const list = (items: Seed[], status: Seed['status']) => items.length === 0
    ? <p className="empty-state">{t('seeds.empty')} <a href={`/${i18n.resolvedLanguage === 'en' ? 'en' : 'fr'}/varietes/`}>{t('seeds.browse')}</a></p>
    : (
      <ul className="card link-list seeds-list">
        {items.map((seed) => (
          <li key={seed.varietyId}>
            <a href={`/${i18n.resolvedLanguage === 'en' ? 'en' : 'fr'}/varietes/${seed.varietyId}/`} aria-label={label(seed)}>
              {portraits[seed.varietyId] && <GardenPortrait portrait={portraits[seed.varietyId]!} />}
              <span>{label(seed)}</span>
            </a>
            <button type="button" onClick={() => void move(seed, status === 'interested' ? 'owned' : 'interested')}>
              {t(status === 'interested' ? 'seeds.toOwned' : 'seeds.toInterested')}
            </button>
          </li>
        ))}
      </ul>
    );

  return (
    <section className="stack" aria-labelledby="seeds-title">
      <h1 id="seeds-title" className="text-display">{t('seeds.title')}</h1>
      <a className="button" href="/app/semer">{t('sow.title')}</a>
      <section className="stack" aria-labelledby="interested-title">
        <h2 id="interested-title">{t('seeds.interested')}</h2>
        {list(interested, 'interested')}
      </section>
      <section className="stack" aria-labelledby="owned-title">
        <h2 id="owned-title">{t('seeds.owned')}</h2>
        {list(owned, 'owned')}
      </section>
    </section>
  );
}
