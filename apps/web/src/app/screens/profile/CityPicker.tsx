import { useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { nearestCity, type ClimateCity } from '@capi/domain';

const fold = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/**
 * La seule question posée sans profil (spec moteur § 4.2) : où l'on cultive. Deux voies — la
 * position de l'appareil, arrondie à 0,1° et jamais envoyée, ou le nom d'une ville de référence.
 */
export function CityPicker({ cities, onPick }: { cities: ClimateCity[]; onPick: (c: ClimateCity) => void }) {
  const { t } = useTranslation();
  const id = useId();
  const [query, setQuery] = useState('');
  const [locating, setLocating] = useState(false);
  const [failed, setFailed] = useState(false);

  const hits = useMemo(() => {
    const q = fold(query.trim());
    if (q.length < 2) return [];
    const starts = cities.filter((c) => fold(c.name).startsWith(q));
    const contains = cities.filter((c) => !fold(c.name).startsWith(q) && fold(c.name).includes(q));
    return [...starts, ...contains].slice(0, 8);
  }, [cities, query]);

  const locate = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) { setFailed(true); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const round = (x: number) => Math.round(x * 10) / 10;
        onPick(nearestCity(cities, round(pos.coords.latitude), round(pos.coords.longitude)));
      },
      () => { setLocating(false); setFailed(true); },
      { maximumAge: 3_600_000, timeout: 15_000 },
    );
  };

  return (
    <section className="stack" aria-labelledby={`${id}-title`}>
      <h1 id={`${id}-title`} className="text-display">{t('chezMoi.where')}</h1>
      <div className="field">
        <label className="field__label" htmlFor={`${id}-q`}>{t('chezMoi.search')}</label>
        <input id={`${id}-q`} className="field__input" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {hits.length > 0 ? (
        <ul className="city-hits">
          {hits.map((c) => (
            <li key={`${c.country}-${c.name}-${c.lat}`}>
              <button type="button" className="city-hits__option" onClick={() => onPick(c)}>
                {t('chezMoi.cityOption', { name: c.name, country: c.country })}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <button type="button" className="button" onClick={locate} disabled={locating}>
        {locating ? t('chezMoi.locating') : t('chezMoi.locate')}
      </button>
      {failed ? <p role="status" className="text-muted">{t('chezMoi.locateFailed')}</p> : null}
    </section>
  );
}
