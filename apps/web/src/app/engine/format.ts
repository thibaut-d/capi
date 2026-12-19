// Mise en mots des sorties du moteur pour les écrans (spec moteur § 7) : verdict, effort, quinzaines.
// Aucune chaîne visible ici : tout passe par les clés `chezMoi.*` et `reason.*`.
import type { TFunction } from 'i18next';
import { calendarFor, type Check, type ClimateCity, type EngineConfig, type Fortnight, type Mean, type Needs, type OutdoorJudgement, type Verdict } from '@capi/domain';

export type AppLang = 'fr' | 'en';
export const appLang = (language: string | undefined): AppLang => (language?.startsWith('en') ? 'en' : 'fr');

/**
 * Pictogramme dessiné de chaque verdict (charte § pictogrammes : plus de signes tapés au clavier ; 2026-11-20).
 * Il s'affiche devant le mot du verdict par `VerdictIcon`, masqué aux lecteurs d'écran : le mot dit tout.
 */
export const VERDICT_ICON: Record<Verdict, string> = { great: 'verdict-great', good: 'verdict-good', limited: 'verdict-limited', no: 'verdict-no', unknown: 'verdict-unknown' };

const months = {
  fr: new Intl.DateTimeFormat('fr', { month: 'long' }),
  en: new Intl.DateTimeFormat('en', { month: 'long' }),
};
const conjunctions = {
  fr: new Intl.ListFormat('fr', { type: 'conjunction' }),
  en: new Intl.ListFormat('en', { type: 'conjunction' }),
};

export function fortnightText(t: TFunction, lang: AppLang, f: Fortnight): string {
  const month = months[lang].format(new Date(2021, f.month - 1, 15));
  return t(`chezMoi.fortnight.${f.half}`, { month });
}

export function meansText(t: TFunction, lang: AppLang, means: readonly Mean[]): string {
  return conjunctions[lang].format(means.map((m) => t(`chezMoi.means.${m}`)));
}

/** « Adaptée (estimé) » : le mot du verdict, et la mention quand il repose sur une estimation. */
export function verdictText(t: TFunction, verdict: Verdict, estimated: boolean): string {
  const word = t(`chezMoi.verdict.${verdict}`);
  return estimated ? `${word} ${t('chezMoi.tilde')}` : word;
}

/** L'effort : sans moyen, les dates (« sème début mars, dehors mi-mai ») ; avec moyens, lesquels. */
export function effortText(t: TFunction, lang: AppLang, j: OutdoorJudgement, needs: Needs, city: ClimateCity, cfg: EngineConfig): string {
  if (j.means.length > 0) return t('chezMoi.with', { means: meansText(t, lang, j.means) });
  const cal = calendarFor(needs, city, [], cfg);
  if (!cal) return '';
  const sow = fortnightText(t, lang, cal.sow);
  return cal.plantOut ? t('chezMoi.sowOut', { sow, out: fortnightText(t, lang, cal.plantOut) }) : t('chezMoi.sowOnly', { sow });
}

/** La raison du critère qui retient le verdict (le pire connu) : « saison juste : récolte courte ». */
export function worstReason(t: TFunction, checks: readonly Check[]): string | undefined {
  const worst = checks.find((c) => c.status === 'no') ?? checks.find((c) => c.status === 'warn');
  return worst ? t(`reason.${worst.reason}`) : undefined;
}

export function verdictLine(t: TFunction, lang: AppLang, j: OutdoorJudgement, needs: Needs, city: ClimateCity, cfg: EngineConfig): string {
  const verdict = verdictText(t, j.verdict, j.estimated);
  // ✕ : la raison, jamais de dates — « sème début mars » sous un ✕ se lit comme une consigne.
  if (j.verdict === 'no') {
    const why = worstReason(t, j.checks);
    return why ? t('chezMoi.line', { verdict, effort: why }) : verdict;
  }
  const effort = effortText(t, lang, j, needs, city, cfg);
  // ! dit toujours pourquoi : un verdict réservé sans sa raison ne sert à rien (spec § 1).
  const why = j.verdict === 'limited' ? worstReason(t, j.checks) : undefined;
  if (why && effort) return t('chezMoi.lineWhy', { verdict, why, effort });
  if (why) return t('chezMoi.line', { verdict, effort: why });
  return effort ? t('chezMoi.line', { verdict, effort }) : verdict;
}
