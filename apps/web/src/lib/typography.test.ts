import { describe, expect, it } from 'vitest';
import { frenchSpacing } from './typography';

describe('ponctuation française', () => {
  it('remplace l’espace avant ? ! : ; par une espace fine insécable en français', () => {
    expect(frenchSpacing('Tête noire ? Continue', 'fr')).toBe('Tête noire ? Continue');
    expect(frenchSpacing('Attention ! Lis : ça ; là', 'fr')).toBe('Attention ! Lis : ça ; là');
  });
  it('laisse l’anglais et un texte sans espace avant la ponctuation tels quels', () => {
    expect(frenchSpacing('Black head ? Go on', 'en')).toBe('Black head ? Go on');
    expect(frenchSpacing('Voir l’adresse https://exemple.org', 'fr')).toBe('Voir l’adresse https://exemple.org');
  });
});
