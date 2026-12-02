// Du corps d'une page de guide à ce qui s'affiche. Module de page comme `fiche.ts` : il traduit et
// met en forme, les composants de `src/ui/**` reçoivent ces objets tels quels et ne connaissent ni
// le contenu ni l'i18n (AGENTS.md § 6, règle 5). Aucune chaîne visible n'est écrite ici.
//
// **Un rendu distinct et juste par `kind`** (audit du 2026-09-22, § 2.3) : `callout` n'est plus un
// paragraphe comme `text`, `stepFlow` est numéroté et ne se confond plus avec `infoRow`, et
// `doDont` sépare les deux polarités — un interdit ne s'affiche jamais coché en vert.
import { pick, type Lang, type Organism, type Page } from '@capi/content';
import type { UiKey } from '../i18n/ui';
import { sizeLabel, sizeScales } from './size-label';

type Translate = (key: UiKey) => string;
export type Panel = { tone: 'green' | 'red'; mark: 'check' | 'cross'; title: string; items: string[] };

export type PageBlockView =
  | { kind: 'keyPoints'; items: { icon: string; text: string }[] }
  | { kind: 'infoRow'; items: { icon: string; text: string }[] }
  | { kind: 'stepFlow'; steps: string[] }
  | { kind: 'doDont'; panels: Panel[] }
  | { kind: 'callout'; text: string }
  | { kind: 'text'; text: string }
  | { kind: 'lookalikes'; items: LookalikeView[] };

/** Un sosie prêt à rendre : tout est déjà traduit, `LookalikeGrid` n'a rien à résoudre. */
export type LookalikeView = {
  title: string; image: string; alt: string; sizeLabel: string;
  /** Taille maximale rapportée à la plus grande du lot (0 à 1) : longueur de la barre d'échelle sous la photo. */
  scale: number;
  verdict: 'watch' | 'harmless' | 'useful'; verdictLabel: string; sign: string; href: string; openLabel: string;
};

export const verdictKey = { watch: 'verdictWatch', harmless: 'verdictHarmless', useful: 'verdictUseful' } as const;

/** Un organisme en carte de sosie : l'échelle, le verdict et le repère sont fournis par l'appelant. */
export function lookalikeView(organism: Organism, { verdict, sign, scale }: { verdict: LookalikeView['verdict']; sign: string; scale: number }, lang: Lang, T: Translate): LookalikeView {
  const title = pick(organism.title, lang);
  return {
    title, image: `/images/${organism.image}`, alt: title,
    sizeLabel: sizeLabel(organism.sizeMm, lang, T), scale,
    verdict, verdictLabel: T(verdictKey[verdict]), sign,
    href: `/${lang}/guide/betes/${organism.id}/`, openLabel: T('lookalikesOpen'),
  };
}

/**
 * Les blocs d'une page, prêts à rendre. Le schéma garantit déjà qu'aucun bloc n'est vide : ce qui
 * ressort ici est donc toujours affichable — un `doDont` sans « à faire » ne rend qu'un panneau
 * rouge, jamais un panneau vert vide.
 */
export function pageBlockViews(body: Page['body'], lang: Lang, T: Translate, organisms: readonly Organism[] = []): PageBlockView[] {
  const p = (x: Parameters<typeof pick>[0]) => pick(x, lang);
  return body.map((block): PageBlockView => {
    switch (block.kind) {
      case 'keyPoints':
        return { kind: 'keyPoints', items: block.items.map((item) => ({ icon: 'check', text: p(item) })) };
      case 'infoRow':
        return { kind: 'infoRow', items: block.items.map((item) => ({ icon: 'arrow', text: p(item) })) };
      case 'stepFlow':
        return { kind: 'stepFlow', steps: block.items.map((item) => p(item)) };
      case 'doDont':
        return {
          kind: 'doDont',
          panels: [
            ...(block.do.length > 0 ? [{ tone: 'green', mark: 'check', title: T('doTitle'), items: block.do.map((x) => p(x)) } as const] : []),
            ...(block.dont.length > 0 ? [{ tone: 'red', mark: 'cross', title: T('dontTitle'), items: block.dont.map((x) => p(x)) } as const] : []),
          ],
        };
      case 'callout':
        return { kind: 'callout', text: p(block.text) };
      case 'text':
        return { kind: 'text', text: p(block.text) };
      case 'lookalikes':
        return {
          kind: 'lookalikes',
          items: (() => {
            const found = block.items.map((item) => {
              const organism = organisms.find((o) => o.id === item.organism);
              if (!organism) throw new Error(`lookalikes : organisme « ${item.organism} » introuvable (le validateur de contenu aurait dû le refuser)`);
              return { item, organism };
            });
            const scales = sizeScales(found.map(({ organism }) => organism.sizeMm));
            return found.map(({ item, organism }, i) => lookalikeView(organism, { verdict: item.verdict, sign: p(item.sign), scale: scales[i]! }, lang, T));
          })(),
        };
    }
  });
}
