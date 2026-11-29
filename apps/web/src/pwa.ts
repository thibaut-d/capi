import { registerSW } from 'virtual:pwa-register';
import { watchForUpdates } from './pwa-updates';

// Enregistre le service worker généré par @vite-pwa/astro et applique les mises à jour dès
// qu'elles sont prêtes (registerType: 'autoUpdate' côté intégration : la page se recharge quand la
// nouvelle version prend la main). Le navigateur ne cherche une nouvelle version qu'à une navigation :
// watchForUpdates la demande aussi au retour au premier plan, au retour du réseau et, en arrière-plan,
// toutes les 30 minutes. En dev, le SW n'est pas généré : cet import est alors un no-op.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (registration) watchForUpdates(registration);
  },
});
