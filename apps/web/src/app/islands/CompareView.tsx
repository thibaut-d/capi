import { useEffect, useMemo, useState } from 'react';
import { pick } from '@capi/content';
import { compareBadges, judgeOutdoor, type BadgeKind } from '@capi/domain';
import { i18n } from '../i18n';
import { removeFromBasket } from '../compare/basket';
import type { CompareData } from '../compare/types';
import { useEngine } from '../engine/useEngine';

type Lang = 'fr' | 'en';
type Props = { lang: Lang; ids?: string[]; entries?: CompareData[] };
const axes = ['taste', 'heat', 'earliness', 'smallContainer', 'ease', 'productivity'] as const;

const requestedIds = (): string[] => new URLSearchParams(window.location.search).get('ids')
  ?.split(',').filter(Boolean).slice(0, 4) ?? [];

const loadEntries = async (ids: string[]): Promise<CompareData[]> => (await Promise.all(ids.map(async (id) => {
  try {
    const response = await fetch(`/compare/${encodeURIComponent(id)}.json`);
    return response.ok ? await response.json() as CompareData : undefined;
  } catch {
    return undefined;
  }
}))).filter((entry): entry is CompareData => entry !== undefined);

const range = (values: [number, number] | undefined, format: Intl.NumberFormat): string | undefined => {
  if (!values) return undefined;
  return values[0] === values[1] ? format.format(values[0]) : `${format.format(values[0])}–${format.format(values[1])}`;
};

function HomeRows({ entries, lang }: { entries: CompareData[]; lang: Lang }) {
  const t = useMemo(() => i18n.getFixedT(lang), [lang]);
  const { status, data, profile, city } = useEngine();
  if (status !== 'ready' || !data || !city) return null;
  return (
    <div className="compare-home">
      <h2>{t('compare.atHome', { city: city.name })}</h2>
      {entries.map((entry) => {
        const result = judgeOutdoor(entry.needs, city, profile?.means ?? {}, data.engine);
        return <p key={entry.id}><b>{pick(entry.name, lang)}</b> — {t(`chezMoi.verdict.${result.verdict}`)}{result.estimated ? ` · ${t('compare.estimated')}` : null}</p>;
      })}
    </div>
  );
}

