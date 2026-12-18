import { t } from '../i18n/ui';
import { describe, expect, it } from 'vitest';
import type { ImageEntry } from '@capi/content';
import { pageSchema } from '@capi/content/schemas';
import { pageScreenViews, readingMinutes } from './page-screens';

const T = ((k: string) => ({ doTitle: 'À faire', dontTitle: 'À éviter', gradeLabel: 'grade' })[k] ?? k) as never;
const page = pageSchema.parse({
  id: 'essai', domain: 'essai', title: { fr: 'Essai' }, level: 1, status: 'published',
  summary: { fr: 'Tu sauras essayer.' }, brief: { fr: 'Forme attendue : un secret de rédaction.' },
  screens: [
    { id: 'chiffre', title: { fr: 'Au chaud' }, text: { fr: 'Garde le terreau à 25 °C.' }, figure: { value: '25', unit: '°C', label: { fr: 'dans le terreau' } } },
    { id: 'image', title: { fr: 'Une graine' }, text: { fr: 'Pose-la à plat.', en: 'Lay it flat.' }, image: 'guide/essai/image.webp' },
    { id: 'nu', title: { fr: 'Patience' }, text: { fr: 'On attend.' },
      block: { kind: 'doDont', do: [{ fr: 'Brumise.' }], dont: [] },
      details: { text: { fr: 'Huit jours à 25 °C.' }, sources: [{ label: 'Essai de germination', url: 'https://exemple.org', grade: 'B' }] } },
  ],
});
const images: ImageEntry[] = [{ path: 'guide/essai/image.webp', alt: { fr: 'Une graine posée' }, license: 'CC0', author: 'Codex', sourceUrl: 'https://exemple.org/i', width: 1200, height: 900 }];

describe('pageScreenViews', () => {
  const views = pageScreenViews(page, 'fr', T, images);
  it('un écran sans image garde son chiffre clé', () => {
    expect(views[0]).toMatchObject({ figure: { value: '25', unit: '°C', label: 'dans le terreau' } });
    expect(views[0]!.image).toBeUndefined();
  });
  it('une image du manifeste devient une image avec son crédit', () => {
    expect(views[1]!.image).toMatchObject({ src: '/images/guide/essai/image.webp', alt: 'Une graine posée', credit: 'CC0', creditTitle: 'imageCredit : Codex · CC0' });
  });
  it('une image générée pour le site est signalée', () => {
    const gen = pageScreenViews(page, 'fr', T, [{ ...images[0]!, license: 'generated', prompt: 'une graine' }]);
    expect(gen[1]!.image!.credit).toBe('licenseGenerated');
  });
  it('un comparatif peut réutiliser une photo du catalogue et une photo du guide', () => {
    const guide = images[0]!;
    const variety = { ...guide, path: 'exemple/hero.webp' };
    const comparisonPage = pageSchema.parse({
      ...page,
      screens: [{
        id: 'fruits',
        title: { fr: 'Deux fruits' },
        text: { fr: 'Observe leur forme.' },
        comparison: [guide, variety].map(({ path }) => ({ image: path, label: { fr: 'Piment' } })),
      }],
    });

    const [screen] = pageScreenViews(comparisonPage, 'fr', T, [guide, variety]);
    expect(screen?.comparison?.map(({ src }) => src)).toEqual([
      '/images/guide/essai/image.webp',
      '/images/varieties/exemple/hero.webp',
    ]);
  });
  it('une image retirée n’est jamais affichée', () => {
    const retired = pageScreenViews(page, 'fr', T, [{ ...images[0]!, retired: true }]);
    expect(retired[1]!.image).toBeUndefined();
  });
  it('un écran nu reste titre + texte, son bloc et ses détails sont projetés', () => {
    expect(views[2]!.figure).toBeUndefined();
    expect(views[2]!.block).toMatchObject({ kind: 'doDont', panels: [{ tone: 'green', title: 'À faire' }] });
    expect(views[2]!.details).toEqual({ text: 'Huit jours à 25 °C.', sources: [{ title: 'Essai de germination', url: 'https://exemple.org', note: 'grade B' }] });
  });
  it('replie sur le français quand la langue manque', () => {
    const en = pageScreenViews(page, 'en', T, images);
    expect(en[0]!.text).toBe('Garde le terreau à 25 °C.');
    expect(en[1]!.text).toBe('Lay it flat.');
  });
  it('ne lit jamais le brief', () => {
    expect(JSON.stringify(views)).not.toContain('secret de rédaction');
  });
});

describe('readingMinutes', () => {
  it('au moins une minute', () => expect(readingMinutes(page)).toBe(1));
});

it('traduit les chiffres de repli du parcours anglais et conserve le français', () => {
  const example = pageSchema.parse({ ...page, screens: [
    { ...page.screens[0], figure: { value: '1 à 4', unit: 'semaines', label: { fr: 'au chaud', en: 'in warmth' } } },
    ...page.screens.slice(1),
  ] });
  expect(pageScreenViews(example, 'en', t('en'), [])[0]?.figure).toEqual({ value: '1–4', unit: 'weeks', label: 'in warmth' });
  expect(pageScreenViews(example, 'fr', t('fr'), [])[0]?.figure).toEqual({ value: '1 à 4', unit: 'semaines', label: 'au chaud' });
});
