import { describe, expect, it } from 'vitest';

import { validateDraftCard } from '../../../scripts/lib/draft-card-schema.mjs';

const validCard = {
  source_file: 'fiche.png',
  format: 'A4',
  title: 'Air et eau',
  subtitle: '',
  charter: 'creme-pinceau',
  family: 'terreau',
  plan_page_guess: '',
  summary: 'Explique la porosité.',
  sections: [{ heading: 'Deux besoins', block_type: 'comparison', items: [], notes: '' }],
  images: [],
  text_density: { word_count_estimate: 20, longest_text_block_words: 5, verdict: 'faible' },
  key_messages: [],
  keep: [],
  avoid: [],
  issues: [],
  language: 'fr',
  batch: '2026-10-10-downloads',
  source_sha256: 'a'.repeat(64),
  sorting: {
    visual_reviewed: true,
    canonical_subject: 'equilibre-air-eau-substrat',
    editorial_value: 'utile',
    variant_group: 'equilibre-air-eau-substrat',
    primary_target: { kind: 'new-subject', domain: '11-terreau', subject: 'equilibre-air-eau-substrat' },
    related_subjects: [],
    merge_candidate: null,
    thematic_catalogue: null,
  },
};

describe('description de fiche brouillon', () => {
  it('accepte une ancienne description sans métadonnées de lot', () => {
    const legacy: Record<string, unknown> = structuredClone(validCard);
    delete legacy.batch;
    delete legacy.source_sha256;
    delete legacy.sorting;
    expect(validateDraftCard(legacy)).toEqual([]);
  });

  it('accepte une nouvelle description complètement classée', () => {
    expect(validateDraftCard(validCard)).toEqual([]);
  });

  it('refuse un lot classé sans lecture visuelle et avec un sujet libre', () => {
    const card = structuredClone(validCard);
    card.sorting.visual_reviewed = false;
    card.sorting.canonical_subject = 'Air et eau';
    expect(validateDraftCard(card).join('\n')).toContain('visual_reviewed');
    expect(validateDraftCard(card).join('\n')).toContain('canonical_subject');
  });
});
