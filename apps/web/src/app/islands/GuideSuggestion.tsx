import { useLiveQuery } from 'dexie-react-hooks';
import { guideSuggestion, type GrowingMedium } from '@capi/domain';
import { repo } from '../repos';

/**
 * La ligne discrète sous les cinq boutons de l'accueil du guide (spec « guide visuel », § 2.1) : une
 * suggestion tirée des setups de l'utilisateur, ou rien. Les textes viennent de la page (`ui.ts`) : celui
 * des moucherons, un par milieu de culture, et la liste des milieux qui ont des fiches au catalogue ;
 * l'îlot ne fait que lire les setups et appeler `guideSuggestion`.
 */
type Props = { lang: string; label: string; mediumLabels: Record<GrowingMedium, string>; mediaWithThings: GrowingMedium[] };
export function GuideSuggestion({ lang, label, mediumLabels, mediaWithThings }: Props) {
  const setups = useLiveQuery(() => repo.list());
  const suggestion = guideSuggestion((setups ?? []).filter((setup) => !setup.archived).map((setup) => setup.blocks), lang, mediaWithThings);
  if (!suggestion) return null;
  return (
    <p className="guide-suggestion">
      <a href={suggestion.href}>{suggestion.kind === 'medium' ? mediumLabels[suggestion.medium] : label}</a>
    </p>
  );
}
