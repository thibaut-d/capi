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
/** Un auteur est court : un nom de semencier, pas une phrase. */
const MAX_WHO = 40;
const CLOSE: Record<string, string> = { '«': '»', '"': '"', '“': '”' };

const unquote = (q: string): string => q.replace(/^[«"“]\s*/, '').replace(/\s*[»"”]$/, '');

/**
 * Parcourt `text` hors guillemets : `onChar` reçoit chaque caractère avec sa position, et
 * seulement ceux qui ne sont pas entre guillemets — une parenthèse ou un point-virgule cité
 * (« grøn til rød (afhængigt af varianten) ») ne compte pas.
 */
function scanOutsideQuotes(text: string, onChar: (c: string, i: number) => void): void {
  let closing: string | undefined;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (closing) { if (c === closing) closing = undefined; continue; }
    if (CLOSE[c]) { closing = CLOSE[c]; continue; }
    onChar(c, i);
  }
}

/** Les parenthèses de premier niveau : début (espace qui précède comprise), fin, contenu. */
function topLevelParens(text: string): { from: number; to: number; inside: string }[] {
  const out: { from: number; to: number; inside: string }[] = [];
  let depth = 0;
  let open = -1;
  scanOutsideQuotes(text, (c, i) => {
    if (c === '(') { if (depth++ === 0) open = i; }
    else if (c === ')' && depth > 0 && --depth === 0) {
      let from = open;
      while (from > 0 && /\s/.test(text[from - 1]!)) from--;
      out.push({ from, to: i + 1, inside: text.slice(open + 1, i) });
    }
  });
  return out;
}

function splitOutsideQuotes(text: string, sep: string): string[] {
  const parts: string[] = [];
  let last = 0;
  scanOutsideQuotes(text, (c, i) => { if (c === sep) { parts.push(text.slice(last, i)); last = i + 1; } });
  parts.push(text.slice(last));
  return parts.map((p) => p.trim());
}

function parseGroup(inside: string): Quote[] {
  return splitOutsideQuotes(inside, ';').flatMap((part) => {
    const texts = [...part.matchAll(QUOTED)].map((m) => unquote(m[0]));
    if (texts.length === 0) return [];
    const head = /^([^«"“:]+?)\s*:\s*[«"“]/.exec(part)?.[1]?.trim();
    const who = head && head.length <= MAX_WHO ? head : undefined;
    return texts.map((text) => (who ? { who, text } : { text }));
  });
}

export function splitQuotes(text: string): SplitText {
  const quotes: Quote[] = [];
  let kept = '';
  let at = 0;
  for (const g of topLevelParens(text)) {
    if (!HAS_QUOTE.test(g.inside)) continue;
    quotes.push(...parseGroup(g.inside));
    kept += text.slice(at, g.from);
    at = g.to;
  }
  kept += text.slice(at);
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
