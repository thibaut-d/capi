// packages/content/refs/suppliers.json — le référentiel des semenciers
// (docs/content/variety-card-structure.md § 4.7), recopié depuis docs/content/suppliers.json par
// `pnpm build:refs`. Il sert au calcul du niveau (§ 0.2), au classement « Où trouver des graines »
// et à la mention « expédie chez toi » ; `market.suppliers[].id` d'une fiche y renvoie.
// Objets stricts : une clé inconnue est une erreur, pas du bruit.
import { z } from 'zod';
import { isoDate } from './common';
import { supplierType } from './enums';

/** Un agent a-t-il pu relire le catalogue ? `blocked` = 403, ses variétés viennent des autres vendeurs. */
export const supplierAccess = z.enum(['ok', 'blocked', 'unknown']);
/** Disponibilité du catalogue : `irregular` fait tomber un fournisseur unique au niveau « rare » (§ 4.1). */
export const supplierAvailability = z.enum(['regular', 'irregular']);

export const supplierSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  // null quand l'enseigne n'a pas de pays (places de marché mondiales).
  country: z.string().nullable(),
  type: supplierType,
  // Deux enseignes d'un même groupe partagent un groupId : elles comptent une fois dans le niveau.
  groupId: z.string().optional(),
  // Zones lues sur le site (pays ISO, « EU », « WORLD »…) ; null = non précisé sur les pages lues.
  shipsTo: z.array(z.string()).nullable(),
  catalogUrl: z.string().url().nullable(),
  // Le vendeur expose-t-il un tri « meilleures ventes » exploitable ?
  bestsellerSort: z.boolean().optional(),
  agentAccess: supplierAccess.optional(),
  availability: supplierAvailability.optional(),
  // Date de lecture du catalogue ; null quand l'URL n'a pas encore été ouverte.
  seen: isoDate.nullable(),
  note: z.string().optional(),
});
export type Supplier = z.infer<typeof supplierSchema>;

export const suppliersFileSchema = z.strictObject({
  $schema: z.string(),
  updated: isoDate,
  note: z.string().optional(),
  suppliers: z.array(supplierSchema),
});
export type SuppliersFile = z.infer<typeof suppliersFileSchema>;
