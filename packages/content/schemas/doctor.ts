// packages/content/doctor/entry.json — l'écran d'entrée de Plant Doctor, « Qu'est-ce que tu vois ? » :
// des groupes (une partie du plant) et, sous chacun, les symptômes courants dans les mots du lecteur.
// Un symptôme qui a une page ou un parcours porte `target` (l'id de ce parcours ou de cette page) ;
// sans `target`, l'écran affiche « En préparation ». Le validateur vérifie que la cible existe.
// Objets stricts : une clé inconnue est une erreur.
import { z } from 'zod';
import { id, localizedText } from './common';

export const doctorSymptomSchema = z.strictObject({
  id,
  label: localizedText,
  target: id.optional(),
  image: z.string().min(1).optional(),
});
export type DoctorSymptom = z.infer<typeof doctorSymptomSchema>;

export const doctorGroupSchema = z.strictObject({
  id,
  title: localizedText,
  // Chemin d'une entrée de `images.json` ; sans image, la carte n'a que son titre.
  image: z.string().min(1).optional(),
  symptoms: z.array(doctorSymptomSchema).min(1),
});
export type DoctorGroup = z.infer<typeof doctorGroupSchema>;

const unique = (ids: string[]): boolean => new Set(ids).size === ids.length;

/** Un seul fichier, `entry.json` : son `id` vaut toujours « entry » (un fichier = un id, comme les autres types). */
export const doctorEntrySchema = z.strictObject({
  id: z.literal('entry'),
  groups: z.array(doctorGroupSchema).min(1),
}).refine((e) => unique(e.groups.map((g) => g.id)), 'deux groupes portent le même id')
  .refine((e) => unique(e.groups.flatMap((g) => g.symptoms.map((s) => s.id))), 'deux symptômes portent le même id');
export type DoctorEntry = z.infer<typeof doctorEntrySchema>;
