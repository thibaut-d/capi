import { useId } from 'react';

export type CheckCardOption = { value: string; label: string; checked: boolean; imageSrc?: string | undefined; iconName?: string | undefined };
export type CheckCardGroupProps = {
  legend: string;
  hint?: string | undefined;
  options: readonly CheckCardOption[];
  onChange: (value: string, checked: boolean) => void;
};

/**
 * Plusieurs réponses possibles, en cartes : un groupe de cases à cocher (fieldset + legend), chaque carte
 * est un <label> autour d'une vraie case, donc clavier et lecteur d'écran comme une case ordinaire.
 * Reçoit des chaînes déjà traduites ; la règle « Je ne sais pas exclut le reste » reste chez l'appelant.
 */
export function CheckCardGroup({ legend, hint, options, onChange }: CheckCardGroupProps) {
  const hintId = `${useId()}-hint`;
  return (
    <fieldset className="check-cards" aria-describedby={hint ? hintId : undefined}>
      <legend className="field__label">{legend}</legend>
      {hint ? <p className="check-cards__hint text-muted" id={hintId}>{hint}</p> : null}
      <div className="check-cards__grid">
        {options.map((option) => (
          <label key={option.value} className="check-card">
            <input className="check-card__input" type="checkbox" value={option.value} checked={option.checked} onChange={(event) => onChange(option.value, event.target.checked)} />
            {option.imageSrc ? <img className="check-card__photo" src={option.imageSrc} alt="" width={48} height={48} loading="lazy" decoding="async" /> : option.iconName ? <span className="icon check-card__photo check-card__icon" data-icon={option.iconName} aria-hidden="true" /> : null}
            <span className="check-card__label">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
