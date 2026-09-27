# Moteur de recommandation — plan d'implémentation

> **Pour les agents qui exécutent :** SOUS-SKILL REQUIS : superpowers:subagent-driven-development
> (recommandé) ou superpowers:executing-plans, tâche par tâche. Les étapes sont des cases (`- [ ]`).

**But :** construire le moteur « quoi / où / quand » de la feature 6 — besoins des variétés au build,
jugement pur sur l'appareil, profil, écran « Chez moi » et lignes de la fiche.

**Architecture :** les besoins sont une fonction pure du domaine (`deriveNeeds`) appelée à la
construction de l'index léger ; le climat des villes est un référentiel généré par `tools/refs`
(`refs/climate/engine.json`) ; le jugement, le calendrier et le classement sont des fonctions pures de
`packages/domain/src/recommend` ; l'application lit l'index, le climat et le profil (Dexie) et rend.

**Stack :** TypeScript strict, Zod 4, Vitest, Astro 7 + îlots React 19, TanStack Router, Dexie,
i18next.

**Spec :** [docs/superpowers/specs/2026-09-27-recommendation-engine-design.md](../specs/2026-09-27-recommendation-engine-design.md) —
à lire en entier avant la première tâche. Méthode : [AGENTS.md](../../../AGENTS.md), [CLAUDE.md](../../../CLAUDE.md).

## Contraintes globales

- **Couches** (AGENTS.md § 6) : `packages/domain` n'importe ni React, ni DOM, ni Astro, ni Dexie, ni
  `@capi/content` ; ses entrées sont des **types structurels**. `apps/web/src/ui` ne connaît ni la
  base, ni le contenu : les îlots qui lisent le profil vont dans `apps/web/src/app/`.
- **Aucun chiffre du moteur en dur dans le code** : seuils, marges, estimations vivent dans le bloc
  `engine` de `packages/content/crops/chili.json`, chacun avec `reason` (et `sources` s'il est
  sourcé). Le code les reçoit en argument (`EngineConfig`).
- **Honnêteté** : un besoin est `sourced` ou `estimated` avec sa raison, ou absent ; un critère sans
  besoin rend `unknown`, jamais une valeur devinée ; un verdict qui repose sur une estimation porte
  `estimated: true` (affiché « ~ »).
- **i18n** : aucune chaîne visible en dur ; clés dans `apps/web/src/i18n/locales/{fr,en}.json` ;
  les `reason` des critères sont des **clés** (`season.ok`, `heat.coolNights`…), jamais des phrases.
- **Dates** : le moteur calcule en jour de l'année (1-365, sans année bissextile) dans le **repère
  nord** (hémisphère sud décalé de 182 jours) ; l'affichage est en quinzaines via `Intl`.
- **Gate** (AGENTS.md § 9) avant chaque commit qui touche du code : `pnpm lint`, `pnpm typecheck`,
  `pnpm test` ; en plus, pour les tâches marquées : `pnpm validate:content`, `pnpm build:refs`,
  `pnpm --filter web build`, `pnpm --filter web e2e`. Lire **chaque** code de sortie.
- **Git** : `git status` d'abord, `git add` de chemins explicites, message en français, jamais `-A`
  ni `commit -am` (sessions parallèles sur `main`). Pousser après chaque tâche verte.
- **Scripts** : jamais de heredoc dans Bash pour écrire un fichier ; outil Write (CLAUDE.md).

## Points d'attention de la revue

1. **Ville sans dates de gel** (220 villes synoptiques ou mensuelles) : la saison doit s'estimer
   depuis les Tn mensuelles et le verdict porter « ~ » — pas de crash, pas de `unknown` global. Test
   dans la tâche 5.
2. **Ville sans gel du tout** (tropiques, Canton : `frostDays: 0`) : saison sur toute l'année, semis
   direct possible, jamais « repiquage après la dernière gelée ». Test dans les tâches 5 et 7.
3. **Hémisphère sud** (69 villes, Hobart : dernière gelée le 25 juillet) : dates cohérentes, pas de
   saison négative. Tests dans les tâches 5 et 9.
4. **Variété sans espèce ni traits** (fiche `infoOnly`, espèce `other`) : aucun besoin, verdict « on
   ne sait pas », jamais ✅. Tests dans les tâches 3, 4 et 7.
5. **Profil vide et localisation absente** : l'écran « Chez moi » demande la ville et rien d'autre ;
   la fiche n'affiche pas la ligne « Dehors chez toi ». Tests dans les tâches 13 et 14.

---

## Carte des fichiers

| Fichier | Rôle |
| --- | --- |
| `packages/domain/src/recommend/types.ts` | contrat : `CheckStatus`, `Check`, `Verdict`, `Needs`, `Means`, `EngineConfig` |
| `packages/domain/src/recommend/height.ts` | existant ; `unknown` au lieu de `warn` quand la hauteur manque |
| `packages/domain/src/recommend/needs.ts` | `deriveNeeds` : traits de la fiche + estimations → besoins |
| `packages/domain/src/recommend/climate.ts` | `ClimateCity`, repère nord, interpolation, degrés-jours, repiquage sûr |
| `packages/domain/src/recommend/outdoor.ts` | `checkSeason`, `checkHeat`, `judgeOutdoor` (combinaison de moyens) |
| `packages/domain/src/recommend/indoor.ts` | `setupLightLevel`, `checkRootVolume`, `checkLight`, `judgeSetup` |
| `packages/domain/src/recommend/verdict.ts` | `verdictOf` : composition des critères |
| `packages/domain/src/recommend/calendar.ts` | `calendarFor` : semis, sortie, premiers fruits, rentrée |
| `packages/domain/src/recommend/rank.ts` | `rankForProfile` : filtres, sections, ordre |
| `packages/domain/src/profile/schema.ts` | `profileSchema`, `ProfileRepo` |
| `packages/content/schemas/crop.ts` | schéma du bloc `engine` |
| `packages/content/crops/chili.json` | valeurs du bloc `engine` |
| `packages/content/src/index-light.ts` | l'index porte `needs`, `decorative` |
| `tools/refs/src/climate/engine-cities.ts` | construit `refs/climate/engine.json` depuis les normales |
| `apps/web/src/pages/climate.index.json.ts` | sert le climat des villes à l'application |
| `apps/web/src/app/db.ts` | Dexie v2 : table `profile` |
| `apps/web/src/app/repos/DexieProfileRepo.ts` | dépôt du profil |
| `apps/web/src/app/engine/` | chargement des données, hook `useEngine` |
| `apps/web/src/app/screens/ChezMoiScreen.tsx` | porte B |
| `apps/web/src/app/islands/FicheChezToi.tsx` | porte A sur la fiche |

---

### Tâche 1 : le contrat du moteur

**Fichiers :**
- Modifier : `packages/domain/src/recommend/types.ts`
- Modifier : `packages/domain/src/recommend/height.ts`
- Modifier : `packages/domain/src/index.ts`
- Test : `packages/domain/test/height.test.ts`

**Interfaces :**
- Produit : `CheckStatus`, `Criterion`, `Check`, `Verdict`, `Basis`, `Need<T>`, `Needs`, `Means`,
  `MEANS`, `EngineConfig` — utilisés par toutes les tâches suivantes.

- [ ] **Étape 1 : remplacer `types.ts`**

```ts
// Le contrat du moteur (spec moteur § 5.1, extension de la spec socle § 11).
export type CheckStatus = 'ok' | 'warn' | 'no' | 'unknown';
export type Criterion = 'season' | 'heat' | 'height' | 'rootVolume' | 'light';
export type Basis = 'sourced' | 'estimated';

/** Un critère jugé. `reason` est une clé i18n. `strong` : `ok` avec une marge confortable (§ 5.1). */
export type Check = {
  criterion: Criterion;
  status: CheckStatus;
  reason: string;
  basis?: Basis;
  strong?: boolean;
  expert?: Record<string, number | string>;
};

/** ✅✅ · ✅ · ⚠️ · ❌ · ❔ (tout inconnu). */
export type Verdict = 'great' | 'good' | 'limited' | 'no' | 'unknown';

/** Un besoin de variété : la valeur, sa base, sa raison (clé ou texte court), ses sources. */
export type Need<T> = { value: T; basis: Basis; reason: string; sources?: string[] };

export type Needs = {
  /** Jours du repiquage au premier fruit mûr. */
  season?: Need<[number, number]>;
  heat?: Need<'low' | 'medium' | 'high'>;
  lateSeason?: Need<boolean>;
  overwinter?: Need<boolean>;
  /** Hauteur naturelle et, si connue, tolérance à la taille. */
  height?: Need<{ cm: [number, number]; pruning?: 'low' | 'medium' | 'high' }>;
  /** Volume minimal pour produire, et conseillé si connu (L). */
  pot?: Need<{ minL: number; recommendedL?: number }>;
  light?: Need<'low' | 'medium' | 'high' | 'veryHigh'>;
  /** Fruits mûrs observés derrière une fenêtre sans LED (axe fenêtre, événement M). */
  windowTested?: boolean;
};

export const MEANS = ['earlyStart', 'shelter', 'overwinter'] as const;
export type Mean = (typeof MEANS)[number];
export type Means = Partial<Record<Mean, boolean>>;

type Reasoned<T> = T & { reason: string; sources?: string[] | undefined };

/** Le bloc `engine` de crops/<crop>.json, vu du domaine (structurel : le domaine n'importe pas le contenu). */
export type EngineConfig = {
  season: Reasoned<{
    gddBaseC: number;
    gddPerDay: number;
    comfortMargin: number;
    transplantAfterFrostDays: number;
    nightMinC: number;
    seedlingAgeDays: number;
  }>;
  frost: Reasoned<{ tnThresholdC: number }>;
  heat: Reasoned<{ warnBelowC: number; noBelowC: number }>;
  earlyStart: Reasoned<{ gddSaved: number; extraSeedlingDays: number }>;
  shelter: Reasoned<{ extendDays: number; tempGainC: number }>;
  lateSeason: Reasoned<{ gddBaseC: number }>;
  overwinter: Reasoned<{ needGdd: [number, number] }>;
  potFromSmallContainerScore: Reasoned<{ byScore: Record<string, number> }>;
  lightLevels: Reasoned<{ byLedPpfd: { minPpfd: number; level: 'low' | 'medium' | 'high' | 'veryHigh' }[]; windowSouth: 'low' | 'medium'; windowOther: 'low' }>;
  estimates: {
    species: string;
    season?: [number, number] | undefined;
    heat?: 'low' | 'medium' | 'high' | undefined;
    lateSeason?: boolean | undefined;
    overwinter?: boolean | undefined;
    heightCm?: [number, number] | undefined;
    light?: 'low' | 'medium' | 'high' | 'veryHigh' | undefined;
    reason: string;
    sources?: string[] | undefined;
  }[];
};

/** Hauteur utile dérivée d'un setup (inchangé). */
export type Derived<T> = { valueCm: T; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] };
/** `pruningTolerance` est facultatif : un trait sans source ne s'écrit pas (décision du 2026-09-23). */
export type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance?: 'low' | 'medium' | 'high' | undefined };
```

- [ ] **Étape 2 : écrire le test qui échoue** — dans `packages/domain/test/height.test.ts`, remplacer
  les attentes `status: 'warn'` des cas « hauteur inconnue » et « pruningTolerance absent » par
  `status: 'unknown'` :

```ts
it('hauteur inconnue : unknown, pas warn', () => {
  expect(checkHeight(reaper, { schemaVersion: 1, environment: { kind: 'shelf' } }, false))
    .toMatchObject({ criterion: 'height', status: 'unknown', reason: 'height.unknown' });
});
it('taille acceptée mais tolérance inconnue : unknown', () => {
  expect(checkHeight({ heightCm: [60, 100] }, shelf, true))
    .toMatchObject({ status: 'unknown', expert: { missing: 'pruningTolerance' } });
});
it('marge confortable : ok strong', () => {
  expect(checkHeight(apache, { ...shelf, environment: { kind: 'shelf', usableHeightCm: 80 } }, false))
    .toMatchObject({ status: 'ok', strong: true });
});
```

- [ ] **Étape 3 : lancer** `pnpm --filter @capi/domain test` — attendu : ÉCHEC sur `unknown` et `strong`.

- [ ] **Étape 4 : modifier `height.ts`** — les deux `status: 'warn', reason: 'height.unknown'` deviennent
  `status: 'unknown'` ; le retour `height.fitsWithMargin` gagne `strong: true` :

```ts
return { criterion: 'height', status: 'ok', reason: 'height.fitsWithMargin', strong: true, expert };
```

- [ ] **Étape 5 : exporter** dans `packages/domain/src/index.ts`, remplacer la ligne des types du moteur :

```ts
export type {
  Check, CheckStatus, Criterion, Basis, Verdict, Need, Needs, Mean, Means, EngineConfig,
  VarietyHeightTraits, Derived,
} from './recommend/types';
export { MEANS } from './recommend/types';
```

- [ ] **Étape 6 : gate** `pnpm lint`, `pnpm typecheck`, `pnpm test` — attendu : tout vert (corriger tout
  appelant de `CheckStatus` dans `apps/web` qui ne gère pas `unknown`).

- [ ] **Étape 7 : commit**

```
git add packages/domain/src/recommend/types.ts packages/domain/src/recommend/height.ts packages/domain/src/index.ts packages/domain/test/height.test.ts
git commit -m "Moteur, contrat : statut unknown, marque strong, besoins, moyens et configuration de la culture (spec moteur § 5.1)"
```

---

### Tâche 2 : le bloc `engine` de la culture

**Fichiers :**
- Modifier : `packages/content/schemas/crop.ts`
- Modifier : `packages/content/crops/chili.json`
- Test : `packages/content/test/content.test.ts`

**Interfaces :**
- Consomme : `EngineConfig` (tâche 1) — le schéma Zod doit produire exactement cette forme.
- Produit : `crop.engine` validé, lu par `buildVarietyIndex` (tâche 4) et l'application (tâche 12).

- [ ] **Étape 1 : test qui échoue** — ajouter à `packages/content/test/content.test.ts` :

```ts
import type { EngineConfig } from '@capi/domain';

describe('crop.engine', () => {
  const chili = loadContent().crops.find((c) => c.id === 'chili')!;
  it('existe et chaque valeur dit sa raison', () => {
    const e = chili.engine!;
    for (const k of ['season', 'frost', 'heat', 'earlyStart', 'shelter', 'lateSeason', 'overwinter', 'potFromSmallContainerScore', 'lightLevels'] as const) {
      expect(e[k].reason.length, k).toBeGreaterThan(10);
    }
    for (const row of e.estimates) expect(row.reason.length, row.species).toBeGreaterThan(10);
  });
  it('a la forme attendue par le domaine', () => {
    const e: EngineConfig = chili.engine!;
    expect(e.season.gddBaseC).toBe(10);
  });
  it('ancres : les valeurs sourcées ne bougent pas par accident', () => {
    const e = chili.engine!;
    expect(e.season.nightMinC).toBe(10);        // Mercado 1997, Pressman 1998
    expect(e.heat.warnBelowC).toBe(15);         // Rylski & Spigelman 1982
    expect(e.overwinter.needGdd).toEqual([700, 900]); // Wubs 2010 : 88 j à 18 °C, 64 j à 24 °C
  });
});
```

