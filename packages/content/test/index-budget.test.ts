import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { buildVarietyIndex } from '../src/index-light';
import { loadContent } from '../src/node';

describe('budget de l’index léger (spec catalogue § 8)', () => {
  it('garde le catalogue réel sous les 2 Mio du cache et préserve chaque nom', () => {
    const { varieties, crops } = loadContent();
    const index = buildVarietyIndex(varieties, crops);
    const json = JSON.stringify(index);
    expect(Buffer.byteLength(json)).toBeLessThanOrEqual(2 * 1024 * 1024);
    expect(gzipSync(json).length).toBeLessThanOrEqual(150 * 1024);
    const names = new Map(varieties.map((v) => [v.id, v.name]));
    for (const { id, name } of index) {
      const original = names.get(id)!;
      expect(name.fr).toBe(original.fr);
      expect(name.en ?? name.fr).toBe(original.en ?? original.fr);
      if (original.en === original.fr) expect(name.en).toBeUndefined();
    }
  });

  it('≤ 150 Ko gzip pour 1 500 variétés', () => {
    const c = loadContent();
    const base = c.varieties.find((v) => v.id === 'carolina-reaper')!;
    const synthetic = Array.from({ length: 1500 }, (_, i) => ({ ...base, id: `v-${i}`, name: { fr: `Variété ${i}` } }));
    const bytes = gzipSync(JSON.stringify(buildVarietyIndex(synthetic, c.crops))).length;
    expect(bytes).toBeLessThanOrEqual(150 * 1024);
  });
});
