import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { buildVarietyIndex } from '../src/index-light';
import { loadContent } from '../src/node';

describe('budget de l’index léger (spec catalogue § 8)', () => {
  it('≤ 150 Ko gzip pour 1 500 variétés', () => {
    const c = loadContent();
    const base = c.varieties.find((v) => v.id === 'carolina-reaper')!;
    const synthetic = Array.from({ length: 1500 }, (_, i) => ({ ...base, id: `v-${i}`, name: { fr: `Variété ${i}` } }));
    const bytes = gzipSync(JSON.stringify(buildVarietyIndex(synthetic, c.crops))).length;
    expect(bytes).toBeLessThanOrEqual(150 * 1024);
  });
});
