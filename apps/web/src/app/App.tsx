import { useEffect } from 'react';
import { RouterProvider } from '@tanstack/react-router';
import { I18nextProvider } from 'react-i18next';
import { i18n } from './i18n';
import { router } from './router';

/** Île React de /app : rendue uniquement côté client (client:only), la base et l'historique n'existent pas au build. */
export function App() {
  // Demande un stockage persistant (IndexedDB/Dexie) dès l'ouverture de l'app hors ligne : évite
  // que le navigateur efface les données de jardin sous pression d'espace disque.
  useEffect(() => {
    void navigator.storage?.persist?.();
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>
  );
}
