import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nextProvider } from 'react-i18next';
import type { GardenEvent, PhotoRepo, Plant, PlantRepo, SetupRepo, SlotRepo } from '@capi/domain';
import { i18n } from '../i18n';
import { PlantScreen } from './PlantScreen';

vi.mock('../engine/useEngine', () => ({ useEngine: () => ({ status: 'ready' }) }));

describe('PlantScreen', () => {
  it('ajoute le moment fleur en un toucher, sans dialogue', async () => {
    const plant = { id: crypto.randomUUID(), crop: 'chili', customVariety: 'Mon piment', count: 1, origin: 'seed', status: 'active', startedAt: '2026-03-01T10:00:00.000Z' } as Plant;
    let events: GardenEvent[] = [];
    const addEvent = vi.fn(async (event: Omit<GardenEvent, 'id'>) => { events = [{ id: crypto.randomUUID(), ...event }]; });
    const plants = { getPlant: async () => plant, listPlants: async () => [plant], listEvents: async () => events, phases: async () => [], addEvent } as unknown as PlantRepo;
    const photos = { list: async () => [] } as unknown as PhotoRepo;
    const slots = { listSlots: async () => [] } as unknown as SlotRepo;
    const setups = { list: async () => [] } as unknown as SetupRepo;
    render(<I18nextProvider i18n={i18n}><PlantScreen plantId={plant.id} plants={plants} photos={photos} slots={slots} setups={setups} /></I18nextProvider>);
    fireEvent.click(await screen.findByRole('button', { name: '🌸 Fleurs' }));
    await waitFor(() => expect(addEvent).toHaveBeenCalledWith(expect.objectContaining({ kind: 'flower' })));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
