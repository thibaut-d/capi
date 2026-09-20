import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RatingRow } from './RatingRow';
describe('RatingRow', () => {
  it('affiche le libellé, la valeur sur 5 et cinq icônes dont les pleines', () => {
    render(<RatingRow label="Goût" value={4} icon="taste" outOf="/5" />);
    expect(screen.getByText('Goût')).toBeTruthy();
    expect(screen.getByText('4/5')).toBeTruthy();
    expect(screen.getAllByTestId('rating-icon')).toHaveLength(5);
    expect(screen.getAllByTestId('rating-icon').filter((el) => el.dataset.on === 'true')).toHaveLength(4);
  });
  it('accepte un demi-point', () => {
    render(<RatingRow label="Facilité" value={3.5} icon="leaf" outOf="/5" />);
    expect(screen.getByText('3,5/5')).toBeTruthy();
  });
});
