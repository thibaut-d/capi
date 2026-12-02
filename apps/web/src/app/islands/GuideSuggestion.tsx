import { useLiveQuery } from 'dexie-react-hooks';
import { guideSuggestion } from '@capi/domain';
import { repo } from '../repos';

/**
 * La ligne discrète sous les cinq boutons de l'accueil du guide (spec « guide visuel », § 2.1) : une
 * suggestion tirée des setups de l'utilisateur, ou rien. Le texte vient de la page (`ui.ts`) ; l'îlot
 * ne fait que lire les setups et appeler `guideSuggestion`.
 */
export function GuideSuggestion({ lang, label }: { lang: string; label: string }) {
  const setups = useLiveQuery(() => repo.list());
  const suggestion = guideSuggestion((setups ?? []).filter((setup) => !setup.archived).map((setup) => setup.blocks), lang);
  if (!suggestion) return null;
  return (
    <p className="guide-suggestion">
      <a href={suggestion.href}>{label}</a>
    </p>
  );
}
