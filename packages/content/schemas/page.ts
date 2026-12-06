import { z } from 'zod';
import { access, crop, grade, id, level, localizedText } from './common';
import { iconName, organismVerdict } from './enums';

/**
 * Le corps d'une page de guide : sept blocs, **un rendu distinct par `kind`**, et chaque `kind`
 * déclare ce qu'il veut. Objets stricts : écrire `items` sur un `callout` n'est pas ignoré en
 * silence (la page rendait alors une carte vide en production), c'est refusé avec le nom de la clé.
 *
 * - `keyPoints` : points clés, PICTO ✓ + texte court, 1 à 5 lignes.
 * - `infoRow` : lignes d'information, PICTO → + texte.
 * - `stepFlow` : étapes **numérotées**, dans l'ordre.
 * - `doDont` : deux colonnes de polarité opposée — `do` en panneau vert ✓, `dont` en panneau
 *   rouge ✗. Au moins l'un des deux est rempli ; un interdit ne s'affiche jamais coché en vert.
 * - `callout` : un encadré à part (fond teinté, picto), un seul texte, jamais une liste.
 * - `text` : un paragraphe.
 * - `lookalikes` : 2 à 6 sosies comparés en photos, même échelle ; chacun cite un organisme
 *   (`packages/content/organisms/`), son verdict (couleur ET mot) et un repère qui le distingue.
 */
const items = z.array(localizedText).min(1, 'au moins une ligne (exemple : "items": [{ "fr": "…" }])');

export const pageBlockSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('keyPoints'), items }),
  z.strictObject({ kind: z.literal('infoRow'), items }),
  z.strictObject({ kind: z.literal('stepFlow'), items }),
  z.strictObject({
    kind: z.literal('doDont'),
    do: z.array(localizedText).default([]),
    dont: z.array(localizedText).default([]),
  }),
  z.strictObject({ kind: z.literal('callout'), text: localizedText }),
  z.strictObject({ kind: z.literal('text'), text: localizedText }),
  z.strictObject({
    kind: z.literal('lookalikes'),
    items: z.array(z.strictObject({ organism: id, verdict: organismVerdict, sign: localizedText }))
      .min(2, 'au moins deux sosies à comparer').max(6, 'six sosies au plus — au-delà, coupe en deux comparaisons'),
  }),
]).superRefine((block, ctx) => {
  if (block.kind === 'doDont' && block.do.length + block.dont.length === 0) {
    ctx.addIssue({
      code: 'custom',
      message: 'doDont : remplir « do » (panneau vert ✓), « dont » (panneau rouge ✗) ou les deux — un bloc vide ne rend rien',
      path: ['do'],
    });
  }
});
export type PageBlock = z.infer<typeof pageBlockSchema>;

/**
 * Un écran d'une page de parcours (spec « guide en écrans », § 3-4) : une idée par écran — une image
 * (illustration Codex, `images.json`) ou, à défaut, un picto et un chiffre clé ; un titre court ; une
 * ou deux phrases ; au plus un bloc ; un « En savoir plus » replié pour l'expert, sourcé et gradé.
 * Les bornes de longueur sont vérifiées par le validateur, qui dit quoi raccourcir.
 */
export const screenSchema = z.strictObject({
  id,
  title: localizedText,
  text: localizedText,
  figure: z.strictObject({ value: z.string().min(1), unit: z.string().optional(), label: localizedText }).optional(),
  image: z.string().optional(),
  comparison: z.array(z.strictObject({ image: z.string().min(1), label: localizedText })).min(2).max(3).optional(),
  icon: iconName.optional(),
  block: pageBlockSchema.optional(),
  details: z.strictObject({
    text: localizedText,
    sources: z.array(z.strictObject({ label: z.string().min(1), url: z.url().optional(), grade })).default([]),
  }).optional(),
}).refine((screen) => !screen.comparison || !screen.image, {
  path: ['comparison'],
  message: 'un comparatif remplace l’image seule de l’écran',
});
export type Screen = z.infer<typeof screenSchema>;

export const pageSchema = z.object({
  id, crop: crop.optional(), domain: z.string(), title: localizedText, level, scope: z.enum(['universel', 'piment']).default('universel'),
  access: access.default('free'), status: z.enum(['planned', 'draft', 'published']).default('planned'),
  // `summary` est public : une phrase « tu sauras… ». La consigne de rédaction interne va dans
  // `brief`, qui n'est jamais rendu (elle s'affichait comme sous-titre, constat du 2026-09-27).
  summary: localizedText, brief: localizedText.optional(),
  body: z.array(pageBlockSchema).default([]),
  screens: z.array(screenSchema).default([]),
  // Pages, fiches de variété ou termes de glossaire à lire ensuite : rendus en liens à la fin de la
  // page. Le validateur refuse un identifiant qui ne correspond à aucun des trois.
  related: z.array(id).default([]), tags: z.array(z.string()).default([]),
});
export type Page = z.infer<typeof pageSchema>;
