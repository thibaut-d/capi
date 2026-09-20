import { describe, expect, it } from 'vitest';
import { useLangStore } from './lang';
import { i18n } from '../i18n';

describe('useLangStore', () => {
  it('démarre en français sous test', () => {
    expect(useLangStore.getState().lang).toBe('fr');
    expect(i18n.language).toBe('fr');
  });

  it('change la langue et la persiste', () => {
    useLangStore.getState().setLang('en');
    expect(useLangStore.getState().lang).toBe('en');
    expect(i18n.language).toBe('en');
    expect(JSON.parse(localStorage.getItem('capi.lang') ?? '{}').state.lang).toBe('en');
  });
});
