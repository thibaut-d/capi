import { useTranslation } from 'react-i18next';
import { Select } from '../../ui/react';

const LANGUAGES = ['fr', 'en'] as const;

/** Réglages : seulement la langue pour l'instant ; la persistance arrive avec les préférences (tâche 11). */
export function SettingsScreen() {
  const { t, i18n } = useTranslation();
  return (
    <section className="stack" aria-labelledby="settings-title">
      <h1 id="settings-title" className="text-display">{t('app.settings')}</h1>
      <Select
        label={t('settings.language')}
        options={LANGUAGES.map((l) => ({ value: l, label: t(`settings.${l}`) }))}
        value={i18n.language}
        onChange={(e) => { void i18n.changeLanguage(e.target.value); }}
      />
    </section>
  );
}
