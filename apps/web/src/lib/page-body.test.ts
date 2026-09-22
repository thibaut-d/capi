import { describe, expect, it } from 'vitest';
import { pageSchema } from '@capi/content/schemas';
import { t } from '../i18n/ui';
import { pageBlockViews } from './page-body';
import fixture from './__fixtures__/page-six-kinds.json';

// Les six `kind` d'un corps de page, exercés sur une **page de fixture** — jamais sur une page
// publiée : on ne publie pas du contenu inventé pour faire passer un test. Ce que ce fichier
// garantit, c'est qu'aucun `kind` ne rend comme un autre et qu'aucun ne rend une carte vide
// (audit du 2026-09-22, § 2.3 : `callout` = `text`, `stepFlow` = `infoRow`, `doDont` tout en vert).
const page = pageSchema.parse(fixture);

describe('corps d’une page de guide', () => {
  it('accepte les six kind et leur donne six rendus distincts', () => {
    const views = pageBlockViews(page.body, 'fr', t('fr'));
    expect(views.map((v) => v.kind)).toEqual(['text', 'callout', 'keyPoints', 'infoRow', 'stepFlow', 'doDont']);
    // Chaque bloc rend au moins une chaîne : aucune carte vide ne peut sortir de la validation.
    for (const v of views) {
      const texts = v.kind === 'doDont' ? v.panels.flatMap((p) => p.items)
        : v.kind === 'stepFlow' ? v.steps
          : v.kind === 'callout' || v.kind === 'text' ? [v.text] : v.items.map((i) => i.text);
      expect(texts.length).toBeGreaterThan(0);
      expect(texts.every((x) => x.trim().length > 0)).toBe(true);
    }
  });

  it('sépare les deux polarités de doDont : ✓ vert pour « à faire », ✗ rouge pour « à éviter »', () => {
    const views = pageBlockViews(page.body, 'fr', t('fr'));
    const doDont = views.find((v) => v.kind === 'doDont');
    expect(doDont?.kind).toBe('doDont');
    if (doDont?.kind !== 'doDont') return;
    expect(doDont.panels).toEqual([
      { tone: 'green', mark: 'check', title: 'À faire', items: ['Arroser quand le substrat est sec en surface'] },
      { tone: 'red', mark: 'cross', title: 'À éviter', items: ['Laisser le pot dans une soucoupe pleine'] },
    ]);
  });

  it('ne rend qu’un seul panneau quand une seule polarité est remplie', () => {
    const only = pageBlockViews([{ kind: 'doDont', do: [], dont: [{ fr: 'Jamais ça' }] }], 'fr', t('fr'))[0];
    expect(only?.kind === 'doDont' && only.panels).toEqual([{ tone: 'red', mark: 'cross', title: 'À éviter', items: ['Jamais ça'] }]);
  });

  it('numérote les étapes et distingue keyPoints (✓) d’infoRow (→)', () => {
    const views = pageBlockViews(page.body, 'fr', t('fr'));
    const steps = views.find((v) => v.kind === 'stepFlow');
    expect(steps?.kind === 'stepFlow' && steps.steps).toEqual(['Première étape', 'Deuxième étape', 'Troisième étape']);
    const key = views.find((v) => v.kind === 'keyPoints');
    const info = views.find((v) => v.kind === 'infoRow');
    expect(key?.kind === 'keyPoints' && key.items.every((i) => i.icon === 'check')).toBe(true);
    expect(info?.kind === 'infoRow' && info.items.every((i) => i.icon === 'arrow')).toBe(true);
  });

  it('suit la langue de la page, et retombe sur le français sans anglais', () => {
    const en = pageBlockViews(page.body, 'en', t('en'));
    expect(en[0]?.kind === 'text' && en[0].text).toBe('An ordinary paragraph.');
    expect(en.find((v) => v.kind === 'doDont')?.kind === 'doDont').toBe(true);
    const fallback = pageBlockViews([{ kind: 'text', text: { fr: 'Sans anglais' } }], 'en', t('en'))[0];
    expect(fallback?.kind === 'text' && fallback.text).toBe('Sans anglais');
  });
});

describe('schéma du corps de page', () => {
  const body = (block: unknown) => pageSchema.safeParse({ ...page, body: [block] });
  it('refuse un callout écrit avec items au lieu de text (la carte sortait vide en production)', () => {
    expect(body({ kind: 'callout', items: [{ fr: 'Perdu' }] }).success).toBe(false);
    expect(body({ kind: 'callout', text: { fr: 'Gardé' } }).success).toBe(true);
  });
  it('refuse un bloc de liste sans items, et un doDont sans « do » ni « dont »', () => {
    expect(body({ kind: 'keyPoints' }).success).toBe(false);
    expect(body({ kind: 'stepFlow', items: [] }).success).toBe(false);
    expect(body({ kind: 'doDont', do: [], dont: [] }).success).toBe(false);
    expect(body({ kind: 'doDont', do: [{ fr: 'Ça' }] }).success).toBe(true);
  });
  it('refuse un kind inconnu et une clé inconnue', () => {
    expect(body({ kind: 'carousel', items: [{ fr: 'x' }] }).success).toBe(false);
    expect(body({ kind: 'text', text: { fr: 'x' }, items: [{ fr: 'y' }] }).success).toBe(false);
  });
});
