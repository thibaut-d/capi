import { describe, expect, it } from 'vitest';
import { loadContent } from '@capi/content/node';
import { validateContent } from '../src/validate';

const ok = { imageExists: () => true };
describe('validateContent', () => {
  it('accepte le contenu de la tranche', () => {
    expect(validateContent(loadContent(), ok).errors).toEqual([]);
  });
  it('signale une page de parcours inexistante', () => {
    const c = loadContent();
    const broken = { ...c, paths: [{ ...c.paths[0]!, pages: ['page-qui-n-existe-pas'] }] };
    expect(validateContent(broken, ok).errors.join('\n')).toMatch(/commencer.*page-qui-n-existe-pas/);
  });
  it('signale une image sans entrée de manifeste ou sans fichier', () => {
    const c = loadContent();
    const noManifest = { ...c, images: [] };
    expect(validateContent(noManifest, ok).errors.join('\n')).toMatch(/carolina-reaper\/hero\.webp.*manifeste/);
    expect(validateContent(c, { imageExists: () => false }).errors.join('\n')).toMatch(/fichier/);
  });
  it('signale deux entrées de manifeste pour le même chemin', () => {
    const c = loadContent();
    const doubled = { ...c, images: [...c.images, { ...c.images[0]! }] };
    expect(validateContent(doubled, ok).errors.join('\n')).toMatch(new RegExp(`${c.images[0]!.path}.*double`));
  });
  it('signale un related vers une fiche absente en avertissement, pas en erreur', () => {
    const c = loadContent();
    const r = validateContent(c, ok);
    expect(r.warnings.some((w) => w.includes('related'))).toBe(true);   // 7-pot-primo n'a pas de fiche dans la tranche
    expect(r.errors).toEqual([]);
  });
});
