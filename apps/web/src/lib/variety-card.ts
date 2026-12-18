// De la fiche aux props des cartes de variété (niveau 1). La **projection** est dans le domaine
// (`toVarietyCard`, `packages/domain/src/card/variety-card.ts`, testée) : ce module ne fait que
// l'habiller pour l'écran — traduire les étiquettes fermées, formater les nombres selon la langue,
// retrouver la photo et son attribution dans le manifeste d'images.
//
// Module de page, comme `fiche.ts` : les composants de `src/ui/**` ne connaissent ni le contenu ni
// l'i18n, ils reçoivent ces objets tels quels. Aucune chaîne visible n'est écrite ici : tout vient
// de `src/i18n/ui.ts` ou des champs localisés de la fiche.
import { pick, type Crop, type ImageEntry, type Lang, type Variety } from '@capi/content';
import { toVarietyCard } from '@capi/domain';
import type { UiKey } from '../i18n/ui';
import { AROMA_KEY, FROM_KEY, REASON_KEY, TIER_KEY, fill, imageCreditOf, readLabel, shown, speciesKicker } from './fiche';

type Translate = (key: UiKey) => string;
type Icon = { icon: string; text: string };
type Score = { icon: string; label: string; value: number; outOf: string; locale: string; note?: string; tilde?: boolean };
type Credit = { creditLabel: string; creditHref?: string; creditTitle?: string };
export type Portrait = {
  src: string;
  alt: ImageEntry['alt'];
  credit: { fr: string; en: string };
};

type Picture = { image: string; imageAlt: string; imageWidth: number; imageHeight: number };

/** Largeur des vignettes `hero-640.webp` (scripts/build-thumbs.mjs) : une carte n'a pas besoin de l'original. */
export const THUMB_WIDTH = 640;
export function cardImageUrls(entry: ImageEntry) {
  // Une couverture plus large que la vignette est servie en vignette (`src`) ; l'original reste proposé
  // dans `srcset` aux écrans denses. Sans vignette (photo déjà étroite), l'original seul.
  const full = `/images/varieties/${entry.path}`;
  const thumb = /\/hero\.webp$/.test(entry.path) && entry.width > THUMB_WIDTH ? full.replace(/hero\.webp$/, `hero-${THUMB_WIDTH}.webp`) : undefined;
  return { full, thumb };
}

/** Largeur de la photo d'une carte pleine : une, deux ou trois colonnes (global.css, `.card-grid`). */
export const CARD_IMAGE_SIZES = '(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw';

/** Ce qu'il faut pour habiller une carte : la langue, les libellés, la culture, les images. */
export type CardContext = {
  lang: Lang;
  T: Translate;
  crop: Crop;
  images: ImageEntry[];
  /** Niveau du titre des cartes : 2 sous le titre de page, 3 sous un intertitre. */
  level?: 2 | 3;
};

export type VarietyCardProps = Partial<Picture> & Partial<Credit> & { imageSrcset?: string; imageSizes?: string; } & {
  href: string; dataId: string; crop: string; name: string; f1?: string; kicker: string; tier?: string; tierTag?: string; level?: 2 | 3;
  compareLabel: string; scores: Score[]; aromas: Icon[]; facts: Icon[]; highlights: Icon[];
};

export type VarietyCardCompactProps = Partial<Picture> & {
  href: string; dataId: string; crop: string; name: string; f1?: string; level?: 2 | 3;
  compareLabel: string;
  tier?: string; tierTag?: string; scores?: Score[]; facts?: Icon[];
  unavailable?: string; unavailableNote?: string;
};

