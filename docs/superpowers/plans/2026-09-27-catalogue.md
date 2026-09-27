# Catalogue — plan d'implémentation

> **Pour les agents qui exécutent :** SOUS-SKILL REQUIS : superpowers:executing-plans (ou
> superpowers:subagent-driven-development), tâche par tâche. Étapes en cases (`- [ ]`).

**But :** recherche généraliste tolérante, liste filtrable et triable, classements publics,
comparaison en cartes côte à côte, place des familles — feature 2.

**Architecture :** fonctions pures dans `packages/domain/src/catalogue/` ; l'index léger porte les
champs de filtre ; les pages Astro rendent **toutes** les cartes (indexables) avec un `data-id` ; un
îlot React calcule quelles cartes montrer et dans quel ordre, et l'applique aux cartes statiques
(`hidden`, `style.order`) — une seule implémentation de la carte (`VarietyCard.astro`).

**Stack :** TypeScript strict, Vitest, Astro 7, React 19, Pagefind (API JS), i18next.

**Spec :** [docs/superpowers/specs/2026-09-27-catalogue-design.md](../specs/2026-09-27-catalogue-design.md).

**Prérequis :** le plan du moteur ([2026-09-27-recommendation-engine.md](2026-09-27-recommendation-engine.md))
est exécuté — ce plan réutilise `needs` dans l'index, le profil, `judgeOutdoor`, `heatBandOf` et les
pastilles de profil de l'écran « Chez moi ».

## Contraintes globales

Celles du plan du moteur s'appliquent telles quelles (couches, i18n, gate, git, pas de heredoc). En plus :
- **Les filtres ne modifient jamais le profil** (spec § 1).
- **Donnée absente ≠ mauvaise** : section « pas encore connu », jamais d'exclusion silencieuse.
- **Index léger ≤ 150 Ko gzip pour 1 500 variétés** (spec § 8), vérifié par test.
- Les pages restent lisibles **sans JavaScript** : toutes les cartes sont rendues côté serveur ;
  l'îlot n'ajoute que filtres, tris et recherche.

## Points d'attention de la revue

1. **Requête vide ou d'une lettre** : aucun résultat de variété, aucune erreur ; la liste complète
   reste. Test tâche 1.
