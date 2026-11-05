import { describe, expect, it } from 'vitest';
import { theme } from '../src/index';
import { toCssVariables } from '../src/css';

describe('toCssVariables', () => {
  it('aplatit les jetons en variables CSS kebab-case', () => {
    const css = toCssVariables(theme);
    expect(css).toContain(':root {');
    expect(css).toContain('--color-paper: #F8F3E8;');
    expect(css).toContain('--color-stage-fruiting: #F28C28;');
    expect(css).toContain('--space-md: 16px;');
    expect(css).toContain('--font-display: "Montserrat", sans-serif;');
  });
});
