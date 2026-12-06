import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { doctorEntrySchema } from '@capi/content/schemas';
import { chapterHref, HOME_ACTIONS, homeActionHref } from './guide-explore';
import { doctorGroups, doctorTargetHref } from './doctor';

const entry = doctorEntrySchema.parse(JSON.parse(readFileSync(resolve(__dirname, '../../../../packages/content/doctor/entry.json'), 'utf8')));
const paths = new Set(['des-moucherons-au-dessus-du-terreau']);

describe('Plant Doctor : écran d’entrée', () => {
  it('rend cinq groupes dans l’ordre voulu', () => {
    expect(doctorGroups(entry, 'fr', paths).map((g) => g.title)).toEqual(['Feuilles', 'Tiges', 'Fleurs et fruits', 'Racines et terreau', 'Petites bêtes']);
  });

  it('chaque groupe a de trois à sept symptômes', () => {
    for (const g of doctorGroups(entry, 'fr', paths)) expect(g.symptoms.length, g.id).toBeGreaterThanOrEqual(3);
    for (const g of doctorGroups(entry, 'fr', paths)) expect(g.symptoms.length, g.id).toBeLessThanOrEqual(7);
  });

  it('vingt-sept symptômes sont des liens : vingt-six pages de Plant Doctor et le parcours des moucherons', () => {
    const linked = doctorGroups(entry, 'fr', paths).flatMap((g) => g.symptoms)
      .filter((s) => s.href).map(({ id, label, href }) => ({ id, label, href }));
    expect(linked).toEqual([
      { id: 'feuilles-jaunes', label: 'Feuilles jaunes', href: '/fr/guide/page/feuilles-jaunes/' },
      { id: 'taches-sur-les-feuilles', label: 'Taches sur les feuilles', href: '/fr/guide/page/taches-sur-les-feuilles/' },
      { id: 'feuilles-tordues', label: 'Feuilles tordues', href: '/fr/guide/page/feuilles-tordues/' },
      { id: 'cloques-sous-les-feuilles', label: 'Cloques sous les feuilles', href: '/fr/guide/page/cloques-sous-les-feuilles/' },
      { id: 'feuilles-molles', label: 'Feuilles molles qui tombent', href: '/fr/guide/page/feuilles-molles-qui-tombent/' },
      { id: 'trous-dans-les-feuilles', label: 'Trous dans les feuilles', href: '/fr/guide/page/trous-dans-les-feuilles/' },
      { id: 'bords-bruns', label: 'Bords des feuilles bruns', href: '/fr/guide/page/bords-des-feuilles-bruns/' },
      { id: 'tige-noire-ou-molle', label: 'Tige noire ou molle', href: '/fr/guide/page/tige-noire-ou-molle/' },
      { id: 'plant-qui-ne-grandit-plus', label: 'Plant qui ne grandit plus', href: '/fr/guide/page/plant-qui-ne-grandit-plus/' },
      { id: 'choc-apres-rempotage', label: 'Choc après un rempotage', href: '/fr/guide/page/choc-apres-rempotage/' },
      { id: 'tige-violette', label: 'Tige violette', href: '/fr/guide/page/tige-violette/' },
      { id: 'fleurs-qui-tombent', label: 'Fleurs qui tombent', href: '/fr/guide/page/fleurs-qui-tombent/' },
      { id: 'pas-de-fruits', label: 'Des fleurs, mais pas de fruits', href: '/fr/guide/page/des-fleurs-mais-pas-de-fruits/' },
      { id: 'fruit-noir-au-bout', label: 'Fruit noir au bout', href: '/fr/guide/page/fruit-noir-au-bout/' },
      { id: 'coup-de-soleil-fruits', label: 'Coup de soleil sur les fruits', href: '/fr/guide/page/coup-de-soleil-sur-les-fruits/' },
      { id: 'fruits-fendus', label: 'Fruits fendus', href: '/fr/guide/page/fruits-fendus/' },
      { id: 'fruits-deformes', label: 'Fruits déformés', href: '/fr/guide/page/fruits-deformes/' },
      { id: 'fruits-qui-ne-murissent-pas', label: 'Fruits qui ne mûrissent pas', href: '/fr/guide/page/fruits-qui-ne-murissent-pas/' },
      { id: 'terreau-mouille', label: 'Terreau qui reste mouillé', href: '/fr/guide/page/terreau-qui-reste-mouille/' },
      { id: 'croute-sur-le-terreau', label: 'Croûte dure ou blanche sur le terreau', href: '/fr/guide/page/croute-dure-ou-blanche-sur-le-terreau/' },
      { id: 'vert-sur-le-terreau', label: 'Du vert sur le terreau', href: '/fr/guide/page/du-vert-sur-le-terreau/' },
      { id: 'champignons-dans-le-terreau', label: 'Petits champignons dans le terreau', href: '/fr/guide/page/petits-champignons-dans-le-terreau/' },
      { id: 'racines-brunes', label: 'Racines brunes', href: '/fr/guide/page/racines-brunes/' },
      { id: 'mouches-au-dessus-du-terreau', label: 'Petites mouches au-dessus du terreau', href: '/fr/guide/des-moucherons-au-dessus-du-terreau/' },
      { id: 'betes-sous-les-feuilles', label: 'Petites bêtes sous les feuilles', href: '/fr/guide/page/petites-betes-sous-les-feuilles/' },
      { id: 'feuilles-collantes', label: 'Feuilles collantes', href: '/fr/guide/page/feuilles-collantes/' },
      { id: 'fruit-pique', label: 'Fruit percé ou piqué', href: '/fr/guide/page/fruit-perce-ou-pique/' },
    ]);
  });

  it('une cible est un parcours ou une page, avec la barre finale', () => {
    expect(doctorTargetHref('des-moucherons-au-dessus-du-terreau', 'en', paths)).toBe('/en/guide/des-moucherons-au-dessus-du-terreau/');
    expect(doctorTargetHref('une-page', 'fr', paths)).toBe('/fr/guide/page/une-page/');
  });

  it('l’accueil et le chapitre « Mon plant a un problème » ouvrent cet écran', () => {
    const problem = HOME_ACTIONS.find((a) => a.id === 'problem');
    expect(homeActionHref(problem?.to ?? '', 'fr')).toBe('/fr/guide/mon-plant-a-un-probleme/');
    expect(chapterHref('probleme', 'fr', new Set())).toBe('/fr/guide/mon-plant-a-un-probleme/');
    expect(chapterHref('probleme', 'en', new Set())).toBe('/en/guide/mon-plant-a-un-probleme/');
  });
});