(`loadContent` est déjà importé en tête du fichier ; sinon `import { loadContent } from '../src/node';`.)

- [ ] **Étape 2 : lancer** `pnpm --filter @capi/content test` — attendu : ÉCHEC (`engine` absent du schéma).

- [ ] **Étape 3 : schéma** — dans `crop.ts`, avant `export const cropSchema`, ajouter :

```ts
const reasoned = <T extends z.ZodRawShape>(shape: T) =>
  z.object({ ...shape, reason: z.string().min(10), sources: z.array(z.string()).optional() });
const light4 = z.enum(['low', 'medium', 'high', 'veryHigh']);
const level3 = z.enum(['low', 'medium', 'high']);
const pair = z.tuple([z.number(), z.number()]);

/**
 * Les seuils et estimations du moteur (spec moteur §§ 3, 5) : jamais dans le code. Chaque entrée dit
 * pourquoi (`reason`) et, si elle est sourcée, d'où (`sources`, clés de short-season-notes et consorts).
 */
export const engineSchema = z.object({
  season: reasoned({
    gddBaseC: z.number(), gddPerDay: z.number().positive(), comfortMargin: z.number().min(1),
    transplantAfterFrostDays: z.number().int().nonnegative(), nightMinC: z.number(), seedlingAgeDays: z.number().int().positive(),
  }),
  frost: reasoned({ tnThresholdC: z.number() }),
  heat: reasoned({ warnBelowC: z.number(), noBelowC: z.number() }),
  earlyStart: reasoned({ gddSaved: z.number().nonnegative(), extraSeedlingDays: z.number().int().nonnegative() }),
  shelter: reasoned({ extendDays: z.number().int().nonnegative(), tempGainC: z.number().nonnegative() }),
  lateSeason: reasoned({ gddBaseC: z.number() }),
  overwinter: reasoned({ needGdd: pair }),
  potFromSmallContainerScore: reasoned({ byScore: z.record(z.string(), z.number().positive()) }),
  lightLevels: reasoned({
    byLedPpfd: z.array(z.object({ minPpfd: z.number().nonnegative(), level: light4 })).min(1),
    windowSouth: z.enum(['low', 'medium']), windowOther: z.literal('low'),
  }),
  estimates: z.array(z.object({
    species: z.string(), season: pair.optional(), heat: level3.optional(), lateSeason: z.boolean().optional(),
    overwinter: z.boolean().optional(), heightCm: pair.optional(), light: light4.optional(),
    reason: z.string().min(10), sources: z.array(z.string()).optional(),
  })).min(1),
});
```

et dans `cropSchema`, après `enums` : `engine: engineSchema.optional(),`.

- [ ] **Étape 4 : données** — ajouter à `packages/content/crops/chili.json` (clé de premier niveau) :

```json
"engine": {
  "season": {
    "gddBaseC": 10, "gddPerDay": 15, "comfortMargin": 1.25, "transplantAfterFrostDays": 14, "nightMinC": 10, "seedlingAgeDays": 56,
    "reason": "Degrés-jours base 10 °C, comme les villes de référence. gddPerDay estimé : un poivron standard mûrit après 930-1 110 °C·jour base 11 °C après plantation (OSU EM 9305, converti des °F-jours), soit environ 1 040-1 230 en base 10, pour ~75 jours de catalogue. Nuit minimale 10 °C : sous ce seuil le pollen des boutons se forme mal (Mercado 1997, Pressman 1998). Marge de 14 jours après la dernière gelée moyenne et plant de 8 semaines : estimés, pratique courante des fiches d'extension.",
    "sources": ["short-season-notes § 1 (OSU 2021, Mercado 1997, Pressman 1998)"]
  },
  "frost": { "tnThresholdC": 4, "reason": "Estimé et recalé par la tâche 5 : pour une ville sans dates de gel mesurées, la gelée moyenne est le jour où la Tn moyenne interpolée passe ce seuil (calé sur les villes à normales quotidiennes)." },
  "heat": { "warnBelowC": 15, "noBelowC": 10, "reason": "Nuits du mois le plus chaud. À 15 °C la nuit, on noue mais des fruits petits et sans graines (Rylski & Spigelman 1982) ; sous 10 °C, pollen malformé (Mercado 1997).", "sources": ["short-season-notes § 1"] },
  "earlyStart": { "gddSaved": 150, "extraSeedlingDays": 28, "reason": "Estimé : un plant de 12 semaines au lieu de 8 sort en boutons et gagne environ deux semaines d'été ; aucune étude chiffrée lue — à remplacer dès qu'une source est trouvée." },
  "shelter": { "extendDays": 21, "tempGainC": 2, "reason": "Estimé : serre froide ou tunnel, environ trois semaines gagnées à chaque bout de saison (spec saisie et dérivation § 3.5), nuits +2 °C (mur au sud, même source)." },
  "lateSeason": { "gddBaseC": 7, "reason": "Estimé : C. pubescens perd 20 % de croissance au frais contre 46 % pour les poivrons (de Swart 2007) ; on compte donc la chaleur à partir de 7 °C pour une variété qui mûrit à l'automne.", "sources": ["short-season-notes § 1 (de Swart 2007)"] },
  "overwinter": { "needGdd": [700, 900], "reason": "2ᵉ année : la plante est faite, il reste la phase nouaison → mûr, 88 jours à 18 °C et 64 jours à 24 °C de moyenne (Wubs 2010), soit 700-900 °C·jour base 10.", "sources": ["short-season-notes § 1 (Wubs 2010)"] },
  "potFromSmallContainerScore": { "byScore": { "5": 2, "4": 5, "3": 10, "2": 20, "1": 30 }, "reason": "Borne haute de chaque palier de la note « petit pot » (small-container-notes) : 5 ≤ 2 L, 4 ≤ 5 L, 3 ≤ 10 L, 2 ≤ 20 L ; 1 au-delà, pris à 30 L." },
  "lightLevels": {
    "byLedPpfd": [ { "minPpfd": 0, "level": "low" }, { "minPpfd": 250, "level": "medium" }, { "minPpfd": 400, "level": "high" }, { "minPpfd": 700, "level": "veryHigh" } ],
    "windowSouth": "medium", "windowOther": "low",
    "reason": "Estimé : aucun seuil de lumière sourcé pour la nouaison (window-production-notes : relation linéaire, pas de seuil). Paliers de PPFD de la vision § 10 ; une fenêtre au sud compte comme lumière moyenne, les autres comme faible."
  },
  "estimates": [
    { "species": "annuum", "season": [65, 85], "heat": "medium", "lateSeason": false, "overwinter": false, "heightCm": [40, 80], "light": "medium", "reason": "Ordre de grandeur des catalogues pour C. annuum (jalapeños 75-85 j Texas A&M, QuickFire 65 j AAS) ; hivernage peu utile pour les annuum à gros fruit." },
    { "species": "chinense", "season": [90, 120], "heat": "high", "lateSeason": false, "overwinter": true, "heightCm": [60, 120], "light": "high", "reason": "C. chinense : cycle long et exigeant en chaleur ; le moins tolérant des cinq espèces au frais et à l'eau (Ou 2011) ; vivace, se garde à l'intérieur." },
    { "species": "baccatum", "season": [80, 110], "heat": "medium", "lateSeason": false, "overwinter": true, "heightCm": [80, 150], "light": "high", "reason": "C. baccatum : cycle moyen à long, grand port, vivace ; tolère mieux le frais que chinense." },
    { "species": "frutescens", "season": [90, 120], "heat": "high", "lateSeason": false, "overwinter": true, "heightCm": [60, 120], "light": "high", "reason": "C. frutescens : cycle long, exigeant en chaleur, vivace." },
    { "species": "pubescens", "season": [120, 160], "heat": "low", "lateSeason": true, "overwinter": true, "heightCm": [100, 200], "light": "medium", "reason": "C. pubescens (rocotos) : très long mais tient le frais et mûrit à l'automne (de Swart 2007) ; vivace, produit mieux la 2ᵉ année." }
  ]
}
```

Puis **vérifier `estimates.season` contre les données** : lancer

```
node -e "const e=require('./docs/content/earliness-evidence.json');console.log(JSON.stringify(e).slice(0,400))"
```

pour voir la forme du fichier, puis écrire `tmp/check-season-estimates.mjs` (outil Write) qui, pour
chaque espèce, liste les jours à maturité **au repiquage** des observations de
`docs/content/earliness-evidence.json` et leur médiane. Si une médiane sort de la fourchette estimée
de plus de 10 jours, élargir la fourchette jusqu'à la couvrir et ajouter au `reason` « recalé sur N
observations de earliness-evidence.json (médiane X j) ». Ne jamais inventer : sans observation pour
une espèce, garder la fourchette et sa raison.

- [ ] **Étape 5 : lancer** `pnpm --filter @capi/content test` puis `pnpm validate:content` — attendu : vert.

- [ ] **Étape 6 : gate + commit**

```
git add packages/content/schemas/crop.ts packages/content/crops/chili.json packages/content/test/content.test.ts
git commit -m "Moteur : seuils et estimations dans crops/chili.json (bloc engine), chacun avec sa raison et ses sources"
```

---

### Tâche 3 : les besoins d'une variété (`deriveNeeds`)

**Fichiers :**
- Créer : `packages/domain/src/recommend/needs.ts`
- Test : `packages/domain/test/needs.test.ts`
- Modifier : `packages/domain/src/index.ts`

**Interfaces :**
- Consomme : `Needs`, `EngineConfig` (tâche 1).
- Produit : `deriveNeeds(v: NeedsInput, cfg: EngineConfig): Needs` et le type `NeedsInput`.

- [ ] **Étape 1 : test qui échoue** — `packages/domain/test/needs.test.ts` :

```ts
import { describe, expect, it } from 'vitest';
import { deriveNeeds } from '../src/recommend/needs';
import type { EngineConfig } from '../src/recommend/types';

const r = { reason: 'raison de test assez longue' };
export const cfg: EngineConfig = {
  season: { gddBaseC: 10, gddPerDay: 15, comfortMargin: 1.25, transplantAfterFrostDays: 14, nightMinC: 10, seedlingAgeDays: 56, ...r },
  frost: { tnThresholdC: 4, ...r },
  heat: { warnBelowC: 15, noBelowC: 10, ...r },
  earlyStart: { gddSaved: 150, extraSeedlingDays: 28, ...r },
  shelter: { extendDays: 21, tempGainC: 2, ...r },
  lateSeason: { gddBaseC: 7, ...r },
  overwinter: { needGdd: [700, 900], ...r },
  potFromSmallContainerScore: { byScore: { '5': 2, '4': 5, '3': 10, '2': 20, '1': 30 }, ...r },
  lightLevels: { byLedPpfd: [{ minPpfd: 0, level: 'low' }, { minPpfd: 250, level: 'medium' }, { minPpfd: 400, level: 'high' }, { minPpfd: 700, level: 'veryHigh' }], windowSouth: 'medium', windowOther: 'low', ...r },
  estimates: [
    { species: 'annuum', season: [65, 85], heat: 'medium', lateSeason: false, overwinter: false, heightCm: [40, 80], light: 'medium', reason: 'estimation annuum de test' },
    { species: 'pubescens', season: [120, 160], heat: 'low', lateSeason: true, overwinter: true, heightCm: [100, 200], light: 'medium', reason: 'estimation pubescens de test' },
  ],
};

describe('deriveNeeds', () => {
  it('prend le trait sourcé de la fiche', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [58, 72], from: 'transplant' } } }, cfg);
    expect(n.season).toEqual({ value: [58, 72], basis: 'sourced', reason: 'needs.fromVariety' });
  });
  it('ramène au repiquage un chiffre donné depuis le semis', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [120, 140], from: 'sowing' } } }, cfg);
    expect(n.season?.value).toEqual([64, 84]);
  });
  it('un trait estimé de la fiche reste estimé, avec son pourquoi', () => {
    const n = deriveNeeds({ chili: { species: 'annuum' }, traits: { maturationDays: { range: [70, 80], from: 'transplant', estimated: true, why: { fr: 'lignée voisine' } } } }, cfg);
    expect(n.season).toMatchObject({ basis: 'estimated', reason: 'lignée voisine' });
  });
  it("à défaut, estime depuis l'espèce", () => {
    const n = deriveNeeds({ chili: { species: 'pubescens' } }, cfg);
    expect(n.season).toEqual({ value: [120, 160], basis: 'estimated', reason: 'estimation pubescens de test' });
    expect(n.lateSeason?.value).toBe(true);
    expect(n.heat?.value).toBe('low');
  });
  it('coldTolerance de la fiche donne l’exigence en chaleur, inversée', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, traits: { coldTolerance: { level: 'high' } } }, cfg).heat?.value).toBe('low');
  });
  it('pot depuis potMinL, sinon depuis la note petit pot', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, traits: { potMinL: { value: 4 }, potRecommendedL: { range: [8, 12] } } }, cfg).pot?.value).toEqual({ minL: 4, recommendedL: 8 });
    expect(deriveNeeds({ chili: { species: 'annuum' }, scores: { smallContainer: { score: 4 } } }, cfg).pot?.value).toEqual({ minL: 5 });
  });
  it('fenêtre testée si un fruit mûr a été observé (événement M)', () => {
    expect(deriveNeeds({ chili: { species: 'annuum' }, evidence: { windowProduction: { events: ['F', 'N', 'M'] } } }, cfg).windowTested).toBe(true);
  });
  it('espèce inconnue et aucun trait : aucun besoin', () => {
    expect(deriveNeeds({ chili: { species: 'other' } }, cfg)).toEqual({});
    expect(deriveNeeds({}, cfg)).toEqual({});
  });
});
```

- [ ] **Étape 2 : lancer** `pnpm --filter @capi/domain test` — attendu : ÉCHEC (module absent).

- [ ] **Étape 3 : implémenter** `packages/domain/src/recommend/needs.ts` :

