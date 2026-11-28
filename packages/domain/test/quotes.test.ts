import { describe, expect, it } from 'vitest';
import { splitQuotes, withoutQuotes } from '../src/text/quotes';

describe('splitQuotes', () => {
  it('retire la parenthèse de citation et garde son auteur', () => {
    expect(splitQuotes("Bordeaux (Bjarne's : « modnes til en flot bordeaux farve »)")).toEqual({
      text: 'Bordeaux',
      quotes: [{ who: "Bjarne's", text: 'modnes til en flot bordeaux farve' }],
    });
  });

  it('rend chaque citation d’une parenthèse, auteurs multiples compris', () => {
    const r = splitQuotes('Fort, mais moins que le 7 Pot Jonah (Bjarne\'s : « stærk men ikke så stærk », « Styrke 10++ » ; Gorol : « velmi pálivá »), et parfumé');
    expect(r.text).toBe('Fort, mais moins que le 7 Pot Jonah, et parfumé');
    expect(r.quotes).toEqual([
      { who: "Bjarne's", text: 'stærk men ikke så stærk' },
      { who: "Bjarne's", text: 'Styrke 10++' },
      { who: 'Gorol', text: 'velmi pálivá' },
    ]);
  });

  it('accepte les guillemets droits et anglais, sans auteur', () => {
    expect(splitQuotes('Variante de la famille, selon Bjarne\'s ("Endnu en ny variant")')).toEqual({
      text: "Variante de la famille, selon Bjarne's",
      quotes: [{ text: 'Endnu en ny variant' }],
    });
  });

  it('ne touche ni une parenthèse sans citation ni une citation prise dans la phrase', () => {
    const plain = 'Rendement « velice pěkný » au texte (Gorol)';
    expect(splitQuotes(plain)).toEqual({ text: plain, quotes: [] });
  });

  it('un long contexte avant les deux-points n’est pas un auteur', () => {
    const r = splitQuotes('Très productif (plus de cent vingt fruits sur un seul plant : « well over 120 fresh pods »)');
    expect(r).toEqual({ text: 'Très productif', quotes: [{ text: 'well over 120 fresh pods' }] });
  });

  it('withoutQuotes rend le texte seul', () => {
    expect(withoutQuotes('Peau lisse (Bjarne\'s : « Huden er mere glat »).')).toBe('Peau lisse.');
  });
});

describe('splitQuotes, typographie française', () => {
  it('garde l’espace avant le point-virgule après une parenthèse retirée', () => {
    expect(withoutQuotes('Chaleur moyenne (Chilibaron) ; douce (Svenskafrön : « mild hetta »)')).toBe('Chaleur moyenne (Chilibaron) ; douce');
    expect(withoutQuotes('Hybride (Gorol : « hybridní ») ; non fixé')).toBe('Hybride ; non fixé');
  });
});

describe('splitQuotes, parenthèses dans une citation', () => {
  it('retire le groupe entier quand la citation contient elle-même des parenthèses', () => {
    expect(splitQuotes("Du vert au rouge selon la variante (Bjarne's : « grøn til rød (afhængigt af varianten) »)")).toEqual({
      text: 'Du vert au rouge selon la variante',
      quotes: [{ who: "Bjarne's", text: 'grøn til rød (afhængigt af varianten)' }],
    });
  });
  it('garde une parenthèse française qui précède la citation', () => {
    expect(withoutQuotes('Détaché du cultivar Magma (Pimenta Tiger) (Gorol : « Kultivar Magma (Pimenta Tiger) »)')).toBe('Détaché du cultivar Magma (Pimenta Tiger)');
  });
});
