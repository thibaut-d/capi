import { useId, type Ref, type SelectHTMLAttributes } from 'react';
export type SelectOption = { value: string; label: string };
export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'children'> & {
  label: string;
  options: readonly SelectOption[];
  error?: string | undefined;
  ref?: Ref<HTMLSelectElement>;
};
/** Liste déroulante : libellé lié par htmlFor/id, erreur dans un <p role="alert"> relié par aria-describedby. Reçoit des chaînes déjà traduites. */
export function Select({ label, options, error, ref, className, ...rest }: SelectProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={['field', error ? 'field--invalid' : undefined, className].filter(Boolean).join(' ')}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <select className="field__input" id={id} ref={ref} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error ? <p className="field__error" role="alert" id={errorId}>{error}</p> : null}
    </div>
  );
}
