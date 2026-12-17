import { useId, useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { HEAT_BANDS, MEANS, type HeatBand, type Mean, type Profile } from '@capi/domain';
import { RangeChips } from '../../components/RangeChips';

export type ChipPanel = 'heat' | 'taste';
type Props = {
  profile: Profile;
  open: ChipPanel | null;
  setOpen: (p: ChipPanel | null) => void;
  onChange: (next: Profile) => void;
};

const TASTES = [1, 2, 3, 4, 5] as const;

/** Ôte une clé optionnelle plutôt que d'y écrire `undefined` (profil propre dans la base). */
function without<K extends keyof Profile>(p: Profile, key: K): Profile {
  const next = { ...p };
  delete next[key];
  return next;
}

/**
 * Les réglages du profil (spec moteur § 7.1) : force et goût ouvrent une fenêtre,
 * décoratif et chaque moyen se cochent d'un toucher. Chaque changement est enregistré aussitôt.
 */
export function ProfileChips({ profile, open, setOpen, onChange }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const panel = dialog.current!;
    if (open) panel.showModal();
    else panel.close();
  }, [open]);

  const heatValue = profile.heat
    ? profile.heat[0] === profile.heat[1]
      ? t(`chezMoi.heat.${profile.heat[0]}`)
      : t('chezMoi.range', { from: t(`chezMoi.heat.${profile.heat[0]}`), to: t(`chezMoi.heat.${profile.heat[1]}`) })
    : t('chezMoi.any');
  const tasteValue = profile.taste
    ? profile.taste[0] === 5 ? t('chezMoi.taste.5') : t('chezMoi.range', { from: t(`chezMoi.taste.${profile.taste[0]}`), to: t('chezMoi.taste.5') })
    : t('chezMoi.any');
  const setHeat = (heat: [HeatBand, HeatBand] | undefined) => {
    onChange(heat ? { ...profile, heat } : without(profile, 'heat'));
  };
  const setTaste = (taste: [number, number] | undefined) => onChange({ ...profile, taste: taste ?? null });
  const toggleMean = (m: Mean) => onChange({ ...profile, means: { ...profile.means, [m]: !profile.means[m] } });

  return (
    <div className="profile-chips">
      <div className="profile-chips__row">
        <button type="button" className="profile-setting" aria-haspopup="dialog" aria-expanded={open === 'heat'} aria-controls={id} onClick={() => setOpen(open === 'heat' ? null : 'heat')}>
          <span className="icon" aria-hidden="true" data-icon="flame" />
          <span>{t('chezMoi.heat.label')}</span>
          <span className="profile-setting__value">{heatValue}</span>
        </button>
        <button type="button" className="profile-setting" aria-haspopup="dialog" aria-expanded={open === 'taste'} aria-controls={id} onClick={() => setOpen(open === 'taste' ? null : 'taste')}>
          <span className="icon" aria-hidden="true" data-icon="taste" />
          <span>{t('chezMoi.taste.label')}</span>
          <span className="profile-setting__value">{tasteValue}</span>
        </button>
        <button type="button" className="profile-setting" aria-pressed={!!profile.decorative}
          onClick={() => onChange(profile.decorative ? without(profile, 'decorative') : { ...profile, decorative: true })}>
          {t('chezMoi.decorative')}
        </button>
      </div>
      <div className="profile-chips__row" role="group" aria-labelledby={`${id}-means`}>
        <strong id={`${id}-means`} className="profile-means">{t('chezMoi.meansLabel')}</strong>
        {MEANS.map((m) => (
          <button key={m} type="button" className="profile-setting" aria-pressed={!!profile.means[m]} onClick={() => toggleMean(m)}>
            <span>{t(`chezMoi.means.${m}`)}</span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} id={id} className="profile-dialog" aria-labelledby={`${id}-title`}
        onCancel={() => setOpen(null)}>
        <h2 className="text-title" id={`${id}-title`}>{open && t(`chezMoi.${open}.label`)}</h2>
        <div className="profile-dialog__options">
          {open === 'heat' ? (
            <RangeChips id={`${id}-heat`} legend={t('chezMoi.heat.label')} value={profile.heat}
              options={HEAT_BANDS.map((b) => ({ value: b, label: t(`chezMoi.heat.${b}`), detail: t(`chezMoi.heat.use.${b}`) }))}
              onChange={setHeat} className="choice-group" />
          ) : null}

          {open === 'taste' ? (
            <RangeChips id={`${id}-taste`} legend={t('chezMoi.taste.label')} value={profile.taste ?? undefined}
              options={TASTES.map((n) => ({ value: n, label: t(`chezMoi.taste.${n}`) }))} mode="minimum" anyLabel={t('chezMoi.taste.any')}
              onChange={setTaste} className="choice-group" />
          ) : null}
        </div>
        <button type="button" className="button" onClick={() => setOpen(null)}>{t('chezMoi.close')}</button>
      </dialog>
    </div>
  );
}
