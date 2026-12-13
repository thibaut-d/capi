import { BackupPanel } from './BackupPanel';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGS, useLangStore } from '../store/lang';

/** Réglages : la langue, deux boutons radio liés au store persistant (`capi.lang`). */
export function SettingsScreen() {
  const { t } = useTranslation();
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  const id = useId();
  return (
    <section className="stack" aria-labelledby="settings-title">
      <h1 id="settings-title" className="text-display">{t('app.settings')}</h1>
      <fieldset className="field choice-group">
        <legend className="field__label">{t('settings.language')}</legend>
        {LANGS.map((l) => (
          <div className="choice" key={l}>
            <input type="radio" id={`${id}-${l}`} name="lang" value={l} checked={lang === l} onChange={() => setLang(l)} />
            <label htmlFor={`${id}-${l}`}>{t(`settings.${l}`)}</label>
          </div>
        ))}
      </fieldset>
      <BackupPanel />
    </section>
  );
}
