import { useId } from 'react';

export type RangeOption<T extends string | number> = { value: T; label: string; detail?: string };

type Props<T extends string | number> = {
  legend: string;
  value?: [T, T] | undefined;
  options: readonly RangeOption<T>[];
  onChange: (value: [T, T] | undefined) => void;
  mode?: 'range' | 'minimum';
  anyLabel?: string;
  closeLabel?: string;
  onClose?: () => void;
  id?: string;
  className?: string;
};

export function toggleContiguousRange<T>(range: [T, T] | undefined, value: T, ordered: readonly T[]): [T, T] | undefined {
  const index = ordered.indexOf(value);
  if (!range) return [value, value];
  const low = ordered.indexOf(range[0]);
  const high = ordered.indexOf(range[1]);
  if (index < low) return [value, range[1]];
  if (index > high) return [range[0], value];
  if (low === high) return undefined;
  if (index === low) return [ordered[low + 1]!, range[1]];
  if (index === high) return [range[0], ordered[high - 1]!];
  return [value, value];
}

/** Même sélection de crans pour le profil et le catalogue : plage contiguë ou seuil minimum. */
export function RangeChips<T extends string | number>({
  legend, value, options, onChange, mode = 'range', anyLabel, closeLabel, onClose, id, className,
}: Props<T>) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const ordered = options.map((option) => option.value);
  const set = (next: T) => onChange(mode === 'minimum' ? [next, ordered.at(-1)!] : toggleContiguousRange(value, next, ordered));

  return (
    <fieldset id={groupId} className={className}>
      <legend>{legend}</legend>
      {mode === 'minimum' && anyLabel && (
        <label className="choice">
          <input type="radio" name={`${groupId}-range`} checked={!value} onChange={() => onChange(undefined)} />
          <span>{anyLabel}</span>
        </label>
      )}
      {options.map((option) => {
        const index = ordered.indexOf(option.value);
        const active = !!value && (mode === 'minimum'
          ? option.value === value[0]
          : index >= ordered.indexOf(value[0]) && index <= ordered.indexOf(value[1]));
        return (
          <label key={option.value} className="choice profile-panel__choice">
            <input type={mode === 'minimum' ? 'radio' : 'checkbox'} name={mode === 'minimum' ? `${groupId}-range` : undefined} checked={active} onChange={() => set(option.value)} />
            <span>
              <span className="profile-panel__word">{option.label}</span>
              {option.detail && <span className="profile-panel__use text-muted">{option.detail}</span>}
            </span>
          </label>
        );
      })}
      {closeLabel && onClose && <button type="button" className="button" onClick={onClose}>{closeLabel}</button>}
    </fieldset>
  );
}
