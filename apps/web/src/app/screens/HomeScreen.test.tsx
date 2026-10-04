import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { PlantRepo } from '@capi/domain';
import { i18n } from '../i18n';
import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('affiche Chez moi quand aucun plant ne vit', async () => {
    const repo = { listPlants: async () => [] } as unknown as PlantRepo;
    render(<HomeScreen repo={repo} empty={<h1>{i18n.t('chezMoi.title')}</h1>} />);
    expect(await screen.findByRole('heading', { name: 'Chez moi' })).toBeInTheDocument();
  });
});
