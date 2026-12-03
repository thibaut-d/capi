// « Explorer » (spec « guide visuel », § 2.2) : de quoi rendre les cinq familles et leurs chapitres.
// La répartition vient du domaine ; ici, les titres (clés de `ui.ts`), les liens des chapitres qui ont
// du contenu et l'image de chaque famille. Fonctions pures, testées.
import { GUIDE_FAMILIES, type ChapterId, type FamilyId, type GrowingMedium } from '@capi/domain';
import type { UiKey } from '../i18n/ui';

export const familyTitleKey: Record<FamilyId, UiKey> = {
  start: 'familyStart', grow: 'familyGrow', care: 'familyCare', harvest: 'familyHarvest', understand: 'familyUnderstand',
};

export const chapterTitleKey: Record<ChapterId, UiKey> = {
  demarrer: 'chapterDemarrer', semer: 'chapterSemer', installer: 'chapterInstaller',
  climat: 'chapterClimat', arroser: 'chapterArroser', nourrir: 'chapterNourrir',
  'terreau-coco': 'chapterTerreauCoco', 'sol-vivant-pleine-terre': 'chapterSolVivantPleineTerre', 'hydro-aquaponie': 'chapterHydroAquaponie',
  conduire: 'chapterConduire', probleme: 'chapterProbleme', betes: 'chapterBetes',
  'recolter-cuisiner': 'chapterRecolterCuisiner', 'comprendre-piment': 'chapterComprendrePiment',
  'vie-invisible': 'chapterVieInvisible', graines: 'chapterGraines',
};

/**
 * Deux chapitres gardent leur cible directe, plus riche qu'une liste de cartes : « Mon plant a un
 * problème » ouvre Plant Doctor (l'écran « Qu'est-ce que tu vois ? »), « Les bêtes du jardin » le
 * catalogue en photos. Leur fichier de chapitre place pourtant leurs pages (validateur) et leur page
 * de chapitre existe, avec ces deux entrées en tête de section.
 */
const DIRECT_TARGETS: Partial<Record<ChapterId, string>> = { betes: 'betes', probleme: 'mon-plant-a-un-probleme' };

/**
 * Le lien d'un chapitre (convention du site : barre finale) : sa cible directe, sinon sa page de
 * chapitre quand elle a au moins un élément publié (`open`, calculé sur le contenu), sinon rien — le
 * chapitre est « en préparation ».
 */
export const chapterHref = (id: ChapterId, lang: string, open: ReadonlySet<ChapterId>): string | undefined => {
  const direct = DIRECT_TARGETS[id];
  if (direct) return `/${lang}/guide/${direct}/`;
  return open.has(id) ? `/${lang}/guide/chapitre/${id}/` : undefined;
};

/** Une image par famille (chemins du manifeste `images.json`, photoréalistes générés). */
export const familyImage: Record<FamilyId, string> = {
  start: 'guide/semer-une-graine-de-piment/le-materiel.webp',
  grow: 'guide/les-premieres-semaines/la-lumiere.webp',
  care: 'guide/la-routine-que-regarder-chaque-jour-chaque-semaine/jet-d-eau.webp',
  harvest: 'guide/recolter/couleur-finale.webp',
  understand: 'guide/le-cycle-complet-du-piment/le-voyage.webp',
};

/** Les cinq boutons de l'accueil du guide, dans l'ordre : clé de libellé, segment sous `/<lang>/` et image. */
export const HOME_ACTIONS = [
  { id: 'path', labelKey: 'guideActionPath', to: 'guide/parcours', image: 'guide/le-cycle-complet-du-piment/le-voyage.webp' },
  // Plant Doctor : l'écran d'entrée « Qu'est-ce que tu vois ? » (`doctor/entry.json`).
  { id: 'problem', labelKey: 'guideActionProblem', to: 'guide/mon-plant-a-un-probleme', image: 'guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp' },
  { id: 'search', labelKey: 'guideActionSearch', to: 'recherche?portee=guide', image: 'guide/un-premier-piment-facile/le-catalogue.webp' },
  { id: 'explore', labelKey: 'guideActionExplore', to: 'guide/explorer', image: 'guide/quand-planter/ou-dedans.webp' },
  { id: 'choose', labelKey: 'guideActionChoose', to: 'guide/page/un-premier-piment-facile', image: 'guide/un-premier-piment-facile/un-piment-qui-pardonne.webp' },
] as const satisfies readonly { id: string; labelKey: UiKey; to: string; image: string }[];

/** L'adresse d'un bouton : `/<lang>/…/` avec la barre finale du site, avant l'éventuelle requête. */
export const homeActionHref = (to: string, lang: string): string => {
  const [route = '', query] = to.split('?');
  return `/${lang}/${route}/${query ? `?${query}` : ''}`;
};

export type ExploreFamily = { id: FamilyId; titleKey: UiKey; image: string; chapters: { id: ChapterId; titleKey: UiKey; href?: string }[] };

/** Les familles prêtes à rendre, dans l'ordre du plan. */
export function exploreFamilies(lang: string, open: ReadonlySet<ChapterId>): ExploreFamily[] {
  return GUIDE_FAMILIES.map((family) => ({
    id: family.id,
    titleKey: familyTitleKey[family.id],
    image: familyImage[family.id],
    chapters: family.chapters.map((id) => {
      const href = chapterHref(id, lang, open);
      return { id, titleKey: chapterTitleKey[id], ...(href ? { href } : {}) };
    }),
  }));
}

/** La ligne de suggestion de l'accueil du guide, par milieu de culture (le texte nomme le milieu). */
export const mediumSuggestionKey: Record<GrowingMedium, UiKey> = {
  pottingMix: 'guideSuggestionPottingMix', coco: 'guideSuggestionCoco', livingSoil: 'guideSuggestionLivingSoil',
  hydro: 'guideSuggestionHydro', ground: 'guideSuggestionGround',
};
