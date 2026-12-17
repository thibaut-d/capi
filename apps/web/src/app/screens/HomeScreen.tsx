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
  if (!plants.some((plant) => plant.status !== 'ended')) return empty ?? <div className="stack"><a className="garden-sow" href="/app/semer">{t('sow.title')}</a><ChezMoiScreen /></div>;
  return <PlantsWall plants={plants} />;
}
