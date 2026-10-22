import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Seed, SeedRepo } from '@capi/domain';
import { SeedButtons } from './SeedButtons';
const labels = { interested: 'Envie', owned: 'J’ai les graines', interestedIcon: 'cœur', ownedIcon: 'boîte',
  addedInterested: 'Ajouté aux envies.', addedOwned: 'Graines enregistrées.', removed: 'Variété retirée.',
  savedHere: 'Sur cet appareil.', viewList: 'Voir Mes graines', error: 'Enregistrement impossible.' };

afterEach(() => { document.body.innerHTML = ''; });

describe('SeedButtons', () => {
  it('passe de envie à possédée en un geste', async () => {
    let seeds: Seed[] = [];
    const repo: SeedRepo = {
      list: async () => seeds,
      set: async (varietyId, crop, status) => {
        seeds = status ? [{ varietyId, crop, status, updatedAt: new Date().toISOString() }] : [];
      },
    };
    const slot = document.createElement('span');
    slot.dataset.slot = 'seeds';
    slot.dataset.varietyId = 'rawit';
    slot.dataset.crop = 'chili';
    document.body.append(slot);

    render(<SeedButtons labels={labels} repo={repo} />);
    const heart = await screen.findByRole('button', { name: /Envie/ });
    fireEvent.click(heart);
    await waitFor(() => expect(heart).toHaveAttribute('aria-pressed', 'true'));
    expect(screen.getByRole('status')).toHaveTextContent(labels.addedInterested);
    expect(screen.getByRole('link', { name: labels.viewList })).toHaveAttribute('href', '/app/graines');
    const owned = screen.getByRole('button', { name: /J’ai les graines/ });
    fireEvent.click(owned);
    await waitFor(() => expect(seeds[0]?.status).toBe('owned'));
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(labels.addedOwned));
    fireEvent.click(owned);
    await waitFor(() => expect(seeds).toEqual([]));
    await waitFor(() => expect(owned).toHaveAttribute('aria-pressed', 'false'));
    expect(screen.getByRole('status')).toHaveTextContent(labels.removed);
  });

  it('ne confirme pas un enregistrement échoué et laisse réessayer', async () => {
    const slot = document.createElement('span');
    slot.dataset.slot = 'seeds'; slot.dataset.varietyId = 'rawit'; slot.dataset.crop = 'chili';
    slot.dataset.seedsDetail = '';
    document.body.append(slot);
    const repo: SeedRepo = { list: async () => [], set: async () => { throw new Error('storage unavailable'); } };
    render(<SeedButtons labels={labels} repo={repo} />);
    const heart = await screen.findByRole('button', { name: /Envie/ });
    expect(heart).toHaveTextContent(labels.interested);
    expect(screen.getByText(labels.savedHere)).toBeVisible();
    fireEvent.click(heart);
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(labels.error));
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    expect(heart).toBeEnabled();
  });
});
