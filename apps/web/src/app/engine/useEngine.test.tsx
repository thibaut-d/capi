import 'fake-indexeddb/auto';
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetEngineData } from './data';
import { useEngine } from './useEngine';

const lyon = { name: 'Lyon', country: 'FR', lat: 45.7, lon: 4.9, alt: 200, south: false, tn: Array(12).fill(8), tm: Array(12).fill(14), lastFrost: 82, firstFrost: 321, frostBasis: 'measured' };
const files: Record<string, unknown> = {
  '/varieties.index.json': [{ id: 'quickfire', crop: 'chili', kind: 'variety', name: { fr: 'QuickFire' }, access: 'free', scores: {}, needs: {} }],
  '/climate.index.json': [lyon],
  '/engine.config.json': { season: { gddBaseC: 10 } },
};

describe('useEngine', () => {
  beforeEach(() => {
    resetEngineData();
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({ ok: true, status: 200, json: async () => files[url] })));
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('charge les données, sans profil, puis enregistre le profil et retrouve la ville', async () => {
    const { result } = renderHook(() => useEngine());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.profile).toBeUndefined();
    expect(result.current.data!.varieties).toHaveLength(1);
    await act(() => result.current.saveProfile({ schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: new Date().toISOString() }));
    expect(result.current.profile?.city?.name).toBe('Lyon');
    expect(result.current.city?.lat).toBe(45.7);
  });
});