```ts
// Les besoins d'une variété (spec moteur § 3) : traits de la fiche d'abord, estimation par espèce à
// défaut, rien sinon. Appelée au build (index léger) : le résultat est le même partout.
import type { EngineConfig, Need, Needs } from './types';

type Estimable = { estimated?: boolean | undefined; why?: { fr: string } | undefined };
type Level = 'low' | 'medium' | 'high';

/** Ce que `deriveNeeds` lit d'une fiche — structurel, compatible avec le schéma v4. */
export type NeedsInput = {
  chili?: { species: string } | undefined;
  plant?: { heightCm: { range: readonly [number, number] } & Estimable } | undefined;
  scores?: { smallContainer?: { score: number } | undefined } | undefined;
  traits?: {
    maturationDays?: ({ range: readonly [number, number]; from: string } & Estimable) | undefined;
    coldTolerance?: ({ level: Level } & Estimable) | undefined;
    lateSeason?: ({ level: Level } & Estimable) | undefined;
    perennial?: ({ value: boolean } & Estimable) | undefined;
    pruningTolerance?: ({ level: Level } & Estimable) | undefined;
    potMinL?: ({ value: number } & Estimable) | undefined;
    potRecommendedL?: ({ range: readonly [number, number] } & Estimable) | undefined;
    lightNeed?: ({ level: 'low' | 'medium' | 'high' | 'veryHigh' } & Estimable) | undefined;
  } | undefined;
  evidence?: { windowProduction?: { events: readonly string[] } | undefined } | undefined;
};

const INVERT: Record<Level, Level> = { low: 'high', medium: 'medium', high: 'low' };

function fromTrait<T>(value: T, t: Estimable): Need<T> {
  return t.estimated ? { value, basis: 'estimated', reason: t.why?.fr ?? 'needs.estimatedInVariety' } : { value, basis: 'sourced', reason: 'needs.fromVariety' };
}

export function deriveNeeds(v: NeedsInput, cfg: EngineConfig): Needs {
  const t = v.traits ?? {};
  const est = cfg.estimates.find((e) => e.species === v.chili?.species);
  const fromEst = <T>(value: T | undefined): Need<T> | undefined =>
    value === undefined || !est ? undefined : { value, basis: 'estimated', reason: est.reason, ...(est.sources ? { sources: est.sources } : {}) };
  const out: Needs = {};

  if (t.maturationDays) {
    const shift = t.maturationDays.from === 'sowing' ? cfg.season.seedlingAgeDays : 0;
    const [a, b] = t.maturationDays.range;
    out.season = fromTrait([Math.max(1, a - shift), Math.max(1, b - shift)] as [number, number], t.maturationDays);
  } else {
    const s = fromEst(est?.season);
    if (s) out.season = s;
  }

  const heat = t.coldTolerance ? fromTrait(INVERT[t.coldTolerance.level], t.coldTolerance) : fromEst(est?.heat);
  if (heat) out.heat = heat;

  const late = t.lateSeason ? fromTrait(t.lateSeason.level === 'high', t.lateSeason) : fromEst(est?.lateSeason);
  if (late) out.lateSeason = late;

  const over = t.perennial ? fromTrait(t.perennial.value, t.perennial) : fromEst(est?.overwinter);
  if (over) out.overwinter = over;

  if (v.plant) {
    const cm = [...v.plant.heightCm.range] as [number, number];
    out.height = fromTrait({ cm, ...(t.pruningTolerance ? { pruning: t.pruningTolerance.level } : {}) }, v.plant.heightCm);
  } else if (est?.heightCm) {
    out.height = fromEst({ cm: est.heightCm })!;
  }

  if (t.potMinL) {
    out.pot = fromTrait({ minL: t.potMinL.value, ...(t.potRecommendedL ? { recommendedL: t.potRecommendedL.range[0] } : {}) }, t.potMinL);
  } else if (v.scores?.smallContainer) {
    const minL = cfg.potFromSmallContainerScore.byScore[String(Math.floor(v.scores.smallContainer.score))];
    if (minL !== undefined) out.pot = { value: { minL }, basis: 'estimated', reason: cfg.potFromSmallContainerScore.reason };
  }

  const light = t.lightNeed ? fromTrait(t.lightNeed.level, t.lightNeed) : fromEst(est?.light);
  if (light) out.light = light;

  if (v.evidence?.windowProduction?.events.includes('M')) out.windowTested = true;
  return out;
}
```

- [ ] **Étape 4 : exporter** `export { deriveNeeds } from './recommend/needs'; export type { NeedsInput } from './recommend/needs';` dans `index.ts`.

- [ ] **Étape 5 : lancer** `pnpm --filter @capi/domain test` — attendu : VERT. Puis gate (`lint`, `typecheck`, `test`).

- [ ] **Étape 6 : commit**

```
git add packages/domain/src/recommend/needs.ts packages/domain/test/needs.test.ts packages/domain/src/index.ts
git commit -m "Moteur : besoins d'une variété dérivés des traits de la fiche, estimés par espèce à défaut, absents sinon"
```

---

### Tâche 4 : les besoins dans l'index léger

**Fichiers :**
- Modifier : `packages/content/src/index-light.ts`
- Modifier : `apps/web/src/pages/varieties.index.json.ts`
- Test : `packages/content/test/content.test.ts`

**Interfaces :**
- Consomme : `deriveNeeds`, `NeedsInput` (tâche 3), `crop.engine` (tâche 2).
- Produit : `VarietyIndexEntry` gagne `needs: Needs` et `decorative?: number` ; signature
  `buildVarietyIndex(varieties: Variety[], crops: Crop[]): VarietyIndexEntry[]`.

- [ ] **Étape 1 : test qui échoue** :

```ts
describe('index léger et moteur', () => {
  const c = loadContent();
  const index = buildVarietyIndex(c.varieties, c.crops);
  it('chaque entrée porte ses besoins', () => {
    const reaper = index.find((e) => e.id === 'carolina-reaper')!;
    expect(reaper.needs.season).toBeDefined();
    expect(['sourced', 'estimated']).toContain(reaper.needs.season!.basis);
  });
  it("une fiche information seulement n'a aucun besoin", () => {
    expect(index.find((e) => e.id === 'pepper-x')!.needs).toEqual({});
  });
});
```

- [ ] **Étape 2 : lancer** — attendu : ÉCHEC (signature).

- [ ] **Étape 3 : implémenter** — dans `index-light.ts` : importer `deriveNeeds`, `type Needs` de
  `@capi/domain` et `type Crop` ; ajouter `needs: Needs; decorative?: number` au type ; changer la
  signature ; dans le `map`, ajouter :

```ts
const engine = crops.find((c) => c.id === v.crop)?.engine;
// …
needs: engine && v.kind !== 'infoOnly' ? deriveNeeds(v, engine) : {},
...(v.plant?.decorative ? { decorative: v.plant.decorative.score } : {}),
```

Dans `varieties.index.json.ts` : `const crops = await getCollection('crops');` et
`buildVarietyIndex(varieties.map((v) => v.data), crops.map((c) => c.data))`. Chercher les autres
appelants : `grep -rn "buildVarietyIndex" apps packages tools` et les mettre à jour.

- [ ] **Étape 4 : lancer** `pnpm test` puis `pnpm --filter web build` — attendu : vert ; ouvrir
  `apps/web/dist/varieties.index.json` et vérifier que `needs` y est.

- [ ] **Étape 5 : commit**

```
git add packages/content/src/index-light.ts apps/web/src/pages/varieties.index.json.ts packages/content/test/content.test.ts
git commit -m "Index léger : besoins du moteur et note décorative sur chaque entrée"
```

---

### Tâche 5 : le climat des villes pour le moteur

**Fichiers :**
- Créer : `packages/domain/src/recommend/climate.ts`
- Test : `packages/domain/test/climate.test.ts`
- Créer : `tools/refs/src/climate/engine-cities.ts`
- Modifier : `tools/refs/src/build-refs.ts` (appel dans `run`)
- Test : `tools/refs/test/engine-cities.test.ts`
- Créer : `apps/web/src/pages/climate.index.json.ts`
- Modifier : `apps/web/astro.config.mjs` (pré-cache, à côté de `varieties.index.json`)

**Interfaces :**
- Produit (domaine) :
  - `type ClimateCity = { name: string; country: string; lat: number; lon: number; alt: number; south: boolean; tn: number[]; tm: number[]; lastFrost: number | null; firstFrost: number | null; frostBasis: 'measured' | 'estimated' | 'none' }` — jours de l'année (1-365) dans le repère **local** ; `none` = pas de gel.
  - `toNorthFrame(c: ClimateCity): ClimateCity` (décale sud de 6 mois / 182 jours)
  - `dailySeries(monthly: number[]): number[]` (365 valeurs, interpolation linéaire entre milieux de mois)
  - `gdd(tm: number[], from: number, to: number, baseC: number, gainC?: number): number`
  - `firstDayAtLeast(series: number[], threshold: number, from?: number): number | null`
  - `estimateFrost(tn: number[], thresholdC: number): { last: number | null; first: number | null }`
  - `nearestCity(cities: ClimateCity[], lat: number, lon: number): ClimateCity`
- Produit (refs) : `packages/content/refs/climate/engine.json` = `ClimateCity[]` (669 villes).

- [ ] **Étape 1 : tests du domaine qui échouent** — `packages/domain/test/climate.test.ts` :

```ts
import { describe, expect, it } from 'vitest';
import { dailySeries, estimateFrost, firstDayAtLeast, gdd, nearestCity, toNorthFrame, type ClimateCity } from '../src/recommend/climate';

const flat = (v: number) => Array(12).fill(v) as number[];
const lyonTm = [3.6, 4.8, 8.6, 11.8, 15.9, 19.8, 22.4, 22, 17.9, 13.6, 8, 4.4];

describe('climat', () => {
  it('dailySeries : 365 jours, valeur du mois au 15', () => {
    const s = dailySeries(lyonTm);
    expect(s).toHaveLength(365);
    expect(s[15]).toBeCloseTo(3.6, 5);   // 16 janvier (jour 0-based 15) = milieu de janvier
    expect(s[196]).toBeCloseTo(22.4, 5); // milieu de juillet
  });
  it('gdd : 20 °C constants, base 10, jours 100 à 110 inclus = 110', () => {
    expect(gdd(flat(20), 100, 110, 10)).toBeCloseTo(110, 5);
    expect(gdd(flat(20), 100, 110, 10, 2)).toBeCloseTo(132, 5);
    expect(gdd(flat(5), 1, 365, 10)).toBe(0);
  });
  it('firstDayAtLeast : jamais atteint → null', () => {
    expect(firstDayAtLeast(dailySeries(flat(8)), 10)).toBeNull();
  });
  it('estimateFrost : pas de gel sous les tropiques', () => {
    expect(estimateFrost(flat(20), 4)).toEqual({ last: null, first: null });
  });
  it('estimateFrost : printemps puis automne en climat tempéré', () => {
    const f = estimateFrost([-1, 0, 2, 5, 9, 12, 14, 14, 11, 7, 3, 0], 4);
    expect(f.last).toBeGreaterThan(60);
    expect(f.last).toBeLessThan(120);
    expect(f.first).toBeGreaterThan(290);
  });
  it('toNorthFrame : décale le sud de six mois', () => {
    const hobart: ClimateCity = { name: 'Hobart', country: 'AU', lat: -42.9, lon: 147.3, alt: 50, south: true,
      tn: [12, 12, 11, 9, 7, 5, 4, 5, 6, 8, 9, 11], tm: flat(12), lastFrost: 206, firstFrost: 169, frostBasis: 'measured' };
    const n = toNorthFrame(hobart);
    expect(n.tn[0]).toBe(4);
    expect(n.lastFrost).toBe(23);
    expect(n.firstFrost).toBe(351);
  });
  it('nearestCity', () => {
    const a = { lat: 45, lon: 5 } as ClimateCity, b = { lat: 48, lon: 2 } as ClimateCity;
    expect(nearestCity([a, b], 47.9, 2.1)).toBe(b);
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `packages/domain/src/recommend/climate.ts` :

```ts
// Climat d'une ville pour le moteur (spec moteur § 5.2). Jours de l'année 1-365 sans bissextile.
// Tout calcul se fait dans le repère nord : une ville du sud est décalée de six mois (182 jours).
export type ClimateCity = {
  name: string; country: string; lat: number; lon: number; alt: number; south: boolean;
  /** Moyennes mensuelles des minimales et des moyennes, janvier d'abord (repère local). */
  tn: number[]; tm: number[];
  lastFrost: number | null; firstFrost: number | null;
  /** `measured` : normales quotidiennes ; `estimated` : depuis les Tn mensuelles ; `none` : pas de gel. */
  frostBasis: 'measured' | 'estimated' | 'none';
};

const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const MID = MONTH_START.map((d) => d + 15); // jour (0-based) du milieu de chaque mois

export function dailySeries(monthly: number[]): number[] {
  const out: number[] = [];
  for (let d = 0; d < 365; d++) {
    // i : index du milieu de mois précédent ; -1 avant le 15 janvier, -2 après le 15 décembre.
    const i = MID.findIndex((m) => m > d) - 1;
    let a: number, b: number, ta: number, tb: number;
    if (i === -2) { a = 11; b = 0; ta = MID[11]!; tb = MID[0]! + 365; }
    else if (i === -1) { a = 11; b = 0; ta = MID[11]! - 365; tb = MID[0]!; }
    else { a = i; b = i + 1; ta = MID[i]!; tb = MID[i + 1]!; }
    out.push(monthly[a]! + (monthly[b]! - monthly[a]!) * ((d - ta) / (tb - ta)));
  }
  return out;
}

/** Degrés-jours de `from` à `to` inclus (jours 1-365, `to` peut dépasser 365 : on reboucle). */
export function gdd(tm: number[], from: number, to: number, baseC: number, gainC = 0): number {
  const s = dailySeries(tm);
  let sum = 0;
  for (let d = from; d <= to; d++) sum += Math.max(0, s[(d - 1) % 365]! + gainC - baseC);
  return sum;
}

export function firstDayAtLeast(series: number[], threshold: number, from = 1): number | null {
  for (let d = from; d <= 365; d++) if (series[d - 1]! >= threshold) return d;
  return null;
}

export function estimateFrost(tn: number[], thresholdC: number): { last: number | null; first: number | null } {
  const s = dailySeries(tn);
  if (Math.min(...s) > thresholdC) return { last: null, first: null };
  const peak = s.indexOf(Math.max(...s)) + 1;
  let last: number | null = null;
  for (let d = peak; d >= 1; d--) if (s[d - 1]! <= thresholdC) { last = d; break; }
  let first: number | null = null;
  for (let d = peak; d <= 365; d++) if (s[d - 1]! <= thresholdC) { first = d; break; }
  return { last, first };
}

const shift = (d: number | null) => (d === null ? null : ((d - 1 + 182) % 365) + 1);
const rot = (a: number[]) => [...a.slice(6), ...a.slice(0, 6)];

export function toNorthFrame(c: ClimateCity): ClimateCity {
  return c.south ? { ...c, tn: rot(c.tn), tm: rot(c.tm), lastFrost: shift(c.lastFrost), firstFrost: shift(c.firstFrost) } : c;
}
/** Ramène un jour du repère nord au repère local de la ville. */
export const fromNorthFrame = (c: ClimateCity, d: number) => (c.south ? shift(d)! : d);

