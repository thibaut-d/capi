// Les chapitres du guide (guide-plan.md § 1 bis) rendus pour l'écran : chaque entrée d'une section
// (id de page, de parcours, de chose, d'organisme ou clé de catalogue) devient une carte. Fonctions
// pures, testées ; la page Astro ne fait que les appeler avec ses collections. Seul le publié se montre :
// un chapitre sans élément publié n'est pas routé et Explorer l'annonce « En préparation ».
import { pick, type Chapter, type ImageEntry, type Lang, type Organism, type Page, type Path, type Thing } from '@capi/content';
import { CHAPTER_IDS, type ChapterId } from '@capi/domain';
import type { UiKey } from '../i18n/ui';
import { isPublished } from './guide';
import { frenchSpacing } from './typography';

type Translate = (key: UiKey) => string;

export type ChapterCardView = {
  id: string;
  href: string;
  title: string;
  lead: string;
  icon: string;
  /** Un mot discret au-dessus du titre (« Parcours »), quand la carte n'ouvre pas une page seule. */
  tag?: string;
  image?: { src: string; width: number; height: number };
};
export type ChapterSectionView = { id: string; title: string; cards: ChapterCardView[] };
export type ChapterView = { id: string; title: string; question: string; sections: ChapterSectionView[] };

export type ChapterContent = {
  pages: Page[];
  paths: Path[];
  things: Thing[];
  organisms: Organism[];
  images: ImageEntry[];
};

/** Les catalogues qu'un chapitre cite par clé : leur adresse sous `/<lang>/guide/` et leurs libellés. */
const CATALOGUES: Record<string, { to: string; titleKey: UiKey; leadKey: UiKey; icon: string }> = {
  'pot-et-sol': { to: 'pot-et-sol', titleKey: 'thingsTitle', leadKey: 'thingsLead', icon: 'pot' },
  betes: { to: 'betes', titleKey: 'beastsTitle', leadKey: 'beastsLead', icon: 'eye' },
  'plant-doctor': { to: 'mon-plant-a-un-probleme', titleKey: 'guideActionProblem', leadKey: 'doctorLead', icon: 'eye' },
};

/** La première image affichable d'une page : celle de son premier écran illustré (une image `retired` ne s'affiche pas). */
const pageImage = (page: Page, images: Map<string, ImageEntry>): ImageEntry | undefined => {
  for (const screen of page.screens) {
    const entry = screen.image ? images.get(screen.image) : undefined;
    if (entry && !entry.retired) return entry;
  }
  return undefined;
};

const withImage = (entry: ImageEntry | undefined): Pick<ChapterCardView, 'image'> =>
  entry ? { image: { src: `/images/${entry.path}`, width: entry.width, height: entry.height } } : {};

/** La carte d'une entrée, ou `undefined` si elle n'existe pas ou n'est pas publiée. L'ordre de résolution est celui de `relatedLinks`. */
export function chapterCard(item: string, content: ChapterContent, lang: Lang, T: Translate): ChapterCardView | undefined {
  const p = (x: Parameters<typeof pick>[0]) => frenchSpacing(pick(x, lang), lang);
  const images = new Map(content.images.map((i) => [i.path, i]));
  const page = content.pages.find((x) => x.id === item);
  if (page) {
    if (!isPublished(page)) return undefined;
    return { id: item, href: `/${lang}/guide/page/${item}/`, title: p(page.title), lead: p(page.summary), icon: 'book', ...withImage(pageImage(page, images)) };
  }
  const path = content.paths.find((x) => x.id === item);
  if (path) {
    const first = path.pages.map((id) => content.pages.find((x) => x.id === id)).find((x): x is Page => x !== undefined && isPublished(x));
    if (!first) return undefined;
    return { id: item, href: `/${lang}/guide/${item}/`, title: p(path.title), lead: p(path.intro), icon: 'book', tag: T('paths'), ...withImage(pageImage(first, images)) };
  }
  const thing = content.things.find((x) => x.id === item);
  if (thing) {
    if (thing.status !== 'published') return undefined;
    return { id: item, href: `/${lang}/guide/pot-et-sol/${item}/`, title: p(thing.title), lead: p(thing.lead), icon: 'pot', ...withImage(images.get(thing.image)) };
  }
  const organism = content.organisms.find((x) => x.id === item);
  if (organism) {
    if (organism.status !== 'published') return undefined;
    const role = organism.roles[0];
    return { id: item, href: `/${lang}/guide/betes/${item}/`, title: p(organism.title), lead: role ? p(role.when) : '', icon: 'eye', ...withImage(images.get(organism.image)) };
  }
  const catalogue = CATALOGUES[item];
  if (catalogue) return { id: item, href: `/${lang}/guide/${catalogue.to}/`, title: T(catalogue.titleKey), lead: T(catalogue.leadKey), icon: catalogue.icon };
  return undefined;
}

/** Le chapitre prêt à rendre : les entrées non publiées disparaissent, une section vide aussi. */
export function chapterView(chapter: Chapter, content: ChapterContent, lang: Lang, T: Translate): ChapterView {
  const sections = chapter.sections.flatMap((section): ChapterSectionView[] => {
    const cards = section.items.flatMap((item) => chapterCard(item, content, lang, T) ?? []);
    return cards.length > 0 ? [{ id: section.id, title: frenchSpacing(pick(section.title, lang), lang), cards }] : [];
  });
  return { id: chapter.id, title: frenchSpacing(pick(chapter.title, lang), lang), question: frenchSpacing(pick(chapter.question, lang), lang), sections };
}

/** Les chapitres qui ont au moins un élément publié : ceux qui sont routés et que Explorer ouvre en lien. */
export function openChapterIds(chapters: Chapter[], content: ChapterContent, lang: Lang, T: Translate): Set<ChapterId> {
  const known = new Set<string>(CHAPTER_IDS);
  return new Set(chapters
    .filter((chapter) => known.has(chapter.id) && chapterView(chapter, content, lang, T).sections.length > 0)
    .map((chapter) => chapter.id as ChapterId));
}
