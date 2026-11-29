// La carte de variété (niveau 1) : docs/content/variety-card-structure.md § 1 (« la carte est une
// projection de la fiche, jamais un second fichier »), docs/content/variety-data-design.md § 3
// (champs projetés, ce que la carte ne montre pas). Fonction **pure**, sans plateforme et sans
// i18n d'interface : elle choisit les champs et résout la langue du contenu, rien d'autre.
//
// Ce que la carte ne porte pas, et ne doit jamais porter (§ 3) : SHU, pot, lumière, origine,
// obtenteur (hors « Spécialité de … »), sources. Tout cela est à un tap, sur la fiche longue.
//
// `packages/domain` n'importe pas `@capi/content` (AGENTS.md § 6, règle 1 — et `packages/content`
// dépend déjà du domaine) : l'entrée est décrite **structurellement** ci-dessous, comme
// `VarietyHeightTraits` pour le moteur de hauteur. Le type est générique sur l'entrée, si bien que
// les unions fermées du schéma (`kind`, `market.tier`, `unavailable.reason`) ressortent intactes
// chez l'appelant — aucune énumération n'est recopiée ici.

import { withoutQuotes } from '../text/quotes';

/** Un texte localisé du contenu, vu du domaine : le français obligatoire, les autres optionnels. */
export type CardText = {
  fr: string;
  en?: string | undefined;
  de?: string | undefined;
  es?: string | undefined;
  it?: string | undefined;
};

/** Une note d'axe, réduite à ce que la carte montre : la valeur et le mot-clé. */
type CardScoreInput = { score: number; label: CardText };

/** Ce que la projection lit d'une fiche. Tout est optionnel sauf ce qu'une fiche porte toujours. */
export type VarietyCardInput = {
  id: string;
  kind: string;
  name: CardText;
  // Les emplacements de photo sont facultatifs (décision du 2026-09-22) : une fiche se publie sans
  // photo héros, et la carte se dessine alors sans vignette.
  images?: { hero?: string | null | undefined } | undefined;
  // Facultatifs (décision du propriétaire du 2026-11-22) : absents ou vides, la carte n'en porte pas.
  highlights?: readonly { icon: string; text: CardText; value?: string | undefined }[] | undefined;
  scores?: { taste?: CardScoreInput | undefined; heat?: CardScoreInput | undefined } | undefined;
  taste?: { aromas?: { tags: readonly string[] } | undefined } | undefined;
  // `estimated` : la valeur est un raisonnement, pas une mesure (décision du propriétaire,
  // 2026-09-23). La carte n'a pas la place d'en dire la raison — elle porte donc le « ~ », qui
  // tient en un caractère. Sans marqueur possible, on n'afficherait pas la valeur du tout.
  plant?: {
    heightCm?: { range: readonly [number, number]; estimated?: boolean | undefined } | undefined;
    habit?: { text: CardText } | undefined;
  } | undefined;
  traits?: { maturationDays?: { range: readonly [number, number]; from: string; estimated?: boolean | undefined } | undefined } | undefined;
  market?: { tier: string; stability: string; breeder?: { name: string } | undefined } | undefined;
  unavailable?: { reason: string } | undefined;
  // Bloc propre au piment : la carte n'en prend que l'espèce (§ 3).
  chili?: { species: string } | undefined;
};

/** Une note telle que la carte l'affiche : la valeur, le mot-clé, l'ancre de comparaison. */
export type CardScore = { score: number; label: string; anchor?: string };

