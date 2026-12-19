import { expect, it } from 'vitest';
import { familySchema } from '../schemas/family';
import { loadContent } from '../src/node';

it('une famille ne compte ni doublon, ni homonyme exclu, ni note collective', () => {
  const pilot = loadContent().families?.find(f => f.id === '7-pot');
  if (!pilot) throw new Error('Famille 7 Pot absente');
  expect(pilot.members).toContain('7-pot-douglah');
  expect(pilot.members).not.toContain('7-pot-elizabeth');
  expect(familySchema.safeParse({ ...pilot, members: [...pilot.members, ...pilot.members] }).success).toBe(false);
  expect(familySchema.safeParse({ ...pilot, members: [pilot.distinction.variety] }).success).toBe(false);
  expect(familySchema.safeParse({ ...pilot, scores: {} }).success).toBe(false);
});
