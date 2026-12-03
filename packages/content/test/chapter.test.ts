import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { chapterSchema } from '../schemas';
import { loadContent } from '../src/node';

const template = (): Record<string, unknown> =>
  JSON.parse(readFileSync(new URL('../__templates__/chapter.json', import.meta.url), 'utf8')) as Record<string, unknown>;

describe('chapterSchema', () => {
  it('accepte le gabarit rempli', () => {
    const filled = { ...template(), id: 'semer', title: { fr: 'Semer' }, question: { fr: 'Comment réussir le départ ?' },
      sections: [{ id: 'semer', title: { fr: 'Semer' }, items: ['quand-semer'] }] };
    expect(chapterSchema.safeParse(filled).success).toBe(true);
  });
  it('accepte un chapitre sans section (« En préparation »)', () => {
    expect(chapterSchema.parse({ id: 'graines', title: { fr: 'Graines' }, question: { fr: 'Comment ?' } }).sections).toEqual([]);
  });
  it('refuse une section sans entrée, un identifiant mal formé et une clé inconnue', () => {
    const base = { id: 'semer', title: { fr: 'Semer' }, question: { fr: 'Comment ?' } };
    expect(chapterSchema.safeParse({ ...base, sections: [{ id: 's', title: { fr: 'S' }, items: [] }] }).success).toBe(false);
    expect(chapterSchema.safeParse({ ...base, sections: [{ id: 's', title: { fr: 'S' }, items: ['Pas Valide'] }] }).success).toBe(false);
    expect(chapterSchema.safeParse({ ...base, extra: 1 }).success).toBe(false);
  });
});

describe('chapitres du dépôt', () => {
  it('sont seize, et chaque entrée est unique dans sa section', { timeout: 60_000 }, () => {
    const { chapters } = loadContent();
    expect(chapters).toHaveLength(16);
    for (const c of chapters) for (const s of c.sections) expect(new Set(s.items).size, `${c.id}/${s.id}`).toBe(s.items.length);
  });
});
