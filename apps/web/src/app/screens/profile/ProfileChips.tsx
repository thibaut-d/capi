import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { HEAT_BANDS, MEANS, type HeatBand, type Mean, type Profile } from '@capi/domain';

export type ChipPanel = 'heat' | 'taste';
type Props = {
  profile: Profile;
  open: ChipPanel | null;
  setOpen: (p: ChipPanel | null) => void;
  onChange: (next: Profile) => void;
};

const TASTES = [1, 2, 3, 4, 5] as const;

/** Nouvelle plage de force après un toucher sur le cran `b` : les crans restent contigus. */
function toggleBand(range: Profile['heat'], b: HeatBand): Profile['heat'] {
  const i = HEAT_BANDS.indexOf(b);
  if (!range) return [b, b];
  const [lo, hi] = range.map((x) => HEAT_BANDS.indexOf(x)) as [number, number];
  if (i < lo) return [b, range[1]];
  if (i > hi) return [range[0], b];
  if (lo === hi) return undefined;
  if (i === lo) return [HEAT_BANDS[lo + 1]!, range[1]];
  if (i === hi) return [range[0], HEAT_BANDS[hi - 1]!];
  return [b, b];
}

/** Ôte une clé optionnelle plutôt que d'y écrire `undefined` (profil propre dans la base). */
function without<K extends keyof Profile>(p: Profile, key: K): Profile {
  const next = { ...p };
  delete next[key];
  return next;
}

/**
 * Les réglages du profil en pastilles (spec moteur § 7.1) : force et goût ouvrent un petit panneau,
 * décoratif et chaque moyen se cochent d'un toucher. Chaque changement est enregistré aussitôt.
 */
export function ProfileChips({ profile, open, setOpen, onChange }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const heatValue = profile.heat
    ? profile.heat[0] === profile.heat[1]
      ? t(`chezMoi.heat.${profile.heat[0]}`)
      : t('chezMoi.range', { from: t(`chezMoi.heat.${profile.heat[0]}`), to: t(`chezMoi.heat.${profile.heat[1]}`) })
    : t('chezMoi.any');
  const tasteValue = profile.taste
    ? profile.taste[0] === 5 ? t('chezMoi.taste.5') : t('chezMoi.range', { from: t(`chezMoi.taste.${profile.taste[0]}`), to: t('chezMoi.taste.5') })
    : t('chezMoi.any');
  const setHeat = (b: HeatBand) => {
    const heat = toggleBand(profile.heat, b);
    onChange(heat ? { ...profile, heat } : without(profile, 'heat'));
  };
  const setTaste = (min: number | null) => onChange({ ...profile, taste: min === null ? null : [min, 5] });
  const toggleMean = (m: Mean) => onChange({ ...profile, means: { ...profile.means, [m]: !profile.means[m] } });

  return (
    <div className="profile-chips">
      <div className="chips profile-chips__row">
        <button type="button" className="chip chip-button" aria-expanded={open === 'heat'} aria-controls={`${id}-heat`} onClick={() => setOpen(open === 'heat' ? null : 'heat')}>
          <span className="icon" aria-hidden="true" data-icon="flame" />
          <span className="chip-button__label">{t('chezMoi.heat.label')}</span>
          <span className="chip__note">{heatValue}</span>
        </button>
        <button type="button" className="chip chip-button" aria-expanded={open === 'taste'} aria-controls={`${id}-taste`} onClick={() => setOpen(open === 'taste' ? null : 'taste')}>
          <span className="icon" aria-hidden="true" data-icon="taste" />
          <span className="chip-button__label">{t('chezMoi.taste.label')}</span>
          <span className="chip__note">{tasteValue}</span>
        </button>
        <button type="button" className={profile.decorative ? 'chip chip-button' : 'chip chip--muted chip-button'} aria-pressed={!!profile.decorative}
          onClick={() => onChange(profile.decorative ? without(profile, 'decorative') : { ...profile, decorative: true })}>
          {t('chezMoi.decorative')}
        </button>
      </div>
      <div className="chips profile-chips__row" role="group" aria-label={t('chezMoi.meansLabel')}>
        {MEANS.map((m) => (
          <button key={m} type="button" className={profile.means[m] ? 'chip chip-button' : 'chip chip--muted chip-button'} aria-pressed={!!profile.means[m]} onClick={() => toggleMean(m)}>
            {t(`chezMoi.means.${m}`)}
          </button>
        ))}
      </div>

      {open === 'heat' ? (
        <fieldset id={`${id}-heat`} className="choice-group card profile-panel">
          <legend className="field__label">{t('chezMoi.heat.label')}</legend>
          {HEAT_BANDS.map((b) => {
            const on = !!profile.heat && HEAT_BANDS.indexOf(b) >= HEAT_BANDS.indexOf(profile.heat[0]) && HEAT_BANDS.indexOf(b) <= HEAT_BANDS.indexOf(profile.heat[1]);
            return (
              <label key={b} className="choice profile-panel__choice">
                <input type="checkbox" checked={on} onChange={() => setHeat(b)} />
                <span>
                  <span className="profile-panel__word">{t(`chezMoi.heat.${b}`)}</span>
                  <span className="profile-panel__use text-muted">{t(`chezMoi.heat.use.${b}`)}</span>
                </span>
              </label>
            );
          })}
          <button type="button" className="button" onClick={() => setOpen(null)}>{t('chezMoi.close')}</button>
        </fieldset>
      ) : null}

      {open === 'taste' ? (
        <fieldset id={`${id}-taste`} className="choice-group card profile-panel">
          <legend className="field__label">{t('chezMoi.taste.label')}</legend>
          <label className="choice">
            <input type="radio" name={`${id}-taste-r`} checked={profile.taste === null || profile.taste === undefined} onChange={() => setTaste(null)} />
            <span>{t('chezMoi.taste.any')}</span>
          </label>
          {TASTES.map((n) => (
            <label key={n} className="choice">
              <input type="radio" name={`${id}-taste-r`} checked={profile.taste?.[0] === n} onChange={() => setTaste(n)} />
              <span>{t(`chezMoi.taste.${n}`)}</span>
            </label>
          ))}
          <button type="button" className="button" onClick={() => setOpen(null)}>{t('chezMoi.close')}</button>
        </fieldset>
      ) : null}
    </div>
  );
}
