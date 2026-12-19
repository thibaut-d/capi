import type { Family } from '@capi/content';

import { familySchema } from '@capi/content/schemas';

const files = import.meta.glob('../../../../packages/content/families/*.json', {
  eager: true,
  import: 'default',
});
export const families = Object.values(files).map(file => familySchema.parse(file));

/** Le lien retour suit la liste éditoriale, indépendamment du parent généalogique. */
export function familiesOf(varietyId: string, catalogue: readonly Family[] = families) {
  return catalogue.filter((family) => family.members.includes(varietyId));
}
