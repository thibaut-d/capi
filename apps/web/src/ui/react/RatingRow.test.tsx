import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RatingRow } from './RatingRow';
describe('RatingRow', () => {
  it('affiche le libellé, la valeur sur 5 et cinq icônes dont les pleines', () => {
    render(<RatingRow label="Goût" value={4} icon="taste" outOf="/5" locale="fr" />);
    expect(screen.getByText('Goût')).toBeTruthy();
    expect(screen.getByText('4/5')).toBeTruthy();
    expect(screen.getAllByTestId('rating-icon')).toHaveLength(5);
    expect(screen.getAllByTestId('rating-icon').filter((el) => el.dataset.on === 'true')).toHaveLength(4);
  });
  it('porte la classe icon sur la cellule du pictogramme (le glyphe vient de .icon[data-icon]::before)', () => {
    const { container } = render(<RatingRow label="Force" value={5} icon="flame" outOf="/5" locale="fr" />);
    const host = container.querySelector('[data-icon]');
    expect(host).not.toBeNull();
    expect(host?.getAttribute('data-icon')).toBe('flame');
    expect(host).toHaveClass('icon');
  });
  it('accepte un demi-point, formaté selon la langue (Intl)', () => {
    render(<RatingRow label="Facilité" value={3.5} icon="leaf" outOf="/5" locale="fr" />);
    expect(screen.getByText('3,5/5')).toBeTruthy();
    render(<RatingRow label="Ease" value={3.5} icon="leaf" outOf="/5" locale="en" />);
    expect(screen.getByText('3.5/5')).toBeTruthy();
  });
});
