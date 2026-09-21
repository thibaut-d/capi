import { useEffect } from 'react';
import { RouterProvider } from '@tanstack/react-router';
import { I18nextProvider } from 'react-i18next';
import { ErrorBoundary } from './ErrorBoundary';
import { i18n } from './i18n';
import { router } from './router';
// Import du store de langue dès le démarrage : sa réhydratation depuis `capi.lang` rebascule i18next
// sur la langue mémorisée avant le premier rendu des écrans.
import './store/lang';

/** Île React de /app : rendue uniquement côté client (client:only), la base et l'historique n'existent pas au build. */
export function App() {
  // Demande un stockage persistant (IndexedDB/Dexie) dès l'ouverture de l'app hors ligne : évite
  // que le navigateur efface les données de jardin sous pression d'espace disque.
  useEffect(() => {
    void navigator.storage?.persist?.();
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </I18nextProvider>
  );
}
