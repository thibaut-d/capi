import { useId, type InputHTMLAttributes, type Ref } from 'react';
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string;
  error?: string | undefined;
  ref?: Ref<HTMLInputElement>;
};
/** Champ texte : libellé lié par htmlFor/id, erreur annoncée dans un <p role="alert"> relié par aria-describedby. Reçoit des chaînes déjà traduites. */
export function TextField({ label, error, ref, className, ...rest }: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={['field', error ? 'field--invalid' : undefined, className].filter(Boolean).join(' ')}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <input className="field__input" id={id} ref={ref} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} {...rest} />
      {error ? <p className="field__error" role="alert" id={errorId}>{error}</p> : null}
    </div>
  );
}