export function nearestCity(cities: ClimateCity[], lat: number, lon: number): ClimateCity {
  const rad = Math.PI / 180;
  const dist = (c: ClimateCity) => {
    const x = (c.lon - lon) * rad * Math.cos(((c.lat + lat) / 2) * rad);
    const y = (c.lat - lat) * rad;
    return x * x + y * y;
  };
  return cities.reduce((best, c) => (dist(c) < dist(best) ? c : best));
}
```

Vérifier le test `toNorthFrame` : `shift(206)` = ((205 + 182) % 365) + 1 = 23 ✓ ; `shift(169)` = 351 ✓.

- [ ] **Étape 4 : lancer** `pnpm --filter @capi/domain test` — VERT ; exporter depuis `index.ts` :
  `export * from './recommend/climate';`.

- [ ] **Étape 5 : calibrer le seuil de gel estimé** — écrire `tmp/calibrate-frost.mjs` (outil Write) :
  pour chaque ville de `packages/content/refs/climate/{fr,de,ca,ghcn}.json` qui a `lastSpringFrost` et
  `firstAutumnFrost` (dates « 23 mars » : jour + mois abrégé français `janv. févr. mars avr. mai juin
  juil. août sept. oct. nov. déc.`), comparer ces dates à `estimateFrost(tn, T)` pour T de 0 à 8 °C
  par pas de 0,5 (réimplémenter `dailySeries`/`estimateFrost` dans le script, même code). Retenir le T
  qui minimise l'erreur absolue moyenne sur les deux dates ; noter T, l'erreur moyenne et le
  90ᵉ centile. Mettre T dans `chili.json` → `engine.frost.tnThresholdC` et remplacer son `reason` par
  « Calé le <date> sur N villes à normales quotidiennes : erreur moyenne X jours (90 % sous Y jours). »
  Mettre à jour l'ancre du test de la tâche 2 si besoin (seulement `tnThresholdC`, qui n'y figure pas).

- [ ] **Étape 6 : test du référentiel qui échoue** — `tools/refs/test/engine-cities.test.ts` :

```ts
import { describe, expect, it } from 'vitest';
import { buildEngineCities, parseFrenchDay } from '../src/climate/engine-cities';

describe('engine.json', () => {
  it('lit les dates françaises', () => {
    expect(parseFrenchDay('23 mars')).toBe(82);
    expect(parseFrenchDay('1 déc.')).toBe(335);
    expect(parseFrenchDay('10 févr.')).toBe(41);
    expect(parseFrenchDay(null)).toBeNull();
  });
  const cities = JSON.parse(buildEngineCities()) as { name: string; frostBasis: string; south: boolean; tn: number[] }[];
  it('toutes les villes à normales, sans les manquantes', () => {
    expect(cities.length).toBeGreaterThanOrEqual(660);
    expect(cities.every((c) => c.tn.length === 12)).toBe(true);
  });
  it('Lyon mesurée, Canton sans gel, Hobart au sud', () => {
    expect(cities.find((c) => c.name === 'Lyon')!.frostBasis).toBe('measured');
    expect(cities.find((c) => c.name === 'Canton')!.frostBasis).toBe('none');
    expect(cities.find((c) => c.name === 'Hobart')!.south).toBe(true);
  });
  it('une ville synoptique a des gels estimés', () => {
    expect(cities.some((c) => c.frostBasis === 'estimated')).toBe(true);
  });
});
```

- [ ] **Étape 7 : implémenter** `tools/refs/src/climate/engine-cities.ts` :

```ts
// refs/climate/engine.json — le climat des villes tel que le moteur le lit (spec moteur § 5.2) :
// Tn et Tm mensuelles, dates de gel en jour de l'année, mesurées ou estimées depuis les Tn.
import { readFileSync } from 'node:fs';
import { estimateFrost, type ClimateCity } from '@capi/domain';

const REFS = new URL('../../../../packages/content/refs/', import.meta.url);
const CROP = new URL('../../../../packages/content/crops/chili.json', import.meta.url);
const COUNTRY: Record<string, string> = { fr: 'FR', de: 'DE', uk: 'GB', ca: 'CA' };
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

export function parseFrenchDay(s: string | null | undefined): number | null {
  if (!s) return null;
  const [d, m] = s.split(' ');
  const i = MONTHS.indexOf(m ?? '');
  if (i < 0 || !d) throw new Error(`date de gel illisible : « ${s} »`);
  return START[i]! + Number(d);
}

export function buildEngineCities(): string {
  const crop = JSON.parse(readFileSync(CROP, 'utf8'));
  const threshold: number = crop.engine.frost.tnThresholdC;
  const out: ClimateCity[] = [];
  for (const file of ['fr', 'de', 'uk', 'ca', 'ghcn']) {
    const data = JSON.parse(readFileSync(new URL(`climate/${file}.json`, REFS), 'utf8'));
    for (const c of data.cities) {
      if (c.missing) continue;
      const tn = c.monthly.map((m: { tn: number | null }) => m.tn);
      const tm = c.monthly.map((m: { tm: number | null }) => m.tm);
      if (tn.some((x: number | null) => x === null) || tm.some((x: number | null) => x === null)) continue;
      const last = parseFrenchDay(c.lastSpringFrost), first = parseFrenchDay(c.firstAutumnFrost);
      let frost: Pick<ClimateCity, 'lastFrost' | 'firstFrost' | 'frostBasis'>;
      if (last !== null && first !== null) frost = { lastFrost: last, firstFrost: first, frostBasis: 'measured' };
      else if (c.frostDays === 0) frost = { lastFrost: null, firstFrost: null, frostBasis: 'none' };
      else {
        const e = estimateFrost(tn, threshold);
        frost = e.last === null ? { lastFrost: null, firstFrost: null, frostBasis: 'none' } : { lastFrost: e.last, firstFrost: e.first, frostBasis: 'estimated' };
      }
      out.push({ name: c.name, country: c.country ?? COUNTRY[file]!, lat: c.lat, lon: c.lon, alt: c.alt, south: c.lat < 0, tn, tm, ...frost });
    }
  }
  return JSON.stringify(out) + '\n';
}
```

Ajouter `"@capi/domain": "workspace:^"` aux `dependencies` de `tools/refs/package.json`, puis
`pnpm install`.

Dans `build-refs.ts`, fonction `run(check)`, ajouter après les copies :
`sync('climate/engine.json', new URL('climate/engine.json', REFS), buildEngineCities(), check)`
(lire `run` et `sync` pour respecter leur forme exacte et le code de sortie).

- [ ] **Étape 8 : générer** `pnpm --filter @capi/refs build` puis `pnpm build:refs` — attendu : 0.

- [ ] **Étape 9 : servir** `apps/web/src/pages/climate.index.json.ts` :

```ts
import type { APIRoute } from 'astro';
import cities from '@capi/content/refs/climate/engine.json';
// Climat des villes pour le moteur, figé au build (~150 Ko), pré-caché comme l'index des variétés.
export const GET: APIRoute = () => new Response(JSON.stringify(cities), { headers: { 'content-type': 'application/json' } });
```

(Vérifier que `@capi/content` exporte `refs/*` dans son `package.json` ; sinon ajouter
`"./refs/*": "./refs/*"` aux `exports`.) Ajouter `'climate.index.json'` à la liste de pré-cache de
`astro.config.mjs` (ligne où figure `'varieties.index.json'`).

- [ ] **Étape 10 : gate complet** `pnpm lint`, `typecheck`, `test`, `validate:content`, `build:refs`,
  `pnpm --filter web build` — lire chaque code de sortie.

- [ ] **Étape 11 : commit**

```
git add packages/domain/src/recommend/climate.ts packages/domain/test/climate.test.ts packages/domain/src/index.ts tools/refs/src/climate/engine-cities.ts tools/refs/src/build-refs.ts tools/refs/test/engine-cities.test.ts packages/content/refs/climate/engine.json packages/content/crops/chili.json apps/web/src/pages/climate.index.json.ts apps/web/astro.config.mjs
git commit -m "Moteur : climat des villes (engine.json, 669 villes, gel mesuré, estimé ou absent, repère nord), seuil de gel estimé calé sur les normales quotidiennes"
```

---

### Tâche 6 : la saison et la chaleur dehors

**Fichiers :**
- Créer : `packages/domain/src/recommend/outdoor.ts`
- Test : `packages/domain/test/outdoor.test.ts`

**Interfaces :**
- Consomme : `ClimateCity`, `toNorthFrame`, `dailySeries`, `gdd`, `firstDayAtLeast` (tâche 5) ; `Needs`, `Means`, `EngineConfig`, `Check` (tâche 1).
- Produit :
  - `type Window = { start: number; end: number; basis: 'measured' | 'estimated' | 'none' } | null` (repère nord)
  - `seasonWindow(city: ClimateCity, means: Means, cfg: EngineConfig): Window`
  - `checkSeason(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check`
  - `checkHeat(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check`
  - `seasonNeedGdd(needs: Needs, means: Means, cfg: EngineConfig): [number, number] | null`

- [ ] **Étape 1 : tests qui échouent** — créer `packages/domain/test/fixtures.ts` et y **déplacer**
  `cfg` de `needs.test.ts` (qui l'importe désormais), puis y mettre `city`, `lyon`, `brest`,
  `tropical`, `standard`, `rocoto` tels qu'écrits ci-dessous (tous exportés) ; `outdoor.test.ts`
  les importe. Contenu des deux fichiers :

```ts
import { describe, expect, it } from 'vitest';
import { checkHeat, checkSeason, seasonWindow } from '../src/recommend/outdoor';
// ——— fixtures.ts (ajouts ; `cfg` y est déjà) ———
import type { ClimateCity } from '../src/recommend/climate';
export const city = (tm: number[], tn: number[], lastFrost: number | null, firstFrost: number | null, extra: Partial<ClimateCity> = {}): ClimateCity => ({
  name: 'X', country: 'FR', lat: 45, lon: 5, alt: 100, south: false, tn, tm, lastFrost, firstFrost,
  frostBasis: lastFrost === null ? 'none' : 'measured', ...extra,
});
// Lyon (normales 1991-2020, arrondies)
export const lyon = city([3.6, 4.8, 8.6, 11.8, 15.9, 19.8, 22.4, 22, 17.9, 13.6, 8, 4.4], [0.1, 0.6, 3.6, 6.3, 10.4, 14.1, 16.4, 16, 12.4, 9.3, 4.5, 1.2], 82, 321);
// Brest
export const brest = city([7.2, 7.3, 8.9, 10.3, 13.2, 15.8, 17.4, 17.5, 15.6, 12.9, 9.8, 7.8], [4.3, 4, 5.1, 6.1, 8.8, 11.3, 13.1, 13.2, 11.5, 9.6, 6.9, 4.9], 72, 335);
export const tropical = city(Array(12).fill(27), Array(12).fill(23), null, null);
export const standard = { season: { value: [70, 80] as [number, number], basis: 'sourced' as const, reason: 'needs.fromVariety' }, heat: { value: 'medium' as const, basis: 'sourced' as const, reason: 'x' } };
export const rocoto = { season: { value: [120, 160] as [number, number], basis: 'estimated' as const, reason: 'x' }, lateSeason: { value: true, basis: 'estimated' as const, reason: 'x' }, overwinter: { value: true, basis: 'estimated' as const, reason: 'x' }, heat: { value: 'low' as const, basis: 'estimated' as const, reason: 'x' } };

// ——— outdoor.test.ts ———
import { brest, cfg, lyon, rocoto, standard, tropical, city } from './fixtures';

describe('seasonWindow', () => {
  it('Lyon : repiquage quand les nuits passent 10 °C, après la gelée + 14 j', () => {
    const w = seasonWindow(lyon, {}, cfg)!;
    expect(w.start).toBeGreaterThan(120);
    expect(w.start).toBeLessThan(155);
    expect(w.end).toBe(321);
  });
  it('tropiques : toute l’année', () => {
    expect(seasonWindow(tropical, {}, cfg)).toEqual({ start: 1, end: 365, basis: 'none' });
  });
  it('abri : trois semaines de chaque côté', () => {
    const a = seasonWindow(lyon, {}, cfg)!, b = seasonWindow(lyon, { shelter: true }, cfg)!;
    expect(b.start).toBeLessThan(a.start); // nuits +2 °C : le seuil de 10 °C arrive plus tôt
    expect(b.end - a.end).toBe(21);
  });
  it('nuits jamais à 10 °C : pas de saison', () => {
    expect(seasonWindow(city(Array(12).fill(9), Array(12).fill(5), 60, 330), {}, cfg)).toBeNull();
  });
});

describe('checkSeason', () => {
  it('poivron standard : mûrit à Lyon', () => {
    expect(checkSeason(standard, lyon, {}, cfg)).toMatchObject({ criterion: 'season', status: 'ok', basis: 'sourced' });
  });
  it('poivron standard : pas à Brest sans aide', () => {
    expect(['warn', 'no']).toContain(checkSeason(standard, brest, {}, cfg).status);
  });
  it('rocoto à Brest : non la 1re année, possible avec hivernage', () => {
    expect(checkSeason(rocoto, brest, {}, cfg).status).toBe('no');
    expect(['ok', 'warn']).toContain(checkSeason(rocoto, brest, { overwinter: true }, cfg).status);
    expect(checkSeason(rocoto, brest, { overwinter: true }, cfg).reason).toBe('season.secondYear');
  });
  it('estimé : basis estimated', () => {
    expect(checkSeason(rocoto, lyon, {}, cfg).basis).toBe('estimated');
  });
  it('sans besoin saison : unknown', () => {
    expect(checkSeason({}, lyon, {}, cfg)).toMatchObject({ status: 'unknown', reason: 'season.unknown' });
  });
});

describe('checkHeat', () => {
  const chinense = { heat: { value: 'high' as const, basis: 'estimated' as const, reason: 'x' } };
  it('chinense à Brest (nuits 13 °C) : warn', () => {
    expect(checkHeat(chinense, brest, {}, cfg)).toMatchObject({ status: 'warn', reason: 'heat.coolNights' });
  });
  it('chinense à Lyon (nuits 16 °C) : ok', () => {
    expect(checkHeat(chinense, lyon, {}, cfg).status).toBe('ok');
  });
  it('abri : +2 °C la nuit, Brest passe', () => {
    expect(checkHeat(chinense, brest, { shelter: true }, cfg).status).toBe('ok');
  });
  it('sans besoin : unknown', () => {
    expect(checkHeat({}, lyon, {}, cfg).status).toBe('unknown');
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `packages/domain/src/recommend/outdoor.ts` :

```ts
// Dehors : saison et chaleur (spec moteur § 5.2). Repère nord pour tous les calculs.
import { dailySeries, firstDayAtLeast, gdd, toNorthFrame, type ClimateCity } from './climate';
import type { Check, EngineConfig, Means, Needs } from './types';

export type Window = { start: number; end: number; basis: 'measured' | 'estimated' | 'none' } | null;

export function seasonWindow(cityIn: ClimateCity, means: Means, cfg: EngineConfig): Window {
  const c = toNorthFrame(cityIn);
  if (c.frostBasis === 'none') return { start: 1, end: 365, basis: 'none' };
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const ext = means.shelter ? cfg.shelter.extendDays : 0;
  const tn = dailySeries(c.tn).map((x) => x + gain);
  const nights = firstDayAtLeast(tn, cfg.season.nightMinC);
  if (nights === null || c.lastFrost === null || c.firstFrost === null) return null;
  const start = Math.max(c.lastFrost + cfg.season.transplantAfterFrostDays - ext, nights);
  const end = c.firstFrost + ext;
  return end > start ? { start, end, basis: c.frostBasis } : null;
}

export function seasonNeedGdd(needs: Needs, means: Means, cfg: EngineConfig): [number, number] | null {
  if (means.overwinter && needs.overwinter?.value) return cfg.overwinter.needGdd;
  if (!needs.season) return null;
  const saved = means.earlyStart ? cfg.earlyStart.gddSaved : 0;
  const [a, b] = needs.season.value;
  return [Math.max(0, a * cfg.season.gddPerDay - saved), Math.max(0, b * cfg.season.gddPerDay - saved)];
}

export function checkSeason(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check {
  const need = seasonNeedGdd(needs, means, cfg);
  if (!need) return { criterion: 'season', status: 'unknown', reason: 'season.unknown' };
  const secondYear = !!(means.overwinter && needs.overwinter?.value);
  const basis = secondYear ? needs.overwinter!.basis : needs.season!.basis;
  const w = seasonWindow(city, means, cfg);
  if (!w) return { criterion: 'season', status: 'no', reason: 'season.noWindow', basis };
  const c = toNorthFrame(city);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const available = Math.round(gdd(c.tm, w.start, w.end, base, gain));
  const estimated = basis === 'estimated' || w.basis === 'estimated' ? 'estimated' : 'sourced';
  const expert = { availableGdd: available, needMinGdd: Math.round(need[0]), needMaxGdd: Math.round(need[1]), windowStart: w.start, windowEnd: w.end };
  const ok = secondYear ? 'season.secondYear' : 'season.ripens';
  if (available >= need[1] * cfg.season.comfortMargin) return { criterion: 'season', status: 'ok', reason: ok, basis: estimated, strong: true, expert };
  if (available >= need[1]) return { criterion: 'season', status: 'ok', reason: ok, basis: estimated, expert };
  if (available >= need[0]) return { criterion: 'season', status: 'warn', reason: secondYear ? 'season.secondYear' : 'season.short', basis: estimated, expert };
  return { criterion: 'season', status: 'no', reason: 'season.tooShort', basis: estimated, expert };
}

export function checkHeat(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check {
  if (!needs.heat) return { criterion: 'heat', status: 'unknown', reason: 'heat.unknown' };
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const warmNights = Math.max(...city.tn) + gain;
  const expert = { warmNightsC: Math.round(warmNights * 10) / 10 };
  const basis = needs.heat.basis;
  if (needs.heat.value === 'low') return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: true, expert };
  if (warmNights < cfg.heat.noBelowC) return { criterion: 'heat', status: needs.heat.value === 'high' ? 'no' : 'warn', reason: 'heat.coldNights', basis, expert };
  if (warmNights < cfg.heat.warnBelowC && needs.heat.value === 'high') return { criterion: 'heat', status: 'warn', reason: 'heat.coolNights', basis, expert };
  return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: warmNights >= cfg.heat.warnBelowC + 3, expert };
}
```

- [ ] **Étape 4 : lancer** — VERT. Si « poivron standard à Brest » sort `ok`, **ne pas** changer le test :
  vérifier `gddPerDay` et la fenêtre (Brest, nuits jamais ≥ 10 °C avant juin → saison courte) ; le
  constat « E3 donne du vert » est une exigence de la spec (§ 8). Signaler l'écart à la revue si le
  réglage d'un seuil sourcé serait nécessaire.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/recommend/outdoor.ts packages/domain/test/outdoor.test.ts packages/domain/test/fixtures.ts packages/domain/test/needs.test.ts packages/domain/src/index.ts
git commit -m "Moteur, dehors : fenêtre de saison (gel, nuits à 10 °C, abri), saison en degrés-jours (semis tôt, automne, 2e année), chaleur des nuits"
```

---

### Tâche 7 : le verdict et la combinaison de moyens

**Fichiers :**
- Créer : `packages/domain/src/recommend/verdict.ts`
- Modifier : `packages/domain/src/recommend/outdoor.ts` (ajout de `judgeOutdoor`)
- Test : `packages/domain/test/verdict.test.ts`, `packages/domain/test/outdoor.test.ts`

**Interfaces :**
- Produit :
  - `verdictOf(checks: Check[]): { verdict: Verdict; estimated: boolean }`
  - `type OutdoorJudgement = { verdict: Verdict; estimated: boolean; means: Mean[]; checks: Check[]; unlocks: { mean: Mean; verdict: Verdict }[] }`
  - `judgeOutdoor(needs: Needs, city: ClimateCity, owned: Means, cfg: EngineConfig): OutdoorJudgement`

- [ ] **Étape 1 : tests qui échouent** — `verdict.test.ts` :

```ts
import { describe, expect, it } from 'vitest';
import { verdictOf } from '../src/recommend/verdict';
import type { Check } from '../src/recommend/types';
const c = (status: Check['status'], extra: Partial<Check> = {}): Check => ({ criterion: 'season', status, reason: 'r', ...extra });

describe('verdictOf', () => {
  it('le pire plafonne', () => {
    expect(verdictOf([c('ok', { strong: true }), c('no')]).verdict).toBe('no');
    expect(verdictOf([c('ok', { strong: true }), c('warn')]).verdict).toBe('limited');
  });
  it('tout ok et fort : great ; ok sans marge : good', () => {
    expect(verdictOf([c('ok', { strong: true }), c('ok', { strong: true })]).verdict).toBe('great');
    expect(verdictOf([c('ok', { strong: true }), c('ok')]).verdict).toBe('good');
  });
  it('unknown ne plafonne pas, mais tout unknown ne fait pas un ✅', () => {
    expect(verdictOf([c('ok', { strong: true }), c('unknown')]).verdict).toBe('good');
    expect(verdictOf([c('unknown'), c('unknown')]).verdict).toBe('unknown');
    expect(verdictOf([]).verdict).toBe('unknown');
  });
  it('estimé si un critère connu repose sur une estimation', () => {
    expect(verdictOf([c('ok', { basis: 'estimated' })]).estimated).toBe(true);
    expect(verdictOf([c('ok', { basis: 'sourced' })]).estimated).toBe(false);
  });
});
```

Et dans `outdoor.test.ts` :

```ts
import { judgeOutdoor } from '../src/recommend/outdoor';
describe('judgeOutdoor', () => {
  it('prend la combinaison la plus simple parmi les moyens possédés', () => {
    const j = judgeOutdoor(standard, lyon, { earlyStart: true, shelter: true }, cfg);
    expect(j.means).toEqual([]);
    expect(['great', 'good']).toContain(j.verdict);
  });
  it('rocoto à Brest : hivernage non possédé → proposé comme déblocage, jamais supposé', () => {
    const j = judgeOutdoor(rocoto, brest, {}, cfg);
    expect(j.verdict).toBe('no');
    expect(j.unlocks.map((u) => u.mean)).toContain('overwinter');
  });
  it('variété sans besoin : on ne sait pas', () => {
    expect(judgeOutdoor({}, lyon, {}, cfg).verdict).toBe('unknown');
  });
  it('tropiques : pas besoin de moyens', () => {
    expect(judgeOutdoor(standard, tropical, {}, cfg).means).toEqual([]);
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `verdict.ts` :

```ts
import type { Check, Verdict } from './types';

/** Spec moteur § 5.1 : le pire statut connu plafonne ; `unknown` ne plafonne pas ; tout inconnu = « on ne sait pas ». */
export function verdictOf(checks: Check[]): { verdict: Verdict; estimated: boolean } {
  const known = checks.filter((c) => c.status !== 'unknown');
  const estimated = known.some((c) => c.basis === 'estimated');
  if (known.length === 0) return { verdict: 'unknown', estimated: false };
  if (known.some((c) => c.status === 'no')) return { verdict: 'no', estimated };
  if (known.some((c) => c.status === 'warn')) return { verdict: 'limited', estimated };
  return { verdict: known.every((c) => c.strong) ? 'great' : 'good', estimated };
}