export function CompareView({ lang, ids: idsProp, entries: entriesProp }: Props) {
  const t = useMemo(() => i18n.getFixedT(lang), [lang]);
  const format = useMemo(() => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }), [lang]);
  const ids = useMemo(() => idsProp ?? requestedIds(), [idsProp]);
  const [loaded, setLoaded] = useState<CompareData[] | undefined>(entriesProp);

  useEffect(() => {
    if (entriesProp) setLoaded(entriesProp.filter((entry) => ids.includes(entry.id)));
    else void loadEntries(ids).then(setLoaded);
  }, [entriesProp, ids]);

  const entries = ids.flatMap((id) => {
    const entry = loaded?.find((candidate) => candidate.id === id);
    return entry ? [entry] : [];
  });
  const comparison = compareBadges(entries);
  const badges = (id: string) => comparison.badges.filter((badge) => badge.id === id);
  const score = (entry: CompareData, key: string) => entry.scores[key];
  const scoreText = (entry: CompareData, key: string) => {
    const value = score(entry, key);
    if (value === undefined) return t('compare.unknown');
    const estimated = entry.scoreMeta?.[key]?.estimated;
    return `${estimated ? '~' : ''}${format.format(value)}${t('chezMoi.score.outOf')}`;
  };
  const updateAddress = (next: string[]) => {
    removeFromBasket(ids.find((id) => !next.includes(id)) ?? '');
    const url = new URL(window.location.href);
    url.searchParams.set('ids', next.join(','));
    window.history.replaceState({}, '', url);
    setLoaded((current) => current?.filter((entry) => next.includes(entry.id)));
  };
  const badgeLabel = (kind: BadgeKind, estimated: boolean) => `${t(`compare.badge.${kind}`)}${estimated ? ` ~ ${t('compare.estimated')}` : ''}`;

  if (!loaded) return <p>{t('compare.loading')}</p>;
  // Un état vide qui mène quelque part (audit de rendu du 2026-11-28) : le lien vers le catalogue.
  if (entries.length < 2) return <div className="compare-empty stack"><p>{t('compare.empty')}</p><a className="button" href={`/${lang}/varietes/`}>{t('compare.toCatalogue')}</a></div>;

  return (
    <>
      <div className="compare-cards" data-testid="compare-cards">
        {entries.map((entry) => {
          const name = pick(entry.name, lang);
          return (
            <article className="compare-card" aria-label={name} key={entry.id}>
              <button className="compare-card__remove" type="button" aria-label={t('compare.remove', { name })} onClick={() => updateAddress(ids.filter((id) => id !== entry.id))}>{t('compare.close')}</button>
              {entry.image ? (
                <div className="compare-card__media">
                  <img src={entry.image.src} alt={pick(entry.image.alt, lang)} width={entry.image.width} height={entry.image.height} />
                  {entry.image.credit?.href
                    ? <a className="image-credit" href={entry.image.credit.href} aria-label={entry.image.credit.title ? pick(entry.image.credit.title, lang) : undefined}>{pick(entry.image.credit.label, lang)}</a>
                    : entry.image.credit ? <span className="image-credit">{pick(entry.image.credit.label, lang)}</span> : null}
                </div>
              ) : null}
              <h2>{name}</h2>
              {entry.species ? <p className="text-muted">{entry.species}</p> : null}
              <div className="compare-card__badges">
                {badges(entry.id).map((badge) => <span className="compare-badge" key={badge.kind}>{badgeLabel(badge.kind, badge.estimated)}</span>)}
              </div>
              <dl className="compare-card__scores">
                {axes.flatMap((axis) => score(entry, axis) === undefined ? [] : [
                  <div key={axis}><dt>{t(`compare.row.${axis}`)}</dt><dd>{scoreText(entry, axis)}</dd></div>,
                ])}
                {entry.heightCm ? <div><dt>{t('compare.row.height')}</dt><dd>{range(entry.heightCm, format)} {t('compare.unit.cm')}</dd></div> : null}
                {entry.maturationDays ? <div><dt>{t('compare.row.maturation')}</dt><dd>{range(entry.maturationDays, format)} {t('compare.unit.days')}</dd></div> : null}
              </dl>
            </article>
          );
        })}
      </div>

      <details className="details compare-identical">
        <summary>{t('compare.identical', { count: comparison.identical.length })}</summary>
        {comparison.identical.length > 0 ? <p>{comparison.identical.map((key) => t(`compare.row.${key}`)).join(' · ')}</p> : null}
      </details>

      <HomeRows entries={entries} lang={lang} />

      <details className="details compare-expert">
        <summary>{t('compare.expert')}</summary>
        <div className="compare-table-wrap">
          <table>
            <thead><tr><th></th>{entries.map((entry) => <th key={entry.id}>{pick(entry.name, lang)}</th>)}</tr></thead>
            <tbody>
              <tr><th>{t('compare.row.shu')}</th>{entries.map((entry) => <td key={entry.id}>{range(entry.scovilleShu?.range, format) ?? t('compare.unknown')}</td>)}</tr>
              <tr><th>{t('compare.row.grades')}</th>{entries.map((entry) => <td key={entry.id}>{Object.entries(entry.scoreMeta ?? {}).flatMap(([key, meta]) => meta.grade ? [`${t(`compare.row.${key}`)}: ${t('compare.grade', { grade: meta.grade })}`] : []).join(' · ') || t('compare.unknown')}</td>)}</tr>
              <tr><th>{t('compare.row.needs')}</th>{entries.map((entry) => <td key={entry.id}>{Object.entries(entry.needs).flatMap(([key, need]) => need && typeof need === 'object' && 'value' in need ? [`${t(`ficheEngine.need.${key}`)}: ${String(need.value)}`] : []).join(' · ') || t('compare.unknown')}</td>)}</tr>
              <tr><th>{t('compare.row.sources')}</th>{entries.map((entry) => <td key={entry.id}>{entry.sources.map((source) => <a key={source.url} href={source.url}>{source.title}</a>)}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
