import { useEffect, useState, type ReactNode } from 'react';
import type { Plant, PlantRepo } from '@capi/domain';
import { gardenRepo } from '../repos';
import { ChezMoiScreen } from './ChezMoiScreen';
import { PlantsWall } from './PlantsWall';

export function HomeScreen({ repo = gardenRepo, empty }: { repo?: PlantRepo; empty?: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>();
  useEffect(() => { void repo.listPlants().then(setPlants); }, [repo]);
  if (!plants) return null;
  if (!plants.some((plant) => plant.status !== 'ended')) return empty ?? <ChezMoiScreen />;
  return <PlantsWall plants={plants} />;
}
