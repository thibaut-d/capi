// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CARDS_ADDED, loadAllCards, mergeCards, resetAllCards } from './catalogue-cards';

const page = (ids: string[], info = false) => `<div data-catalogue-source>
  <div class="card-grid">${ids.map((id) => `<article class="vcard" data-id="${id}"><a href="/fr/varietes/${id}/">${id}</a></article>`).join('')}</div>
  <div class="show-more-slot" data-catalogue-more></div>
  ${info ? '<section data-search-group data-info-only><div class="card-grid card-grid--compact"><article class="vcard vcard--compact" data-id="pepper-x"></article></div></section>' : ''}
</div>`;

const ids = () => [...document.querySelectorAll<HTMLElement>('[data-catalogue-source] [data-id]')].map((card) => card.dataset.id);

afterEach(() => { document.body.innerHTML = ''; resetAllCards(); });

describe('mergeCards', () => {
  it('ajoute les cartes manquantes après celles de la page, sans doublon, puis la section information seulement', () => {
    document.body.innerHTML = page(['a', 'b']);
    const kept = document.querySelector('[data-id="a"]');
    const source = new DOMParser().parseFromString(page(['a', 'b', 'c', 'd'], true), 'text/html');
    expect(mergeCards(document, source)).toBe(3);
    expect(ids()).toEqual(['a', 'b', 'c', 'd', 'pepper-x']);
    // Les cartes déjà là ne sont pas remplacées : leurs boutons restent branchés.
    expect(document.querySelector('[data-id="a"]')).toBe(kept);
    // La section vient après l'emplacement du bouton « Voir plus ».
    const root = document.querySelector('[data-catalogue-source]')!;
    expect(root.lastElementChild?.hasAttribute('data-info-only')).toBe(true);
  });

  it('ne fait rien deux fois', () => {
    document.body.innerHTML = page(['a']);
    const source = new DOMParser().parseFromString(page(['a', 'b'], true), 'text/html');
    mergeCards(document, source);
    expect(mergeCards(document, source)).toBe(0);
    expect(ids()).toEqual(['a', 'b', 'pepper-x']);
  });
});

describe('loadAllCards', () => {
  it('télécharge une seule fois et prévient les îlots', async () => {
    document.body.innerHTML = page(['a']);
    const fetcher = vi.fn(async () => new Response(page(['a', 'b']), { status: 200 }));
    const heard = vi.fn();
    window.addEventListener(CARDS_ADDED, heard);
    await Promise.all([loadAllCards('fr', fetcher), loadAllCards('fr', fetcher)]);
    window.removeEventListener(CARDS_ADDED, heard);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledWith('/fr/varietes/toutes/');
    expect(heard).toHaveBeenCalledTimes(1);
    expect(ids()).toEqual(['a', 'b']);
  });

  it('permet une nouvelle tentative après un échec', async () => {
    document.body.innerHTML = page(['a']);
    const failing = vi.fn(async () => new Response('', { status: 503 }));
    await expect(loadAllCards('fr', failing)).rejects.toThrow('503');
    const working = vi.fn(async () => new Response(page(['a', 'b']), { status: 200 }));
    await loadAllCards('fr', working);
    expect(ids()).toEqual(['a', 'b']);
  });
});
