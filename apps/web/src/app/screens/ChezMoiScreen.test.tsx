import 'fake-indexeddb/auto';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '../db';
import { resetEngineData } from '../engine/data';
import { i18n } from '../i18n';
import { profileRepo } from '../repos';
import { ChezMoiScreen } from './ChezMoiScreen';

// jsdom expose <dialog> sans ses méthodes. Playwright vérifie la fenêtre native et le focus.
const dialogs = HTMLDialogElement.prototype;
const original = { showModal: dialogs.showModal, close: dialogs.close };
beforeAll(() => {
  dialogs.showModal = function () { this.open = true; };
  dialogs.close = function () { this.open = false; };
});
afterAll(() => { Object.assign(dialogs, original); });

const r = { reason: 'raison de test assez longue' };
const engine = {
  season: { gddBaseC: 10, gddPerDay: 15, comfortMargin: 1.25, transplantAfterFrostDays: 14, nightMinC: 10, seedlingAgeDays: 56, ...r },
  frost: { tnThresholdC: 5, ...r },
  heat: { warnBelowC: 15, noBelowC: 10, ...r },
  earlyStart: { gddSaved: 150, extraSeedlingDays: 28, ...r },
  shelter: { extendDays: 21, tempGainC: 2, ...r },
  lateSeason: { gddBaseC: 7, ...r },
  overwinter: { needGdd: [700, 900], ...r },
  potFromSmallContainerScore: { byScore: { 5: 2 }, ...r },
  lightLevels: { byLedPpfd: [{ minPpfd: 0, level: 'low' }], windowSouth: 'medium', windowOther: 'low', ...r },
  estimates: [{ species: 'annuum', reason: 'estimation annuum de test' }],
};
const lyon = { name: 'Lyon', country: 'FR', lat: 45.7, lon: 4.9, alt: 200, south: false,
  tm: [3.6, 4.8, 8.6, 11.8, 15.9, 19.8, 22.4, 22, 17.9, 13.6, 8, 4.4], tn: [0.1, 0.6, 3.6, 6.3, 10.4, 14.1, 16.4, 16, 12.4, 9.3, 4.5, 1.2],
  lastFrost: 82, firstFrost: 321, frostBasis: 'measured' };
const need = (season: [number, number]) => ({ season: { value: season, basis: 'sourced', reason: 'x' }, heat: { value: 'medium', basis: 'sourced', reason: 'x' } });
const varieties = [
  { id: 'rapide', crop: 'chili', kind: 'variety', name: { fr: 'Rapide' }, access: 'free', scores: { taste: 4, heat: 2 }, needs: need([70, 80]) },
  { id: 'lente', crop: 'chili', kind: 'variety', name: { fr: 'Lente' }, access: 'free', scores: { taste: 5, heat: 3 }, needs: need([400, 420]) },
];
const files: Record<string, unknown> = {
  '/varieties.index.json': varieties, '/climate.index.json': [lyon], '/engine.config.json': engine,
  '/app/portraits.json': {
    rapide: { src: '/images/varieties/rapide/hero-640.webp', alt: { fr: 'Fruit rouge' }, credit: { fr: 'Générée', en: 'Generated' } },
  },
};
const show = () => render(<I18nextProvider i18n={i18n}><ChezMoiScreen /></I18nextProvider>);

describe('ChezMoiScreen', () => {
  beforeEach(async () => {
    resetEngineData();
    await db.profile.clear();
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({ ok: true, status: 200, json: async () => files[url] })));
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it('sans profil : demande la ville et rien d’autre', async () => {
    show();
    expect(await screen.findByRole('heading', { name: 'Où cultives-tu ?' })).toBeInTheDocument();
    expect(screen.queryByRole('article')).toBeNull();
  });

  it('chercher une ville l’enregistre et affiche la liste', async () => {
    show();
    await userEvent.type(await screen.findByLabelText('Ta ville'), 'lyo');
    await userEvent.click(screen.getByRole('button', { name: /Lyon/ }));
    expect(await screen.findByText("D'après Lyon")).toBeInTheDocument();
    expect((await profileRepo.get())?.city).toEqual({ name: 'Lyon', country: 'FR' });
  });

  it('Lyon : la variété qui mûrit est possible, la trop longue n’y est pas', async () => {
    await profileRepo.put({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: new Date().toISOString() });
    show();
    const possible = await screen.findByRole('region', { name: 'Possible chez toi' });
    expect(within(possible).getAllByRole('article')).toHaveLength(1);
    expect(within(possible).getByText('Rapide')).toBeInTheDocument();
    expect(within(possible).queryByText('Lente')).toBeNull();
    expect(within(possible).getByText(/sème .*, dehors /)).toBeInTheDocument();
    const image = await within(possible).findByRole('img', { name: 'Fruit rouge' });
    expect(image).toHaveAttribute('src', '/images/varieties/rapide/hero-640.webp');
    expect(within(possible).getByText('Générée')).toBeVisible();
    fireEvent.error(image);
    expect(within(possible).queryByRole('img')).toBeNull();
    expect(within(possible).queryByText('Générée')).toBeNull();
    expect(within(possible).getByRole('link', { name: 'Rapide' })).toBeVisible();
  });

  it('« Très bon » enregistre le goût 4 à 5 dès le choix dans la fenêtre', async () => {
    await profileRepo.put({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: new Date().toISOString() });
    const put = vi.spyOn(profileRepo, 'put');
    show();
    await userEvent.click(await screen.findByRole('button', { name: /Goût/ }));
    const dialog = screen.getByRole('dialog', { name: 'Goût' });
    await userEvent.click(within(dialog).getByRole('radio', { name: /Très bon/ }));
    expect(put).toHaveBeenCalledWith(expect.objectContaining({ taste: [4, 5] }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Fermer' }));
    expect(dialog).not.toBeVisible();
  });

  it('donne séparément les écarts de début et de fin de saison pour un abri', async () => {
    await profileRepo.put({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: { shelter: true }, updatedAt: new Date().toISOString() });
    show();
    await userEvent.click(await screen.findByText('Effet estimé à Lyon'));
    expect(screen.getByText(/Début de saison/)).toBeVisible();
    expect(screen.getByText(/Fin de saison · 21 jours plus tard/)).toBeVisible();
  });
});
