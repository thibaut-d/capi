import { beforeEach, describe, expect, it } from 'vitest';
import { setupStaticShowMore, shownFromQuery, withShown } from './show-more';

describe('shownFromQuery', () => {
  it('part d’un lot et arrondit au lot supérieur', () => {
    expect(shownFromQuery('')).toBe(24);
    expect(shownFromQuery('?voir=48')).toBe(48);
    expect(shownFromQuery('?voir=30')).toBe(48);
    expect(shownFromQuery('?voir=abc')).toBe(24);
    expect(shownFromQuery('?voir=-5')).toBe(24);
  });
});

describe('withShown', () => {
  it('n’écrit rien pour le premier lot et garde les autres paramètres', () => {
    expect(withShown(new URLSearchParams('gout=4-5&voir=48'), 24).toString()).toBe('gout=4-5');
    expect(withShown(new URLSearchParams('gout=4-5'), 72).toString()).toBe('gout=4-5&voir=72');
  });
});

describe('setupStaticShowMore', () => {
  beforeEach(() => window.history.replaceState({}, '', '/fr/varietes/classements/meilleurs-gouts/'));
  const build = (count: number) => {
    const list = document.createElement('ol');
    for (let i = 0; i < count; i += 1) {
      const item = document.createElement('li');
      item.innerHTML = `<a href="#v${i}">Variété ${i}</a>`;
      list.append(item);
    }
    const button = document.createElement('button');
    document.body.replaceChildren(list, button);
    return { list, button };
  };

  it('montre un lot, puis le suivant, et garde la longueur dans l’adresse', () => {
    const { list, button } = build(5);
    setupStaticShowMore(list, button, 'Voir {{n}} de plus ({{left}} restantes)', 2);
    const visible = () => [...list.children].filter((item) => !(item as HTMLElement).hidden).length;
    expect(visible()).toBe(2);
    expect(button.textContent).toBe('Voir 2 de plus (3 restantes)');
    button.click();
    expect(visible()).toBe(4);
    expect(window.location.search).toBe('?voir=4');
    expect(document.activeElement?.getAttribute('href')).toBe('#v2');
    button.click();
    expect(visible()).toBe(5);
    expect(button.hidden).toBe(true);
  });

  it('reprend la longueur gardée dans l’adresse', () => {
    window.history.replaceState({}, '', '?voir=4');
    const { list, button } = build(5);
    setupStaticShowMore(list, button, '{{n}}', 2);
    expect([...list.children].filter((item) => !(item as HTMLElement).hidden)).toHaveLength(4);
  });
});
