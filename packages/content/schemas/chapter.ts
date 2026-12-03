import { z } from 'zod';
import { id, localizedText } from './common';

/**
 * Les entrées de catalogue qu'un chapitre peut citer par une clé (ce ne sont pas des fichiers de
 * `packages/content/`, mais des écrans du site) : le catalogue « Ce qu'on met dans le pot », celui
 * des bêtes du jardin, l'écran d'entrée de Plant Doctor.
 */
export const CHAPTER_ROUTE_KEYS = ['pot-et-sol', 'betes', 'plant-doctor'] as const;
export type ChapterRouteKey = (typeof CHAPTER_ROUTE_KEYS)[number];

/**
 * Un chapitre du guide (guide-plan.md § 1 bis, « Liste des chapitres »). Son `id` est celui du domaine
 * (`CHAPTER_IDS`) ; il se lit seul : une question d'entrée, puis des sections de cartes. Chaque entrée
 * d'une section est l'id d'une page, d'un parcours, d'une chose, d'un organisme ou une clé de
 * catalogue (`CHAPTER_ROUTE_KEYS`) ; une même fiche peut figurer dans plusieurs chapitres. Un chapitre
 * sans section n'est pas routé : Explorer l'annonce « En préparation ».
 */
export const chapterSchema = z.strictObject({
  id,
  title: localizedText,
  question: localizedText,
  image: z.string().min(1).optional(),
  sections: z.array(z.strictObject({
    id,
    title: localizedText,
    items: z.array(id).min(1, 'au moins une entrée (exemple : "items": ["quand-semer"])'),
  })).default([]),
});
export type Chapter = z.infer<typeof chapterSchema>;
