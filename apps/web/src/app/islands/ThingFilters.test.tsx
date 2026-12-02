import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ThingFilters } from './ThingFilters';
import type { ThingFiltersLabels } from '../../lib/things';

const labels: ThingFiltersLabels = {
  usesLegend: 'À quoi ça sert', mediaLegend: 'Dans quel milieu', empty: 'Aucune fiche pour ces choix', showAll: 'Tout afficher',
  count: '{n} fiches', countOne: '1 fiche',
  uses: { aerate: 'Aérer', retain: "Retenir l'eau", feed: 'Nourrir', topdress: 'Nourrir en surface', correctPh: 'Corriger le pH', protect: 'Protéger' },
  media: { pottingMix: 'Terreau', coco: 'Coco', livingSoil: 'Sol vivant', hydro: 'Hydro', ground: 'Pleine terre' },
};

const card = (id: string, uses: string, media: string) => {
  const li = document.createElement('li');
  li.dataset['thingCard'] = '';
  li.dataset['id'] = id;
  li.dataset['uses'] = uses;
  li.dataset['media'] = media;
  document.body.append(li);
  return li;
};

afterEach(() => { cleanup(); document.body.innerHTML = ''; });

describe('ThingFilters', () => {
  it('ne cache rien tant qu’aucune puce n’est choisie', async () => {
    const perlite = card('perlite', 'aerate', 'pottingMix coco hydro');
    render(<ThingFilters labels={labels} />);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Aérer' })).toBeInTheDocument());
    expect(perlite.hidden).toBe(false);
    expect(screen.queryByText(labels.empty)).toBeNull();
  });

  it('cache les cartes non retenues et rend la main avec « Tout afficher »', async () => {
    const perlite = card('perlite', 'aerate', 'pottingMix');
    const lombri = card('lombricompost', 'feed topdress', '');
    render(<ThingFilters labels={labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'Aérer' }));
    await waitFor(() => expect(lombri.hidden).toBe(true));
    expect(perlite.hidden).toBe(false);
    expect(screen.getByRole('button', { name: 'Aérer' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Protéger' }));
    await waitFor(() => expect(perlite.hidden).toBe(true));
    expect(screen.getByText(labels.empty)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: labels.showAll }));
    await waitFor(() => expect(perlite.hidden).toBe(false));
    expect(lombri.hidden).toBe(false);
    expect(screen.queryByText(labels.empty)).toBeNull();
  });
});
