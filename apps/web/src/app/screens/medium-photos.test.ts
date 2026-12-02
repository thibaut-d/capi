import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { licenseLabel, MEDIUM_PHOTOS } from './medium-photos';

type Entry = { path: string; license: string; author: string; sourceUrl?: string };
const manifest = JSON.parse(readFileSync(resolve(__dirname, '../../../../../packages/content/images.json'), 'utf8')) as Entry[];

describe('medium-photos', () => {
  it('reste identique au manifeste des images', () => {
    for (const photo of Object.values(MEDIUM_PHOTOS)) {
      const entry = manifest.find((e) => e.path === photo.path);
      expect(entry, photo.path).toBeDefined();
      expect({ author: entry?.author, license: entry?.license, sourceUrl: entry?.sourceUrl }).toEqual({ author: photo.author, license: photo.license, sourceUrl: photo.sourceUrl });
    }
  });
  it('écrit la licence avec sa version', () => {
    expect(licenseLabel('CC-BY-SA-2.0')).toBe('CC BY-SA 2.0');
    expect(licenseLabel('CC-BY-3.0')).toBe('CC BY 3.0');
  });
});
