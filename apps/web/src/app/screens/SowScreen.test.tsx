import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nextProvider } from 'react-i18next';
import type { Plant, PlantRepo, SeedRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { i18n } from '../i18n';
import { SowScreen } from './SowScreen';

describe('SowScreen', () => {
  it('enregistre un semis en choisissant la variété puis Enregistrer', async () => {
    const plant = { id: crypto.randomUUID(), crop: 'chili', varietyId: 'rawit', count: 6, origin: 'seed', status: 'active' } as Plant;
    const sow = vi.fn(async () => plant);
    const plantRepo = { sow } as unknown as PlantRepo;
    const seedRepo = { list: async () => [{ varietyId: 'rawit', crop: 'chili', status: 'owned', updatedAt: new Date().toISOString() }] } as SeedRepo;
    const index = [{ id: 'rawit', crop: 'chili', kind: 'variety', name: { fr: 'Rawit' }, access: 'free', scores: {}, needs: {} }] as VarietyIndexEntry[];
    const saved = vi.fn();
    render(<I18nextProvider i18n={i18n}><SowScreen plantRepo={plantRepo} seedRepo={seedRepo} loadIndex={async () => index} onSaved={saved} /></I18nextProvider>);
    fireEvent.click(await screen.findByRole('button', { name: 'Rawit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer le semis' }));
    await waitFor(() => expect(sow).toHaveBeenCalledWith(expect.objectContaining({ varietyId: 'rawit', count: 6 })));
    expect(saved).toHaveBeenCalledWith(plant);
  });
});
