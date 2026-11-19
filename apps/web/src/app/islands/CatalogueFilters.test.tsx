import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import type { VarietyIndexEntry } from '@capi/content';
import { useCatalogueSearchStore } from '../store/catalogueSearch';
import { CatalogueFilters, type CatalogueFilterLabels } from './CatalogueFilters';

const labels: CatalogueFilterLabels = {
  heat: 'Force', taste: 'Goût', size: 'Taille', colors: 'Couleur', more: 'Plus de filtres',
  pepper: 'Le piment', culture: 'La culture', aromas: 'Arômes', decorative: 'Décoratif',
  earliness: 'Précocité', ease: 'Facilité', productivity: 'Productivité', smallContainer: 'Petit pot',
  cold: 'Froid', heatTolerance: 'Chaleur', shortSeason: 'Saison courte', homeOnly: 'Pousse chez moi',
  sort: 'Trier', results: '{{shown}} variétés · {{hidden}} hors de tes filtres', unknown: 'Pas encore connu ({{count}})',
  empty: 'Aucune variété', relax: 'Retirer le filtre le plus restrictif', showMore: 'Voir {{n}} de plus ({{left}} restantes)', close: 'Fermer', minimum: 'au moins {{value}}',
  heatBands: { mild: 'Doux', medium: 'Moyen', hot: 'Fort', superhot: 'Superhot' },
  tastes: { 1: 'Pour le piquant', 2: 'Correct', 3: 'Bon', 4: 'Très bon', 5: 'Exceptionnel' },
  sizes: { small: 'Petite', medium: 'Moyenne', large: 'Grande' },
  colorNames: { red: 'Rouge', yellow: 'Jaune', purple: 'Violet', orange: 'Orange' },
  aromaNames: { fruity: 'Fruité', smoky: 'Fumé' },
  sorts: { taste: 'Goût', heat: 'Force', earliness: 'Précocité', ease: 'Facilité', productivity: 'Productivité', name: 'Nom' },
  home: { great: 'Très adaptée', good: 'Adaptée', limited: 'Possible', no: 'Pas ici', unknown: 'On ne sait pas' },
};

const varieties: VarietyIndexEntry[] = [
  { id: 'doux', crop: 'chili', kind: 'variety', name: { fr: 'Doux' }, access: 'free', needs: {}, scores: { taste: 4, heat: 1 }, heatMaxShu: 0, colors: ['red'] },
  { id: 'fort', crop: 'chili', kind: 'variety', name: { fr: 'Fort' }, access: 'free', needs: {}, scores: { taste: 5, heat: 4 }, heatMaxShu: 50_000, colors: ['purple'] },
  { id: 'inconnu', crop: 'chili', kind: 'variety', name: { fr: 'Inconnu' }, access: 'free', needs: {}, scores: { heat: 2 }, heatMaxShu: 5_000, colors: ['yellow'] },
];

const loadData = async () => ({ varieties });

function StaticCards() {
  return (
    <div data-catalogue-source>
      <div className="card-grid">
        {varieties.map((v) => <article key={v.id} data-id={v.id}>{v.name.fr}<span data-slot="home" /></article>)}
      </div>
    </div>
  );
}

const renderCatalogue = () => render(<><CatalogueFilters lang="fr" labels={labels} loadData={loadData} /><StaticCards /></>);

beforeEach(() => {
  window.history.replaceState({}, '', '/fr/varietes/');
  useCatalogueSearchStore.setState({ query: '' });
});

