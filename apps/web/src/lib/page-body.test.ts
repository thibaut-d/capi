import { describe, expect, it } from 'vitest';
import { organismSchema, pageSchema } from '@capi/content/schemas';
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
          : v.kind === 'callout' || v.kind === 'text' ? [v.text]
            : v.kind === 'lookalikes' ? v.items.map((i) => i.sign) : v.items.map((i) => i.text);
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

describe('bloc lookalikes — comparer les sosies en photos', () => {
  const organism = (id: string, title: string, sizeMm: [number, number]) => organismSchema.parse({
    id, title: { fr: title, en: `${title} (en)` }, latinName: 'Essai', image: `organisms/${id}.webp`, sizeMm,
    roles: [{ verdict: 'watch', when: { fr: 'Larves sur les racines.' } }], recognize: [{ fr: 'Petite mouche' }],
    where: { fr: 'Sur le terreau' }, action: { fr: 'Laisse sécher.' }, sources: [{ label: 'Une page', grade: 'C' }],
  });
  const organisms = [organism('sciaride', 'Sciaride', [3, 4]), organism('drosophile', 'Drosophile', [2, 2]), organism('phoride', 'Phoride', [1, 3])];
  const item = (organismId: string, verdict: string) => ({ organism: organismId, verdict, sign: { fr: `Signe ${organismId}`, en: `Sign ${organismId}` } });
  const block = (items: unknown[]) => ({ kind: 'lookalikes', items });
  const body = (items: unknown[]) => pageSchema.safeParse({ ...page, body: [block(items)] });

  it('résout chaque item : titre, photo, alt, taille, verdict en mot, repère et lien vers la fiche', () => {
    const parsed = body([item('sciaride', 'watch'), item('drosophile', 'harmless'), item('phoride', 'useful')]);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    const view = pageBlockViews(parsed.data.body, 'fr', t('fr'), organisms)[0];
    expect(view?.kind).toBe('lookalikes');
    if (view?.kind !== 'lookalikes') return;
    expect(view.items).toEqual([
      { title: 'Sciaride', image: '/images/organisms/sciaride.webp', alt: 'Sciaride', sizeLabel: '3 à 4 mm', scale: 1, verdict: 'watch', verdictLabel: 'À surveiller', sign: 'Signe sciaride', href: '/fr/guide/betes/sciaride/', openLabel: 'Voir la fiche' },
      { title: 'Drosophile', image: '/images/organisms/drosophile.webp', alt: 'Drosophile', sizeLabel: '2 mm', scale: 0.5, verdict: 'harmless', verdictLabel: 'Sans danger', sign: 'Signe drosophile', href: '/fr/guide/betes/drosophile/', openLabel: 'Voir la fiche' },
      { title: 'Phoride', image: '/images/organisms/phoride.webp', alt: 'Phoride', sizeLabel: '1 à 3 mm', scale: 0.75, verdict: 'useful', verdictLabel: 'Utile', sign: 'Signe phoride', href: '/fr/guide/betes/phoride/', openLabel: 'Voir la fiche' },
    ]);
  });

  it('suit la langue : titre, verdict, repère, taille et lien en anglais', () => {
    const parsed = body([item('sciaride', 'watch'), item('drosophile', 'useful')]);
    if (!parsed.success) throw new Error('fixture invalide');
    const view = pageBlockViews(parsed.data.body, 'en', t('en'), organisms)[0];
    if (view?.kind !== 'lookalikes') throw new Error('mauvais kind');
    expect(view.items[0]).toMatchObject({ title: 'Sciaride (en)', alt: 'Sciaride (en)', sizeLabel: '3 to 4 mm', verdictLabel: 'To watch', sign: 'Sign sciaride', href: '/en/guide/betes/sciaride/', openLabel: 'See the card' });
  });

  it('refuse un seul item et sept items, accepte de deux à six', () => {
    const many = (n: number) => Array.from({ length: n }, () => item('sciaride', 'watch'));
    expect(body(many(1)).success).toBe(false);
    expect(body(many(2)).success).toBe(true);
    expect(body(many(6)).success).toBe(true);
    expect(body(many(7)).success).toBe(false);
  });

  it('refuse un verdict inconnu, un repère vide et une clé en trop', () => {
    expect(body([item('sciaride', 'dangerous'), item('drosophile', 'watch')]).success).toBe(false);
    expect(body([{ ...item('sciaride', 'watch'), sign: { fr: '' } }, item('drosophile', 'watch')]).success).toBe(false);
    expect(body([{ ...item('sciaride', 'watch'), extra: 1 }, item('drosophile', 'watch')]).success).toBe(false);
  });

  it('échoue avec le nom de l’id si l’organisme manque (le validateur l’attrape avant)', () => {
    const parsed = body([item('fantome', 'watch'), item('sciaride', 'watch')]);
    if (!parsed.success) throw new Error('fixture invalide');
    expect(() => pageBlockViews(parsed.data.body, 'fr', t('fr'), organisms)).toThrow(/fantome/);
  });
});
