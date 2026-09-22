import { z } from 'zod';
export const LANGS = ['fr', 'en', 'de', 'es', 'it'] as const;
export type Lang = (typeof LANGS)[number];
/**
 * Une ligne de contenu : jamais vide, jamais faite d'espaces. Un `""` ou un `"   "` passait le
 * schéma et rendait un bloc vide à l'écran ; les espaces de bord sont retirés à la lecture, pour
 * qu'un libellé recopié d'un fichier de scores se compare au caractère près.
 */
const line = z.string().trim().min(1, 'texte vide : un texte qui ne rend rien ne se publie pas');
export const localizedText = z.object({ fr: line, en: line.optional(), de: line.optional(), es: line.optional(), it: line.optional() });
export type LocalizedText = z.infer<typeof localizedText>;
export const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'identifiant en kebab-case');
export const score = z.number().min(1).max(5).refine((v) => Number.isInteger(v * 2), 'pas de 0,5');
export const range = z.tuple([z.number(), z.number()]).refine(([a, b]) => a <= b, 'min ≤ max');
export const grade = z.enum(['A', 'B', 'C', 'D', 'E']);
/** Date de lecture ou de mise à jour, toujours AAAA-MM-JJ : elle se trie et se compare telle quelle. */
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date au format AAAA-MM-JJ');
export const access = z.enum(['free', 'premium']);
export const level = z.union([z.literal(1), z.literal(2), z.literal(3)]);
export const crop = z.literal('chili'); // élargi quand une seconde culture arrive (spec § 4.6)
