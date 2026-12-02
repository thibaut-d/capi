import { describe, expect, it } from 'vitest';
import { THING_USE_ICON, usesIcon } from './things';

describe('picto « À quoi ça sert »', () => {
  it('prend le picto de l’usage quand la chose n’en a qu’un', () => {
    expect(usesIcon(['aerate'])).toBe(THING_USE_ICON.aerate);
  });
  it('prend un picto neutre dès que la chose a plusieurs usages, jamais celui du premier', () => {
    expect(usesIcon(['retain', 'aerate'])).toBe('check');
  });
});