export const VERDICT_RANK: Record<Verdict, number> = { great: 4, good: 3, limited: 2, no: 1, unknown: 0 };
```

Ajouter à `outdoor.ts` :

```ts
import { MEANS, type Mean, type Verdict } from './types';
import { VERDICT_RANK, verdictOf } from './verdict';

export type OutdoorJudgement = { verdict: Verdict; estimated: boolean; means: Mean[]; checks: Check[]; unlocks: { mean: Mean; verdict: Verdict }[] };

/** Toutes les combinaisons d'une liste de moyens, de la plus simple à la plus chargée. */
function combos(list: Mean[]): Mean[][] {
  const out: Mean[][] = [[]];
  for (const m of list) for (const c of [...out]) out.push([...c, m]);
  return out.sort((a, b) => a.length - b.length);
}

function judgeWith(needs: Needs, city: ClimateCity, used: Mean[], cfg: EngineConfig) {
  const means: Means = Object.fromEntries(used.map((m) => [m, true]));
  const checks = [checkSeason(needs, city, means, cfg), checkHeat(needs, city, means, cfg)];
  return { ...verdictOf(checks), checks, means: used };
}

/** La combinaison la plus simple de moyens possédés qui donne le meilleur verdict ; ce qu'un moyen non possédé ouvrirait. */
export function judgeOutdoor(needs: Needs, city: ClimateCity, owned: Means, cfg: EngineConfig): OutdoorJudgement {
  const have = MEANS.filter((m) => owned[m]);
  // Le moins d'effort qui suffit : la première combinaison (de la plus simple à la plus chargée) qui
  // rend la variété adaptée (✅ ou mieux) ; aucun moyen n'est ajouté pour passer de ✅ à ✅✅. Sinon,
  // la plus simple au meilleur verdict.
  let best = judgeWith(needs, city, [], cfg);
  for (const c of combos(have)) {
    const j = judgeWith(needs, city, c, cfg);
    if (VERDICT_RANK[j.verdict] > VERDICT_RANK[best.verdict]) best = j;
    if (VERDICT_RANK[best.verdict] >= VERDICT_RANK.good) break;
  }
  const unlocks = MEANS.filter((m) => !owned[m])
    .map((m) => ({ mean: m, verdict: judgeWith(needs, city, [...have, m], cfg).verdict }))
    .filter((u) => VERDICT_RANK[u.verdict] > VERDICT_RANK[best.verdict] && u.verdict !== 'unknown');
  return { ...best, unlocks };
}
```

(`combos` trie par longueur ; `best` ne change que sur un verdict **strictement** meilleur, et la
recherche s'arrête dès qu'une combinaison rend la variété adaptée : à Lyon, un poivron standard reste
« sans moyen » même si la serre le ferait passer de ✅ à ✅✅.)

- [ ] **Étape 4 : lancer** — VERT. Exporter `verdictOf`, `VERDICT_RANK`, `judgeOutdoor`, `OutdoorJudgement`.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/recommend/verdict.ts packages/domain/src/recommend/outdoor.ts packages/domain/test/verdict.test.ts packages/domain/test/outdoor.test.ts packages/domain/src/index.ts
git commit -m "Moteur : verdict composé (le pire plafonne, l'inconnu non), combinaison de moyens la plus simple, ce qu'un moyen de plus ouvrirait"
```

---

### Tâche 8 : l'intérieur — pot et lumière

**Fichiers :**
- Créer : `packages/domain/src/recommend/indoor.ts`
- Test : `packages/domain/test/indoor.test.ts`

**Interfaces :**
- Consomme : `Setup` (domaine), `checkHeight` (existant), `Needs`, `EngineConfig`, `verdictOf`.
- Produit :
  - `setupLightLevel(setup: Setup, cfg: EngineConfig): { level: LightLevel; kind: 'window' | 'lamp' | 'sun' } | null`
  - `checkRootVolume(needs: Needs, setup: Setup): Check`
  - `checkLight(needs: Needs, setup: Setup, cfg: EngineConfig): Check`
  - `judgeSetup(needs: Needs, setup: Setup, cfg: EngineConfig): { verdict: Verdict; estimated: boolean; checks: Check[] }`

- [ ] **Étape 1 : tests qui échouent** :

```ts
import { describe, expect, it } from 'vitest';
import { checkLight, checkRootVolume, judgeSetup, setupLightLevel } from '../src/recommend/indoor';
import { cfg } from './fixtures';

const pot = (volumeL?: number, count?: number) => ({ schemaVersion: 1 as const, container: { kind: 'pot', ...(volumeL ? { volumeL } : {}), ...(count ? { count } : {}) } });
const needs = { pot: { value: { minL: 5, recommendedL: 10 }, basis: 'sourced' as const, reason: 'x' }, light: { value: 'high' as const, basis: 'estimated' as const, reason: 'x' } };

describe('checkRootVolume', () => {
  it('conseillé : ok fort ; minimum : warn ; en dessous : no', () => {
    expect(checkRootVolume(needs, pot(12))).toMatchObject({ status: 'ok', strong: true });
    expect(checkRootVolume(needs, pot(6)).status).toBe('warn');
    expect(checkRootVolume(needs, pot(3)).status).toBe('no');
  });
  it('bac partagé : volume par plant', () => {
    expect(checkRootVolume(needs, pot(12, 4)).status).toBe('no');
  });
  it('pleine terre : ok', () => {
    expect(checkRootVolume(needs, { schemaVersion: 1, container: { kind: 'ground' } }).status).toBe('ok');
  });
  it('volume ou besoin inconnu : unknown', () => {
    expect(checkRootVolume(needs, pot()).status).toBe('unknown');
    expect(checkRootVolume({}, pot(10)).status).toBe('unknown');
  });
});

describe('lumière', () => {
  const led = (ppfd: number) => ({ schemaVersion: 1 as const, light: { sources: [{ kind: 'led', ppfd }] } });
  const win = (orientation: 'S' | 'N') => ({ schemaVersion: 1 as const, location: { kind: 'window', orientation }, light: { sources: [{ kind: 'window' }] } });
  it('niveau de la lampe par PPFD', () => {
    expect(setupLightLevel(led(450), cfg)).toEqual({ level: 'high', kind: 'lamp' });
    expect(setupLightLevel(led(120), cfg)).toEqual({ level: 'low', kind: 'lamp' });
  });
  it('fenêtre au sud : moyenne ; au nord : faible', () => {
    expect(setupLightLevel(win('S'), cfg)?.level).toBe('medium');
    expect(setupLightLevel(win('N'), cfg)?.level).toBe('low');
  });
  it('fenêtre : au mieux warn, sauf variété testée derrière une fenêtre', () => {
    const lowNeed = { light: { value: 'low' as const, basis: 'sourced' as const, reason: 'x' } };
    expect(checkLight(lowNeed, win('S'), cfg).status).toBe('warn');
    expect(checkLight({ ...lowNeed, windowTested: true }, win('S'), cfg).status).toBe('ok');
  });
  it('lampe insuffisante : no ; lampe juste : ok estimé', () => {
    expect(checkLight(needs, led(120), cfg).status).toBe('no');
    expect(checkLight(needs, led(450), cfg)).toMatchObject({ status: 'ok', basis: 'estimated' });
  });
  it('setup sans lumière : unknown', () => {
    expect(checkLight(needs, { schemaVersion: 1 }, cfg).status).toBe('unknown');
  });
});

describe('judgeSetup', () => {
  it('compose hauteur, pot et lumière', () => {
    const j = judgeSetup({ ...needs, height: { value: { cm: [30, 45] }, basis: 'sourced', reason: 'x' } },
      { schemaVersion: 1, environment: { kind: 'shelf', usableHeightCm: 80 }, container: { kind: 'pot', volumeL: 12 }, light: { sources: [{ kind: 'led', ppfd: 800 }] } }, cfg);
    expect(j.checks.map((c) => c.criterion)).toEqual(['height', 'rootVolume', 'light']);
    expect(j.verdict).toBe('great');
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `indoor.ts` :

```ts
// Intérieur : pot et lumière (spec moteur § 5.3) ; la hauteur est `checkHeight`.
import type { Setup } from '../setup/schema';
import { checkHeight } from './height';
import type { Check, EngineConfig, Needs, Verdict } from './types';
import { verdictOf } from './verdict';

