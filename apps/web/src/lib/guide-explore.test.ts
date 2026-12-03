import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHAPTER_IDS, FAMILY_IDS, type ChapterId } from '@capi/domain';
import { ui } from '../i18n/ui';
import { chapterHref, chapterTitleKey, exploreFamilies, familyImage, familyTitleKey, HOME_ACTIONS, homeActionHref } from './guide-explore';

const manifest = JSON.parse(readFileSync(resolve(__dirname, '../../../../packages/content/images.json'), 'utf8')) as { path: string; license: string }[];

describe('Explorer', () => {
  it('chaque chapitre et chaque famille a un titre en français et en anglais', () => {
    for (const id of CHAPTER_IDS) {
      expect(ui.fr[chapterTitleKey[id]]).toBeTruthy();
      expect(ui.en[chapterTitleKey[id]]).toBeTruthy();
    }
    for (const id of FAMILY_IDS) {
      expect(ui.fr[familyTitleKey[id]]).toBeTruthy();
      expect(ui.en[familyTitleKey[id]]).toBeTruthy();
    }
  });

  it('un chapitre ouvert mène à sa page, Plant Doctor et les bêtes gardent leur cible, les autres restent fermés', () => {
    const open = new Set<ChapterId>(['semer', 'terreau-coco']);
    expect(chapterHref('semer', 'fr', open)).toBe('/fr/guide/chapitre/semer/');
    expect(chapterHref('terreau-coco', 'en', open)).toBe('/en/guide/chapitre/terreau-coco/');
    expect(chapterHref('betes', 'fr', open)).toBe('/fr/guide/betes/');
    expect(chapterHref('probleme', 'fr', open)).toBe('/fr/guide/mon-plant-a-un-probleme/');
    expect(CHAPTER_IDS.filter((id) => chapterHref(id, 'fr', open))).toEqual(['semer', 'terreau-coco', 'probleme', 'betes']);
    expect(chapterHref('graines', 'fr', new Set())).toBeUndefined();
  });

  it('rend cinq familles, seize chapitres, dans l’ordre du plan', () => {
    const families = exploreFamilies('fr', new Set());
    expect(families.map((f) => f.id)).toEqual([...FAMILY_IDS]);
    expect(families.flatMap((f) => f.chapters)).toHaveLength(16);
  });

  it('les images des familles et des boutons existent au manifeste, générées (aucune photo à créditer)', () => {
    const paths = [...Object.values(familyImage), ...HOME_ACTIONS.map((a) => a.image)];
    for (const path of paths) expect(manifest.find((x) => x.path === path)?.license, path).toBe('generated');
  });
});

describe('boutons de l’accueil', () => {
  it('sont cinq, dans l’ordre du plan, avec un libellé dans les deux langues', () => {
    expect(HOME_ACTIONS.map((a) => a.id)).toEqual(['path', 'problem', 'search', 'explore', 'choose']);
    for (const a of HOME_ACTIONS) {
      expect(ui.fr[a.labelKey]).toBeTruthy();
      expect(ui.en[a.labelKey]).toBeTruthy();
    }
  });

  it('ouvrent les routes du site, avec la barre finale', () => {
    expect(HOME_ACTIONS.map((a) => homeActionHref(a.to, 'fr'))).toEqual([
      '/fr/guide/parcours/',
      '/fr/guide/mon-plant-a-un-probleme/',
      '/fr/recherche/?portee=guide',
      '/fr/guide/explorer/',
      '/fr/guide/page/un-premier-piment-facile/',
    ]);
  });
});
