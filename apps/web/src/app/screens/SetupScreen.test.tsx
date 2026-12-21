import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import type { Phase, Plant, Seed, SetupRecord, SetupRepo, Slot, SlotRepo, PlantRepo, SeedRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { i18n } from '../i18n';
import { SetupScreen } from './SetupScreen';

const setup: SetupRecord = {
  id: '00000000-0000-4000-8000-000000000001', name: 'Mes quatre pots', archived: false,
  blocks: { schemaVersion: 1, container: { kind: 'pot', count: 4, volumeL: 12 } },
  createdAt: '2026-03-01T00:00:00.000Z', updatedAt: '2026-03-01T00:00:00.000Z',
};
const variety: VarietyIndexEntry = { id: 'quickfire', crop: 'chili', kind: 'variety', name: { fr: 'QuickFire' }, access: 'common', scores: {}, needs: {} };

class Garden implements SlotRepo, PlantRepo, SeedRepo {
  slots: Slot[] = [];
  seeds: Seed[] = [{ varietyId: 'quickfire', crop: 'chili', status: 'owned', updatedAt: setup.createdAt }];
  plants: Plant[] = [];
  phaseList: Phase[] = [];
  candidateList: Awaited<ReturnType<SlotRepo['candidates']>> = [];
  async list() { return this.seeds; }
  async set() {}
  async listPlants() { return this.plants; }
  async getPlant(id: string) { return this.plants.find((plant) => plant.id === id); }
  async sow(): Promise<Plant> { throw new Error('unused'); }
  async split() { return []; }
  async addEvent() {}
  async listEvents() { return []; }
  async move() {}
  async end() {}
  async phases() { return this.phaseList; }
  async listSlots() { return this.slots; }
  async ensureSlots(setupId: string, count: number) {
    while (this.slots.length < count) this.slots.push({ id: crypto.randomUUID(), setupId, label: String(this.slots.length + 1), position: this.slots.length });
    return this.slots;
  }
  async candidates(slotId: string) { return this.candidateList.filter((candidate) => candidate.slotId === slotId); }
  async addCandidate(slotId: string, varietyId: string) { this.candidateList.push({ id: crypto.randomUUID(), slotId, varietyId, addedAt: new Date().toISOString() }); }
  async removeCandidate(id: string) { this.candidateList = this.candidateList.filter((candidate) => candidate.id !== id); }
  async plan(slotId: string, varietyId: string) {
    const plant = { id: crypto.randomUUID(), crop: 'chili', varietyId, count: 1, origin: 'seed', status: 'planned' } as Plant;
    this.plants.push(plant); this.phaseList.push({ id: crypto.randomUUID(), plantId: plant.id, position: 0, kind: 'germination', setupId: setup.id, slotId });
    return plant;
  }
  async plant(slotId: string, plantId: string, at: string) {
    const plant = this.plants.find((item) => item.id === plantId)!;
    plant.status = 'active'; plant.startedAt = at;
    const phase = this.phaseList.find((item) => item.plantId === plantId)!; phase.startedAt = at; phase.slotId = slotId;
  }
}

describe('SetupScreen', () => {
  it('fait vivre les quatre états dérivés d’un emplacement', async () => {
    const user = userEvent.setup();
    const garden = new Garden();
    const setups = { get: async () => setup } as unknown as SetupRepo;
    render(<I18nextProvider i18n={i18n}><SetupScreen setupId={setup.id} setups={setups} garden={garden} loadData={async () => ({ varieties: [variety], cities: [], engine: {} as never })} /></I18nextProvider>);

    expect(await screen.findAllByText('Libre')).toHaveLength(4);
    await user.click(screen.getByRole('button', { name: 'Ouvrir l’emplacement 1' }));
    await user.click(screen.getByRole('button', { name: 'QuickFire' }));
    await user.click(screen.getByRole('tab', { name: 'Envies' }));
    expect(screen.queryByRole('button', { name: 'Ajouter aux candidats' })).toBeNull();
    await user.click(screen.getByRole('tab', { name: 'Catalogue' }));
    await user.click(screen.getByRole('button', { name: 'QuickFire' }));
    await user.type(screen.getByRole('searchbox'), 'zzzz');
    expect(screen.queryByRole('button', { name: 'Prévu' })).toBeNull();
    await user.clear(screen.getByRole('searchbox'));
    await user.click(screen.getByRole('button', { name: 'QuickFire' }));
    await user.click(screen.getByRole('button', { name: 'Ajouter aux candidats' }));
    expect(await screen.findByText('En réflexion')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ouvrir l’emplacement 1' }));
    await user.click(screen.getByRole('button', { name: 'QuickFire' }));
    await user.click(screen.getByRole('button', { name: 'Prévu' }));
    expect(await screen.findByText('Prévu')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ouvrir l’emplacement 1' }));
    await user.click(screen.getByRole('button', { name: 'Planté' }));
    expect(await screen.findByText('Planté')).toBeInTheDocument();
  });
});

it('permet de corriger les 14 cm calculés d’une ancienne étagère sans changer son matériel', async () => {
  const user = userEvent.setup();
  const old: SetupRecord = { ...setup, blocks: { ...setup.blocks, environment: { kind: 'shelf', heightCm: 60 },
    light: { sources: [{ kind: 'led', fixtureHeightCm: 4, distanceCm: 20 }] },
    container: { kind: 'pot', count: 4, volumeL: 10, heightCm: 22 } } };
  let saved = old;
  const setups = { get: async () => saved, put: async (record: SetupRecord) => { saved = record; } } as unknown as SetupRepo;
  render(<I18nextProvider i18n={i18n}><SetupScreen setupId={old.id} setups={setups} garden={new Garden()}
    loadData={async () => ({ varieties: [variety], cities: [], engine: {} as never })} /></I18nextProvider>);
  await user.click(await screen.findByText('Hauteur calculée · 14 cm'));
  const field = screen.getByLabelText('Hauteur disponible (cm)');
  await user.type(field, '0');
  await user.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(screen.getByRole('alert')).toBeVisible();
  expect(saved).toBe(old);
  await user.clear(field);
  await user.type(field, '42,5');
  await user.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(saved.blocks).toEqual({ ...old.blocks, environment: { ...old.blocks.environment, usableHeightCm: 42.5 } });
  await user.click(await screen.findByText('Hauteur disponible · 42,5 cm'));
  await user.clear(field);
  await user.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(saved.blocks).toEqual(old.blocks);
  expect(await screen.findByText('Hauteur calculée · 14 cm')).toBeVisible();
});

it('corrige une seule des deux lampes et demande la hauteur utile quand le pot est inconnu', async () => {
  const user = userEvent.setup();
  const sources = [{ kind: 'led', ppfd: 200 }, { kind: 'window' }, { kind: 'led', label: 'Bas', powerW: 40 }];
  const original: SetupRecord = { ...setup, blocks: { ...setup.blocks,
    environment: { kind: 'shelf', heightCm: 60 }, light: { sources } } };
  let saved = original;
  const setups = { get: async () => saved, put: async (record: SetupRecord) => { saved = record; } } as unknown as SetupRepo;
  render(<I18nextProvider i18n={i18n}><SetupScreen setupId={original.id} setups={setups} garden={new Garden()}
    loadData={async () => ({ varieties: [variety], cities: [], engine: {} as never })} /></I18nextProvider>);
  expect(await screen.findByText('Indiquer la hauteur disponible')).toBeVisible();
  expect(screen.getByText(/Lampe 1 · LED · Lumière reçue · 200/)).toBeVisible();
  const second = screen.getByText(/Lampe 2 · LED · Bas/);
  const controls = within(second.closest('details')!);
  await user.click(second);
  const field = controls.getByLabelText('Lumière au niveau des feuilles (PPFD)');
  await user.type(field, '315,5');
  await user.click(controls.getByRole('button', { name: 'Enregistrer la lumière' }));
  expect(saved.blocks.light?.sources).toEqual([sources[0], sources[1], { ...sources[2], ppfd: 315.5 }]);
  await user.click(screen.getByText(/Lampe 2 · LED · Bas · Lumière reçue · 315,5/));
  await user.clear(field);
  await user.click(controls.getByRole('button', { name: 'Enregistrer la lumière' }));
  expect(saved.blocks).toEqual(original.blocks);
});

it('ajoute une exposition sans modifier le pot, la lampe ou le nom du lieu', async () => {
  const user = userEvent.setup();
  const original: SetupRecord = { ...setup, blocks: { ...setup.blocks,
    location: { kind: 'kitchen', label: 'Cuisine' },
    light: { sources: [{ kind: 'window' }, { kind: 'led', powerW: 40 }] } } };
  let saved = original;
  const setups = { get: async () => saved, put: async (record: SetupRecord) => { saved = record; } } as unknown as SetupRepo;
  render(<I18nextProvider i18n={i18n}><SetupScreen setupId={original.id} setups={setups} garden={new Garden()}
    loadData={async () => ({ varieties: [variety], cities: [], engine: {} as never })} /></I18nextProvider>);
  await user.click(await screen.findByText('Indiquer l’orientation de la fenêtre'));
  expect(saved).toBe(original);
  await user.selectOptions(screen.getByLabelText('Orientation de la fenêtre'), 'NE');
  await user.click(screen.getByRole('button', { name: 'Enregistrer l’orientation' }));
  expect(saved.blocks).toEqual({ ...original.blocks, location: { ...original.blocks.location, orientation: 'NE' } });
  expect(saved.name).toBe(original.name);
  const oriented = saved.blocks;
  await user.click(screen.getByText('Indiquer la lumière reçue'));
  const field = screen.getByLabelText('Lumière au niveau des feuilles (PPFD)');
  await user.type(field, '120');
  await user.click(screen.getByRole('button', { name: 'Enregistrer la lumière' }));
  expect(saved.blocks).toEqual({ ...oriented, light: { sources: [{ kind: 'window' }, { kind: 'led', powerW: 40, ppfd: 120 }] } });
  await user.click(screen.getByText(/Lumière reçue · 120/));
  await user.clear(field);
  await user.click(screen.getByRole('button', { name: 'Enregistrer la lumière' }));
  expect(saved.blocks).toEqual(oriented);
});
