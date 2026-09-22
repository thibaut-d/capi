import { z } from 'zod';
import { access, crop, id, level, localizedText } from './common';

/**
 * Le corps d'une page de guide : six blocs, **un rendu distinct par `kind`**, et chaque `kind`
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

export const pageSchema = z.object({
  id, crop: crop.optional(), domain: z.string(), title: localizedText, level, scope: z.enum(['universel', 'piment']).default('universel'),
  access: access.default('free'), status: z.enum(['planned', 'draft', 'published']).default('planned'),
  summary: localizedText, body: z.array(pageBlockSchema).default([]),
  // Pages, fiches de variété ou termes de glossaire à lire ensuite : rendus en liens à la fin de la
  // page. Le validateur refuse un identifiant qui ne correspond à aucun des trois.
  related: z.array(id).default([]), tags: z.array(z.string()).default([]),
});
export type Page = z.infer<typeof pageSchema>;
