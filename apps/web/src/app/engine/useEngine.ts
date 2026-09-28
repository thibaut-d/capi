import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ClimateCity, Profile } from '@capi/domain';
import { profileRepo } from '../repos';
import { loadEngineData, type EngineData } from './data';

export type EngineState = {
  status: 'loading' | 'ready' | 'error';
  data?: EngineData | undefined;
  profile?: Profile | undefined;
  /** La ville de référence du profil, retrouvée dans le climat des villes. */
  city?: ClimateCity | undefined;
  saveProfile(p: Profile): Promise<void>;
};

/** Données du moteur (index, climat, configuration) et profil de l'appareil, chargés au montage. */
export function useEngine(): EngineState {
  const [status, setStatus] = useState<EngineState['status']>('loading');
  const [data, setData] = useState<EngineData>();
  const [profile, setProfile] = useState<Profile>();

  useEffect(() => {
    let live = true;
    Promise.all([loadEngineData(), profileRepo.get()])
      .then(([d, p]) => { if (!live) return; setData(d); setProfile(p); setStatus('ready'); })
      .catch(() => { if (live) setStatus('error'); });
    return () => { live = false; };
  }, []);

  // Optimiste : la pastille ou la case touchée change tout de suite ; l'écriture suit, et un profil
  // refusé par la base rend l'état précédent.
  const saveProfile = useCallback(async (p: Profile) => {
    let previous: Profile | undefined;
    setProfile((old) => { previous = old; return p; });
    try {
      await profileRepo.put(p);
    } catch (e) {
      setProfile(previous);
      throw e;
    }
  }, []);

  const city = useMemo(
    () => (profile?.city && data ? data.cities.find((c) => c.name === profile.city!.name && c.country === profile.city!.country) : undefined),
    [data, profile],
  );

  return { status, data, profile, city, saveProfile };
}
