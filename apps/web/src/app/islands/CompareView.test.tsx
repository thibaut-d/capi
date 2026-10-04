import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { CompareData } from '../compare/types';
import { CompareView } from './CompareView';

const entry = (id: string, taste: number): CompareData => ({
  id, crop: 'chili', kind: 'variety', name: { fr: id.toUpperCase() }, access: 'sold',
  scores: { taste }, scoreMeta: { taste: { grade: 'B', estimated: false } }, needs: {}, sources: [],
});

describe('CompareView', () => {
  it('ignore un id inconnu et place le badge sur la bonne carte', async () => {
    render(<CompareView lang="fr" ids={['a', 'zzz', 'b']} entries={[entry('a', 5), entry('b', 4)]} />);

    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(2));
    expect(screen.queryByText('ZZZ')).not.toBeInTheDocument();
    expect(screen.getByRole('article', { name: 'A' })).toHaveTextContent('La plus goûteuse');
    expect(screen.getByRole('article', { name: 'B' })).not.toHaveTextContent('La plus goûteuse');
  });
});
