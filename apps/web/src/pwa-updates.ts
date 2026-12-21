// Recherche de mise à jour du service worker (signalé par le propriétaire le 2026-11-29 : l'application
// installée sur son téléphone ne prenait pas les nouvelles versions).
//
// Le navigateur ne revérifie sw.js qu'à une vraie navigation. Une application installée est presque
// toujours reprise depuis l'arrière-plan, et /app change d'écran sans recharger : la nouvelle version
// n'arrivait qu'après une fermeture complète. On demande donc la vérification nous-mêmes :
// - au retour au premier plan et au retour du réseau ;
// - toutes les 30 minutes, mais seulement quand l'application est en arrière-plan.
const EVERY_MS = 30 * 60 * 1000;

// Une validation peut échouer ou laisser une écriture en cours. Garder la protection
// jusqu’au prochain chargement, même si le champ a perdu le focus entre-temps.
export function guardReload(dialog: HTMLDialogElement | null, reload: () => void) {
  if (!dialog) return reload;
  let edited = false;
  const mark = () => { edited = true; };
  document.addEventListener('input', mark, { capture: true, once: true });
  document.addEventListener('change', mark, { capture: true, once: true });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'reload') reload();
  });
  return () => {
    if (!edited) return reload();
    if (dialog.open) return;
    dialog.returnValue = '';
    dialog.showModal();
  };
}

export function watchForUpdates(registration: ServiceWorkerRegistration): () => void {
  const check = () => {
    if (!navigator.onLine) return;
    // Un échec réseau n'est pas une erreur : on réessaiera au prochain événement.
    registration.update().catch(() => undefined);
  };
  const onVisibility = () => { if (document.visibilityState === 'visible') check(); };
  const timer = setInterval(() => { if (document.visibilityState === 'hidden') check(); }, EVERY_MS);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('online', check);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('online', check);
  };
}
