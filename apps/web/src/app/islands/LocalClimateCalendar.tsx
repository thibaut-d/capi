import { useEffect, useId, useState } from 'react';
import { nearestCity } from '@capi/domain';
import type { LocalClimate } from '../../lib/local-climate';
import { i18n } from '../i18n';
import type { AppLang } from '../engine/format';

const fold = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const utcDate = (month: number, day: number) => new Date(Date.UTC(2021, month, day));
const celsius = { style: 'unit', unit: 'celsius', maximumFractionDigits: 1 } as const;

function ClimateReadout({city, lang}: {city: LocalClimate; lang: AppLang}) {
  const t = i18n.getFixedT(lang, 'translation', 'localClimate');
  const whole = new Intl.NumberFormat(lang);
  const temperature = new Intl.NumberFormat(lang, celsius);
  const monthFormat = new Intl.DateTimeFormat(lang, {month: 'long', timeZone: 'UTC'});
  const dayFormat = new Intl.DateTimeFormat(lang, {day: 'numeric', month: 'long', timeZone: 'UTC'});
  const value = (n: number | null, format: Intl.NumberFormat) => n === null ? t('missing') : format.format(n);
  const date = (n: number | null) => n === null ? t('missing') : dayFormat.format(utcDate(0, n));
  const countWarmNights = (threshold: number) => city.months.filter(({tn}) => tn !== null && tn >= threshold).length;
  const hasNights = city.months.every(({tn}) => tn !== null);
  return (
    <div className="card stack local-climate__readout" aria-live="polite">
      <h3 className="text-title">{t('city', {name: city.name, country: city.country})}</h3>
      {city.zone && <p>{t('zone', {zone: city.zone})}</p>}
      {city.frostDays === 0 ? <p>{t('noFrost')}</p> : (
        <dl className="local-climate__summary">
          <div><dt>{t('lastFrost')}</dt><dd>{date(city.lastFrost)}</dd></div>
          <div><dt>{t('firstFrost')}</dt><dd>{date(city.firstFrost)}</dd></div>
        </dl>
      )}
      {city.frostBasis !== 'unknown' && <p className="text-muted">{t(`frostBasis.${city.frostBasis}`)}</p>}
      <table className="local-climate__table">
        <caption>{t('months')}</caption>
        <thead><tr><th scope="col">{t('month')}</th><th scope="col">{t('night')}</th><th scope="col">{t('average')}</th></tr></thead>
        <tbody>
          {city.months.map(({tn, tm}, month) => (
            <tr key={month}>
              <th scope="row">{monthFormat.format(utcDate(month, 15))}</th>
              <td>{value(tn, temperature)}</td><td>{value(tm, temperature)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {hasNights && <p>{t('warmNights', {low: countWarmNights(12), high: countWarmNights(15)})}</p>}
      <details className="details">
        <summary className="details__head">{t('details')}</summary>
        <div className="details__body stack">
          <p>{t('station', {station: city.station})}</p>
          <p>{t('source', {source: city.source})}</p>
          <p>{t('frostDays', {number: value(city.frostDays, whole)})}</p>
          <p>{t(city.degreeDaysEstimated && city.degreeDays !== null ? 'degreeDaysEstimated' : 'degreeDays', {number: value(city.degreeDays, whole)})}</p>
          <p>{t('method')}</p>
        </div>
      </details>
    </div>
  );
}

export function LocalClimateCalendar({lang}: {lang: AppLang}) {
  const t = i18n.getFixedT(lang, 'translation', 'localClimate');
  const id = useId();
  const [cities, setCities] = useState<LocalClimate[]>();
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [city, setCity] = useState<LocalClimate>();
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState(false);
  const [last, setLast] = useState('');
  const [first, setFirst] = useState('');
  const manualDays = last && first ? (Date.parse(first) - Date.parse(last)) / 86_400_000 : null;

  useEffect(() => {
    const request = new AbortController();
    fetch('/climat-local.json', {signal: request.signal})
      .then(async response => {
        if (!response.ok) throw new Error(String(response.status));
        setCities(await response.json() as LocalClimate[]);
      })
      .catch(() => { if (!request.signal.aborted) setError(true); });
    return () => request.abort();
  }, []);

  const normalized = fold(query.trim());
  const hits = normalized.length < 2 ? [] : (cities ?? [])
    .filter(option => fold(option.name).includes(normalized))
    .sort((a, b) => Number(fold(b.name).startsWith(normalized)) - Number(fold(a.name).startsWith(normalized)))
    .slice(0, 8);
  const select = (choice: LocalClimate) => { setCity(choice); setQuery(''); setLocationError(false); };
  const locate = () => {
    if (!cities?.length || !navigator.geolocation) { setLocationError(true); return; }
    setLocationError(false);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(({coords}) => {
      select(nearestCity(cities, Math.round(coords.latitude * 10) / 10, Math.round(coords.longitude * 10) / 10));
      setLocating(false);
    }, () => { setLocating(false); setLocationError(true); }, {timeout: 15_000, maximumAge: 3_600_000});
  };

  return (
    <section className="stack local-climate" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="text-title">{t('title')}</h2>
      {error ? <p role="status">{t('error')}</p> : !cities ? <p role="status">{t('loading')}</p> : (
        <>
          <div className="field">
            <label className="field__label" htmlFor={`${id}-search`}>{t('search')}</label>
            <input id={`${id}-search`} className="field__input" type="search" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
          </div>
          {hits.length ? (
            <ul className="city-hits">
              {hits.map(option => <li key={option.id}><button className="city-hits__option" type="button" onClick={() => select(option)}>{t('city', {name: option.name, country: option.country})}</button></li>)}
            </ul>
          ) : normalized.length >= 2 && <p role="status">{t('noCity')}</p>}
          <button type="button" className="link-button" onClick={locate} disabled={locating}>{t(locating ? 'locating' : 'locate')}</button>
          {locationError && <p role="status">{t('locationError')}</p>}
        </>
      )}
      {city && <ClimateReadout city={city} lang={lang} />}
      <details className="details">
        <summary className="details__head">{t('manual')}</summary>
        <div className="details__body stack">
          <p>{t('manualNote')}</p>
          <div className="field"><label className="field__label" htmlFor={`${id}-last`}>{t('lastFrost')}</label><input id={`${id}-last`} className="field__input" type="date" value={last} onChange={event => setLast(event.target.value)} /></div>
          <div className="field"><label className="field__label" htmlFor={`${id}-first`}>{t('firstFrost')}</label><input id={`${id}-first`} className="field__input" type="date" value={first} onChange={event => setFirst(event.target.value)} /></div>
          {manualDays !== null && <p role="status">{manualDays > 0 ? t('manualDays', {count: manualDays}) : t('manualOrder')}</p>}
        </div>
      </details>
    </section>
  );
}
