import { useId, useMemo, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { shelterEffect, judgeOutdoor, rankForProfile, type ClimateCity, type Mean, type Profile } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { appLang, meansText, verdictLine } from '../engine/format';
import { useEngine } from '../engine/useEngine';
import { CityPicker } from './profile/CityPicker';
import { usePortraits } from './GardenPortrait';
import { EngineCard } from './profile/EngineCard';
import { ProfileChips, type ChipPanel } from './profile/ProfileChips';

const emptyProfile = (): Profile => ({ schemaVersion: 1, means: {}, updatedAt: new Date().toISOString() });

function MoreResults({ title, children }: { title: string; children: () => ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <details className="details" onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary className="details__head">{title}</summary>
      {expanded && children()}
    </details>
  );
}

/**
 * Porte B — « Quoi planter chez moi, et quand ? » (spec moteur § 7.1). Sans ville : la seule question
 * posée. Avec : les préférences, ce qui est possible chez toi (le moins d'effort, puis le
 * goût), ce qu'un moyen de plus ouvrirait, et, repliés, ce qu'on ne sait pas encore juger.
 */
export function ChezMoiScreen() {
  const { t, i18n } = useTranslation();
  const lang = appLang(i18n.language);
  const id = useId();
  const { status, data, profile, city, saveProfile } = useEngine();
  const [open, setOpen] = useState<ChipPanel | null>(null);

  const portraits = usePortraits(!!city);
  const byId = useMemo(() => new Map((data?.varieties ?? []).map((v) => [v.id, v])), [data]);
  const ranked = useMemo(() => {
    if (!data || !city || !profile) return undefined;
    const entries = data.varieties.map((v) => ({ id: v.id, needs: v.needs, scores: v.scores, decorative: v.decorative }));
    return rankForProfile(entries, city, profile, data.engine);
  }, [data, city, profile]);

  const save = (next: Profile) => saveProfile({ ...next, updatedAt: new Date().toISOString() });

  if (status === 'loading') return <p className="text-muted">{t('chezMoi.loading')}</p>;
  if (status === 'error' || !data) return <p role="alert">{t('chezMoi.error')}</p>;

  if (!profile?.city || !city) {
    const pickCity = (c: ClimateCity) => save({ ...(profile ?? emptyProfile()), city: { name: c.name, country: c.country } });
    return <CityPicker cities={data.cities} onPick={pickCity} />;
  }
  if (!ranked) return null;

  const card = (entry: VarietyIndexEntry, j: ReturnType<typeof judgeOutdoor>) => {
    return <EngineCard key={entry.id} entry={entry} portrait={portraits[entry.id]} verdict={j.verdict} line={verdictLine(t, lang, j, entry.needs, city, data.engine)} />;
  };
  const withMean = (m: Mean) => ({ ...profile.means, [m]: true });
  const earlyNote = <p className="text-muted">{t('chezMoi.earlyEstimate', {
    days: new Intl.NumberFormat(lang).format(data.engine.earlyStart.extraSeedlingDays),
    gain: new Intl.NumberFormat(lang).format(data.engine.earlyStart.gddSaved),
  })}</p>;
  const effect = profile.means.shelter && shelterEffect(city, data.engine);
  const shelterNote = <p className="text-muted">{t('chezMoi.shelterEstimate', {
    degrees: new Intl.NumberFormat(lang).format(data.engine.shelter.tempGainC),
    days: new Intl.NumberFormat(lang).format(data.engine.shelter.extendDays),
  })}</p>;
  const strongest = [...ranked.unlocks].sort((a, b) => b.ids.length - a.ids.length)[0];
  const untouched = profile.heat === undefined && profile.taste === undefined;
  const changeCity = () => {
    const next = { ...profile };
    delete next.city;
    void save(next);
  };

  return (
    <div className="stack chez-moi">
      <header className="stack chez-moi__head">
        <h1 className="text-display">{t('chezMoi.title')}</h1>
        <p className="chez-moi__from">
          <span>{t('chezMoi.from', { city: city.name })}</span>
          <button type="button" className="link-button" onClick={changeCity}>{t('chezMoi.change')}</button>
        </p>
        <ProfileChips profile={profile} open={open} setOpen={setOpen} onChange={(p) => void save(p)} />
        {profile.means.earlyStart && earlyNote}
        {profile.means.shelter && <>
          {shelterNote}
          <details className="setup-height">
            <summary>{t('chezMoi.effect', { city: city.name })}</summary>
            {effect ? <>
              <p>{t('chezMoi.earlier', { count: effect.earlier })}</p>
              <p>{t('chezMoi.later', { count: effect.later })}</p>
            </> : <p>{t('chezMoi.noComparison')}</p>}
          </details>
        </>}
        {untouched ? (
          <button type="button" className="callout chez-moi__tell" onClick={() => setOpen('heat')}>{t('chezMoi.tellUs')}</button>
        ) : null}
      </header>

      <section className="stack" aria-labelledby={`${id}-possible`}>
        <h2 id={`${id}-possible`} className="text-title">{t('chezMoi.possible')}</h2>
        {ranked.possible.length === 0 ? (
          <p className="text-muted">
            {t('chezMoi.empty')}
            {strongest ? ` ${t('chezMoi.emptyUnlock', { mean: t(`chezMoi.means.${strongest.mean}`), count: strongest.ids.length })}` : null}
          </p>
        ) : (
          <div className="card-grid card-grid--compact">
            {ranked.possible.map((r) => card(byId.get(r.id)!, r.judgement))}
          </div>
        )}
      </section>

      {ranked.unlocks.length > 0 ? (
        <section className="stack" aria-labelledby={`${id}-more`}>
          <h2 id={`${id}-more`} className="text-title">{t('chezMoi.oneMore')}</h2>
          {ranked.unlocks.map((u) => (
            <MoreResults key={u.mean} title={t('chezMoi.unlock', { mean: meansText(t, lang, [u.mean]), count: u.ids.length })}>
              {() => <>
                {u.mean === 'earlyStart' && earlyNote}
                {u.mean === 'shelter' && shelterNote}
                <div className="card-grid card-grid--compact">
                  {u.ids.map((vid) => {
                    const entry = byId.get(vid)!;
                    return card(entry, judgeOutdoor(entry.needs, city, withMean(u.mean), data.engine));
                  })}
                </div>
              </>}
            </MoreResults>
          ))}
        </section>
      ) : null}

      {ranked.unknownData.length > 0 ? (
        <MoreResults title={t('chezMoi.unknownData', { count: ranked.unknownData.length })}>
          {() => (
            <div className="card-grid card-grid--compact">
              {ranked.unknownData.map((r) => card(byId.get(r.id)!, r.judgement))}
            </div>
          )}
        </MoreResults>
      ) : null}
      {ranked.outOfTaste > 0 ? <p className="text-muted">{t('chezMoi.outOfTaste', { count: ranked.outOfTaste })}</p> : null}
    </div>
  );
}
