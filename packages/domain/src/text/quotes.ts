/**
 * Citations de vendeurs incrustées dans un texte de fiche (décision du propriétaire du 2026-11-28,
 * docs/content/REDACTION.md § 7.9) : le texte visible dit l'idée en français, la citation exacte
 * et son auteur ne s'affichent que dans « Sources ».
 *
 * Les fiches écrites avant cette règle portent leurs citations entre parenthèses, à la suite de
 * l'idée : « Bordeaux (Bjarne's : « modnes til en flot bordeaux farve ») ». `splitQuotes` retire
 * chaque parenthèse qui contient une citation et la rend à part, avec son auteur quand la
 * parenthèse commence par « Nom : ». Une citation prise dans la phrase elle-même n'est pas
 * touchée : celle-là se réécrit dans le contenu.
 */
export type Quote = { who?: string; text: string };
export type SplitText = { text: string; quotes: Quote[] };

const QUOTED = /«\s*[^»]*?\s*»|"[^"]*"|“[^”]*”/g;
const HAS_QUOTE = /«[^»]*»|"[^"]*"|“[^”]*”/;
/** Une parenthèse sans parenthèse imbriquée, avec l'espace qui la précède. */
const PAREN = /\s*\(([^()]*)\)/g;
/** Un auteur est court : un nom de semencier, pas une phrase. */
const MAX_WHO = 40;

const unquote = (q: string): string => q.replace(/^[«"“]\s*/, '').replace(/\s*[»"”]$/, '');

function parseGroup(inside: string): Quote[] {
  return inside.split(/\s*;\s*/).flatMap((part) => {
    const texts = [...part.matchAll(QUOTED)].map((m) => unquote(m[0]));
    if (texts.length === 0) return [];
    const head = /^([^«"“:]+?)\s*:\s*[«"“]/.exec(part)?.[1]?.trim();
    const who = head && head.length <= MAX_WHO ? head : undefined;
    return texts.map((text) => (who ? { who, text } : { text }));
  });
}

export function splitQuotes(text: string): SplitText {
  const quotes: Quote[] = [];
  const kept = text.replace(PAREN, (whole, inside: string) => {
    if (!HAS_QUOTE.test(inside)) return whole;
    quotes.push(...parseGroup(inside));
    return '';
  });
  if (quotes.length === 0) return { text, quotes };
  const clean = kept
    // Typographie française : l'espace reste avant ; : ! ? — seule celle avant , . … tombe.
    .replace(/\s+([,.…])/g, '$1')
    .replace(/([,;])(?=[,;.])/g, '')
    .replace(/[,;]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return { text: clean, quotes };
}

/** Le texte visible seulement. */
export const withoutQuotes = (text: string): string => splitQuotes(text).text;