type LightLevel = 'low' | 'medium' | 'high' | 'veryHigh';
const ORDER: LightLevel[] = ['low', 'medium', 'high', 'veryHigh'];

export function setupLightLevel(setup: Setup, cfg: EngineConfig): { level: LightLevel; kind: 'window' | 'lamp' | 'sun' } | null {
  const sources = setup.light?.sources ?? [];
  if (sources.some((s) => s.kind === 'sun')) return { level: 'veryHigh', kind: 'sun' };
  const lamps = sources.filter((s) => s.kind === 'led' || s.kind === 'fluorescent' || s.kind === 'hps');
  const ppfd = Math.max(0, ...lamps.map((s) => s.ppfd ?? 0));
  if (ppfd > 0) {
    const step = [...cfg.lightLevels.byLedPpfd].sort((a, b) => b.minPpfd - a.minPpfd).find((s) => ppfd >= s.minPpfd)!;
    return { level: step.level, kind: 'lamp' };
  }
  if (sources.some((s) => s.kind === 'window') || setup.location?.kind === 'window') {
    const o = setup.location?.orientation;
    return { level: o === 'S' || o === 'SE' || o === 'SW' ? cfg.lightLevels.windowSouth : cfg.lightLevels.windowOther, kind: 'window' };
  }
  return null;
}

export function checkRootVolume(needs: Needs, setup: Setup): Check {
  const c = setup.container;
  if (c?.kind === 'ground') return { criterion: 'rootVolume', status: 'ok', reason: 'pot.ground', strong: true };
  if (!needs.pot || !c?.volumeL) return { criterion: 'rootVolume', status: 'unknown', reason: 'pot.unknown' };
  const perPlant = c.volumeL / (c.count ?? 1);
  const { minL, recommendedL } = needs.pot.value;
  const basis = needs.pot.basis;
  const expert = { perPlantL: Math.round(perPlant * 10) / 10, minL, ...(recommendedL ? { recommendedL } : {}) };
  if (perPlant < minL) return { criterion: 'rootVolume', status: 'no', reason: 'pot.tooSmall', basis, expert };
  if (recommendedL !== undefined && perPlant < recommendedL) return { criterion: 'rootVolume', status: 'warn', reason: 'pot.small', basis, expert };
  if (recommendedL === undefined && perPlant < minL * 1.5) return { criterion: 'rootVolume', status: 'warn', reason: 'pot.small', basis, expert };
  return { criterion: 'rootVolume', status: 'ok', reason: 'pot.ok', basis, strong: true, expert };
}

export function checkLight(needs: Needs, setup: Setup, cfg: EngineConfig): Check {
  const have = setupLightLevel(setup, cfg);
  if (!have || !needs.light) return { criterion: 'light', status: 'unknown', reason: 'light.unknown' };
  const gap = ORDER.indexOf(have.level) - ORDER.indexOf(needs.light.value);
  const expert = { setupLevel: have.level, needLevel: needs.light.value };
  // La table niveau du setup → lumière est estimée (aucun seuil sourcé) : le critère l'est toujours.
  if (gap < 0) return { criterion: 'light', status: 'no', reason: 'light.tooLow', basis: 'estimated', expert };
  if (have.kind === 'window' && !needs.windowTested) return { criterion: 'light', status: 'warn', reason: 'light.windowUntested', basis: 'estimated', expert };
  return { criterion: 'light', status: 'ok', reason: 'light.ok', basis: 'estimated', strong: gap >= 1, expert };
}

export function judgeSetup(needs: Needs, setup: Setup, cfg: EngineConfig): { verdict: Verdict; estimated: boolean; checks: Check[] } {
  const height: Check = needs.height
    ? checkHeight({ heightCm: needs.height.value.cm, pruningTolerance: needs.height.value.pruning }, setup, setup.management?.pruningAccepted ?? false)
    : { criterion: 'height', status: 'unknown', reason: 'height.unknown' };
  if (needs.height && height.status !== 'unknown') height.basis = needs.height.basis;
  const checks = [height, checkRootVolume(needs, setup), checkLight(needs, setup, cfg)];
  return { ...verdictOf(checks), checks };
}
```

- [ ] **Étape 4 : lancer** — VERT ; exporter les quatre fonctions.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/recommend/indoor.ts packages/domain/test/indoor.test.ts packages/domain/src/index.ts
git commit -m "Moteur, intérieur : volume de pot par plant, niveau de lumière du setup (estimé, fenêtre prudente sauf variété testée), verdict d'un setup"
```

---

### Tâche 9 : le calendrier

**Fichiers :**
- Créer : `packages/domain/src/recommend/calendar.ts`
- Test : `packages/domain/test/calendar.test.ts`

**Interfaces :**
- Consomme : `seasonWindow`, `seasonNeedGdd` (tâche 6), `dailySeries`, `toNorthFrame`, `fromNorthFrame` (tâche 5).
- Produit :
  - `type Fortnight = { month: number; half: 1 | 2 }` (mois 1-12 **local**, première ou seconde quinzaine)
  - `type Calendar = { sow: Fortnight; plantOut: Fortnight | null; firstFruit: Fortnight | null; bringIn: Fortnight | null; estimated: boolean }`
  - `calendarFor(needs: Needs, city: ClimateCity, used: Mean[], cfg: EngineConfig): Calendar | null`
  - `toFortnight(dayOfYear: number): Fortnight`

- [ ] **Étape 1 : tests qui échouent** :

```ts
import { describe, expect, it } from 'vitest';
import { calendarFor, toFortnight } from '../src/recommend/calendar';
import { cfg } from './fixtures';
import { lyon, standard, tropical, rocoto, brest } from './fixtures';

describe('calendrier', () => {
  it('toFortnight', () => {
    expect(toFortnight(1)).toEqual({ month: 1, half: 1 });
    expect(toFortnight(20)).toEqual({ month: 1, half: 2 });
    expect(toFortnight(135)).toEqual({ month: 5, half: 1 }); // 15 mai
    expect(toFortnight(140)).toEqual({ month: 5, half: 2 });
  });
  it('Lyon, poivron standard : semis vers mars, sortie vers mai, fruits en été', () => {
    const c = calendarFor(standard, lyon, [], cfg)!;
    expect(c.sow.month).toBe(3);
    expect(c.plantOut!.month).toBe(5);
    expect(c.firstFruit!.month).toBeGreaterThanOrEqual(7);
    expect(c.firstFruit!.month).toBeLessThanOrEqual(8);
    expect(c.bringIn).toBeNull();
  });
  it('semis tôt : semis plus tôt', () => {
    expect(calendarFor(standard, lyon, ['earlyStart'], cfg)!.sow.month).toBeLessThan(3);
  });
  it('hivernage : date de rentrée avant la première gelée', () => {
    const c = calendarFor(rocoto, brest, ['overwinter'], cfg)!;
    expect(c.bringIn!.month).toBeGreaterThanOrEqual(10);
  });
  it('tropiques : pas de sortie datée', () => {
    expect(calendarFor(standard, tropical, [], cfg)!.plantOut).toBeNull();
  });
  it('hémisphère sud : semis au printemps austral', () => {
    const south = { ...lyon, south: true, tn: [...lyon.tn.slice(6), ...lyon.tn.slice(0, 6)], tm: [...lyon.tm.slice(6), ...lyon.tm.slice(0, 6)], lastFrost: ((lyon.lastFrost! - 1 + 182) % 365) + 1, firstFrost: ((lyon.firstFrost! - 1 + 182) % 365) + 1 };
    expect(calendarFor(standard, south, [], cfg)!.sow.month).toBe(9);
  });
  it('sans besoin saison : null', () => {
    expect(calendarFor({}, lyon, [], cfg)).toBeNull();
  });
});
```

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** :

```ts
// Le calendrier (spec moteur § 7.3) : en quinzaines, dans le repère local de la ville.
import { dailySeries, fromNorthFrame, toNorthFrame, type ClimateCity } from './climate';
import { seasonNeedGdd, seasonWindow } from './outdoor';
import type { EngineConfig, Mean, Needs } from './types';

export type Fortnight = { month: number; half: 1 | 2 };
export type Calendar = { sow: Fortnight; plantOut: Fortnight | null; firstFruit: Fortnight | null; bringIn: Fortnight | null; estimated: boolean };

const START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export function toFortnight(day: number): Fortnight {
  const d = ((day - 1 + 365) % 365) + 1;
  let m = 11;
  while (START[m]! >= d) m--;
  return { month: m + 1, half: d - START[m]! <= 15 ? 1 : 2 };
}

export function calendarFor(needs: Needs, city: ClimateCity, used: Mean[], cfg: EngineConfig): Calendar | null {
  const means = Object.fromEntries(used.map((m) => [m, true]));
  const need = seasonNeedGdd(needs, means, cfg);
  const w = seasonWindow(city, means, cfg);
  if (!need || !w) return null;
  const c = toNorthFrame(city);
  const local = (d: number) => toFortnight(fromNorthFrame(city, d));
  const seedling = cfg.season.seedlingAgeDays + (means.earlyStart ? cfg.earlyStart.extraSeedlingDays : 0);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const tm = dailySeries(c.tm);
  let sum = 0, fruit: number | null = null;
  for (let d = w.start; d <= w.end; d++) {
    sum += Math.max(0, tm[(d - 1) % 365]! + gain - base);
    if (sum >= need[0]) { fruit = d; break; }
  }
  const noFrost = w.basis === 'none';
  const estimated = (needs.season?.basis ?? needs.overwinter?.basis) === 'estimated' || w.basis === 'estimated';
  return {
    sow: local(noFrost ? w.start : w.start - seedling),
    plantOut: noFrost ? null : local(w.start),
    firstFruit: fruit === null ? null : local(fruit),
    bringIn: means.overwinter && !noFrost ? local(w.end - 14) : null,
    estimated,
  };
}
```

Remarque : pour une ville sans gel, `w.start = 1` ; le semis tombe en janvier, ce qui est acceptable
en v1 (pas de saison) — le test ne vérifie que l'absence de date de sortie.

- [ ] **Étape 4 : lancer** — VERT ; exporter `calendarFor`, `toFortnight`, `Calendar`, `Fortnight`.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/recommend/calendar.ts packages/domain/test/calendar.test.ts packages/domain/test/fixtures.ts packages/domain/test/outdoor.test.ts packages/domain/src/index.ts
git commit -m "Moteur : calendrier en quinzaines (semis, sortie, premiers fruits, rentrée d'hivernage), deux hémisphères"
```

---

### Tâche 10 : le profil et le classement

**Fichiers :**
- Créer : `packages/domain/src/profile/schema.ts`
- Créer : `packages/domain/src/recommend/rank.ts`
- Test : `packages/domain/test/profile.test.ts`, `packages/domain/test/rank.test.ts`

**Interfaces :**
- Produit :
  - `profileSchema` (Zod) et `type Profile = { schemaVersion: 1; city?: { name: string; country: string } ; heat?: [HeatBand, HeatBand]; taste?: [number, number]; decorative?: boolean; means: Means; updatedAt: string }`, `HEAT_BANDS = ['mild', 'medium', 'hot', 'superhot'] as const`
  - `interface ProfileRepo { get(): Promise<Profile | undefined>; put(p: Profile): Promise<void> }`
  - `heatBandOf(heatScore: number): HeatBand` (1-1,5 mild · 2-2,5 medium · 3-4 hot · 4,5-5 superhot)
  - `type RankInput = { id: string; needs: Needs; scores: Record<string, number>; decorative?: number }`
  - `type Ranked = { id: string; judgement: OutdoorJudgement }`
  - `rankForProfile(entries: RankInput[], city: ClimateCity, profile: Profile, cfg: EngineConfig): { possible: Ranked[]; unlocks: { mean: Mean; ids: string[] }[]; unknownData: Ranked[]; outOfTaste: number }`

- [ ] **Étape 1 : tests qui échouent** — `rank.test.ts` :

```ts
import { describe, expect, it } from 'vitest';
import { heatBandOf, rankForProfile } from '../src/recommend/rank';
import { cfg, lyon, standard } from './fixtures';

const e = (id: string, taste: number | undefined, heat: number, productivity = 3, needs = standard) =>
  ({ id, needs, scores: { heat, productivity, ...(taste !== undefined ? { taste } : {}) } });
const p = (extra = {}) => ({ schemaVersion: 1 as const, means: {}, updatedAt: '2026-09-27T00:00:00.000Z', ...extra });

describe('heatBandOf', () => {
  it('regroupe les neuf paliers en quatre', () => {
    expect([1, 1.5, 2, 2.5, 3, 4, 4.5, 5].map(heatBandOf)).toEqual(['mild', 'mild', 'medium', 'medium', 'hot', 'hot', 'superhot', 'superhot']);
  });
});

