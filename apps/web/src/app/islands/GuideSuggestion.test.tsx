import 'fake-indexeddb/auto';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../db';
import { repo } from '../repos';
import { GuideSuggestion } from './GuideSuggestion';

const now = () => new Date().toISOString();
const setup = (blocks: object, archived = false) => ({ id: crypto.randomUUID(), name: 'Mon coin', blocks: { schemaVersion: 1 as const, ...blocks }, archived, createdAt: now(), updatedAt: now() });

describe('GuideSuggestion', () => {
  beforeEach(async () => { await db.setups.clear(); });

  it('ne rend rien sans setup', async () => {
    const { container } = render(<GuideSuggestion lang="fr" label="Des moucherons ?" />);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(container).toBeEmptyDOMElement();
  });

  it('propose le parcours des moucherons pour un pot à l’intérieur', async () => {
    await repo.put(setup({ location: { kind: 'indoor' }, container: { kind: 'pot', volumeL: 10 } }));
    render(<GuideSuggestion lang="fr" label="Des moucherons ?" />);
    expect(await screen.findByRole('link', { name: 'Des moucherons ?' })).toHaveAttribute('href', '/fr/guide/des-moucherons-au-dessus-du-terreau/');
  });

  it('ignore un setup archivé', async () => {
    await repo.put(setup({ location: { kind: 'indoor' }, container: { kind: 'pot' } }, true));
    const { container } = render(<GuideSuggestion lang="fr" label="Des moucherons ?" />);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(container).toBeEmptyDOMElement();
  });
});
