import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nextProvider } from 'react-i18next';
import type { PhotoRepo, Plant, PlantRepo } from '@capi/domain';
import { i18n } from '../i18n';
import { PhotoCapture } from './PhotoCapture';

const plant = { id: crypto.randomUUID(), crop: 'chili', customVariety: 'Mon piment', count: 1, origin: 'seed', status: 'active' } as Plant;
const plants = { listPlants: async () => [plant] } as unknown as PlantRepo;

describe('PhotoCapture', () => {
  it("enregistre la photo et revient au plant sans poser d'autre question", async () => {
    const add = vi.fn(async () => ({ id: crypto.randomUUID(), plantId: plant.id, at: new Date().toISOString() }));
    const photos = { list: async () => [], add } as unknown as PhotoRepo;
    const saved = vi.fn();
    render(<I18nextProvider i18n={i18n}><PhotoCapture plants={plants} photos={photos} onSaved={saved} /></I18nextProvider>);
    const input = await screen.findByLabelText('Prendre une photo');
    fireEvent.change(input, { target: { files: [new File(['x'], 'plant.jpg', { type: 'image/jpeg' })] } });
    await waitFor(() => expect(add).toHaveBeenCalled());
    expect(saved).toHaveBeenCalledWith(plant.id);
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it("affiche l'erreur de stockage en une ligne", async () => {
    const photos = { list: async () => [], add: async () => { throw new Error('photo.storageFull'); } } as unknown as PhotoRepo;
    render(<I18nextProvider i18n={i18n}><PhotoCapture plants={plants} photos={photos} onSaved={() => undefined} /></I18nextProvider>);
    fireEvent.change(await screen.findByLabelText('Prendre une photo'), { target: { files: [new File(['x'], 'plant.jpg')] } });
    expect(await screen.findByRole('alert')).toHaveTextContent('Stockage plein');
  });
});
