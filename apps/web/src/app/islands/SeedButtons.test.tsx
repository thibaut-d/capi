import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Seed, SeedRepo } from '@capi/domain';
import { SeedButtons } from './SeedButtons';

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

    render(<SeedButtons labels={{ interested: 'Envie', owned: 'J’ai les graines', interestedIcon: 'cœur', ownedIcon: 'boîte' }} repo={repo} />);
    const heart = await screen.findByRole('button', { name: 'Envie' });
    fireEvent.click(heart);
    await waitFor(() => expect(heart).toHaveAttribute('aria-pressed', 'true'));
    fireEvent.click(screen.getByRole('button', { name: 'J’ai les graines' }));
    await waitFor(() => expect(seeds[0]?.status).toBe('owned'));
    expect(heart).toHaveAttribute('aria-pressed', 'false');
  });
});
