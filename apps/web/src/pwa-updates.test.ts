import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { guardReload, watchForUpdates } from './pwa-updates';

it('recharge uniquement sur demande après modification, y compris au clavier', () => {
  const reload = vi.fn();
  const dialog = document.createElement('dialog');
  dialog.showModal = vi.fn();
  const ready = guardReload(dialog, reload);
  document.dispatchEvent(new Event('change'));
  ready();
  expect(dialog.showModal).toHaveBeenCalledOnce();
  dialog.dispatchEvent(new Event('close'));
  expect(reload).not.toHaveBeenCalled();
  dialog.returnValue = 'reload';
  dialog.dispatchEvent(new Event('close'));
  expect(reload).toHaveBeenCalledOnce();
});

// Une application installée sur un téléphone est reprise depuis l'arrière-plan sans navigation : le
// navigateur ne revérifie alors jamais sw.js, et la nouvelle version n'arrive pas (signalé le 2026-11-29).
describe('watchForUpdates', () => {
  let update: ReturnType<typeof vi.fn>;
  let visibility: DocumentVisibilityState;
  let stop: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    update = vi.fn().mockResolvedValue(undefined);
    visibility = 'visible';
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility);
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    stop = watchForUpdates({ update } as unknown as ServiceWorkerRegistration);
  });
  afterEach(() => { stop(); vi.useRealTimers(); vi.restoreAllMocks(); });

  it('vérifie la mise à jour quand l’application revient au premier plan', () => {
    visibility = 'visible';
    document.dispatchEvent(new Event('visibilitychange'));
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('ne vérifie pas quand l’application passe en arrière-plan', () => {
    visibility = 'hidden';
    document.dispatchEvent(new Event('visibilitychange'));
    expect(update).not.toHaveBeenCalled();
  });

  it('vérifie au retour du réseau', () => {
    window.dispatchEvent(new Event('online'));
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('vérifie toutes les 30 minutes en arrière-plan, jamais au premier plan (pas de rechargement en pleine saisie)', () => {
    vi.advanceTimersByTime(30 * 60 * 1000);
    expect(update).not.toHaveBeenCalled();
    visibility = 'hidden';
    vi.advanceTimersByTime(30 * 60 * 1000);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('ne vérifie pas hors ligne', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(update).not.toHaveBeenCalled();
  });

  it('s’arrête proprement', () => {
    stop();
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('online'));
    expect(update).not.toHaveBeenCalled();
  });
});