describe('rankForProfile', () => {
  const list = [e('apache', 2, 2.5, 5), e('charapita', 5, 3, 4), e('inconnu', undefined, 2), e('reaper', 3, 5)];
  it('profil vide : tout est possible, goût puis productivité', () => {
    const r = rankForProfile(list, lyon, p(), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['charapita', 'reaper', 'apache', 'inconnu']);
  });
  it('goût réglé : hors plage retiré et compté, non noté dans « pas encore connu »', () => {
    const r = rankForProfile(list, lyon, p({ taste: [4, 5] }), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['charapita']);
    expect(r.unknownData.map((x) => x.id)).toEqual(['inconnu']);
    expect(r.outOfTaste).toBe(2);
  });
  it('force réglée : doux → moyen', () => {
    const r = rankForProfile(list, lyon, p({ heat: ['mild', 'medium'] }), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['apache', 'inconnu']);
  });
  it('goût « peu importe » : la productivité décide', () => {
    const r = rankForProfile([e('a', 5, 3, 2), e('b', 1, 3, 5)], lyon, p(), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['a', 'b']); // goût d'abord par défaut…
  });
  it('les ❌ ne sont jamais dans « possible »', () => {
    const long = { season: { value: [400, 420] as [number, number], basis: 'sourced' as const, reason: 'x' } };
    const r = rankForProfile([e('lent', 4, 3, 3, long)], lyon, p(), cfg);
    expect(r.possible).toEqual([]);
  });
});
```

Le 4ᵉ test documente la règle : sans réglage du goût, l'ordre est **goût puis productivité**
(spec § 6.3) ; quand le profil a `taste` à `undefined` **et** que l'utilisateur a choisi « peu
importe » explicitement, on classe par productivité. Représenter ce choix explicite par
`taste: null` dans `Profile` (et `undefined` = jamais réglé) ; ajouter le test :

```ts
it('goût explicitement « peu importe » (null) : productivité d’abord', () => {
  const r = rankForProfile([e('a', 5, 3, 2), e('b', 1, 3, 5)], lyon, p({ taste: null }), cfg);
  expect(r.possible.map((x) => x.id)).toEqual(['b', 'a']);
});
```

et `profile.test.ts` : un profil complet et un profil `{ schemaVersion: 1, means: {}, updatedAt }` passent `profileSchema.parse` ; `taste: [5, 4]` (bornes inversées) est refusé ; `heat: ['superhot', 'mild']` est refusé.

- [ ] **Étape 2 : lancer** — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** `profile/schema.ts` :

```ts
import { z } from 'zod';
export const HEAT_BANDS = ['mild', 'medium', 'hot', 'superhot'] as const;
const band = z.enum(HEAT_BANDS);
export const profileSchema = z.object({
  schemaVersion: z.literal(1),
  city: z.object({ name: z.string(), country: z.string() }).optional(),
  heat: z.tuple([band, band]).refine(([a, b]) => HEAT_BANDS.indexOf(a) <= HEAT_BANDS.indexOf(b), 'force : de … à …').optional(),
  // undefined : jamais réglé (goût puis productivité) ; null : « peu importe » choisi (productivité d'abord).
  taste: z.tuple([z.number().int().min(1).max(5), z.number().int().min(1).max(5)]).refine(([a, b]) => a <= b, 'goût : de … à …').nullable().optional(),
  decorative: z.boolean().optional(),
  means: z.object({ earlyStart: z.boolean().optional(), shelter: z.boolean().optional(), overwinter: z.boolean().optional() }),
  updatedAt: z.iso.datetime(),
});
export type Profile = z.infer<typeof profileSchema>;
export type HeatBand = (typeof HEAT_BANDS)[number];
export interface ProfileRepo { get(): Promise<Profile | undefined>; put(p: Profile): Promise<void> }
```

`rank.ts` :

```ts
// Le classement de la porte B (spec moteur § 6).
import type { Profile, HeatBand } from '../profile/schema';
import { HEAT_BANDS } from '../profile/schema';
import type { ClimateCity } from './climate';
import { judgeOutdoor, type OutdoorJudgement } from './outdoor';
import type { EngineConfig, Mean, Needs } from './types';
import { MEANS } from './types';

export type RankInput = { id: string; needs: Needs; scores: Record<string, number>; decorative?: number };
export type Ranked = { id: string; judgement: OutdoorJudgement; entry: RankInput };

export const heatBandOf = (s: number): HeatBand => (s < 2 ? 'mild' : s < 3 ? 'medium' : s < 4.5 ? 'hot' : 'superhot');
const inBand = (s: number, [a, b]: [HeatBand, HeatBand]) => {
  const i = HEAT_BANDS.indexOf(heatBandOf(s));
  return i >= HEAT_BANDS.indexOf(a) && i <= HEAT_BANDS.indexOf(b);
};

export function rankForProfile(entries: RankInput[], city: ClimateCity, profile: Profile, cfg: EngineConfig) {
  const possible: Ranked[] = [], unknownData: Ranked[] = [];
  const unlockIds = new Map<Mean, string[]>();
  let outOfTaste = 0;
  for (const entry of entries) {
    const judgement = judgeOutdoor(entry.needs, city, profile.means, cfg);
    const heat = entry.scores.heat, taste = entry.scores.taste;
    const missing = (profile.heat && heat === undefined) || (profile.taste && taste === undefined) || (profile.decorative && entry.decorative === undefined);
    const outside = (profile.heat && heat !== undefined && !inBand(heat, profile.heat))
      || (profile.taste && taste !== undefined && (taste < profile.taste[0] || taste > profile.taste[1]))
      || (profile.decorative && entry.decorative !== undefined && entry.decorative < 4);
    if (outside) { outOfTaste++; continue; }
    const r = { id: entry.id, judgement, entry };
    if (judgement.verdict === 'no' || judgement.verdict === 'unknown') {
      for (const u of judgement.unlocks) unlockIds.set(u.mean, [...(unlockIds.get(u.mean) ?? []), entry.id]);
      continue;
    }
    (missing ? unknownData : possible).push(r);
  }
  const tasteFirst = profile.taste !== null;
  const cmp = (a: Ranked, b: Ranked) => {
    const effort = a.judgement.means.length - b.judgement.means.length;
    if (effort) return effort;
    const t = (b.entry.scores.taste ?? 0) - (a.entry.scores.taste ?? 0);
    const p = (b.entry.scores.productivity ?? 0) - (a.entry.scores.productivity ?? 0);
    const first = tasteFirst ? t || p : p || t;
    if (first) return first;
    return Number(a.judgement.estimated) - Number(b.judgement.estimated);
  };
  possible.sort(cmp); unknownData.sort(cmp);
  const unlocks = MEANS.filter((m) => unlockIds.has(m)).map((m) => ({ mean: m, ids: unlockIds.get(m)! }));
  return { possible, unlocks, unknownData, outOfTaste };
}
```

Vérifier que le premier test passe avec ce comparateur (taste undefined compte 0 : « inconnu » en
dernier ✓).

- [ ] **Étape 4 : lancer** — VERT ; exporter `profileSchema`, `Profile`, `HeatBand`, `HEAT_BANDS`,
  `ProfileRepo`, `heatBandOf`, `rankForProfile`, `RankInput`, `Ranked`.

- [ ] **Étape 5 : gate + commit**

```
git add packages/domain/src/profile/schema.ts packages/domain/src/recommend/rank.ts packages/domain/test/profile.test.ts packages/domain/test/rank.test.ts packages/domain/src/index.ts
git commit -m "Moteur : profil (ville, force et goût en plages, décoratif, moyens) et classement de la porte B (filtres, « pas encore connu », effort puis goût puis productivité)"
```

---

### Tâche 11 : calage sur les villes réelles

**Fichiers :**
- Test : `tools/refs/test/engine-calibration.test.ts`

**Interfaces :** consomme `refs/climate/engine.json`, `crop.engine`, `judgeOutdoor`.

- [ ] **Étape 1 : écrire le test** (il doit passer sans toucher au code ; s'il échoue, c'est un seuil
  de `chili.json` à revoir, avec sa raison — jamais le test) :

```ts
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { judgeOutdoor, type ClimateCity, type EngineConfig, type Needs } from '@capi/domain';

const cities = JSON.parse(readFileSync(new URL('../../../packages/content/refs/climate/engine.json', import.meta.url), 'utf8')) as ClimateCity[];
const cfg = JSON.parse(readFileSync(new URL('../../../packages/content/crops/chili.json', import.meta.url), 'utf8')).engine as EngineConfig;
const at = (n: string) => cities.find((c) => c.name === n)!;
const need = (season: [number, number], extra: Needs = {}): Needs => ({ season: { value: season, basis: 'sourced', reason: 'x' }, heat: { value: 'medium', basis: 'sourced', reason: 'x' }, ...extra });

describe('calage du moteur sur les villes de référence (spec moteur § 8)', () => {
  it('poivron standard (70-80 j) : mûrit à Lyon, Nice, Paris', () => {
    for (const n of ['Lyon', 'Nice', 'Paris']) expect(['great', 'good'], n).toContain(judgeOutdoor(need([70, 80]), at(n), {}, cfg).verdict);
  });
  it('poivron standard : pas mûr à Brest sans aide (case E3 : du vert)', () => {
    expect(['limited', 'no']).toContain(judgeOutdoor(need([70, 80]), at('Brest'), {}, cfg).verdict);
  });
  it('rocoto à Lille : non la 1re année, possible avec hivernage', () => {
    const rocoto = need([120, 160], { lateSeason: { value: true, basis: 'estimated', reason: 'x' }, overwinter: { value: true, basis: 'estimated', reason: 'x' }, heat: { value: 'low', basis: 'estimated', reason: 'x' } });
    expect(judgeOutdoor(rocoto, at('Lille'), {}, cfg).verdict).toBe('no');
    expect(['limited', 'good', 'great']).toContain(judgeOutdoor(rocoto, at('Lille'), { overwinter: true }, cfg).verdict);
  });
  it('chinense exigeant à Brest : réserve de chaleur', () => {
    const j = judgeOutdoor(need([90, 110], { heat: { value: 'high', basis: 'estimated', reason: 'x' } }), at('Brest'), {}, cfg);
    expect(j.checks.find((c) => c.criterion === 'heat')!.status).not.toBe('ok');
  });
  it('aucune ville ne plante le moteur', () => {
    for (const c of cities) expect(() => judgeOutdoor(need([70, 80]), c, { shelter: true, earlyStart: true, overwinter: true }, cfg)).not.toThrow();
  });
});
```

- [ ] **Étape 2 : lancer** `pnpm --filter @capi/refs test`. En cas d'échec : lire la valeur
  `expert` du critère, comparer au constat sourcé (short-season-notes § 1, climate-zones § 7), ajuster
  **un** seuil estimé de `chili.json` en réécrivant son `reason` (« recalé le <date> : … »), relancer
  tout `pnpm test`. Ne jamais toucher un seuil marqué sourcé (ancres de la tâche 2).

- [ ] **Étape 3 : gate + commit**

```
git add tools/refs/test/engine-calibration.test.ts packages/content/crops/chili.json
git commit -m "Moteur : calage sur les villes de référence (poivron standard à Lyon et Brest, rocoto hiverné à Lille, chinense à Brest, 669 villes sans erreur)"
```

---

### Tâche 12 : le profil dans l'application

**Fichiers :**
- Modifier : `apps/web/src/app/db.ts`
- Créer : `apps/web/src/app/repos/DexieProfileRepo.ts`, `apps/web/src/app/repos/DexieProfileRepo.test.ts`
- Modifier : `apps/web/src/app/repos/index.ts`
- Créer : `apps/web/src/app/engine/data.ts`, `apps/web/src/app/engine/useEngine.ts`

**Interfaces :**
- Consomme : `profileSchema`, `ProfileRepo` (tâche 10) ; `/varieties.index.json` (tâche 4), `/climate.index.json` (tâche 5) ; `crop.engine` (servi par l'index : ajouter l'endpoint ci-dessous).
- Produit :
  - `profileRepo: ProfileRepo`
  - `loadEngineData(): Promise<{ varieties: VarietyIndexEntry[]; cities: ClimateCity[]; engine: EngineConfig }>`
  - `useEngine(): { status: 'loading' | 'ready' | 'error'; data?: …; profile?: Profile; saveProfile(p: Profile): Promise<void> }`

- [ ] **Étape 1 : test du dépôt qui échoue** — calqué sur `DexieSetupRepo.test.ts` (même mise en
  place `fake-indexeddb`, lire ce fichier d'abord) :

```ts
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { CapiDb } from '../db';
import { DexieProfileRepo } from './DexieProfileRepo';