/** Tout ce que les deux densités partagent : photo, nom, niveau, notes, hauteur, port et jours. */
const common = (v: Variety, ctx: CardContext) => {
  const { lang, T, crop, images } = ctx;
  const card = toVarietyCard(v, { lang, heatAnchors: crop.heatAnchors });
  const num = (n: number) => new Intl.NumberFormat(lang).format(n);
  const range = ([a, b]: readonly [number, number]) => (a === b ? num(a) : `${num(a)} – ${num(b)}`);

  const entry = card.heroImage ? images.find((i) => i.path === card.heroImage) : undefined;
  const { full, thumb } = entry ? cardImageUrls(entry) : { full: undefined, thumb: undefined };
  const picture: Partial<Picture> = entry
    ? { image: full!, imageAlt: pick(entry.alt, lang), imageWidth: entry.width, imageHeight: entry.height }
    : {};
  /** La photo des cartes du catalogue (pleine et compacte) : la vignette quand il y en a une. */
  const cardPicture: Partial<Picture> = thumb ? { ...picture, image: thumb } : picture;
  const srcset = thumb && entry ? { imageSrcset: `${thumb} ${THUMB_WIDTH}w, ${full} ${entry.width}w`, imageSizes: CARD_IMAGE_SIZES } : {};
  // Provenance : la même pour toutes les images, en bas à droite (charte § 2).
  const source = entry ? imageCreditOf(entry, T) : undefined;
  const credit: Partial<Credit> = source
    ? { creditLabel: source.label, ...(source.href ? { creditHref: source.href, creditTitle: source.title! } : {}) }
    : {};

  /** Une note de la carte : picto et mot-clé de l'axe, valeur, microphrase et ancre de comparaison. */
  const score = (key: 'taste' | 'heat'): Score[] => {
    const value = card[key];
    const axis = crop.axes.find((a) => a.key === key);
    if (!value || !axis) return [];
    const { text, tilde } = readLabel(value.label);
    return [{
      icon: axis.icon, label: pick(axis.label, lang), value: value.score, outOf: T('outOf'), locale: lang,
      note: value.anchor ? `${text} — ${value.anchor}` : text, ...(tilde ? { tilde: true } : {}),
    }];
  };

  // « Courante », « Spécialité de Tummelsta », « Rare » : l'obtenteur n'apparaît que pour une spécialité.
  const tier = card.tier === undefined
    ? {}
    : {
        tier: card.tier === 'specialty' && card.breederName
          ? fill(T('specialtyOf'), { n: card.breederName })
          : T(TIER_KEY[card.tier]),
        tierTag: card.tier,
      };

  /**
   * Hauteur · port · jours. `long` est la carte pleine : elle seule montre le **port** et le point
   * de départ des jours (§ 3 — la compacte se tient à photo, nom, notes, hauteur, jours, niveau).
   */
  // Une valeur estimée porte son « ~ » **aussi sur la carte** (décision du propriétaire,
  // 2026-09-23) : la carte n'a pas la place d'en dire la raison — la fiche longue, si — mais elle
  // ne montre jamais un raisonnement comme une mesure.
  const facts = (long: boolean): Icon[] => [
    ...(card.heightCm ? [{ icon: 'ruler', text: shown(`${range(card.heightCm)} cm`, { estimated: card.heightEstimated }).value }] : []),
    ...(long && card.habit ? [{ icon: 'herb', text: card.habit }] : []),
    ...(card.maturationDays
      ? [{
          icon: 'timer',
          text: shown(
            `${range(card.maturationDays.range)} ${T('daysShort')}${long ? ` ${T(FROM_KEY[card.maturationDays.from])}` : ''}`,
            { estimated: card.maturationDays.estimated },
          ).value,
        }]
      : []),
  ];

  return {
    card,
    // La photo reste à part : le rail de la fiche longue la reprend, mais pas le lien ni le niveau
    // de titre (la carte résumé n'est qu'un rappel, sans élément focalisable — design § 4.3).
    picture,
    cardPicture,
    srcset,
    identity: {
      href: `/${lang}/varietes/${card.id}/`,
      // Le crochet de la barre de recherche des Variétés (tâche 6, spec catalogue § 3) : elle
      // montre/masque les cartes statiques par cet identifiant, jamais en les reconstruisant.
      dataId: card.id,
      crop: v.crop,
      name: card.name,
      compareLabel: T('compareAdd'),
      ...(card.f1 ? { f1: T('f1Label') } : {}),
      ...(ctx.level ? { level: ctx.level } : {}),
    },
    credit,
    tier,
    scores: [...score('taste'), ...score('heat')],
    facts,
  };
};

/** La carte pleine (§ 3) : plus l'espèce, les arômes et les une ou deux particularités. */
export const varietyCardProps = (v: Variety, ctx: CardContext): VarietyCardProps => {
  const { card, identity, cardPicture, srcset, credit, tier, scores, facts } = common(v, ctx);
  const { T } = ctx;
  return {
    ...identity,
    ...cardPicture,
    ...srcset,
    ...credit,
    ...tier,
    kicker: speciesKicker(card.species, T('speciesOther')),
    scores,
    // Une étiquette d'arôme absente de la table est tue plutôt qu'affichée brute.
    aromas: card.aromaTags.flatMap((tag) => {
      const key = AROMA_KEY[tag as keyof typeof AROMA_KEY];
      return key ? [{ icon: `aroma-${tag}`, text: T(key) }] : [];
    }),
    facts: facts(true),
    highlights: card.highlights.map((h) => ({ icon: h.icon, text: h.value ? `${h.text} — ${h.value}` : h.text })),
  };
};

/**
 * La carte résumé du rail droit de la fiche longue (design § 4.3) : la **même** projection, moins
 * le lien et les particularités — tout ce qu'elle montre est déjà dans la colonne de lecture, elle
 * n'est qu'un rappel collant (d'où `SummaryCard`, sans lien ni élément focalisable).
 */
export type VarietySummaryProps = Partial<Picture> & {
  name: string; kicker: string; tier?: string; scores: Score[]; facts: Icon[];
};
export const varietySummaryProps = (v: Variety, ctx: CardContext): VarietySummaryProps => {
  const { card, identity, picture, tier, scores, facts } = common(v, ctx);
  return {
    name: identity.name,
    ...picture,
    kicker: speciesKicker(card.species, ctx.T('speciesOther')),
    ...(tier.tier === undefined ? {} : { tier: tier.tier }),
    scores,
    facts: facts(false),
  };
};

/** La carte compacte : une ligne et demie ; une fiche `infoOnly` y dit son absence, sans notes. */
export const varietyCardCompactProps = (v: Variety, ctx: CardContext): VarietyCardCompactProps => {
  const { card, identity, cardPicture, credit, tier, scores, facts } = common(v, ctx);
  const { T } = ctx;
  // Fiche « information seulement » : ni notes, ni chiffres — on ne les a pas, on dit pourquoi.
  if (card.unavailableReason) {
    return { ...identity, ...cardPicture, ...credit, unavailable: T('notSold'), unavailableNote: T(REASON_KEY[card.unavailableReason]) };
  }
  return { ...identity, ...cardPicture, ...credit, ...tier, scores, facts: facts(false) };
};
