import type { Family } from '@capi/content';

// Branchement seulement : le chantier éditorial créera les JSON et leur schéma. Le glob statique
// vaut un tableau vide aujourd'hui, sans avertissement Astro ni route fantôme ; chaque futur fichier
// entre alors dans l'index de recherche et les pages publiques au build suivant.
const files = import.meta.glob('../../../../packages/content/families/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Family>;

export const families = Object.values(files);

/** Le lien retour suit la liste éditoriale, indépendamment du parent généalogique. */
export function familiesOf(varietyId: string, catalogue: readonly Family[] = families) {
  return catalogue.filter((family) => family.members.includes(varietyId));
}
