import { Link } from '@tanstack/react-router';
import { usePlantNames } from './usePlantNames';
import { useEffect, useState, type ReactNode } from 'react';
import type { Plant, PlantRepo } from '@capi/domain';
import { gardenRepo } from '../repos';
import { useTranslation } from 'react-i18next';
import { ChezMoiScreen } from './ChezMoiScreen';
import { PlantsWall } from './PlantsWall';

export function HomeScreen({ repo = gardenRepo, empty }: { repo?: PlantRepo; empty?: ReactNode }) {
  const { t } = useTranslation();
  const [plants, setPlants] = useState<Plant[]>();
  useEffect(() => { void repo.listPlants().then(setPlants); }, [repo]);
  if (!plants) return null;
  const past = plants.filter((plant) => plant.status === 'ended');
  const history = past.length > 0 && <PastPlants plants={past} />;
  if (past.length === plants.length) return empty ?? (
    <div className="stack">
      <a className="garden-sow" href="/app/semer">{t('sow.title')}</a>
      {history}
      <ChezMoiScreen />
    </div>
  );
  return <><PlantsWall plants={plants} />{history}</>;
}

function PastPlants({ plants }: { plants: Plant[] }) {
  const { t, i18n } = useTranslation();
  const names = usePlantNames(plants);
  const date = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'medium' });
  const recent = [...plants].sort((a, b) => (b.endedAt ?? '').localeCompare(a.endedAt ?? ''));
  return (
    <details className="details past-plants">
      <summary className="details__head">{t('garden.past')}</summary>
      {recent.map((plant) => (
        <Link key={plant.id} to="/app/plantes/$plantId" params={{ plantId: plant.id }}>
          <strong>{names.get(plant.id)}</strong>
          {plant.endedAt && <time dateTime={plant.endedAt}>{date.format(new Date(plant.endedAt))}</time>}
        </Link>
      ))}
    </details>
  );
}