describe('CatalogueFilters', () => {
  it('montre un lot de cartes, puis le suivant, et repart du premier lot quand le tri change', async () => {
    const { container } = render(<>
      <CatalogueFilters lang="fr" labels={labels} loadData={loadData} pageSize={2} />
      <StaticCards />
      <div data-catalogue-more />
    </>);
    const visible = () => [...container.querySelectorAll<HTMLElement>('[data-catalogue-source] [data-id]')].filter((card) => !card.hidden).length;
    // Délais de 5 s : la valeur par défaut (1 s) échouait par intermittence quand toute la suite
    // tourne en parallèle (« expected 3 to be 2 » au retour du premier lot).
    const settle = { timeout: 5000 };
    const more = await screen.findByRole('button', { name: 'Voir 1 de plus (1 restantes)' }, settle);
    await waitFor(() => expect(visible()).toBe(2), settle);
    fireEvent.click(more);
    await waitFor(() => expect(visible()).toBe(3), settle);
    expect(window.location.search).toBe('?voir=4');
    expect(screen.queryByRole('button', { name: /de plus/ })).toBeNull();
    fireEvent.change(screen.getByRole('combobox', { name: 'Trier' }), { target: { value: 'heat' } });
    await waitFor(() => expect(visible()).toBe(2), settle);
    expect(window.location.search).not.toContain('voir');
  });

  it('laisse les cartes du serveur affichées tant que l’index n’est pas chargé', async () => {
    let finish: (data: { varieties: VarietyIndexEntry[] }) => void = () => {};
    const pending = () => new Promise<{ varieties: VarietyIndexEntry[] }>((resolve) => { finish = resolve; });
    const { container } = render(<><CatalogueFilters lang="fr" labels={labels} loadData={pending} /><StaticCards /></>);
    const cards = () => [...container.querySelectorAll<HTMLElement>('[data-id]')];
    expect(cards().length).toBeGreaterThan(0);
    expect(cards().every((card) => !card.hidden)).toBe(true);
    finish({ varieties });
    await waitFor(() => expect(cards().find((card) => card.dataset.id === 'fort')?.style.order).not.toBe(''));
  });

  it('filtre le goût 4-5 et range une note absente dans « Pas encore connu »', async () => {
    renderCatalogue();
    await screen.findByText('3 variétés · 0 hors de tes filtres');
    fireEvent.click(screen.getByRole('button', { name: /Goût/ }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Très bon' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Exceptionnel' }));

    await waitFor(() => expect(document.querySelector<HTMLElement>('[data-catalogue-source] [data-id="inconnu"]')?.hidden).toBe(true));
    const details = screen.getByText('Pas encore connu (1)').closest('details');
    expect(details).toBeTruthy();
    expect(within(details!).getByText('Inconnu')).toBeTruthy();
    expect(window.location.search).toContain('gout=4-5');
  });

  it('trie les cartes par force sans modifier leur rendu serveur', async () => {
    renderCatalogue();
    await screen.findByText('3 variétés · 0 hors de tes filtres');
    fireEvent.change(screen.getByRole('combobox', { name: 'Trier' }), { target: { value: 'heat' } });

    await waitFor(() => expect(document.querySelector<HTMLElement>('[data-id="fort"]')?.style.order).toBe('0'));
    expect(document.querySelector<HTMLElement>('[data-id="doux"]')?.style.order).toBe('2');
  });

  it('affiche une sortie de liste vide et retire le filtre le plus restrictif', async () => {
    renderCatalogue();
    await screen.findByText('3 variétés · 0 hors de tes filtres');
    fireEvent.click(screen.getByRole('button', { name: /Couleur/ }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Orange' }));
    await screen.findByText('Aucune variété');
    fireEvent.click(screen.getByRole('button', { name: 'Retirer le filtre le plus restrictif' }));
    await screen.findByText('3 variétés · 0 hors de tes filtres');
  });

  it('combine la recherche partagée avec les filtres', async () => {
    renderCatalogue();
    await screen.findByText('3 variétés · 0 hors de tes filtres');
    useCatalogueSearchStore.getState().setQuery('fort');
    await waitFor(() => expect(document.querySelector<HTMLElement>('[data-id="doux"]')?.hidden).toBe(true));
    expect(document.querySelector<HTMLElement>('[data-id="fort"]')?.hidden).toBe(false);
  });

  it('ajoute la pastille chez toi et propose le filtre quand une ville est enregistrée', async () => {
    const loadHomeData = async () => ({
      varieties,
      cities: [{ name: 'Lyon', country: 'FR' }] as never,
      engine: {} as never,
      profile: { schemaVersion: 1 as const, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: '2026-10-04T00:00:00.000Z' },
    });
    render(<><CatalogueFilters lang="fr" labels={labels} loadData={loadHomeData} /><StaticCards /></>);
    await screen.findByText('3 variétés · 0 hors de tes filtres');
    await waitFor(() => expect(document.querySelector('[data-id="doux"] [data-slot="home"]')?.textContent).toContain('On ne sait pas'));
    fireEvent.click(screen.getByRole('button', { name: 'Plus de filtres' }));
    expect(screen.getByRole('checkbox', { name: 'Pousse chez moi' })).toBeTruthy();
  });
});
