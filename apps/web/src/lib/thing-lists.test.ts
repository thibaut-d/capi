import { describe, expect, it } from 'vitest';
import { GROWING_MEDIA, THING_USES } from '@capi/domain';
import { growingMedium, thingUse } from '@capi/content/schemas';

// Le domaine n'importe pas @capi/content (AGENTS.md § 6, règle 1) : il redéclare les ids figés.
// Ce test attrape toute dérive entre ses listes et les énumérations des schémas.
describe('listes du domaine et énumérations du contenu', () => {
  it('les usages sont les mêmes, dans le même ordre', () => {
    expect([...THING_USES]).toEqual([...thingUse.options]);
  });
  it('les milieux sont les mêmes, dans le même ordre', () => {
    expect([...GROWING_MEDIA]).toEqual([...growingMedium.options]);
  });
});
