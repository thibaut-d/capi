import { registerSW } from 'virtual:pwa-register';
import { guardReload, watchForUpdates } from './pwa-updates';

// Le service worker s'installe automatiquement. La page décide du rechargement
// une fois la nouvelle version active, y compris si elle vient d'un autre onglet.
registerSW({
  immediate: true,
  onNeedReload: guardReload(document.querySelector<HTMLDialogElement>('#update-ready'), () => window.location.reload()),
  onRegisteredSW(_url, registration) {
    if (registration) watchForUpdates(registration);
  },
});
