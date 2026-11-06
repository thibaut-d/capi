import { describe, expect, it } from 'vitest';
import { applyChromeLang, comesFromTarget, storedChromeLang } from './site-chrome';

describe('applyChromeLang', () => {
  it('bascule libellés, liens et nom du menu, et revient en arrière', () => {
    const root = document.createElement('div');
    root.innerHTML = `<nav data-aria-fr="Navigation" data-aria-en="Navigation EN" aria-label="Navigation">
      <a href="/fr/guide/" data-href-fr="/fr/guide/" data-href-en="/en/guide/"><span data-label-fr="Recherche" data-label-en="Search">Recherche</span></a></nav>`;
    applyChromeLang('en', root);
    expect(root.querySelector('a')!.getAttribute('href')).toBe('/en/guide/');
    expect(root.querySelector('span')!.textContent).toBe('Search');
    expect(root.querySelector('nav')!.getAttribute('aria-label')).toBe('Navigation EN');
    applyChromeLang('fr', root);
    expect(root.querySelector('a')!.getAttribute('href')).toBe('/fr/guide/');
    expect(root.querySelector('span')!.textContent).toBe('Recherche');
  });
});

describe('storedChromeLang', () => {
  it('préfère la langue mémorisée par l’application', () => {
    expect(storedChromeLang('{"state":{"lang":"en"},"version":0}', 'fr-FR')).toBe('en');
    expect(storedChromeLang('{"state":{"lang":"fr"},"version":0}', 'en-GB')).toBe('fr');
  });
  it('retombe sur le navigateur si rien d’utilisable n’est mémorisé', () => {
    expect(storedChromeLang(null, 'en-GB')).toBe('en');
    expect(storedChromeLang(null, 'de-DE')).toBe('fr');
    expect(storedChromeLang('{cassé', 'en-US')).toBe('en');
    expect(storedChromeLang('{"state":{"lang":"de"}}', 'fr-FR')).toBe('fr');
  });
});

describe('comesFromTarget', () => {
  const here = 'https://brindilo.com/fr/varietes/quickfire/';
  it('reconnaît la page visée, avec ses filtres et sans égard à la barre finale', () => {
    expect(comesFromTarget('https://brindilo.com/fr/varietes/?gout=4', '/fr/varietes/', here)).toBe(true);
    expect(comesFromTarget('https://brindilo.com/fr/varietes', '/fr/varietes/', here)).toBe(true);
  });
  it('ne remonte pas l’historique depuis une autre page ou un autre site', () => {
    expect(comesFromTarget('https://brindilo.com/fr/recherche/', '/fr/varietes/', here)).toBe(false);
    expect(comesFromTarget('https://exemple.org/fr/varietes/', '/fr/varietes/', here)).toBe(false);
    expect(comesFromTarget('', '/fr/varietes/', here)).toBe(false);
  });
});
