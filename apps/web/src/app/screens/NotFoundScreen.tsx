import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

/** Adresse inconnue dans /app : un titre, une phrase, un retour — jamais le « Not Found » brut du routeur (audit du 2026-11-28). */
export function NotFoundScreen() {
  const { t } = useTranslation();
  return (
    <section className="stack" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="text-display">{t('app.notFoundTitle')}</h1>
      <p>{t('app.notFoundHint')}</p>
      <Link className="button" to="/app">{t('app.notFoundBack')}</Link>
    </section>
  );
}
