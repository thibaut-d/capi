import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Seed, SeedRepo } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '../i18n';
import { SeedsScreen } from './SeedsScreen';

describe('SeedsScreen', () => {
  it('fait passer une envie dans J’ai les graines', async () => {
    let seeds: Seed[] = [{ varietyId: 'rawit', crop: 'chili', status: 'interested', updatedAt: '2026-03-01T10:00:00.000Z' }];
    const repo: SeedRepo = {
      list: async () => [...seeds],
      set: async (varietyId, crop, status) => {
        seeds = status ? [{ varietyId, crop, status, updatedAt: new Date().toISOString() }] : [];
      },
    };
    const index: VarietyIndexEntry[] = [{ id: 'rawit', crop: 'chili', kind: 'variety', name: { fr: 'Rawit' }, access: 'free', scores: {}, needs: {} }];
    render(<I18nextProvider i18n={i18n}><SeedsScreen repo={repo} loadIndex={async () => index} /></I18nextProvider>);

    expect(await screen.findByRole('link', { name: 'Rawit' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '📦 Je les ai' }));
    await waitFor(() => expect(seeds[0]?.status).toBe('owned'));
    expect(screen.getByRole('heading', { name: '📦 J’ai les graines' }).parentElement).toHaveTextContent('Rawit');
  });
});
