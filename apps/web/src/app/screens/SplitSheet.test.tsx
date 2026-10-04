import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nextProvider } from 'react-i18next';
import type { Plant, PlantRepo, SetupRepo, SlotRepo } from '@capi/domain';
import { i18n } from '../i18n';
import { SplitSheet } from './SplitSheet';

describe('SplitSheet', () => {
  it('crée deux plants et borne le compteur au nombre semé', async () => {
    const sowing = { id: crypto.randomUUID(), crop: 'chili', customVariety: 'Mon piment', count: 6, origin: 'seed', status: 'active' } as Plant;
    const children = [{ ...sowing, id: crypto.randomUUID(), count: 1, parentId: sowing.id }, { ...sowing, id: crypto.randomUUID(), count: 1, parentId: sowing.id }] as Plant[];
    const split = vi.fn(async () => children);
    const plantRepo = { getPlant: async () => sowing, split } as unknown as PlantRepo;
    const slotRepo = { listSlots: async () => [] } as unknown as SlotRepo;
    const setups = { list: async () => [] } as unknown as SetupRepo;
    const saved = vi.fn();
    render(<I18nextProvider i18n={i18n}><SplitSheet sowingId={sowing.id} plantRepo={plantRepo} slotRepo={slotRepo} setups={setups} onSaved={saved} /></I18nextProvider>);
    const plus = await screen.findByRole('button', { name: 'Plus' });
    fireEvent.click(plus);
    fireEvent.click(screen.getByRole('button', { name: 'Repiquer' }));
    await waitFor(() => expect(split).toHaveBeenCalledWith(sowing.id, 2, [undefined, undefined]));
    expect(saved).toHaveBeenCalledWith(children);
    for (let index = 0; index < 10; index++) fireEvent.click(plus);
    expect(screen.getByText('6', { selector: 'output' })).toBeInTheDocument();
  });
});
