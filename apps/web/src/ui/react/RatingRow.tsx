import type { CSSProperties } from 'react';
const formats = new Map<string, Intl.NumberFormat>();
export type RatingRowProps = { label: string; value: number; icon: string; outOf: string; locale: string; max?: number };
export function RatingRow({ label, value, icon, outOf, locale, max = 5 }: RatingRowProps) {
  // Séparateur décimal de la langue de la page (« 3,5 » en fr, "3.5" en en), jamais codé en dur.
  let format = formats.get(locale);
  if (!format) {
    format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    formats.set(locale, format);
  }
  const shown = format.format(value);
  return (
    <div className="rating-row" role="group" aria-label={`${label} ${shown}${outOf}`}>
      <span className="rating-row__icon icon" aria-hidden="true" data-icon={icon} />
      <span className="rating-row__label">{label}</span>
      <span className="rating-row__icons" aria-hidden="true" data-icon={icon}>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} data-testid="rating-icon" data-on={i + 1 <= Math.round(value) ? 'true' : 'false'} className="rating-row__dot" style={{ '--dot-fill': i + 1 <= Math.round(value) ? 'var(--icon-color, var(--color-ink))' : 'var(--color-icon-off)' } as CSSProperties} />
        ))}
      </span>
      <span className="rating-row__value">{shown}{outOf}</span>
    </div>
  );
}