export type VarietyCard<V extends VarietyCardInput = VarietyCardInput> = {
  id: string;
  kind: V['kind'];
  name: string;
  species?: string;
  /** Chemin de la photo héros dans le manifeste d'images ; l'écran en fait une URL. */
  heroImage?: string;
  taste?: CardScore;
  heat?: CardScore;
  /** Trois au plus (§ 3) : au-delà, la ligne d'arômes ne se lit plus d'un coup d'œil. */
  aromaTags: string[];
  heightCm?: readonly [number, number];
  /** Vrai quand la hauteur est estimée : l'écran affiche « ~ 60 – 100 cm ». */
  heightEstimated?: boolean;
  habit?: string;
  maturationDays?: {
    range: readonly [number, number];
    from: NonNullable<NonNullable<V['traits']>['maturationDays']>['from'];
    estimated?: boolean;
  };
  /** 1 à 2 particularités, dans l'ordre de la fiche. */
  highlights: { icon: string; text: string; value?: string }[];
  tier?: NonNullable<V['market']>['tier'];
  /** Pour « Spécialité de … » (§ 3) : jamais l'obtenteur d'une variété courante. */
  breederName?: string;
  /** Un hybride porte un « F1 » après son nom sur les deux densités (décision du 2026-09-19). */
  f1: boolean;
  unavailableReason?: NonNullable<V['unavailable']>['reason'];
};

export type VarietyCardOptions = {
  /** Langue du contenu ; repli sur le français, comme `pick` (schemas/common.ts). */
  lang?: string;
  /**
   * Ancres de comparaison de la force par palier (« 5 » → « 50 × un jalapeño ») : elles vivent dans
   * la culture (`crops/<crop>.json`), jamais dans une fiche (§ 4.1). L'appelant les passe.
   */
  heatAnchors?: Readonly<Record<string, string>>;
};

const MAX_AROMAS = 3;

const pickText = (text: CardText, lang: string | undefined): string =>
  (lang === undefined ? undefined : (text as Record<string, string | undefined>)[lang]) ?? text.fr;

const toScore = (
  s: CardScoreInput | undefined, lang: string | undefined, anchor: string | undefined,
): CardScore | undefined => {
  if (!s) return undefined;
  return { score: s.score, label: pickText(s.label, lang), ...(anchor === undefined ? {} : { anchor }) };
};

/**
 * La projection d'une fiche en carte. Une fiche « information seulement » (`kind: infoOnly`) n'a ni
 * notes, ni plante, ni traits : sa carte n'en invente aucun et porte la raison de l'absence.
 */
export function toVarietyCard<V extends VarietyCardInput>(v: V, opts: VarietyCardOptions = {}): VarietyCard<V> {
  const { lang, heatAnchors } = opts;
  const heat = v.scores?.heat;
  const card: VarietyCard<V> = {
    id: v.id,
    kind: v.kind as V['kind'],
    name: pickText(v.name, lang),
    aromaTags: (v.taste?.aromas?.tags ?? []).slice(0, MAX_AROMAS),
    highlights: (v.highlights ?? []).map((h) => ({
      // Décision du 2026-11-28 : la citation de vendeur quitte la carte, elle reste dans « Sources ».
      icon: h.icon, text: withoutQuotes(pickText(h.text, lang)), ...(h.value === undefined ? {} : { value: h.value }),
    })),
    f1: v.market?.stability === 'f1',
  };
  if (v.chili) card.species = v.chili.species;
  if (v.images?.hero) card.heroImage = v.images.hero;
  const taste = toScore(v.scores?.taste, lang, undefined);
  if (taste) card.taste = taste;
  const heatScore = toScore(heat, lang, heat ? heatAnchors?.[String(heat.score)] : undefined);
  if (heatScore) card.heat = heatScore;
  if (v.plant?.heightCm) {
    card.heightCm = v.plant.heightCm.range;
    if (v.plant.heightCm.estimated === true) card.heightEstimated = true;
  }
  if (v.plant?.habit) card.habit = withoutQuotes(pickText(v.plant.habit.text, lang));
  // Les jours à maturité sont facultatifs (décision du propriétaire, 2026-09-23) : une fiche peut
  // s'en passer, la carte n'en invente pas.
  const maturation = v.traits?.maturationDays;
  if (maturation) {
    card.maturationDays = {
      range: maturation.range,
      from: maturation.from as NonNullable<NonNullable<V['traits']>['maturationDays']>['from'],
      ...(maturation.estimated === true ? { estimated: true } : {}),
    };
  }
  if (v.market) {
    card.tier = v.market.tier as NonNullable<V['market']>['tier'];
    if (v.market.breeder) card.breederName = v.market.breeder.name;
  }
  if (v.unavailable) card.unavailableReason = v.unavailable.reason as NonNullable<V['unavailable']>['reason'];
  return card;
}
