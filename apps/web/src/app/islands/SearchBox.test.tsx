import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { VarietyIndexEntry } from '@capi/content';
import { SearchBox, type SearchBoxLabels } from './SearchBox';

const labels: SearchBoxLabels = {
  placeholder: 'Chercher une variété ou une page',
  scopeAll: 'Tout',
  scopeVarieties: 'Variétés',
  scopeGuide: 'Guide',
  notInCatalogue: 'Pas encore dans le catalogue',
  closestIntro: 'Peut-être :',
  infoOnly: 'Connue, introuvable dans le commerce',
  noGuideResults: 'Aucune page trouvée',
  seeAllVarieties: 'Voir tout ›',
  seeAllGuide: 'Voir tout ›',
  seeInGuide: 'Voir aussi dans le guide ›',
  familyLink: 'Famille : {name} ›',
  seeInVarieties: 'Voir aussi les variétés ›',
  loading: 'Chargement…',
};

const index: VarietyIndexEntry[] = [
  { id: 'carolina-reaper', crop: 'chili', kind: 'variety', name: { fr: 'Carolina Reaper' }, access: 'free', needs: {}, aliases: ['HP22B'], scores: { taste: 3 } },
  { id: 'bishops-crown', crop: 'chili', kind: 'variety', name: { fr: "Bishop's Crown" }, access: 'free', needs: {}, scores: { taste: 4 } },
  { id: 'aji-charapita', crop: 'chili', kind: 'variety', name: { fr: 'Ají Charapita' }, access: 'free', needs: {}, scores: { taste: 5 } },
  { id: 'rawit', crop: 'chili', kind: 'variety', name: { fr: 'Rawit' }, access: 'free', needs: {}, scores: { taste: 3 } },
  { id: 'pepper-x', crop: 'chili', kind: 'infoOnly', name: { fr: 'Pepper X' }, access: 'free', needs: {}, scores: {} },
  { id: 'rocoto', crop: '', kind: 'family', name: { fr: 'Rocoto' }, access: 'family', needs: {}, scores: {}, members: ['rocoto-turbo-pube'] },
];

const fetchIndex = async () => index;
const loadPagefind = async () => ({ search: async () => ({ results: [] }) });

describe('SearchBox', () => {
  it('« carolina reeper » affiche Carolina Reaper', async () => {
    render(<SearchBox lang="fr" labels={labels} scope="varieties" inline={false} fetchIndex={fetchIndex} loadPagefind={loadPagefind} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'carolina reeper' } });
    await waitFor(() => expect(screen.getByText('Carolina Reaper')).toBeTruthy());
  });

  it('« zzzz » affiche « Pas encore dans le catalogue » et des noms proches', async () => {
    render(<SearchBox lang="fr" labels={labels} scope="varieties" inline={false} fetchIndex={fetchIndex} loadPagefind={loadPagefind} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzzz' } });
    await waitFor(() => expect(screen.getByText(labels.notInCatalogue)).toBeTruthy());
    expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(1);
  });

  it('la portée « Guide » masque les résultats de variétés', async () => {
    render(<SearchBox lang="fr" labels={labels} scope="guide" inline={false} fetchIndex={fetchIndex} loadPagefind={loadPagefind} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'carolina' } });
    await waitFor(() => expect(screen.queryByText(labels.loading)).toBeNull());
    expect(screen.queryByText('Carolina Reaper')).toBeNull();
  });

  it('propose la famille dans le catalogue puis retire le lien pour une variété précise', async () => {
    render(<SearchBox lang="fr" labels={labels} scope="varieties" inline fetchIndex={fetchIndex} />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: '  ROCOTO ' } });
    expect(await screen.findByRole('link', { name: /Famille : Rocoto/ })).toHaveAttribute('href', '/fr/varietes/familles/rocoto/');
    fireEvent.change(input, { target: { value: 'rocoto turbo pube' } });
    expect(screen.queryByRole('link', { name: /Famille/ })).toBeNull();
  });

  it('un nom de famille ouvre la page de famille', async () => {
    render(<SearchBox lang="fr" labels={labels} scope="varieties" inline={false} fetchIndex={fetchIndex} loadPagefind={loadPagefind} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'rocoto' } });
    const link = await screen.findByRole('link', { name: 'Rocoto' });
    expect(link).toHaveAttribute('href', '/fr/varietes/familles/rocoto/');
  });
});
