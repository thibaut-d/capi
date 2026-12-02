import { describe, expect, it } from 'vitest';
import type { GlossaryTerm, Organism, Page, Path, Thing, Variety } from '@capi/content';
import { isPublished, orphanPages, pathNeighbours, relatedLinks } from './guide';

// Atteignabilité : une page publiée hors parcours doit apparaître quelque part, une page d'un
// parcours sait d'où elle vient, et un `related` ne devient jamais un lien mort.
const page = (id: string, status: Page['status']) => ({ id, status, title: { fr: id } });
const path = (id: string, pages: string[]) => ({ id, pages, title: { fr: id }, intro: { fr: id }, kind: 'curated' as const });

describe('pages hors parcours', () => {
  const pages = [page('a', 'published'), page('b', 'published'), page('c', 'planned'), page('d', 'draft')];
  const paths = [path('commencer', ['a'])];
  it('ne liste que les pages publiées qu’aucun parcours ne cite', () => {
    expect(orphanPages(pages, paths).map((p) => p.id)).toEqual(['b']);
  });
  it('ne liste rien quand tout est rangé dans un parcours', () => {
    expect(orphanPages([page('a', 'published')], paths)).toEqual([]);
  });
  it('« draft » n’est pas publié', () => {
    expect(isPublished(page('d', 'draft'))).toBe(false);
    expect(isPublished(page('a', 'published'))).toBe(true);
  });
});

describe('précédent / suivant dans un parcours', () => {
  const paths = [path('commencer', ['un', 'deux', 'trois'])] as Path[];
  const all = ['un', 'deux', 'trois'].map((id) => page(id, 'published'));
  it('donne le parcours et les deux voisines', () => {
    expect(pathNeighbours('deux', paths, all)).toMatchObject({ path: { id: 'commencer' }, previous: { id: 'un' }, next: { id: 'trois' } });
  });
  it('n’invente pas de voisine aux extrémités', () => {
    expect(pathNeighbours('un', paths, all)?.previous).toBeUndefined();
    expect(pathNeighbours('trois', paths, all)?.next).toBeUndefined();
  });
  it('rend undefined pour une page hors parcours', () => {
    expect(pathNeighbours('seule', paths, all)).toBeUndefined();
  });
  // Revue de M1 : « Suivant » menait à des pages « Bientôt ». Un lien de navigation doit ouvrir
  // quelque chose à lire — sinon il n'existe pas.
  it('saute les pages qui ne sont pas publiées', () => {
    const mixed = [page('un', 'published'), page('deux', 'planned'), page('trois', 'draft'), page('quatre', 'published')];
    const wide = [path('commencer', ['un', 'deux', 'trois', 'quatre'])] as Path[];
    expect(pathNeighbours('un', wide, mixed)?.next).toEqual({ id: 'quatre' });
    expect(pathNeighbours('quatre', wide, mixed)?.previous).toEqual({ id: 'un' });
    // Aucune voisine publiée : le retour au parcours reste, les deux liens disparaissent.
    const lonely = pathNeighbours('deux', wide, [page('un', 'planned'), page('deux', 'published'), page('trois', 'planned'), page('quatre', 'draft')]);
    expect(lonely?.path.id).toBe('commencer');
    expect(lonely?.previous).toBeUndefined();
    expect(lonely?.next).toBeUndefined();
  });
});

describe('« à lire aussi »', () => {
  const content = {
    pages: [{ id: 'semer', title: { fr: 'Semer', en: 'Sowing' } }] as Pick<Page, 'id' | 'title'>[],
    varieties: [{ id: 'carolina-reaper', name: { fr: 'Carolina Reaper' } }] as Pick<Variety, 'id' | 'name'>[],
    glossary: [{ id: 'scoville', term: { fr: 'Scoville (SHU)' } }] as Pick<GlossaryTerm, 'id' | 'term'>[],
  };
  it('résout une page, une fiche et un terme, chacun vers sa route', () => {
    expect(relatedLinks(['semer', 'carolina-reaper', 'scoville'], content, 'fr')).toEqual([
      { href: '/fr/guide/page/semer/', icon: 'book', label: 'Semer' },
      { href: '/fr/varietes/carolina-reaper/', icon: 'pepper', label: 'Carolina Reaper' },
      { href: '/fr/glossaire/#scoville', icon: 'glossary', label: 'Scoville (SHU)' },
    ]);
  });
  it('suit la langue de la page', () => {
    expect(relatedLinks(['semer'], content, 'en')).toEqual([{ href: '/en/guide/page/semer/', icon: 'book', label: 'Sowing' }]);
  });
  it('résout une chose du pot vers /guide/pot-et-sol/<id>/, publiée seulement', () => {
    const things = [
      { id: 'perlite', title: { fr: 'Perlite', en: 'Perlite' }, status: 'published' },
      { id: 'brouillon', title: { fr: 'Brouillon' }, status: 'draft' },
    ] as Pick<Thing, 'id' | 'title' | 'status'>[];
    expect(relatedLinks(['perlite', 'brouillon'], { ...content, things }, 'fr')).toEqual([
      { href: '/fr/guide/pot-et-sol/perlite/', icon: 'pot', label: 'Perlite' },
    ]);
  });
  it('résout une bête vers /guide/betes/<id>/, publiée seulement', () => {
    const organisms = [
      { id: 'sciaride', title: { fr: 'Sciaride', en: 'Fungus gnat' }, status: 'published' },
      { id: 'brouillon', title: { fr: 'Brouillon' }, status: 'draft' },
    ] as Pick<Organism, 'id' | 'title' | 'status'>[];
    expect(relatedLinks(['sciaride', 'brouillon'], { ...content, organisms }, 'en')).toEqual([
      { href: '/en/guide/betes/sciaride/', icon: 'eye', label: 'Fungus gnat' },
    ]);
  });
  it('ne rend aucun lien pour un id inconnu (le validateur, lui, le refuse)', () => {
    expect(relatedLinks(['fantome'], content, 'fr')).toEqual([]);
  });
});