2. **Nom avec apostrophe ou tiret** (« Bishop's Crown », « 7-Pot », « Ají dulce ») : trouvé tapé sans
   ponctuation et sans accent. Test tâche 1.
3. **Filtres qui ne laissent rien** : message « aucune variété » avec le filtre le plus restrictif à
   retirer, jamais une page blanche. Test tâche 7.
4. **Comparaison avec un id inconnu dans l'adresse** (lien partagé ancien) : l'id est ignoré, les
   autres cartes s'affichent. Test tâche 9.
5. **Classement avec moins de 3 variétés notées** : la page existe, dit qu'il y en a peu, et renvoie
   au catalogue. Test tâche 8.

---

### Tâche 1 : normalisation et recherche de variétés

**Fichiers :**
- Créer : `packages/domain/src/catalogue/search.ts`
- Test : `packages/domain/test/catalogue-search.test.ts`
- Modifier : `packages/domain/src/index.ts`

**Interfaces — produit :**
- `normalizeName(s: string): string`
- `editDistance(a: string, b: string): number` (Damerau-Levenshtein, transpositions adjacentes)
- `type SearchEntry = { id: string; kind: 'variety' | 'infoOnly' | 'family'; names: string[]; aliases: string[]; forms: string[]; taste?: number }`
- `type SearchHit = { id: string; kind: SearchEntry['kind']; match: 'exact' | 'alias' | 'form' | 'family' | 'fuzzy' }`
- `searchVarieties(entries: SearchEntry[], query: string, limit?: number): { hits: SearchHit[]; closest: string[] }` — `closest` (3 ids) seulement si `hits` est vide et la requête normalisée fait ≥ 3 caractères.

- [ ] **Étape 1 : tests qui échouent**

```ts
import { describe, expect, it } from 'vitest';
import { editDistance, normalizeName, searchVarieties, type SearchEntry } from '../src/catalogue/search';

const E: SearchEntry[] = [
  { id: 'carolina-reaper', kind: 'variety', names: ['Carolina Reaper'], aliases: ['HP22B'], forms: ['Carolina Reaper Chocolate'], taste: 3 },
  { id: 'bishops-crown', kind: 'variety', names: ["Bishop's Crown", 'Bonnet d’évêque'], aliases: [], forms: [], taste: 4 },
  { id: 'aji-charapita', kind: 'variety', names: ['Ají Charapita'], aliases: ['Charapita'], forms: [], taste: 5 },
  { id: 'aji-dulce', kind: 'variety', names: ['Ají dulce'], aliases: [], forms: [], taste: 4 },
  { id: 'habanero-orange', kind: 'variety', names: ['Habanero Orange'], aliases: ['orange habanero'], forms: [], taste: 4 },
  { id: '7-pot-primo', kind: 'variety', names: ['7 Pot Primo'], aliases: ['7-Pot Primo'], forms: [], taste: 3 },
  { id: 'pepper-x', kind: 'infoOnly', names: ['Pepper X'], aliases: [], forms: [] },
  { id: 'rocoto', kind: 'family', names: ['Rocoto'], aliases: [], forms: [] },
  { id: 'rocoto-turbo-pube', kind: 'variety', names: ['Rocoto Turbo Pube'], aliases: [], forms: [], taste: 4 },
];
const ids = (q: string) => searchVarieties(E, q).hits.map((h) => h.id);

describe('normalizeName', () => {
  it('accents, casse, ponctuation', () => {
    expect(normalizeName("Bishop's Crown")).toBe('bishops crown');
    expect(normalizeName('Habanéro')).toBe('habanero');
    expect(normalizeName('7-Pot  Primo')).toBe('7 pot primo');
  });
  it('mots vides, mais « ají » seulement quand il est seul à retirer', () => {
    expect(normalizeName('Piment Carolina Reaper')).toBe('carolina reaper');
    expect(normalizeName('Ají Charapita')).toBe('charapita');
    expect(normalizeName('Ají')).toBe('aji');
  });
});

describe('editDistance', () => {
  it('Damerau : une transposition coûte 1', () => {
    expect(editDistance('reaper', 'raeper')).toBe(1);
    expect(editDistance('reaper', 'reeper')).toBe(1);
    expect(editDistance('abc', 'abc')).toBe(0);
  });
});

describe('searchVarieties', () => {
  it('nom exact d’abord', () => expect(ids('carolina reaper')[0]).toBe('carolina-reaper'));
  it('fautes : une jusqu’à 5 lettres, deux au-delà', () => {
    expect(ids('carolina reeper')).toContain('carolina-reaper');
    expect(ids('charapitta')).toContain('aji-charapita');
    expect(ids('habanéro orange')).toContain('habanero-orange');
  });
  it('sans ponctuation ni accent', () => {
    expect(ids('bishops crown')).toContain('bishops-crown');
    expect(ids('7 pot primo')).toContain('7-pot-primo');
    expect(ids('aji dulce')).toContain('aji-dulce');
  });
  it('autre nom et forme', () => {
    expect(searchVarieties(E, 'hp22b').hits[0]).toMatchObject({ id: 'carolina-reaper', match: 'alias' });
    expect(searchVarieties(E, 'reaper chocolate').hits[0]).toMatchObject({ id: 'carolina-reaper', match: 'form' });
  });
  it('une base de famille ouvre la famille avant ses membres', () => {
    expect(searchVarieties(E, 'rocoto').hits[0]).toMatchObject({ id: 'rocoto', match: 'family' });
  });
  it('préfixe de 3 lettres', () => expect(ids('cha')).toContain('aji-charapita'));
  it('fiche information seulement trouvée', () => expect(ids('pepper x')).toEqual(['pepper-x']));
  it('rien : les 3 plus proches', () => {
    const r = searchVarieties(E, 'carolina ghost');
    expect(r.hits).toEqual([]);
    expect(r.closest).toHaveLength(3);
    expect(r.closest[0]).toBe('carolina-reaper');
  });
  it('requête vide ou d’une lettre : rien, sans erreur', () => {
    expect(searchVarieties(E, '').hits).toEqual([]);
    expect(searchVarieties(E, 'c').closest).toEqual([]);
  });
});
```

- [ ] **Étape 2 : lancer** `pnpm --filter @capi/domain test` — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `packages/domain/src/catalogue/search.ts` :

```ts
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
  if (qw.length === 1 && q.length >= 3 && nw.some((w) => w.startsWith(q) || (q.length >= 4 && editDistance(q, w) <= tolerance(q)))) return 'near';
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
  const hits = found.slice(0, limit).map(({ taste: _t, ...h }) => h);
  if (hits.length > 0 || q.length < 3) return { hits, closest: [] };
  const closest = entries
    .map((e) => ({ id: e.id, d: Math.min(...e.names.map((x) => editDistance(q, normalizeName(x)))) }))
    .sort((x, y) => x.d - y.d).slice(0, 3).map((x) => x.id);
  return { hits, closest };
}
```

Vérifier le cas « rocoto » : la famille a le nom exact « rocoto » ⇒ `match: 'family'` (branche
exacte d'une famille), RANK 3 ; « Rocoto Turbo Pube » est `fuzzy` (préfixe) ; la famille passe
devant ✓. Si un test échoue, corriger le code, pas le test — chaque test traduit une règle de la
spec § 3.

- [ ] **Étape 4 : vingt requêtes réelles** — ajouter un test qui charge le vrai contenu
  n'est pas possible dans le domaine (pas d'`@capi/content`) : l'écrire dans
  `packages/content/test/search-real.test.ts`, qui construit les `SearchEntry` depuis
  `loadContent().varieties` et `docs/content/variety-ids.json` (noms et alias de **toutes** les
  lignées, pas seulement des fiches publiées — lire la forme du fichier d'abord) et vérifie vingt
  couples requête → id attendu : dix noms vendeurs tels qu'écrits dans
  `docs/content/seed-catalogues.json` (champ du nom vendeur, prendre dix lignées à alias), cinq
  fautes (« carolina reeper », « charapitta », « habanéro », « scoth bonnet », « jalapenio »), cinq
  synonymes d'alias de `variety-ids.json`. Écrire la liste en dur dans le test, avec l'id attendu
  vérifié à la main dans `variety-ids.json`.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/catalogue/search.ts packages/domain/test/catalogue-search.test.ts packages/domain/src/index.ts packages/content/test/search-real.test.ts
git commit -m "Catalogue : recherche de variétés tolérante (normalisation, mots vides, Damerau-Levenshtein, ordre exact › alias › forme › famille › approché, trois plus proches), vingt requêtes réelles"
```

---

### Tâche 2 : l'index léger pour filtrer et chercher

**Fichiers :**
- Modifier : `packages/content/src/index-light.ts`
- Test : `packages/content/test/content.test.ts`, `packages/content/test/index-budget.test.ts`

**Interfaces — produit :** `VarietyIndexEntry` gagne :
`aliases: string[]`, `forms: string[]`, `colors: string[]`, `aromas: string[]`,
`tolerances: { cold?: Level; heat?: Level; shortSeason?: Level }`, `family?: string`,
`scoreMeta: Record<string, { grade?: string; estimated?: boolean }>`, `heightCm` (existant).

- [ ] **Étape 1 : tests qui échouent** — dans `content.test.ts` : l'entrée `carolina-reaper` a
  `aliases` non vide si la fiche en a, `colors` égal à `fruit.color.tags`, `scoreMeta.taste.grade`
  égal à `scores.taste.grade`. Dans `index-budget.test.ts` :

```ts
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { buildVarietyIndex } from '../src/index-light';
import { loadContent } from '../src/node';

describe('budget de l’index léger (spec catalogue § 8)', () => {
  it('≤ 150 Ko gzip pour 1 500 variétés', () => {
    const c = loadContent();
    const base = c.varieties.find((v) => v.id === 'carolina-reaper')!;
    const synthetic = Array.from({ length: 1500 }, (_, i) => ({ ...base, id: `v-${i}`, name: { fr: `Variété ${i}` } }));
    const bytes = gzipSync(JSON.stringify(buildVarietyIndex(synthetic, c.crops))).length;
    expect(bytes).toBeLessThanOrEqual(150 * 1024);
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.
- [ ] **Étape 3 : implémenter** — dans le `map` de `buildVarietyIndex`, ajouter les champs (lire le
  schéma `variety.ts` pour les chemins exacts : `aliases`, `forms[].name.fr`, `fruit.color.tags`,
  `taste.aromas.tags`, `traits.coldTolerance.level`, `traits.heatTolerance.level`,
  `traits.shortSeason.level`, `lineage.family` s'il existe, et pour chaque note `grade` et
  `estimated`). Omettre les champs vides (pas de `[]` ni `{}` inutiles) pour tenir le budget.
  Si le budget échoue : retirer d'abord `forms` et `aliases` dans un second fichier
  `/varieties.search.json` (même endpoint, autre fonction `buildSearchIndex`), et le dire dans la spec § 8.
- [ ] **Étape 4 : lancer** — VERT ; `pnpm --filter web build`.
- [ ] **Étape 5 : commit**

```
git add packages/content/src/index-light.ts packages/content/test/content.test.ts packages/content/test/index-budget.test.ts
git commit -m "Index léger : champs de filtre et de recherche (autres noms, formes, couleurs, arômes, tolérances, famille, grades), budget de 150 Ko gzip testé"
```

---

### Tâche 3 : filtres et tris

**Fichiers :**
- Créer : `packages/domain/src/catalogue/filter.ts`
- Test : `packages/domain/test/catalogue-filter.test.ts`

**Interfaces — produit :**

```ts
export type Level = 'low' | 'medium' | 'high';
export type CatalogueItem = {
  id: string; scores: Record<string, number>; heightCm?: [number, number];
  colors?: string[]; aromas?: string[]; decorative?: number;
  tolerances?: { cold?: Level; heat?: Level; shortSeason?: Level };
};
export type CatalogueFilters = {
  heat?: [HeatBand, HeatBand]; taste?: [number, number];
  size?: ('small' | 'medium' | 'large')[]; colors?: string[];
  aromas?: string[]; decorative?: boolean;
  earliness?: number; ease?: number; productivity?: number; smallContainer?: number; // note minimale
  cold?: boolean; heat_tol?: boolean; shortSeason?: boolean;                        // tolérance ≥ medium
};
export type SortKey = 'taste' | 'heat' | 'earliness' | 'ease' | 'productivity' | 'name';
export function sizeOf(heightCm: [number, number]): 'small' | 'medium' | 'large'; // haut de fourchette : ≤ 50 small, ≤ 100 medium
export function filterCatalogue<T extends CatalogueItem>(items: T[], f: CatalogueFilters): { shown: T[]; unknown: T[]; hiddenCount: number };
export function sortCatalogue<T extends CatalogueItem>(items: T[], key: SortKey, nameOf: (t: T) => string, lang: string): T[];
export function filtersToQuery(f: CatalogueFilters, sort: SortKey): string;   // « force=doux-moyen&gout=4-5&tri=gout »
export function queryToFilters(q: string): { filters: CatalogueFilters; sort: SortKey };
```

- [ ] **Étape 1 : tests qui échouent** — au moins : plage de force (réutiliser `heatBandOf` du
  moteur) ; plage de goût ; donnée absente pour un filtre réglé ⇒ `unknown`, pas `shown`, pas
  compté dans `hiddenCount` ; hors plage ⇒ `hiddenCount` ; couleurs = au moins une en commun ; taille
  par le haut de la fourchette ; note minimale ; tri par goût décroissant avec les absents en dernier ;
  tri par nom localisé ; aller-retour `filtersToQuery` → `queryToFilters` identique pour un filtre
  complet ; une requête inconnue (`?zzz=1`) donne des filtres vides sans erreur. Écrire chaque test
  avec des données explicites (trois à cinq `CatalogueItem`).
- [ ] **Étape 2 : lancer** — ÉCHEC.
- [ ] **Étape 3 : implémenter** en suivant exactement la même logique « réglé ? donnée présente ?
  dans la plage ? » que `rankForProfile` du moteur (`packages/domain/src/recommend/rank.ts`) : un
  axe réglé et une donnée absente ⇒ `unknown` ; un axe réglé hors plage ⇒ `hiddenCount++` ;
  sinon `shown`. Mots de l'adresse : force `doux|moyen|fort|superhot` (↔ `mild|medium|hot|superhot`),
  goût `1-5`, taille `petite|moyenne|grande`, tri `gout|force|precocite|facilite|productivite|nom`.
- [ ] **Étape 4 : lancer** — VERT ; exporter.
- [ ] **Étape 5 : gate + commit** (`git add` des deux fichiers et de `index.ts`) :
  « Catalogue : filtres en plages, section « pas encore connu », tris, état des filtres dans l'adresse ».

---

### Tâche 4 : classements

**Fichiers :**
- Créer : `packages/domain/src/catalogue/rankings.ts`
- Test : `packages/domain/test/catalogue-rankings.test.ts`

**Interfaces — produit :**

```ts
export type Ranking = { id: string; axis?: string; trait?: string; where?: Record<string, { min?: number; max?: number }> };
export type RankingItem = CatalogueItem & { scoreMeta?: Record<string, { grade?: string; estimated?: boolean }> };
export type RankedRow<T> = { item: T; value: number; estimated: boolean; grade?: string };
export function rankCatalogue<T extends RankingItem>(items: T[], r: Ranking): RankedRow<T>[];
```

Règles (spec § 5) : valeur = `scores[axis]` (ou `decorative` pour `trait: 'plant.decorative'`) ;
`where` filtre sur d'autres notes (bornes incluses) ; absents exclus ; tri par **valeur arrondie**
décroissante, puis **prouvées avant estimées**, puis valeur exacte, puis grade (A avant E), puis id.

- [ ] **Étape 1 : tests** — un 5 estimé passe **après** un 5 prouvé et **avant** un 4 prouvé ; un 4,5
  estimé et un 4,5 prouvé : arrondis à 5 tous deux (`Math.round`), le prouvé d'abord ; `where`
  (meilleurs doux : `heat.max = 2`) exclut un 2,5 ; décoratif lu dans `decorative`.
- [ ] **Étapes 2-4** : lancer (ÉCHEC), implémenter, lancer (VERT).
- [ ] **Étape 5 : commit** — « Catalogue : classements, estimées après prouvées à note arrondie égale ».

---

### Tâche 5 : badges de comparaison

**Fichiers :**
- Créer : `packages/domain/src/catalogue/compare.ts`
- Test : `packages/domain/test/catalogue-compare.test.ts`

**Interfaces — produit :**

```ts
export type BadgeKind = 'tastiest' | 'hottest' | 'earliest' | 'smallest' | 'bestSmallPot' | 'easiest';
export type Badge = { id: string; kind: BadgeKind; estimated: boolean };
export function compareBadges(items: RankingItem[]): { badges: Badge[]; identical: string[] };
```

Règles (spec § 6) : pour chaque axe (taste, heat, earliness, ease, smallContainer ; `smallest` = haut
de `heightCm` le plus bas), le badge va à la meilleure variété **seulement si elle dépasse toutes les
autres d'au moins un palier** (1 point de note, ou 1 cran de `heatBandOf` pour la force, ou 20 cm pour
la taille) ; aucun badge si une variété n'a pas la donnée ; `estimated` recopié de `scoreMeta` ;
`identical` = axes où toutes les valeurs présentes arrondies sont égales.

- [ ] **Étape 1 : tests** — trois variétés goût 5 / 4 / 4 ⇒ badge `tastiest` ; 5 / 4,5 / 4 ⇒ aucun
  (écart < 1 avec la 2ᵉ) ; une variété sans goût ⇒ aucun badge goût ; force 1 (doux) / 5 (superhot) ⇒
  `hottest` ; taille 30-45 / 60-100 ⇒ `smallest` ; goûts 4 / 4 ⇒ `identical` contient `taste`.
- [ ] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [ ] **Étape 5 : commit** — « Catalogue : badges de différence de la comparaison (un palier d'écart, jamais sur donnée absente) ».

---

### Tâche 6 : le champ de recherche généraliste

**Fichiers :**
- Créer : `apps/web/src/app/islands/SearchBox.tsx`, `SearchBox.test.tsx`
- Modifier : `apps/web/src/pages/[lang]/recherche.astro`, le layout `apps/web/src/layouts/Base.astro` (champ dans l'en-tête), `apps/web/src/i18n/locales/{fr,en}.json` et `apps/web/src/i18n/ui.ts` si les pages Astro ont leur propre dictionnaire (le lire)

**Comportement** (spec § 3) : un champ + trois pastilles **Tout · Variétés · Guide** (« Tout » par
défaut, gardée dans l'adresse `?q=…&portee=tout|varietes|guide`). Variétés : `searchVarieties` sur
`/varieties.index.json` (+ `/varieties.search.json` si la tâche 2 l'a créé) — cartes compactes, lien
vers la fiche ou la famille. Aucun résultat : « Pas encore dans le catalogue » + les 3 plus proches.
`infoOnly` : « connue, introuvable dans le commerce ». Guide : l'API JS de Pagefind
(`const pagefind = await import('/pagefind/pagefind.js'); await pagefind.search(q)`), 5 résultats
avec titre et extrait. « Tout » : 5 variétés puis 5 pages, chaque groupe avec « voir tout ›» (qui
change la portée). Frappe temporisée de 150 ms. Le champ de l'en-tête envoie vers `/<lang>/recherche?q=`.

**Barre en haut des pages Variétés et Guide** (spec § 3, décision du 2026-09-27) : le même
`SearchBox` reçoit une prop `scope` (`'varieties' | 'guide' | 'all'`) et une prop `inline`. Le placer
sous le titre de `apps/web/src/pages/[lang]/varietes/index.astro` (scope `varieties`, `inline` : la
frappe appelle le même filtrage que `CatalogueFilters` de la tâche 7 — partager l'état par un petit
store — et masque les cartes qui ne correspondent pas, via `searchVarieties`) et sous le titre de
l'index du guide et de ses pages (`apps/web/src/pages/[lang]/guide/`, scope `guide`, résultats
Pagefind sous le champ). Rendu serveur : un `<form action="/<lang>/recherche" method="get">` avec
`<input name="q">` et `<input type="hidden" name="portee">`, que l'îlot remplace — la barre existe
sans JavaScript. Si la tâche 7 n'est pas encore faite, la barre des variétés fait d'abord le filtrage
seule, puis la tâche 7 branche ses filtres sur le même store. Tests supplémentaires : sur la page
Variétés, taper « reaper » ne laisse visible que la carte Carolina Reaper sans changer de page ; sur
le guide, la portée présélectionnée est « Guide » ; le formulaire sans JS pointe vers
`/fr/recherche?q=…&portee=…`. Captures des deux pages, barre visible sans défiler à 390 px.

- [ ] **Étape 1 : test** (`SearchBox.test.tsx`, `fetch` et l'import Pagefind simulés) : « carolina
  reeper » affiche Carolina Reaper ; « zzzz » affiche « Pas encore dans le catalogue » et trois noms ;
  la portée « Guide » masque les variétés.
- [ ] **Étapes 2-4** : ÉCHEC, implémenter (remplacer le composant Pagefind actuel de
  `recherche.astro` par l'îlot `client:only="react"`), VERT.
- [ ] **Étape 5 : capture Playwright** (`apps/web/e2e/search.spec.ts`) : recherche avec résultats,
  recherche sans résultat ; gate complet ; commit :
  « Recherche généraliste : un champ, portée Tout · Variétés · Guide, variétés tolérantes et plus proches, guide par Pagefind ».

---

### Tâche 7 : la liste filtrable

**Fichiers :**
- Modifier : `apps/web/src/pages/[lang]/varietes/index.astro` (ajouter `data-id={v.id}` au conteneur de chaque carte ; retirer le commentaire « Pas de filtre ni de tri cliquable »)
- Créer : `apps/web/src/app/islands/CatalogueFilters.tsx`, `CatalogueFilters.test.tsx`
- Déplacer : les pastilles de profil de `ChezMoiScreen` (plan du moteur, tâche 13) vers `apps/web/src/app/components/RangeChips.tsx` si elles n'y sont pas, pour les partager (force, goût)

**Comportement** (spec § 4) : barre de quatre filtres (force, goût — `RangeChips` ; taille — trois
pastilles ; couleur — pastilles colorées sans texte, `aria-label` traduit) ; bouton « Plus de filtres »
ouvrant un panneau en deux groupes (Le piment : arômes, décoratif ; La culture : précocité, facilité,
productivité, petit pot — note minimale ; froid, chaleur, saison courte — cases) ; menu de tri. L'îlot
lit l'index, applique `filterCatalogue` + `sortCatalogue`, puis pour chaque carte statique :
`hidden` si non montrée, `style.order` selon le rang ; déplace les cartes `unknown` dans une section
repliée « Pas encore connu (N) » rendue par l'îlot sous la grille (en clonant les nœuds, pas en les
recréant). Compteur « N variétés · M hors de tes filtres ». Liste vide : « Aucune variété » + un
bouton qui retire le filtre le plus restrictif (celui dont le retrait rend le plus de variétés).
Pastille « chez toi » : si le profil a une ville, `judgeOutdoor` par carte, pastille ✅ / ⚠️ / ❌ posée
dans un emplacement prévu de la carte (`<span data-slot="home">` à ajouter à `VarietyCard.astro`,
vide côté serveur) ; filtre « pousse chez moi » (décoché). L'état vit dans l'adresse
(`filtersToQuery`, `history.replaceState`).

- [ ] **Étape 1 : test** : filtre goût 4-5 masque les cartes hors plage ; une variété sans goût va dans
  « Pas encore connu » ; tri par force réordonne ; liste vide ⇒ message + bouton ; l'adresse change.
- [ ] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [ ] **Étape 5 : captures** (`apps/web/e2e/catalogue.spec.ts`) : liste filtrée, panneau ouvert ; axe ;
  gate complet ; commit : « Catalogue : liste filtrable et triable sur les cartes statiques, pastille chez toi, adresse partageable ».

---

### Tâche 8 : pages de classement

**Fichiers :**
- Créer : `apps/web/src/pages/[lang]/varietes/classements/[id].astro`, `.../classements/index.astro`
- Modifier : `apps/web/src/i18n/ui.ts` (titres : « Les meilleurs goûts », « Les plus précoces »,
  « Les plus faciles », « Les meilleurs en petit pot », « Les plus décoratifs », « Les meilleurs
  piments doux », « Les meilleurs superhots », et l'anglais)

**Comportement** (spec § 5) : `getStaticPaths` = langues × `crop.rankings` ; slug en français
(`meilleurs-gouts`, `plus-precoces`, `plus-faciles`, `meilleurs-petits-pots`, `plus-decoratifs`,
`meilleurs-doux`, `meilleurs-superhots`) et en anglais (`best-taste`…) — une table dans le fichier de
page. `rankCatalogue` côté serveur ; chaque ligne : rang, carte, note, **grade** si prouvée, **tag
« estimé » et couleur à part** si estimée (jeton de couleur existant dans `packages/tokens` pour
l'« estimé » ; sinon en ajouter un, `pnpm build:tokens`). Moins de 3 lignes : un paragraphe « Peu de
variétés notées pour l'instant » + lien vers le catalogue. Page indexable, dans le sitemap. Index des
classements : les sept en cartes d'entrée (`EntryCard`).

- [ ] **Étape 1 : test** (`apps/web/src/lib/rankings.test.ts` sur la fonction de préparation des
  lignes, extraite dans `apps/web/src/lib/rankings.ts`) : estimées après prouvées à égalité, tag
  présent ; moins de 3 lignes ⇒ `sparse: true`.
- [ ] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [ ] **Étape 5** : capture d'un classement ; gate complet (Lighthouse compris : pages publiques) ;
  commit : « Catalogue : sept classements publics par langue, notes estimées après les prouvées, en couleur et tag « estimé » ».

---

### Tâche 9 : panier et comparaison

**Fichiers :**
- Créer : `apps/web/src/app/compare/basket.ts` (+ test), `apps/web/src/app/islands/CompareBar.tsx`, `apps/web/src/app/islands/CompareView.tsx` (+ test)
- Créer : `apps/web/src/pages/[lang]/varietes/comparer.astro`
- Modifier : `VarietyCard.astro` et la fiche `[id].astro` (bouton ➕ « Comparer » : `<button data-compare={id}>`, relié par `CompareBar`)

**Interfaces — produit :**
`basket.ts` : `getBasket(): string[]`, `addToBasket(id): { ids: string[]; replaced?: string }`,
`removeFromBasket(id)`, `onBasketChange(cb)` — `localStorage` clé `capi.compare`, **4 au plus**, lecture
et écriture dans `try/catch` (navigation privée : panier vide, rien ne casse).

**Comportement** (spec § 6) : barre fixe en bas « Comparer (N) ›» dès N ≥ 2 ; au 5ᵉ ajout, confirmation
« Remplacer {plus ancienne} ? ». Page `comparer?ids=a,b,c` : ids inconnus ignorés ; cartes en grand,
défilement horizontal (`scroll-snap`, une carte et demie visible à 390 px) ; badges de
`compareBadges` en tête de carte ; « N points identiques » replié ; `<details>` expert : tableau
complet (SHU, notes, grades, besoins du moteur) ; ligne « chez toi » si ville connue.

- [ ] **Étape 1 : tests** — `basket.test.ts` : 5 ajouts ⇒ 4 gardés, `replaced` = le plus ancien ;
  `localStorage` qui lève ⇒ panier vide, pas d'exception. `CompareView.test.tsx` : ids `a,zzz,b` ⇒
  deux cartes ; badge `tastiest` affiché sur la bonne carte.
- [ ] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [ ] **Étape 5** : capture de trois cartes comparées ; gate complet ; commit :
  « Comparaison : panier de 4 sur l'appareil, cartes côte à côte avec badges de différence, détail expert, adresse partageable ».

---

### Tâche 10 : familles dans la recherche (branchement)

**Fichiers :**
- Modifier : `packages/content/src/index-light.ts` (entrées `kind: 'family'` pour la recherche si
  `packages/content/families/*.json` existe), fiche `[id].astro` (lien « Famille : X ›» si `family`)

Le contenu des familles relève du chantier 6 : **ne rien rédiger**. Si aucun fichier de famille
n'existe, cette tâche ajoute seulement le code qui les lira (tester avec une fixture
`packages/content/__fixtures__/families/rocoto.json` de forme `{ id, name: { fr }, members: [ids] }`),
et la route `/[lang]/varietes/familles/[id].astro` ne génère aucune page. Test : avec la fixture,
`searchVarieties` sur l'index renvoie la famille en premier pour « rocoto ».

- [ ] Étapes : test (ÉCHEC) → implémentation → VERT → gate → commit « Catalogue : les familles branchées dans la recherche et sur la fiche (contenu au chantier 6) ».

---

### Tâche 11 : documents

- [ ] `SPEC.md` feature 2 → **socle** : liste, recherche, classements, comparaison ; `TODO.md` P3
  étape 4 cochée, chantier 1 étape 11 (recherche) cochée ; `docs/content/REDACTION.md` : une ligne
  « les `aliases` et `forms` d'une fiche nourrissent la recherche — y mettre toutes les graphies
  vendeurs rencontrées ». Commit : « Catalogue livré : SPEC.md, TODO, notice du rédacteur ».
