import { describe, expect, it } from 'vitest';
import { guideSuggestion } from '../src/guide/suggest';
import type { Setup } from '../src/setup/schema';

const setup = (location?: string, container?: string): Setup => ({
  schemaVersion: 1,
  ...(location ? { location: { kind: location } } : {}),
  ...(container ? { container: { kind: container } } : {}),
});

describe('guideSuggestion', () => {
  it('ne suggère rien sans setup', () => {
    expect(guideSuggestion([], 'fr')).toBeNull();
  });

  it('ne suggère rien sans contenant', () => {
    expect(guideSuggestion([setup('indoor')], 'fr')).toBeNull();
  });

  it('ne suggère rien sans lieu', () => {
    expect(guideSuggestion([setup(undefined, 'pot')], 'fr')).toBeNull();
  });

  it('suggère le parcours des moucherons pour un pot à l’intérieur, dans la langue demandée', () => {
    expect(guideSuggestion([setup('indoor', 'pot')], 'fr')).toEqual({ kind: 'gnats', href: '/fr/guide/des-moucherons-au-dessus-du-terreau/' });
    expect(guideSuggestion([setup('window', 'fabricPot')], 'en')).toEqual({ kind: 'gnats', href: '/en/guide/des-moucherons-au-dessus-du-terreau/' });
  });

  it('accepte chaque lieu intérieur et chaque contenant de pot', () => {
    for (const location of ['indoor', 'livingRoom', 'kitchen', 'garage', 'window']) {
      expect(guideSuggestion([setup(location, 'pot')], 'fr')).not.toBeNull();
    }
    for (const container of ['pot', 'fabricPot', 'airPot', 'selfWatering', 'planter', 'bonsaiPot']) {
      expect(guideSuggestion([setup('indoor', container)], 'fr')).not.toBeNull();
    }
  });

  it('ne suggère rien dehors ni en pleine terre', () => {
    expect(guideSuggestion([setup('balcony', 'pot')], 'fr')).toBeNull();
    expect(guideSuggestion([setup('indoor', 'ground')], 'fr')).toBeNull();
    expect(guideSuggestion([setup('indoor', 'raisedBed')], 'fr')).toBeNull();
  });

  it('ne déclenche rien sur une valeur inconnue', () => {
    expect(guideSuggestion([setup('yourte', 'pot')], 'fr')).toBeNull();
    expect(guideSuggestion([setup('indoor', 'amphore')], 'fr')).toBeNull();
  });

  it('suffit d’un setup parmi plusieurs', () => {
    expect(guideSuggestion([setup('garden', 'ground'), setup('kitchen', 'planter')], 'fr')).not.toBeNull();
  });

  describe('avec un milieu de culture', () => {
    const withMedia = (media: string[], location?: string, container?: string): Setup => ({ ...setup(location, container), growingMedia: media });

    it('mène au catalogue pour le milieu, avant le parcours des moucherons', () => {
      expect(guideSuggestion([withMedia(['coco'], 'indoor', 'pot')], 'fr')).toEqual({ kind: 'medium', medium: 'coco', href: '/fr/guide/pot-et-sol/' });
      expect(guideSuggestion([withMedia(['hydro'])], 'en')).toEqual({ kind: 'medium', medium: 'hydro', href: '/en/guide/pot-et-sol/' });
    });

    it('prend le premier milieu dans l’ordre fixe quand il y en a plusieurs, tous setups confondus', () => {
      expect(guideSuggestion([withMedia(['coco', 'pottingMix'])], 'fr')).toMatchObject({ medium: 'pottingMix' });
      expect(guideSuggestion([withMedia(['ground']), withMedia(['livingSoil'])], 'fr')).toMatchObject({ medium: 'livingSoil' });
    });

    it('saute un milieu sans fiche dans le catalogue', () => {
      expect(guideSuggestion([withMedia(['hydro', 'coco'])], 'fr', ['coco'])).toMatchObject({ medium: 'coco' });
      expect(guideSuggestion([withMedia(['hydro'], 'indoor', 'pot')], 'fr', ['coco'])).toMatchObject({ kind: 'gnats' });
      expect(guideSuggestion([withMedia(['hydro'])], 'fr', [])).toBeNull();
    });

    it('revient à la règle des moucherons sans milieu, liste vide ou valeur inconnue', () => {
      expect(guideSuggestion([withMedia([], 'indoor', 'pot')], 'fr')).toMatchObject({ kind: 'gnats' });
      expect(guideSuggestion([withMedia(['aquaponie'], 'indoor', 'pot')], 'fr')).toMatchObject({ kind: 'gnats' });
      expect(guideSuggestion([withMedia([])], 'fr')).toBeNull();
    });
  });
});
