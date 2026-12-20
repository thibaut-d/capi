import type { Content, ImageEntry } from '@capi/content';

type DoctorReferences = {
  pageIds: ReadonlySet<string>;
  pathIds: ReadonlySet<string>;
  images: ReadonlyMap<string, ImageEntry>;
};

/** Vérifie les cibles et les images de l’écran d’entrée de Plant Doctor. */
export function doctorReferenceErrors(
  entries: Content['doctor'],
  { pageIds, pathIds, images }: DoctorReferences,
): string[] {
  const errors: string[] = [];
  for (const entry of entries) {
    for (const group of entry.groups) {
      if (group.image !== undefined && !images.has(group.image)) {
        errors.push(`doctor ${entry.id}, groupe ${group.id} : image ${group.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image »`);
      }
      for (const s of group.symptoms) {
        if (s.image !== undefined && !images.has(s.image)) {
          errors.push(`doctor ${entry.id}, symptôme ${s.id} : image ${s.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image »`);
        }
        if (s.target !== undefined && !pathIds.has(s.target) && !pageIds.has(s.target)) {
          errors.push(`doctor ${entry.id}, symptôme ${s.id} : target ${s.target} introuvable — attendu le nom d'un fichier de packages/content/paths/ ou de packages/content/pages/ (sans .json), ou retire « target » (l'écran dit « En préparation »)`);
        }
      }
    }
  }
  return errors;
}