describe('DexieProfileRepo', () => {
  it('rend undefined puis le profil enregistré', async () => {
    const repo = new DexieProfileRepo(new CapiDb('t-' + Math.random()));
    expect(await repo.get()).toBeUndefined();
    const p = { schemaVersion: 1 as const, city: { name: 'Lyon', country: 'FR' }, taste: [4, 5] as [number, number], means: { shelter: true }, updatedAt: new Date().toISOString() };
    await repo.put(p);
    expect(await repo.get()).toEqual(p);
  });
  it('refuse un profil invalide', async () => {
    const repo = new DexieProfileRepo(new CapiDb('t-' + Math.random()));
    await expect(repo.put({ schemaVersion: 1, taste: [5, 1], means: {}, updatedAt: new Date().toISOString() } as never)).rejects.toThrow();
  });
  it('la base v1 existante migre sans perdre les setups', async () => {
    // Ouvrir une base 'capi-mig' en version 1 seule (setups), y mettre un setup, fermer,
    // rouvrir avec CapiDb('capi-mig') : le setup est toujours là et `profile` existe.
  });
});
```

Pour le 3ᵉ test, écrire le code complet : créer une `new Dexie('capi-mig')` avec
`version(1).stores({ setups: 'id, createdAt, updatedAt' })`, `put` un setup valide (reprendre celui de
`DexieSetupRepo.test.ts`), `close()`, puis `new CapiDb('capi-mig')` et vérifier `setups.count() === 1`
et `profile.count() === 0`.

- [ ] **Étape 2 : lancer** `pnpm --filter web test` — ÉCHEC attendu.

- [ ] **Étape 3 : implémenter** — `db.ts` :

```ts
import Dexie, { type Table } from 'dexie';
import type { Profile, SetupRecord } from '@capi/domain';
export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  profile!: Table<Profile & { id: 'me' }, string>;
  constructor(name = 'capi') {
    super(name);
    this.version(1).stores({ setups: 'id, createdAt, updatedAt' });
    // v2 (2026-09-27) : le profil du moteur, une seule ligne `me` (spec moteur § 4).
    this.version(2).stores({ setups: 'id, createdAt, updatedAt', profile: 'id' });
  }
}
export const db = new CapiDb();
```

`DexieProfileRepo.ts` :

```ts
import { profileSchema, type Profile, type ProfileRepo } from '@capi/domain';
import type { CapiDb } from '../db';
export class DexieProfileRepo implements ProfileRepo {
  constructor(private readonly db: CapiDb) {}
  async get() { const r = await this.db.profile.get('me'); if (!r) return undefined; const { id: _id, ...p } = r; return p as Profile; }
  async put(p: Profile) {
    const r = profileSchema.safeParse(p);
    if (!r.success) throw new Error(r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join(' ; '));
    await this.db.profile.put({ ...r.data, id: 'me' });
  }
}
```

`repos/index.ts` : `export const profileRepo = new DexieProfileRepo(db);`.

- [ ] **Étape 4 : servir la configuration** — créer `apps/web/src/pages/engine.config.json.ts` qui
  renvoie `crops.find(c => c.data.id === 'chili').data.engine` (même forme que
  `varieties.index.json.ts`) ; l'ajouter au pré-cache dans `astro.config.mjs`.

- [ ] **Étape 5 : données et hook** — `engine/data.ts` :

```ts
import type { ClimateCity, EngineConfig } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';
export type EngineData = { varieties: VarietyIndexEntry[]; cities: ClimateCity[]; engine: EngineConfig };
let cache: Promise<EngineData> | undefined;
const get = async <T,>(url: string): Promise<T> => { const r = await fetch(url); if (!r.ok) throw new Error(`${url} ${r.status}`); return r.json() as Promise<T>; };
/** Trois fichiers figés au build et pré-cachés : fonctionne hors ligne. */
export function loadEngineData(): Promise<EngineData> {
  cache ??= Promise.all([get<VarietyIndexEntry[]>('/varieties.index.json'), get<ClimateCity[]>('/climate.index.json'), get<EngineConfig>('/engine.config.json')])
    .then(([varieties, cities, engine]) => ({ varieties, cities, engine }));
  return cache;
}
```

`engine/useEngine.ts` : hook React qui appelle `loadEngineData()` et `profileRepo.get()` au montage,
expose `status`, `data`, `profile`, `saveProfile` (qui fait `profileRepo.put` puis met à jour l'état),
et `city` = la ville de `data.cities` dont `name` et `country` égalent `profile.city`. Écrire un test
`useEngine.test.tsx` avec `@testing-library/react` (déjà utilisé par `SetupForm.test.tsx`, lire ce
fichier pour la mise en place) : `fetch` simulé par `vi.stubGlobal` renvoyant trois petits JSON ;
attendu : `status` passe à `ready`, `profile` est `undefined`, puis `saveProfile` le remplit.

- [ ] **Étape 6 : gate** (`lint`, `typecheck`, `test`, `pnpm --filter web build`) **+ commit**

```
git add apps/web/src/app/db.ts apps/web/src/app/repos/DexieProfileRepo.ts apps/web/src/app/repos/DexieProfileRepo.test.ts apps/web/src/app/repos/index.ts apps/web/src/app/engine apps/web/src/pages/engine.config.json.ts apps/web/astro.config.mjs
git commit -m "Application : profil du moteur dans Dexie (v2, migration testée), données du moteur hors ligne (index, climat, configuration)"
```

---

### Tâche 13 : l'écran « Chez moi » (porte B)

**Fichiers :**
- Créer : `apps/web/src/app/screens/ChezMoiScreen.tsx`, `ChezMoiScreen.test.tsx`
- Créer : `apps/web/src/app/screens/profile/CityPicker.tsx`, `ProfileChips.tsx`
- Modifier : `apps/web/src/app/router.tsx`, `apps/web/src/i18n/locales/fr.json`, `en.json`
- Créer : `apps/web/e2e/chez-moi.spec.ts`

**Interfaces :**
- Consomme : `useEngine` (tâche 12), `rankForProfile`, `calendarFor`, `toFortnight` (tâches 9-10), la carte de variété existante (lire `apps/web/src/lib/variety-card.ts` et le composant qui la rend dans `apps/web/src/ui/react/` pour la réutiliser telle quelle).

**Comportement** (spec § 7.1) :
1. Pas de ville dans le profil → seul `CityPicker` s'affiche (titre « Où cultives-tu ? »), avec deux
   voies : **bouton « Me situer »** (`navigator.geolocation`, arrondi à 0,1°, `nearestCity`, jamais
   envoyé) et **champ de recherche** sur `cities` (nom, sans accents, tolérant à la casse, 8
   suggestions). Choisir enregistre `profile.city` et affiche la liste.
2. En-tête : « D'après {ville} » + `ProfileChips` : une pastille par axe (🌶 force, ❤️ goût, 🌸
   décoratif, et une pastille par moyen). Toucher une pastille ouvre un petit panneau : force = quatre
   crans à cocher contigus avec l'usage sous chacun (`chezMoi.heat.mild.use` …) ; goût = cinq crans
   (libellés du chantier 3) + « peu importe » (→ `taste: null`) ; décoratif = interrupteur ; moyens =
   trois cases. Chaque changement appelle `saveProfile` ; la liste se recalcule (`useMemo` sur
   `[data, profile]`).
3. Sans aucun réglage de goût ni de force : bandeau « Dis-nous ce que tu aimes ›» qui ouvre la
   pastille force.
4. Section « Possible chez toi » : pour chaque `Ranked`, la carte de variété + une ligne verdict :
   icône (✅✅ `great`, ✅ `good`, ⚠️ `limited`), `~` si `estimated`, et l'effort : sans moyen →
   « sème {sow}, dehors {plantOut} » (quinzaines formatées : `chezMoi.fortnight.1` = « début »,
   `.2` = « fin » + nom du mois par `Intl.DateTimeFormat(lang, { month: 'long' })`) ; avec moyens →
   « avec {moyens} ».
5. Section « Avec un moyen de plus » : une ligne par `unlocks` (« Avec une serre : +{n} variétés ›»),
   qui déplie les cartes concernées.
6. Replié en bas (`<details>`) : « Pas encore connu ({n}) » et « {n} autres hors de tes goûts ».
7. Aucun ❌ affiché. Liste vide : message `chezMoi.empty` avec le déblocage le plus fort s'il existe.

**Clés i18n à ajouter** (`fr.json`, et l'équivalent anglais dans `en.json`) :

```json
"chezMoi": {
  "title": "Chez moi", "where": "Où cultives-tu ?", "locate": "Me situer", "search": "Ta ville", "from": "D'après {{city}}",
  "tellUs": "Dis-nous ce que tu aimes", "possible": "Possible chez toi", "oneMore": "Avec un moyen de plus",
  "unlock": "Avec {{mean}} : +{{count}} variétés", "unknownData": "Pas encore connu ({{count}})", "outOfTaste": "{{count}} autres hors de tes goûts",
  "empty": "Rien ne mûrit chez toi avec ces réglages.", "sowOut": "sème {{sow}}, dehors {{out}}", "with": "avec {{means}}",
  "fortnight": { "1": "début {{month}}", "2": "fin {{month}}" },
  "heat": { "label": "Force", "mild": "Doux", "medium": "Moyen", "hot": "Fort", "superhot": "Superhot",
    "use": { "mild": "à croquer, en salade", "medium": "en cuisine", "hot": "relevé, séché, en sauce", "superhot": "sauces, défis" } },
  "taste": { "label": "Goût", "any": "Peu importe", "1": "Pour le piquant", "2": "Correct", "3": "Bon", "4": "Très bon", "5": "Exceptionnel" },
  "decorative": "Décoratif",
  "means": { "earlyStart": "semer tôt sous lampe", "shelter": "une serre ou un abri", "overwinter": "de la place l'hiver" },
  "verdict": { "great": "Très adaptée", "good": "Adaptée", "limited": "Possible avec réserves", "no": "Pas ici", "unknown": "On ne sait pas", "estimated": "estimé" }
}
```

et les raisons des critères, utilisées par la fiche (tâche 14) et le mode expert :

```json
"reason": {
  "season": { "ripens": "mûrit avant l'automne", "short": "saison juste : récolte courte", "tooShort": "saison trop courte", "noWindow": "nuits trop fraîches pour sortir", "secondYear": "récolte surtout la 2e année — garde tes meilleurs pieds", "unknown": "saison : on ne sait pas" },
  "heat": { "ok": "chaleur suffisante", "coolNights": "nuits fraîches : nouera mal sans abri", "coldNights": "nuits froides", "unknown": "chaleur : on ne sait pas" },
  "height": { "fitsWithMargin": "bonne hauteur", "fitsTight": "hauteur juste", "fitsIfPruned": "taille régulière", "tooTall": "trop haute", "unknown": "indique la hauteur de ton étagère" },
  "pot": { "ok": "bon volume de pot", "small": "pot un peu petit", "tooSmall": "pot trop petit", "ground": "pleine terre", "unknown": "indique le volume du pot" },
  "light": { "ok": "lumière suffisante", "tooLow": "pas assez de lumière pour fructifier", "windowUntested": "derrière une fenêtre : rarement assez", "unknown": "indique ta lumière" }
}
```

- [ ] **Étape 1 : test d'écran qui échoue** — `ChezMoiScreen.test.tsx` (mêmes simulations que
  `useEngine.test.tsx`) : (a) sans profil, le titre « Où cultives-tu ? » est affiché et aucune carte ;
  (b) avec `profile.city = Lyon` et deux variétés (une qui mûrit, une trop longue), une seule carte
  dans « Possible chez toi » et aucune mention de la seconde hors de la section « Avec un moyen de
  plus » ; (c) toucher la pastille goût puis « Très bon » → `profileRepo.put` appelé avec
  `taste: [4, 5]`.
- [ ] **Étape 2 : lancer** — ÉCHEC attendu.
- [ ] **Étape 3 : implémenter** les trois composants selon le comportement ci-dessus ; route
  `createRoute({ getParentRoute: () => root, path: '/app/chez-moi', component: ChezMoiScreen })`, lien
  `t('chezMoi.title')` dans `Shell` **en premier**. Respecter `react/jsx-no-literals` : toutes les
  chaînes par `t()`.
- [ ] **Étape 4 : lancer** — VERT.
- [ ] **Étape 5 : capture** — `apps/web/e2e/chez-moi.spec.ts` sur le modèle de `e2e/captures.spec.ts`
  (lire ce fichier) : profil vide (écran ville), profil Lyon réglé ; `toHaveScreenshot` mobile
  390 px ; axe sans violation. Lancer `pnpm --filter web e2e --update-snapshots` une fois, puis
  `pnpm --filter web e2e`.
- [ ] **Étape 6 : gate complet** (les neuf commandes d'AGENTS.md § 9) **+ commit**

```
git add apps/web/src/app/screens/ChezMoiScreen.tsx apps/web/src/app/screens/ChezMoiScreen.test.tsx apps/web/src/app/screens/profile apps/web/src/app/router.tsx apps/web/src/i18n/locales/fr.json apps/web/src/i18n/locales/en.json apps/web/e2e/chez-moi.spec.ts apps/web/e2e/chez-moi.spec.ts-snapshots
git commit -m "Porte B : écran « Chez moi » — ville (me situer ou chercher), réglages en pastilles, possible chez toi, avec un moyen de plus, repliés « pas encore connu » et « hors de tes goûts »"
```

La tâche reste **« écrite, non vérifiée »** tant que le propriétaire n'a pas vu les captures (CLAUDE.md).

---

### Tâche 14 : la porte A sur la fiche

**Fichiers :**
- Créer : `apps/web/src/app/islands/FicheChezToi.tsx`, `FicheChezToi.test.tsx`
- Modifier : `apps/web/src/pages/[lang]/varietes/[id].astro` (§ 7 Culture, § 8 Calendrier, § 14 Chez toi)
- Modifier : `apps/web/e2e/variety.spec.ts` (une capture avec profil)

**Interfaces :**
- Consomme : `useEngine`, `judgeOutdoor`, `judgeSetup`, `calendarFor` ; `repo.list()` (setups) ; l'id de la variété (prop).

**Comportement** (spec § 7.2) : un seul îlot `client:only="react"` placé **sous** la section
Culture de la fiche, qui rend trois blocs quand les données existent, rien sinon :
1. « 🏡 Dehors chez toi ({ville}) : {verdict} {~} — {phrase} » où la phrase vient de l'effort (« possible
   si tu sèmes tôt », « avec une serre ») ou de la raison du pire critère ; sans ville dans le profil :
   **rien** (pas de ligne vide), un lien discret « Où cultives-tu ? » vers `/app/chez-moi`.
2. « Calendrier chez toi » : sème / dehors / premiers fruits / rentre-la, en quinzaines ; ~ si estimé.
3. « Chez toi » : une carte par setup non archivé (`judgeSetup`) : nom, verdict, la raison du pire
   critère ; sans setup : lien « Crée ton lieu de culture ›» vers `/app/setups/nouveau`.
Mode expert : un `<details>` « Détails » listant chaque `Check` (`criterion`, statut, `expert`) et les
besoins de la variété (valeur, base, raison) — c'est l'honnêteté de la spec § 3.

Retirer le commentaire « attendent le moteur (design § 4.2) » de `[id].astro`.

- [ ] **Étape 1 : test qui échoue** — `FicheChezToi.test.tsx` : (a) sans profil : aucune ligne
  « Dehors chez toi », un lien vers `/app/chez-moi` ; (b) profil Lyon + variété qui mûrit : la ligne
  contient « Lyon » et le verdict ; (c) un setup étagère 40 cm et une variété de 100 cm : carte « trop
  haute ».
- [ ] **Étape 2 : lancer** — ÉCHEC attendu.
- [ ] **Étape 3 : implémenter** l'îlot et l'insérer dans `[id].astro` (lire comment les autres îlots
  React sont montés dans `apps/web/src/pages` — `client:only="react"` et le passage de la langue).
- [ ] **Étape 4 : lancer** — VERT ; capture Playwright de la fiche Carolina Reaper avec un profil Lyon
  (injecter le profil dans IndexedDB par `page.evaluate` avant la navigation).
- [ ] **Étape 5 : gate complet + commit**

```
git add apps/web/src/app/islands "apps/web/src/pages/[lang]/varietes/[id].astro" apps/web/e2e/variety.spec.ts apps/web/e2e/variety.spec.ts-snapshots
git commit -m "Porte A : sur la fiche, « Dehors chez toi », calendrier en quinzaines et une carte par lieu de culture, détails du moteur en mode expert"
```

---

### Tâche 15 : documents et clôture

**Fichiers :**
- Modifier : `docs/superpowers/specs/2026-09-27-recommendation-engine-design.md`
- Modifier : `SPEC.md`, `TODO.md`, `docs/content/REDACTION.md`

- [ ] **Étape 1 : spec** — § 2 : « Au build » devient « au build de l'index léger, par la fonction pure
  `deriveNeeds` (`packages/domain/src/recommend/needs.ts`) ; le climat des villes par `tools/refs`
  (`refs/climate/engine.json`, `--check`) » ; § 5.1 : ajouter `strong` au contrat (« `ok` avec une
  marge confortable ; `great` exige tous les critères connus `ok` et `strong` ») ; § 4.1 : `taste: null`
  = « peu importe » choisi.
- [ ] **Étape 2 : REDACTION.md** — une section courte « Ce que le moteur lit d'une fiche » : les
  traits de `traits` qui alimentent `needs` (maturationDays et son `from`, coldTolerance, lateSeason,
  perennial, pruningTolerance, potMinL, potRecommendedL, lightNeed) et le rappel qu'un trait estimé
  doit porter `basis` et `why`, sinon le moteur le montrera comme un fait.
- [ ] **Étape 3 : SPEC.md** — feature 6 : « **socle** : moteur v1 (portes A et B) » ; feature 4 : table
  `profile`.
- [ ] **Étape 4 : TODO.md** — P1 étapes 3 et 4 cochées ; ajouter sous P1 les seuils encore estimés à
  sourcer (semis tôt, abri, niveaux de lumière) comme tâche d'exécution pour un modèle moins cher.
- [ ] **Étape 5 : commit**

```
git add docs/superpowers/specs/2026-09-27-recommendation-engine-design.md SPEC.md TODO.md docs/content/REDACTION.md
git commit -m "Moteur v1 livré : spec alignée sur le code (deriveNeeds, strong, goût « peu importe »), notice du rédacteur, SPEC.md et TODO"
```
