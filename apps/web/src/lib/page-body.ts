// Du corps d'une page de guide à ce qui s'affiche. Module de page comme `fiche.ts` : il traduit et
// met en forme, les composants de `src/ui/**` reçoivent ces objets tels quels et ne connaissent ni
// le contenu ni l'i18n (AGENTS.md § 6, règle 5). Aucune chaîne visible n'est écrite ici.
//
// **Un rendu distinct et juste par `kind`** (audit du 2026-09-22, § 2.3) : `callout` n'est plus un
// paragraphe comme `text`, `stepFlow` est numéroté et ne se confond plus avec `infoRow`, et
// `doDont` sépare les deux polarités — un interdit ne s'affiche jamais coché en vert.
import { pick, type Lang, type Page } from '@capi/content';
import type { UiKey } from '../i18n/ui';

type Translate = (key: UiKey) => string;
export type Panel = { tone: 'green' | 'red'; mark: 'check' | 'cross'; title: string; items: string[] };

export type PageBlockView =
  | { kind: 'keyPoints'; items: { icon: string; text: string }[] }
  | { kind: 'infoRow'; items: { icon: string; text: string }[] }
  | { kind: 'stepFlow'; steps: string[] }
  | { kind: 'doDont'; panels: Panel[] }
  | { kind: 'callout'; text: string }
  | { kind: 'text'; text: string };

/**
 * Les blocs d'une page, prêts à rendre. Le schéma garantit déjà qu'aucun bloc n'est vide : ce qui
 * ressort ici est donc toujours affichable — un `doDont` sans « à faire » ne rend qu'un panneau
 * rouge, jamais un panneau vert vide.
 */
export function pageBlockViews(body: Page['body'], lang: Lang, T: Translate): PageBlockView[] {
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
    }
  });
}
