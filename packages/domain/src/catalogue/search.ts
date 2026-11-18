// Recherche de variétés (spec catalogue § 3) : normalisation, tolérance aux fautes, ordre des résultats.
const STOP = new Set(['piment', 'piments', 'chili', 'chilli', 'chile', 'pepper', 'peppers', 'peperoncino', 'pimiento', 'de', 'du', 'd']);

export function normalizeName(s: string): string {
  const words = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  const kept = words.filter((w) => !STOP.has(w));
  // « ají » est un mot vide sauf quand il est le seul mot (la requête « aji » cherche les ajís).
  const noAji = kept.filter((w) => w !== 'aji');
  const out = (noAji.length > 0 ? noAji : kept).join(' ');
  // « Pepper X » : sans le mot vide il ne resterait que « x » — on garde alors tous les mots.
  return out.length >= 2 ? out : words.join(' ');
}

export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i]![j] = Math.min(d[i]![j]!, d[i - 2]![j - 2]! + 1);
    }
  }
  return d[a.length]![b.length]!;
}

export type SearchEntry = { id: string; kind: 'variety' | 'infoOnly' | 'family'; names: string[]; aliases: string[]; forms: string[]; taste?: number | undefined };
export type SearchHit = { id: string; kind: SearchEntry['kind']; match: 'exact' | 'alias' | 'form' | 'family' | 'fuzzy' };

const tolerance = (s: string) => (s.length <= 5 ? 1 : 2);

/** La requête correspond-elle à ce nom ? exact, préfixe (≥ 3), ou à une faute près — sur le nom entier ou mot à mot. */
function matches(q: string, name: string): 'exact' | 'near' | null {
  if (q === name) return 'exact';
  if (q.length >= 3 && name.startsWith(q)) return 'near';
  if (editDistance(q, name) <= tolerance(q)) return 'near';
  const qw = q.split(' '), nw = name.split(' ');
  if (qw.length > 1 && qw.length === nw.length && qw.every((w, i) => w === nw[i] || editDistance(w, nw[i]!) <= tolerance(w))) return 'near';
  // Un mot vide (« pepper », « chili »…) n'est resté dans `name` que par le repli de `normalizeName`
  // (garder tous les mots plutôt que descendre sous deux caractères, cas « Pepper X ») : un tel mot
  // n'est jamais un candidat à l'approché mot à mot, sous peine de faire correspondre « reaper » à
  // « pepper » (deux substitutions, dans la tolérance d'un mot de six lettres) sans rapport avec la requête.
  // Même raison pour la première lettre : une faute de frappe la garde presque toujours, alors que
  // deux fautes sur un mot court rapprochent des mots sans lien (« reaper » et « paper » de Hot
  // Paper Lantern). Le nom entier, lui, reste comparé sans cette condition plus haut.
  const meaningfulWords = nw.filter((w) => !STOP.has(w));
  if (qw.length === 1 && q.length >= 3 && meaningfulWords.some((w) => w.startsWith(q) || (q.length >= 4 && w[0] === q[0] && editDistance(q, w) <= tolerance(q)))) return 'near';
  return null;
}

const RANK: Record<SearchHit['match'], number> = { exact: 0, alias: 1, form: 2, family: 3, fuzzy: 4 };

export function searchVarieties(entries: SearchEntry[], query: string, limit = 50): { hits: SearchHit[]; closest: string[] } {
  const q = normalizeName(query);
  if (q.length < 2) return { hits: [], closest: [] };
  const found: (SearchHit & { taste: number })[] = [];
  for (const e of entries) {
    const n = e.names.map(normalizeName), a = e.aliases.map(normalizeName), f = e.forms.map(normalizeName);
    let match: SearchHit['match'] | null = null;
    if (n.some((x) => matches(q, x) === 'exact')) match = e.kind === 'family' ? 'family' : 'exact';
    else if (a.some((x) => matches(q, x) === 'exact')) match = 'alias';
    else if (f.some((x) => matches(q, x) === 'exact' || (q.split(' ').length > 1 && x.endsWith(q)))) match = 'form';
    else if (e.kind === 'family' && n.some((x) => matches(q, x))) match = 'family';
    else if ([...n, ...a, ...f].some((x) => matches(q, x))) match = 'fuzzy';
    if (match) found.push({ id: e.id, kind: e.kind, match, taste: e.taste ?? 0 });
  }
  // Une famille dont le nom est exactement la requête passe avant tout (« rocoto » ouvre la famille).
  found.sort((x, y) => RANK[x.match] - RANK[y.match] || y.taste - x.taste);
  const familyFirst = found.findIndex((h) => h.match === 'family');
  if (familyFirst > 0 && found[0]!.match !== 'exact') found.unshift(found.splice(familyFirst, 1)[0]!);
  const hits = found.slice(0, limit).map((h): SearchHit => ({ id: h.id, kind: h.kind, match: h.match }));
  if (hits.length > 0 || q.length < 3) return { hits, closest: [] };
  const closest = entries
    .map((e) => ({ id: e.id, d: Math.min(...e.names.map((x) => editDistance(q, normalizeName(x)))) }))
    .sort((x, y) => x.d - y.d).slice(0, 3).map((x) => x.id);
  return { hits, closest };
}
