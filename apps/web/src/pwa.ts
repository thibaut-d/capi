import { registerSW } from 'virtual:pwa-register';

// Enregistre le service worker généré par @vite-pwa/astro et applique les mises à jour dès
// qu'elles sont prêtes (registerType: 'autoUpdate' côté intégration). En dev, le SW n'est pas
// généré : cet import est alors un no-op.
registerSW({ immediate: true });
