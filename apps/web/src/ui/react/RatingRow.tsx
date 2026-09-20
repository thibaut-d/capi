import type { CSSProperties } from 'react';
export type RatingRowProps = { label: string; value: number; icon: string; outOf: string; max?: number };
export function RatingRow({ label, value, icon, outOf, max = 5 }: RatingRowProps) {
  const shown = Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',');
  return (
    <div className="rating-row" role="group" aria-label={`${label} ${shown}${outOf}`}>
      <span className="rating-row__icon icon" aria-hidden="true" data-icon={icon} />
      <span className="rating-row__label">{label}</span>
      <span className="rating-row__icons" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} data-testid="rating-icon" data-on={i + 1 <= Math.round(value) ? 'true' : 'false'} className="rating-row__dot" style={{ '--dot-fill': i + 1 <= Math.round(value) ? 'var(--color-accent-sun)' : 'var(--color-icon-off)' } as CSSProperties} />
        ))}
      </span>
      <span className="rating-row__value">{shown}{outOf}</span>
    </div>
  );
}
