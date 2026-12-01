# Guide visuel : essais pilotes — plan d'exécution

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** livrer les deux essais du Guide visuel : le catalogue « Ce qu'on met dans le pot », les fiches des bêtes et le parcours « Des moucherons au-dessus du terreau », avec l'accueil du guide à cinq boutons et « Explorer ».

**Architecture :** deux nouveaux types de contenu, `thing` (chose du pot ou du sol) et `organism` (bête ou être vivant), en JSON validé par Zod dans `packages/content`, lus par des collections Astro. Un nouveau bloc de page `lookalikes` sert l'étape des sosies. La logique de filtre et de suggestion est pure (`packages/domain`), les pages Astro ne font que du rendu, les filtres sont un îlot React léger.

**Tech Stack :** pnpm, Node 22, TypeScript strict, Zod, Astro 7 + îlots React, Vitest, Playwright + axe, Pagefind (recherche du guide).

**Spec :** [docs/superpowers/specs/2026-12-02-guide-visuel-pilotes-design.md](../specs/2026-12-02-guide-visuel-pilotes-design.md) — validée le 2026-12-02. Décisions d'ensemble : [guide-plan.md § 1 bis](../../content/guide-plan.md).

## Global Constraints

- Lire `AGENTS.md`, `CLAUDE.md`, `docs/content/REDACTION.md` avant la première tâche ; gate complet d'AGENTS.md § 9, chaque commande séparément, chaque code de sortie lu.
- Règles de couches (AGENTS.md § 6) : `packages/domain` sans React/DOM/Astro ; `apps/web` n'importe jamais `@capi/content/node` ; `apps/web/src/ui` ne connaît ni la base ni le contenu.
- Aucune chaîne visible en dur : textes d'interface dans `apps/web/src/i18n/ui.ts` (fr et en) ; contenu en `{ fr, en? }`, `fr` obligatoire. Identifiants et énumérations jamais localisés.
- Schéma Zod et `REDACTION.md` (+ gabarit dans `packages/content/__templates__/`) changent dans le même commit.
- Sources : chaque URL citée a été ouverte et lue ; grade A à E ; un chiffre vendeur est noté comme tel (grade D) ; sur 403, `scripts/fetch-with-chrome.mjs`. Jamais de « à lire à la main ».
- Images : charte § 2 — photo réelle libre (licence lue par fichier, entrée dans `packages/content/images.json`), sinon photoréaliste généré et signalé ; jamais de dessin à plat. Pour une bête, une photo qui aide vraiment à la reconnaître.
- Textes du lecteur : microphrases, PICTO + MOT-CLÉ + VALEUR, mots courants, jamais enfantin ; jamais un nom de mois ; jamais « adapté à <région> ».
- Verdicts des sosies, ids figés : `watch` (« à surveiller »), `harmless` (« sans danger »), `useful` (« utile »).
- Usages des choses, ids figés : `aerate` (aérer), `retain` (retenir l'eau), `feed` (nourrir), `topdress` (nourrir en surface), `correctPh` (corriger le pH), `protect` (protéger). Milieux, ids figés : `pottingMix` (terreau), `coco`, `livingSoil` (sol vivant), `hydro`, `ground` (pleine terre).
- Le setup ne porte pas de milieu de culture (`packages/domain/src/setup/schema.ts`) : la suggestion du pilote s'appuie sur le lieu et le contenant. Ajouter le milieu au setup est hors périmètre ; le noter dans `TODO.md`.
- Git : `git status` avant chaque commit, `git add` de chemins explicites, message en français, jamais `-A` ni `commit -am`, push après chaque tâche verte.
- Captures : port 4321 libre avant `e2e` ; `--update-snapshots=all` pour un changement voulu ; « caché » se teste par `toBeHidden()`.

## Review Focus

1. **Une chose sans aucun usage ou sans milieu** : le filtre ne doit ni planter ni la faire disparaître de « Tous ». → test dans la tâche 5 (`filterThings` avec liste d'usages vide).
2. **Un lien croisé mort** (fiche de bête qui cite un produit absent, sosie absent, comparatif vers une chose absente) : le validateur doit refuser avec un message qui dit quoi corriger. → tests dans la tâche 1.
3. **Filtres cumulés qui ne donnent rien** : message « Aucune fiche pour ces choix » et bouton « Tout afficher », pas une page blanche. → test dans la tâche 5.
4. **Un utilisateur sans setup, ou avec un setup sans contenant** : aucune ligne de suggestion, aucune erreur. → test dans la tâche 7 (`guideSuggestion([])` et setup vide).
5. **Une image absente ou sans licence** pour une fiche publiée : refus du validateur (règle existante des images), la page ne publie pas une case vide. → test dans la tâche 1 (fixture invalide).

---

### Tâche 1 : types de contenu `thing` et `organism`

**Files :**
- Create : `packages/content/schemas/thing.ts`, `packages/content/schemas/organism.ts`
- Modify : `packages/content/schemas/index.ts`, `packages/content/schemas/enums.ts` (énumérations), `packages/content/src/index.ts` (type `Content`), `packages/content/src/node.ts` (`loadContent`), `apps/web/src/content.config.ts` (collections `things`, `organisms`), `tools/validate-content/src/validate.ts` (références croisées), `docs/content/REDACTION.md` (deux lignes du tableau § 1 + une section par type)
- Create : `packages/content/__templates__/thing.json`, `packages/content/__templates__/organism.json`, dossiers `packages/content/things/` et `packages/content/organisms/` (avec `.gitkeep`)
- Test : `packages/content/test/content.test.ts`, `tools/validate-content/test/` (fixtures valides et invalides)

**Interfaces :**
- Produces :
  - `thingUse = z.enum(['aerate','retain','feed','topdress','correctPh','protect'])`, `growingMedium = z.enum(['pottingMix','coco','livingSoil','hydro','ground'])`, `organismVerdict = z.enum(['watch','harmless','useful'])` dans `enums.ts`.
  - `thingSchema` : `{ id, title: localizedText, synonyms: string[] (défaut []), status: 'draft'|'published' (défaut 'draft'), image: string, lead: localizedText /* microphrase d'usage */, uses: thingUse[] (min 1), media: growingMedium[] (défaut [] = tous), limit: localizedText, safety?: localizedText, measures: { label: localizedText, value: string, unit?: string, conditions: localizedText, source: { label: string, url: string(url), grade } }[] (défaut []), details?: localizedText, compareWith: id[] (défaut []), organisms: id[] (défaut []), sources: { label: string, url?: string(url), grade }[] (min 1 si published) }`. Type `Thing`.
  - `organismSchema` : `{ id, title: localizedText, latinName: string, synonyms: string[], status, image: string, sizeMm: [number, number], roles: { verdict: organismVerdict, when: localizedText }[] (min 1), recognize: localizedText[] (1 à 3), where: localizedText, action: localizedText, lookalikes: id[] (organismes), related: id[] (organismes), products: id[] (choses), details?: localizedText, limits?: localizedText, sources (comme thing) }`. Type `Organism`.
  - `Content` gagne `things: Thing[]`, `organisms: Organism[]` ; `loadContent()` les charge par `loadDir('things', thingSchema)` et `loadDir('organisms', organismSchema)`.
  - Collections Astro `things` et `organisms` (glob `*.json`).

- [ ] **Step 1 : tests de schéma qui échouent** — dans `content.test.ts` : `thingSchema` accepte le gabarit rempli ; refuse `uses: []` ; `organismSchema` refuse `roles: []` et un `verdict` hors des trois ids ; refuse `recognize` à 4 entrées.
- [ ] **Step 2 : lancer** `pnpm --filter @capi/content test` → FAIL (schémas absents).
- [ ] **Step 3 : écrire les deux schémas, les énumérations, l'export, `Content`, `loadContent`, les collections.**
- [ ] **Step 4 : tests du validateur qui échouent** — fixtures dans `tools/validate-content/test/` : `compareWith`, `organisms`, `lookalikes`, `related`, `products` vers un id absent → erreur `chose <id> : compareWith <x> introuvable — attendu le nom d'un fichier de packages/content/things/` (et l'équivalent pour chaque champ) ; fiche `published` sans source → erreur ; `image` absente du manifeste ou sans licence → erreur (règle des images existante étendue aux deux types) ; `organism.products` peut viser une chose, `thing.organisms` un organisme.
- [ ] **Step 5 : lancer** `pnpm --filter validate-content test` → FAIL.
- [ ] **Step 6 : écrire les contrôles croisés dans `validateContent`** ; inclure `things` et `organisms` dans la couverture des textes localisés et la recherche de noms de mois existantes.
- [ ] **Step 7 : gabarits et `REDACTION.md`** (où écrire, champs, valeurs autorisées, messages d'erreur et leur correction).
- [ ] **Step 8 : gate** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm validate:content` → 0.
- [ ] **Step 9 : commit et push** (« Ajouter les types de contenu chose et organisme »).

### Tâche 2 : bloc de page `lookalikes` (comparer les sosies en photos)

**Files :**
- Modify : `packages/content/schemas/page.ts` (nouveau membre de `pageBlockSchema`), `apps/web/src/lib/page-body.ts`, `tools/validate-content/src/validate.ts` (`blockTexts`, références), `docs/content/REDACTION.md`, `packages/content/__templates__/page.json` (exemple commenté dans le readme)
- Create : `apps/web/src/ui/astro/LookalikeGrid.astro`
- Modify : `apps/web/src/i18n/ui.ts` (`verdictWatch: 'À surveiller'`, `verdictHarmless: 'Sans danger'`, `verdictUseful: 'Utile'`, `lookalikesOpen: 'Voir la fiche'` ; en : `To watch`, `Harmless`, `Useful`, `See the card`)
- Test : `apps/web/src/lib/page-body.test.ts`, `tools/validate-content/test/`

**Interfaces :**
- Consumes : `Organism`, `organismVerdict` (tâche 1).
- Produces : bloc `{ kind: 'lookalikes', items: { organism: id, verdict: organismVerdict, sign: localizedText }[] (2 à 6) }`. `LookalikeGrid.astro` reçoit des props déjà résolues `{ items: { title: string, image: string, alt: string, sizeLabel: string, verdict: 'watch'|'harmless'|'useful', verdictLabel: string, sign: string, href: string }[] }` (règle 5 : pas de contenu brut dans `ui`).

- [ ] **Step 1 : tests qui échouent** — `pageBlockSchema` refuse 1 seul item et 7 items ; le validateur refuse un `organism` absent ; `page-body` résout chaque item en `{ title, image, verdictLabel, href: /fr/guide/betes/<id>/ }`.
- [ ] **Step 2 : lancer** → FAIL.
- [ ] **Step 3 : schéma, résolution dans `page-body.ts`, composant** — même échelle d'image pour tous les items, repère de taille sous l'image (`sizeMm` → « 3 à 4 mm »), verdict en couleur **et** en mot (jamais la couleur seule), lien vers la fiche.
- [ ] **Step 4 : lancer les tests** → PASS ; gate complet → 0.
- [ ] **Step 5 : commit et push** (« Ajouter le bloc de comparaison des sosies »).

### Tâche 3 : les 9 fiches « Ce qu'on met dans le pot » et le comparatif

**Files :**
- Create : `packages/content/things/{perlite,vermiculite,pouzzolane,pierre-ponce,fibre-de-coco,billes-d-argile,biochar,lombricompost,bti}.json`
- Create : `packages/content/pages/perlite-pouzzolane-ou-pierre-ponce.json` (comparatif en écrans, `related` vers les trois choses via les liens de page)
- Create : images sous `packages/content/images/things/` + entrées `packages/content/images.json`
- Create : `sources/guide/catalogue-pot-et-sol/sources.md` (URL lues, grade, « tentés sans succès »)

**Interfaces :**
- Consumes : `thingSchema` (tâche 1).
- Produces : neuf ids stables ci-dessus ; `bti` porte `uses: ['protect']`, `organisms: ['sciaride']`, `safety`.

- [ ] **Step 1 : relever les questions** dans `docs/content/referentiel-notions.json` (lignes de catalogue `pot-et-sol` qui citent chaque matière) : ce sont les questions à couvrir, pas des sources.
- [ ] **Step 2 : rechercher et lire les sources** (institutions, études, documentation spécialisée ; vendeurs en grade D), noter chaque URL lue dans `sources.md`.
- [ ] **Step 3 : écrire les neuf fiches** — `lead` en une microphrase, `limit` concrète, `measures` seulement avec conditions et source, `safety` pour perlite, vermiculite et Bti, `compareWith` entre perlite, pouzzolane et pierre ponce, statut `published`.
- [ ] **Step 4 : images** — photo libre en gros plan de la matière (licence lue, entrée dans `images.json`), sinon photoréaliste signalé selon la charte.
- [ ] **Step 5 : comparatif** en écrans (spec guide en écrans) : une idée par écran, « En savoir plus » sourcé.
- [ ] **Step 6 : `pnpm validate:content`** → 0, puis gate complet → 0.
- [ ] **Step 7 : commit et push** (« Écrire les premières fiches de Ce qu'on met dans le pot »).

### Tâche 4 : les 5 fiches des bêtes

**Files :**
- Create : `packages/content/organisms/{sciaride,collembole,enchytreide,stratiolaelaps-scimitus,steinernema-feltiae}.json`
- Create : images `packages/content/images/organisms/` + entrées `images.json`
- Create : `sources/guide/betes-du-jardin/sources.md`

**Interfaces :**
- Consumes : `organismSchema` (tâche 1), id `bti` (tâche 3).
- Produces : cinq ids stables ; `sciaride.roles = [{ verdict: 'watch', … }]`, `collembole` et `enchytreide` `harmless`, `stratiolaelaps-scimitus` et `steinernema-feltiae` `useful` ; `sciaride.lookalikes = ['collembole','enchytreide']` ; `sciaride.products = ['bti']` ; les deux auxiliaires ont `related: ['sciaride']`.

- [ ] **Step 1 : questions** relevées dans `referentiel-notions.json` (lignes `faune-du-sol`, `ravageurs`, `auxiliaires-et-lutte-bio` qui citent ces bêtes).
- [ ] **Step 2 : sources lues** (institutions de protection des plantes, entomologie universitaire ; fournisseurs d'auxiliaires en grade D), consignées.
- [ ] **Step 3 : écrire les fiches** — `sizeMm` réel, deux ou trois signes de reconnaissance (la tête noire de la larve de sciaride, le saut du collembole, le ver blanc sans tête noire), rôle selon la situation, « que faire » ou « rien à faire », limites de l'identification.
- [ ] **Step 4 : images** réelles libres permettant la reconnaissance ; licence lue par fichier.
- [ ] **Step 5 : gate** → 0 ; **commit et push** (« Écrire les fiches des bêtes du terreau »).

### Tâche 5 : catalogue « Ce qu'on met dans le pot » (liste, filtres, fiche)

**Files :**
- Create : `packages/domain/src/guide/things.ts`, `packages/domain/src/guide/things.test.ts`
- Create : `apps/web/src/pages/[lang]/guide/pot-et-sol/index.astro`, `apps/web/src/pages/[lang]/guide/pot-et-sol/[id].astro`, `apps/web/src/app/islands/ThingFilters.tsx`, `apps/web/src/ui/astro/SafetyNote.astro`, `apps/web/src/ui/astro/MeasureList.astro`
- Modify : `apps/web/src/i18n/ui.ts` (titre « Ce qu'on met dans le pot », libellés des six usages et cinq milieux, « Aucune fiche pour ces choix », « Tout afficher », « À quoi ça sert », « Dans quel milieu », « Limite », « Tous les milieux », « Comparer avec », « Autres noms »)

**Interfaces :**
- Consumes : `Thing` (tâche 1).
- Produces : `filterThings(things: ThingCard[], filter: { uses: ThingUse[]; media: GrowingMedium[] }): ThingCard[]` où `ThingCard = { id: string; uses: ThingUse[]; media: GrowingMedium[] }` ; une chose sans `media` vaut pour tous les milieux ; usages cumulés en ET, milieux en OU ; filtre vide → toutes.

- [ ] **Step 1 : tests qui échouent** (`things.test.ts`) : filtre vide → tout ; `uses: ['aerate']` → perlite et pouzzolane, pas lombricompost ; `uses: ['aerate','retain']` → seulement celles qui ont les deux ; `media: ['hydro']` → billes d'argile et toute chose sans `media` ; chose avec `media: []` présente quel que soit le milieu ; combinaison sans résultat → `[]`.
- [ ] **Step 2 : lancer** `pnpm --filter @capi/domain test` → FAIL.
- [ ] **Step 3 : écrire `filterThings`.** → PASS.
- [ ] **Step 4 : pages** — liste : grille de photos et noms ; îlot de puces (usages, milieux) qui masque les cartes non retenues et affiche « Aucune fiche pour ces choix » + « Tout afficher » quand la liste est vide ; sans JavaScript, toutes les cartes restent visibles. Fiche : § 2.4 de la spec (photo, microphrase, trois repères, `SafetyNote` si `safety`, « En savoir plus » replié avec mesures, comparaison, sources gradées, « Autres noms » pour la recherche Pagefind). Seules les fiches `published` sont routées.
- [ ] **Step 5 : gate complet** → 0 ; **commit et push** (« Ouvrir le catalogue Ce qu'on met dans le pot »).

### Tâche 6 : les bêtes du jardin (liste et fiche)

**Files :**
- Create : `apps/web/src/pages/[lang]/guide/betes/index.astro`, `apps/web/src/pages/[lang]/guide/betes/[id].astro`, `apps/web/src/ui/astro/VerdictBadge.astro`
- Modify : `apps/web/src/i18n/ui.ts` (« Les bêtes du jardin », « Reconnaître », « Où on le trouve », « Que faire », « Ça lui ressemble », « Produits qui le contiennent », « Limites de l'identification »)

**Interfaces :**
- Consumes : `Organism` (tâche 1), `LookalikeGrid` (tâche 2), `SafetyNote` (tâche 5).
- Produces : routes `/[lang]/guide/betes/` et `/[lang]/guide/betes/<id>/`.

- [ ] **Step 1 : pages** — liste : photos, nom courant, `VerdictBadge` (couleur + mot) du premier rôle ; fiche : § 2.6 de la spec ; nom latin et « Autres noms » rendus dans la page (recherche Pagefind) ; sosies affichés par `LookalikeGrid` ; produits liés vers `/guide/pot-et-sol/<id>/`. Plusieurs rôles → tous affichés côte à côte.
- [ ] **Step 2 : gate complet** → 0 ; **commit et push** (« Ouvrir les fiches des bêtes du jardin »).

### Tâche 7 : accueil du guide à cinq boutons, Explorer et suggestion

**Files :**
- Create : `packages/domain/src/guide/families.ts` (+ test), `packages/domain/src/guide/suggest.ts` (+ test)
- Modify : `apps/web/src/pages/[lang]/guide/index.astro`
- Create : `apps/web/src/pages/[lang]/guide/explorer.astro`, `apps/web/src/app/islands/GuideSuggestion.tsx`
- Modify : `apps/web/src/i18n/ui.ts` (cinq boutons : « Suivre un parcours », « Mon plant a un problème », « Chercher », « Explorer », « Quel piment choisir ? » ; cinq familles ; « pour toi » ; « Méthode et glossaire » ; « En préparation »)

**Interfaces :**
- Produces :
  - `GUIDE_FAMILIES: { id: 'start'|'grow'|'care'|'harvest'|'understand'; chapters: ChapterId[] }[]` avec la répartition de `guide-plan.md` § 1 bis (seize chapitres) ; `ChapterId` = ids `demarrer`, `semer`, `installer`, `climat`, `arroser`, `nourrir`, `terreau-coco`, `sol-vivant-pleine-terre`, `hydro-aquaponie`, `conduire`, `probleme`, `betes`, `vie-invisible`, `recolter-cuisiner`, `comprendre-piment`, `graines`.
  - `guideSuggestion(setups: Setup[], lang: Lang): { kind: 'gnats'; href: string } | null` (`Setup` de `packages/domain/src/setup/schema.ts`) — pilote : au moins un setup dont `location.kind ∈ {'indoor','livingRoom','kitchen','garage','window'}` **et** `container.kind ∈ {'pot','fabricPot','airPot','selfWatering','planter','bonsaiPot'}` → suggestion vers le parcours des moucherons ; sinon `null`. Une valeur inconnue (`openEnum`) ne déclenche rien.
- [ ] **Step 1 : tests qui échouent** — chaque chapitre apparaît une seule fois dans `GUIDE_FAMILIES` ; seize chapitres ; `guideSuggestion([], 'fr')` → `null` ; setup sans contenant → `null` ; setup intérieur en pot → `{ kind: 'gnats', href: '/fr/guide/des-moucherons-au-dessus-du-terreau' }` (langue en paramètre).
- [ ] **Step 2 : lancer** → FAIL ; **Step 3 : écrire** → PASS.
- [ ] **Step 4 : pages** — accueil : cinq grands boutons à image, rien d'autre au-dessus de la ligne de flottaison ; « Mon plant a un problème » ouvre la page existante `moucherons-du-terreau-sciarides` en attendant Plant Doctor (lien à remplacer, noté dans `TODO.md`) ; « Quel piment choisir ? » ouvre `un-premier-piment-facile` et le catalogue des variétés ; parcours et pages orphelines restent accessibles derrière « Suivre un parcours ». Explorer : cinq familles, chapitres sous chacune ; un chapitre qui a du contenu (`betes` → `/guide/betes/`, `terreau-coco` → `/guide/pot-et-sol/`) est un lien, les autres affichent « En préparation » ; « Méthode et glossaire » en lien de bas de page vers `/glossaire/`. Îlot `GuideSuggestion` : lit les setups (store existant), une ligne discrète, rien si `null`.
- [ ] **Step 5 : `TODO.md`** — ajouter : milieu de culture absent du setup ; lien provisoire de « Mon plant a un problème ».
- [ ] **Step 6 : gate complet** → 0 ; **commit et push** (« Refaire l'accueil du guide et ouvrir Explorer »).

### Tâche 8 : parcours « Des moucherons au-dessus du terreau »

**Files :**
- Create : `packages/content/paths/des-moucherons-au-dessus-du-terreau.json`
- Create : `packages/content/pages/{ce-qui-vole-au-dessus-du-terreau,est-ce-vraiment-un-ravageur,pourquoi-des-moucherons,agir-sur-le-terreau,si-les-moucherons-continuent}.json` (pages en écrans)
- Modify : `packages/content/pages/moucherons-du-terreau-sciarides.json` (sosies, `related` non vide)

**Interfaces :**
- Consumes : bloc `lookalikes` (tâche 2), organismes (tâche 4), `bti` (tâche 3), `guideSuggestion` href (tâche 7).

- [ ] **Step 1 : écrire les cinq pages** selon la spec § 2.5 ; « Est-ce vraiment un ravageur ? » porte le bloc `lookalikes` (sciaride `watch`, collembole `harmless`, enchytréide `harmless`, Stratiolaelaps `useful`) et la sortie « Laisse-les, ils recyclent la matière » ; renvoi « Sol vivant en intérieur » rédigé comme lien vers sa page si elle existe, sinon mention sans lien ; « Si ça continue » ouvre Bti et les deux auxiliaires avec leur cible (les larves). La page récapitulative est générée (existant).
- [ ] **Step 2 : compléter la page sciarides** (sosies, liens vers les fiches).
- [ ] **Step 3 : gate complet** → 0 ; **commit et push** (« Écrire le parcours des moucherons du terreau »).

### Tâche 9 : captures, accessibilité et validation

**Files :**
- Create : `apps/web/e2e/guide-pilotes.spec.ts` (+ `guide-pilotes.spec.ts-snapshots/`)

- [ ] **Step 1 : tests e2e** à 390 px : accueil (cinq boutons visibles, aucun autre lien au-dessus de la ligne de flottaison) ; Explorer (cinq familles, « En préparation » sur un chapitre vide) ; catalogue (filtre `aérer` masque le lombricompost — `toBeHidden()` ; filtres sans résultat → message + « Tout afficher » qui rétablit tout) ; fiche perlite (repère sécurité visible, « En savoir plus » replié) ; fiche sciaride (verdict « À surveiller » en texte) ; étape des sosies (quatre cartes, quatre verdicts en texte) ; axe sans violation sur chaque page ; `toHaveScreenshot` de chaque écran.
- [ ] **Step 2 : port 4321 libre**, `pnpm --filter web build` puis `pnpm --filter web e2e` → vert.
- [ ] **Step 3 : comparer les captures** à `docs/design/reference/charte-2026-11/` selon la charte ; corriger l'écart.
- [ ] **Step 4 : gate complet** (les neuf commandes) → 0 ; **commit et push** (« Vérifier les essais pilotes du guide par captures »).
- [ ] **Step 5 : envoyer les captures au propriétaire** ; la tâche UI reste « écrite, non vérifiée » jusqu'à sa validation.
