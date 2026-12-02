import type { Setup } from '../setup/schema';
import { setupsMedia } from './media';
import { GROWING_MEDIA, type GrowingMedium } from './things';

// Suggestion du pilote « Guide visuel » (spec 2026-12-02, § 2.1). Si un setup nomme son milieu de
// culture (décision du 2026-12-02), la ligne mène au catalogue « Ce qu'on met dans le pot » pour ce milieu,
// quand il a des fiches. Sinon on s'appuie sur le lieu et le contenant : un pot à l'intérieur → le parcours
// des moucherons. Une valeur inconnue (`openEnum`) ne déclenche rien.
const INDOOR_LOCATIONS: readonly string[] = ['indoor', 'livingRoom', 'kitchen', 'garage', 'window'];
const POT_CONTAINERS: readonly string[] = ['pot', 'fabricPot', 'airPot', 'selfWatering', 'planter', 'bonsaiPot'];

export type GuideSuggestion = { kind: 'gnats'; href: string } | { kind: 'medium'; medium: GrowingMedium; href: string };

/**
 * `lang` est une chaîne : le domaine n'importe pas `@capi/content` (AGENTS.md § 6, règle 1).
 * `mediaWithThings` : les milieux pour lesquels le catalogue a des fiches (calculé par la page, qui lit le contenu).
 */
export function guideSuggestion(setups: Setup[], lang: string, mediaWithThings: readonly GrowingMedium[] = GROWING_MEDIA): GuideSuggestion | null {
  const medium = setupsMedia(setups).find((entry) => mediaWithThings.includes(entry));
  if (medium) return { kind: 'medium', medium, href: `/${lang}/guide/pot-et-sol/` };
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
