import 'fake-indexeddb/auto';
import { render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../db';
import { repo } from '../repos';
import { ExplorerForYou } from './ExplorerForYou';

const now = () => new Date().toISOString();
const setup = (growingMedia: string[], archived = false) => ({ id: crypto.randomUUID(), name: 'Mon coin', blocks: { schemaVersion: 1 as const, growingMedia }, archived, createdAt: now(), updatedAt: now() });

// La page Astro : une famille « Faire pousser » avec trois chapitres, repérés par `data-chapter` et `data-rank`.
const mountPage = () => {
  document.body.innerHTML = `<ul data-chapter-list>
    <li data-chapter="climat" data-rank="0"><a href="#">Climat</a></li>
    <li data-chapter="terreau-coco" data-rank="1"><a href="#">Terreau et coco</a></li>
    <li data-chapter="hydro-aquaponie" data-rank="2"><span>Hydro</span></li>
  </ul>`;
};
const order = () => [...document.querySelectorAll('[data-chapter]')].map((item) => (item as HTMLElement).dataset['chapter']);

describe('ExplorerForYou', () => {
  beforeEach(async () => { await db.setups.clear(); mountPage(); });

  it('remonte le chapitre du milieu et pose la marque', async () => {
    await repo.put(setup(['coco']));
    render(<ExplorerForYou label="pour toi" />);
    await waitFor(() => expect(order()).toEqual(['terreau-coco', 'climat', 'hydro-aquaponie']));
    const marks = document.querySelectorAll('.chapter__foryou');
    expect(marks).toHaveLength(1);
    expect(marks[0]?.parentElement?.dataset['chapter']).toBe('terreau-coco');
    expect(marks[0]).toHaveTextContent('pour toi');
  });

  it('ne change rien sans milieu, ni pour un setup archivé', async () => {
    await repo.put(setup(['hydro'], true));
    await repo.put(setup([]));
    render(<ExplorerForYou label="pour toi" />);
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(order()).toEqual(['climat', 'terreau-coco', 'hydro-aquaponie']);
    expect(document.querySelectorAll('.chapter__foryou')).toHaveLength(0);
  });
});
