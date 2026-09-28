import 'fake-indexeddb/auto';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '../db';
import { resetEngineData } from '../engine/data';
import { profileRepo, repo } from '../repos';
import { FicheChezToi } from './FicheChezToi';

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
const needs = {
  season: { value: [70, 80], basis: 'sourced', reason: 'needs.fromVariety' },
  heat: { value: 'medium', basis: 'sourced', reason: 'needs.fromVariety' },
  height: { value: { cm: [80, 100] }, basis: 'sourced', reason: 'needs.fromVariety' },
};
const varieties = [{ id: 'grande', crop: 'chili', kind: 'variety', name: { fr: 'Grande' }, access: 'free', scores: {}, needs }];
const files: Record<string, unknown> = { '/varieties.index.json': varieties, '/climate.index.json': [lyon], '/engine.config.json': engine };
const now = () => new Date().toISOString();

describe('FicheChezToi', () => {
  beforeEach(async () => {
    resetEngineData();
    await db.profile.clear();
    await db.setups.clear();
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({ ok: true, status: 200, json: async () => files[url] })));
  });
  afterEach(() => { vi.unstubAllGlobals(); files['/varieties.index.json'] = varieties; });

  it('sans profil : pas de ligne « Dehors chez toi », un lien vers Chez moi', async () => {
    render(<FicheChezToi id="grande" lang="fr" />);
    const link = await screen.findByRole('link', { name: 'Où cultives-tu ?' });
    expect(link).toHaveAttribute('href', '/app/chez-moi');
    expect(screen.queryByText(/Dehors chez toi/)).toBeNull();
  });

  it('profil Lyon : la ligne nomme Lyon et donne le verdict et le calendrier', async () => {
    await profileRepo.put({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: now() });
    render(<FicheChezToi id="grande" lang="fr" />);
    expect(await screen.findByText(/Dehors chez toi \(Lyon\)/)).toBeInTheDocument();
    expect(screen.getByText(/Adaptée/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Calendrier chez toi' })).toBeInTheDocument();
  });

  it('❌ dehors : pas de calendrier, la raison à la place des dates', async () => {
    files['/varieties.index.json'] = [{ ...varieties[0], id: 'lente', needs: { ...needs, season: { value: [400, 420], basis: 'sourced', reason: 'needs.fromVariety' } } }];
    await profileRepo.put({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: now() });
    render(<FicheChezToi id="lente" lang="fr" />);
    expect(await screen.findByText(/Pas ici — saison trop courte/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Calendrier chez toi' })).toBeNull();
  });

  it('une étagère de 40 cm et une variété de 100 cm : « trop haute »', async () => {
    await repo.put({ id: crypto.randomUUID(), name: 'Étagère', blocks: { schemaVersion: 1, environment: { kind: 'shelf', usableHeightCm: 40 } }, archived: false, createdAt: now(), updatedAt: now() });
    render(<FicheChezToi id="grande" lang="fr" />);
    expect(await screen.findByText('Étagère')).toBeInTheDocument();
    expect(await screen.findByText(/trop haute/)).toBeInTheDocument();
  });
});
