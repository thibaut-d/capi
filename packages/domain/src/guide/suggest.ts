import type { Setup } from '../setup/schema';

// Suggestion du pilote « Guide visuel » (spec 2026-12-02, § 2.1). Le setup ne porte pas de milieu de
// culture : on s'appuie sur le lieu et le contenant. Un pot à l'intérieur → le parcours des moucherons.
// Une valeur inconnue (`openEnum`) ne déclenche rien.
const INDOOR_LOCATIONS: readonly string[] = ['indoor', 'livingRoom', 'kitchen', 'garage', 'window'];
const POT_CONTAINERS: readonly string[] = ['pot', 'fabricPot', 'airPot', 'selfWatering', 'planter', 'bonsaiPot'];

export type GuideSuggestion = { kind: 'gnats'; href: string };

/** `lang` est une chaîne : le domaine n'importe pas `@capi/content` (AGENTS.md § 6, règle 1). */
export function guideSuggestion(setups: Setup[], lang: string): GuideSuggestion | null {
  const potIndoors = setups.some(
    (setup) =>
      setup.location !== undefined &&
      INDOOR_LOCATIONS.includes(setup.location.kind) &&
      setup.container !== undefined &&
      POT_CONTAINERS.includes(setup.container.kind),
  );
  // Convention du site : `/<lang>/guide/<id>/`, barre finale (comme /guide/betes/ et /guide/pot-et-sol/).
  return potIndoors ? { kind: 'gnats', href: `/${lang}/guide/des-moucherons-au-dessus-du-terreau/` } : null;
}
