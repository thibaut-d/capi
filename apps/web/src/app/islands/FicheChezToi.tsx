import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { calendarFor, judgeOutdoor, judgeSetup, type Check, type Needs } from '@capi/domain';
import { fortnightText, verdictLine, verdictText, worstReason, type AppLang } from '../engine/format';
import { useEngine } from '../engine/useEngine';
import { VerdictIcon } from '../components/VerdictIcon';
import { i18n } from '../i18n';
import { repo } from '../repos';

const NEED_KEYS = ['season', 'heat', 'lateSeason', 'overwinter', 'height', 'pot', 'light'] as const;

/**
 * Porte A sur la fiche (spec moteur § 7.2) : « Dehors chez toi », le calendrier en quinzaines et une
 * carte par lieu de culture, puis, repliés, les critères jugés et les besoins de la variété avec
 * leur base et leur raison (mode expert). Rien sans données : pas de ligne vide.
 */
export function FicheChezToi({ id, lang }: { id: string; lang: AppLang }) {
  const t = useMemo(() => i18n.getFixedT(lang), [lang]);
  const { status, data, profile, city } = useEngine();
  const setups = useLiveQuery(() => repo.list());
  const entry = data?.varieties.find((v) => v.id === id);

  if (status !== 'ready' || !data || !entry) return null;
  const cfg = data.engine;
  const needs: Needs = entry.needs;
  const outdoor = city ? judgeOutdoor(needs, city, profile?.means ?? {}, cfg) : undefined;
  // Pas de calendrier sous un ❌ ni un ❔ : des dates y passeraient pour une consigne.
  const cal = city && outdoor && outdoor.verdict !== 'no' && outdoor.verdict !== 'unknown' ? calendarFor(needs, city, outdoor.means, cfg) : null;
  const active = (setups ?? []).filter((s) => !s.archived);
  const judged = active.map((s) => ({ s, j: judgeSetup(needs, s.blocks, cfg) }));

  const needReason = (reason: string) => (reason.startsWith('needs.') ? t(`ficheEngine.${reason}`) : reason);
  const needValue = (v: unknown): string => {
    if (Array.isArray(v)) return v.join('–');
    if (v && typeof v === 'object') return Object.values(v as Record<string, unknown>).map(needValue).join(' · ');
    return String(v);
  };
  const expertRow = (c: Check) => t('ficheEngine.expertRow', {
    label: t(`ficheEngine.criterion.${c.criterion}`),
    reason: t(`reason.${c.reason}`),
    values: Object.entries(c.expert ?? {}).map(([k, v]) => `${k} ${v}`).join(', '),
  });

  return (
    <section id="chez-toi" className="section fiche-engine" aria-label={t('ficheEngine.setups')}>
      <div className="card fiche-engine__card">
        {outdoor && city ? (
          <p className="fiche-engine__outdoor">
            <span className="fiche-engine__label">{t('ficheEngine.outdoor', { city: city.name })}</span>
            <span><VerdictIcon verdict={outdoor.verdict} />{verdictLine(t, lang, outdoor, needs, city, cfg)}</span>
          </p>
        ) : (
          <a className="fiche-engine__where" href="/app/chez-moi">{t('ficheEngine.where')}</a>
        )}
      </div>

      {cal ? (
        <div className="card fiche-engine__card">
          <h3 className="text-title">{t('ficheEngine.calendar')}</h3>
          <ul className="fiche-engine__calendar">
            <li>{t('ficheEngine.row', { label: t('ficheEngine.sow'), value: fortnightText(t, lang, cal.sow) })}</li>
            {cal.plantOut ? <li>{t('ficheEngine.row', { label: t('ficheEngine.plantOut'), value: fortnightText(t, lang, cal.plantOut) })}</li> : null}
            {cal.firstFruit ? <li>{t('ficheEngine.row', { label: t('ficheEngine.firstFruit'), value: fortnightText(t, lang, cal.firstFruit) })}</li> : null}
            {cal.bringIn ? <li>{t('ficheEngine.row', { label: t('ficheEngine.bringIn'), value: fortnightText(t, lang, cal.bringIn) })}</li> : null}
          </ul>
          {cal.estimated ? <p className="text-muted">{t('ficheEngine.estimatedNote')}</p> : null}
        </div>
      ) : null}

      <div className="card fiche-engine__card">
        <h3 className="text-title">{t('ficheEngine.setups')}</h3>
        {judged.length === 0 ? (
          <a href="/app/setups/nouveau">{t('ficheEngine.newSetup')}</a>
        ) : (
          <ul className="fiche-engine__setups">
            {judged.map(({ s, j }) => (
              <li key={s.id} className="fiche-engine__setup">
                <span className="fiche-engine__label">{s.name}</span>
                <span><VerdictIcon verdict={j.verdict} />{verdictText(t, j.verdict, j.estimated)}</span>
                {worstReason(t, j.checks) ? <span className="text-muted">{worstReason(t, j.checks)}</span> : null}
              </li>
            ))}
          </ul>
        )}
      </div>

      <details className="details">
        <summary className="details__head">{t('ficheEngine.details')}</summary>
        <div className="details__body">
          {outdoor ? (
            <>
              <p className="details__fact">{t('ficheEngine.checks')}</p>
              <ul>{outdoor.checks.map((c) => <li key={c.criterion}>{expertRow(c)}</li>)}</ul>
            </>
          ) : null}
          <p className="details__fact">{t('ficheEngine.needsTitle')}</p>
          <ul>
            {NEED_KEYS.flatMap((k) => {
              const n = needs[k];
              if (!n) return [];
              return [
                <li key={k}>
                  {t('ficheEngine.needRow', { label: t(`ficheEngine.need.${k}`), value: needValue(n.value), basis: t(`ficheEngine.basis.${n.basis}`), reason: needReason(n.reason) })}
                </li>,
              ];
            })}
          </ul>
        </div>
      </details>
    </section>
  );
}
