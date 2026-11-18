import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nextProvider } from 'react-i18next';
import type { PhotoRepo, Plant, SeedRepo } from '@capi/domain';
import { i18n } from '../i18n';
import { PlantsWall } from './PlantsWall';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ params, children, ...rest }: { to: string; params: { plantId: string }; children: React.ReactNode }) => <a href={rest.to.replace('$plantId', params.plantId)}>{children}</a>,
}));
vi.mock('../engine/useEngine', () => ({ useEngine: () => ({ status: 'ready', data: { varieties: [], engine: {} }, profile: undefined, city: undefined }) }));

describe('PlantsWall', () => {
  it('affiche le mur après un semis', async () => {
    const plant = { id: crypto.randomUUID(), crop: 'chili', customVariety: 'Mon piment', count: 6, origin: 'seed', status: 'active', startedAt: '2026-03-01T10:00:00.000Z' } as Plant;
    const photos = { list: async () => [] } as unknown as PhotoRepo;
    const seedsRepo = { list: async () => [] } as unknown as SeedRepo;
    render(<I18nextProvider i18n={i18n}><PlantsWall plants={[plant]} photos={photos} seedsRepo={seedsRepo} now={new Date('2026-03-08T10:00:00Z')} /></I18nextProvider>);
    expect(screen.getByRole('heading', { name: 'Mes plantes' })).toBeInTheDocument();
    expect(screen.getByText('Mon piment')).toBeInTheDocument();
    expect(screen.getByText('7 jours')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Mon piment/ })).toHaveAttribute('href', `/app/plantes/${plant.id}`);
  });
});
