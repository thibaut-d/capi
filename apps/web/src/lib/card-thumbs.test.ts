// Chaque photo de couverture plus large que la vignette en a une : la carte du catalogue la demande
// (variety-card.ts) et une vignette absente serait une image cassée (`pnpm --filter web thumbs`).
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import sharp from 'sharp';
import { THUMB_WIDTH } from './variety-card';

const root = resolve(__dirname, '../../public/images/varieties');
const heroes = readdirSync(root).filter((d) => existsSync(resolve(root, d, 'hero.webp')));

describe('vignettes des cartes', () => {
  it('existent pour chaque couverture plus large que la vignette', async () => {
    const missing: string[] = [];
    for (const d of heroes) {
      const { width } = await sharp(resolve(root, d, 'hero.webp')).metadata();
      if ((width ?? 0) > THUMB_WIDTH && !existsSync(resolve(root, d, `hero-${THUMB_WIDTH}.webp`))) missing.push(d);
    }
    expect(missing).toEqual([]);
  }, 60_000);
});
