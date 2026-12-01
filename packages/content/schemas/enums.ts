// Énumérations partagées entre fiches, filtres, profil de goûts et moteur
// (docs/content/variety-card-structure.md § 4.2) : extensibles par ajout, jamais par renommage.
// Aucun import de plateforme : ce module est lu par l'entrée navigateur.
import { z } from 'zod';

// — Traits (communs à toute culture) —
export const levelTag = z.enum(['low', 'medium', 'high']);
/** Lumière seulement : `veryHigh` n'existe pour aucun autre trait. */
export const lightLevel = z.enum(['low', 'medium', 'high', 'veryHigh']);
/** none · light (≈ −2 °C, une nuit) · moderate (≈ −5 °C bref) · hardy (repart du collet après −10 °C). */
export const frostLevel = z.enum(['none', 'light', 'moderate', 'hardy']);
export const habitTag = z.enum(['upright', 'bushy', 'spreading', 'compact', 'trailing']);
export const maturationFrom = z.enum(['sowing', 'transplant']);
export const diseaseTag = z.enum(['tmv', 'tswv', 'phytophthora', 'bacterialSpot', 'nematodes']);

// — Aspect —
export const colorTag = z.enum(['red', 'orange', 'yellow', 'green', 'purple', 'chocolate', 'white', 'peach', 'black']);
/** Dérivé de `fruit.color.tags[0]` par le design system, jamais saisi sur une fiche (§ 4.1). */
export const accentTag = z.enum(['red', 'orange', 'yellow', 'green', 'purple', 'brown', 'white']);
export const useTag = z.enum(['fresh', 'cooked', 'sauce', 'powder', 'flakes', 'oil', 'pickles', 'drying', 'ornamental']);

// — Propres au piment —
export const aromaTag = z.enum(['fruity', 'floral', 'sweet', 'citrus', 'tropical', 'smoky', 'vegetal', 'earthy', 'herbal',
  'chocolate', 'cinnamon', 'nutty', 'berry', 'apple', 'melon', 'cucumber', 'raisin', 'tomato', 'cumin', 'hay']);
export const shapeTag = z.enum(['elongated', 'round', 'wrinkled', 'scorpionTail', 'lantern', 'cone', 'bell', 'cherry', 'pod']);
export const species = z.enum(['annuum', 'chinense', 'baccatum', 'frutescens', 'pubescens', 'flexuosum', 'eximium',
  'cardenasii', 'chacoense', 'praetermissum', 'other']);
export const burnOnset = z.enum(['fast', 'slow']);
export const burnDuration = z.enum(['short', 'long']);
/** D'où vient la fourchette Scoville : mesurée (HPLC, publication), annoncée par un vendeur, ou estimée. */
export const scovilleBasis = z.enum(['measured', 'vendor', 'estimated']);

/**
 * Sur quoi une valeur **estimée** s'appuie (décision du propriétaire, 2026-09-23). Estimer est
 * permis ; présenter un raisonnement comme un fait ne l'est pas. Le `basis` dit le raisonnement :
 * `species` l'espèce · `lineage` une variété voisine de la même lignée · `derived` une autre valeur
 * de la fiche · `vendor` un chiffre annoncé par un vendeur, jamais mesuré.
 */
export const estimateBasis = z.enum(['species', 'lineage', 'derived', 'vendor']);

// — Fiche —
/** `infoOnly` : variété connue mais introuvable dans le commerce (§ 0.1, § 4.1). */
export const varietyKind = z.enum(['variety', 'infoOnly']);
export const unavailableReason = z.enum(['patented', 'noVendor', 'privateLine', 'duplicate']);
export const lineageRole = z.enum(['parent', 'variant']);

// — Marché (§ 4.6) —
export const stability = z.enum(['stable', 'f1', 'selection', 'unstable', 'landrace', 'unknown']);
export const supplierRole = z.enum(['breeder', 'producer', 'reseller']);
/** Type du référentiel : `marketplace` n'est jamais compté dans le niveau, `association` n'est pas une boutique. */
export const supplierType = z.enum(['producer', 'reseller', 'marketplace', 'association']);
export const marketTier = z.enum(['common', 'specialty', 'rare']);

// — Preuves (§ 4.5) —
/** F floraison · N nouvelle nouaison · G le fruit grossit · M fruit mûr. */
export const evidenceEvent = z.enum(['F', 'N', 'G', 'M']);
export const winterEvidence = z.enum(['none', 'flowering', 'newFruitSet', 'fruitGrowth', 'fruitMaturation', 'fullCycle']);
/** Ce qui a produit la hauteur tenue : une variété naine ou un pot minuscule n'est pas une preuve de taille. */
export const heightLever = z.enum(['genetics', 'pot', 'pruning', 'unknown']);
/** O officiel · S sensoriel · P patrimonial · E éditorial · G cultivateur · V vendeur (§ 3.1). */
export const tasteSignal = z.enum(['O', 'S', 'P', 'E', 'G', 'V']);
/** La réputation vient du produit transformé (null : du fruit frais). */
export const reputedForm = z.enum(['dried', 'cooked']);

// — Pictogrammes du contenu (charte graphique § 5) —
/**
 * Le vocabulaire des pictos qu'une fiche, une page ou un axe peut citer. Chaque nom a sa règle
 * `[data-icon='…']` dans apps/web/src/styles/global.css (test `icons.test.ts`) : un nom absent
 * s'affichait en carré noir (audit du 2026-11-28). Les synonymes déjà présents dans le contenu
 * (color, usage, heat…) restent admis et pointent vers le même glyphe.
 */
export const ICON_NAMES = [
  'award', 'basket', 'book', 'desert', 'fire', 'ice', 'nose', 'package', 'person', 'pin', 'tree', 'width', 'breeder', 'calendar', 'check', 'chef', 'chili', 'clock', 'color', 'container',
  'crown', 'cube', 'dna', 'drop', 'droplet', 'early', 'easy', 'eye', 'flag', 'flame', 'flask', 'flower',
  'fruit', 'gift', 'glove', 'heart', 'heat', 'herb', 'heritage', 'hotface', 'hourglass', 'kitchen', 'label',
  'leaf', 'lineage', 'magnifier', 'mountain', 'origin', 'ornamental', 'palette', 'pepper', 'pickles', 'plant',
  'pot', 'rainbow', 'record', 'recycle', 'rocket', 'ruler', 'scales', 'science', 'scissors', 'search',
  'shape', 'shield', 'size', 'snack', 'snowflake', 'space', 'species', 'sun', 'taste', 'texture',
  'thermometer', 'timer', 'trophy', 'usage', 'window',
] as const;
export const iconName = z.enum(ICON_NAMES);
export type IconName = z.infer<typeof iconName>;

// — Guide visuel : choses du pot et du sol, bêtes du jardin (ids figés, jamais localisés) —
/** À quoi sert une chose dans le pot : aérer, retenir l'eau, nourrir, nourrir en surface, corriger le pH, protéger. */
export const thingUse = z.enum(['aerate', 'retain', 'feed', 'topdress', 'correctPh', 'protect']);
/** Le milieu de culture : terreau, coco, sol vivant, hydro, pleine terre. */
export const growingMedium = z.enum(['pottingMix', 'coco', 'livingSoil', 'hydro', 'ground']);
/** Le rôle d'une bête : à surveiller, sans danger, utile. */
export const organismVerdict = z.enum(['watch', 'harmless', 'useful']);
