// Des écrans d'une page de parcours à ce qui s'affiche (spec « guide en écrans », § 3). Même rôle que
// `page-body.ts` : traduire et mettre en forme ; les composants de `src/ui/**` reçoivent ces objets
// tels quels (AGENTS.md § 6, règle 5). Le `brief` d'une page n'est jamais lu ici.
import { imageCreditOf } from './fiche';
import { pick, type ImageEntry, type Lang, type Organism, type Page } from '@capi/content';
import type { UiKey } from '../i18n/ui';
import { pageBlockViews, type PageBlockView } from './page-body';
import { frenchSpacing } from './typography';

type Translate = (key: UiKey) => string;
type ImageView = { src: string; alt: string; width: number; height: number; credit: string; creditUrl?: string; creditTitle?: string };

export type ScreenView = {
  id: string;
  title: string;
  text: string;
  /** Le chiffre clé : montré en très grand quand l'écran n'a pas d'image. */
  figure?: { value: string; unit?: string; label: string };
  image?: ImageView;
  comparison?: (ImageView & { label: string })[];
  icon?: string;
  block?: PageBlockView;
  details?: { text: string; sources: { title: string; url?: string; note: string }[] };
};

/** Le guide peut réutiliser les photos du catalogue, servies sous /images/varieties/.
 * Une photo de tiers porte son attribution ; une image générée (`license: generated`) est signalée comme telle
 * (charte graphique § 2). Une image `retired` n'est pas affichée : l'écran garde son chiffre ou son pictogramme. */
export const imageSrc = (path: string) => /^(guide|organisms|things)\//.test(path)
  ? `/images/${path}`
  : `/images/varieties/${path}`;

// Les anciennes fiches utilisent des unités françaises et des intervalles avec espaces insécables.
const figureUnits = new Map<string, UiKey>([
  ['jours', 'daysUnit'], ['semaines', 'weeksUnit'], ['mois', 'monthsUnit'], ['sur 5', 'outOfFive'],
]);

export function pageScreenViews(page: Page, lang: Lang, T: Translate, images: ImageEntry[], organisms: readonly Organism[] = []): ScreenView[] {
  const credit = (entry: ImageEntry) => {
    const source = imageCreditOf(entry, T as never);
    return { credit: source.label, ...(source.href ? { creditUrl: source.href, creditTitle: source.title! } : {}) };
  };
  const p = (x: Parameters<typeof pick>[0]) => pick(x, lang);
  const manifest = new Map(images.map((i) => [i.path, i]));
  const imageView = (path: string | undefined): ImageView | undefined => {
    const entry = path ? manifest.get(path) : undefined;
    if (!entry || entry.retired) return undefined;
    return { src: imageSrc(entry.path), alt: p(entry.alt), width: entry.width, height: entry.height, ...credit(entry) };
  };
  return page.screens.map((s): ScreenView => {
    const image = imageView(s.image);
    const unit = s.figure?.unit;
    const translatedUnit = lang === 'en' && unit ? figureUnits.get(unit) : undefined;
    const comparison = s.comparison?.flatMap((item) => {
      const photo = imageView(item.image);
      return photo ? [{ ...photo, label: frenchSpacing(p(item.label), lang) }] : [];
    });
    return {
      id: s.id,
      title: frenchSpacing(p(s.title), lang),
      text: p(s.text),
      ...(s.figure ? { figure: {
        value: lang === 'en' ? s.figure.value.replace(/(\d)\s+à\s+(?=\d)/gu, '$1–') : s.figure.value,
        ...(unit ? { unit: translatedUnit ? T(translatedUnit) : unit } : {}),
        label: p(s.figure.label),
      } } : {}),
      ...(image ? { image } : {}),
      ...(comparison?.length ? { comparison } : {}),
      ...(s.icon ? { icon: s.icon } : {}),
      ...(s.block ? { block: pageBlockViews([s.block], lang, T, organisms)[0]! } : {}),
      ...(s.details ? {
        details: {
          text: p(s.details.text),
          sources: s.details.sources.map((src) => ({ title: src.label, ...(src.url ? { url: src.url } : {}), note: `${T('gradeLabel')} ${src.grade}` })),
        },
      } : {}),
    };
  });
}

/** Durée de lecture, en minutes entières (au moins 1) : titres, textes et blocs, 150 mots par minute. */
export function readingMinutes(page: Page): number {
  const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
  let n = 0;
  for (const s of page.screens) {
    n += words(s.title.fr) + words(s.text.fr);
    if (s.block) {
      const b = s.block;
      const lines = b.kind === 'doDont' ? [...b.do, ...b.dont] : b.kind === 'lookalikes' ? b.items.map((i) => i.sign) : 'items' in b ? b.items : [b.text];
      for (const l of lines) n += words(l.fr);
    }
  }
  return Math.max(1, Math.round(n / 150));
}
