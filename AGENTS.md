# AGENTS.md — la méthode

Pour tout agent (Claude Code, Codex, autre) et toute personne qui travaille sur Capi. Indépendant
de l'outil ; les spécificités Claude Code sont dans [CLAUDE.md](CLAUDE.md). Ce fichier dit *comment*
on travaille ; *quoi* construire est dans les documents d'autorité ci-dessous.

Pour reprendre un chantier, utiliser [le sommaire du suivi](TODO.md) et [la carte des sources](docs/reprise.md).
Pour vérifier la provenance d’une note ou d’un verdict, ouvrir [verifier-derivation](.agents/skills/verifier-derivation/SKILL.md).
Ces aides ne changent ni l’ordre d’autorité du § 2 ni les contrôles du § 9.

## 1. Penser utilisateur avant technique

**Règle du 2026-09-19, posée par le propriétaire.** Avant tout schéma, toute table, tout type,
toute API : on conçoit d'abord ce qui est **utile à l'utilisateur** — quelle question il se pose,
quelle réponse il attend, dans quel ordre, avec quels mots, sur quel écran. L'ordre est toujours :

1. **UX** — qui lit (les deux lecteurs : l'enfant dyslexique de 11 ans et l'adulte expert), dans
   quelle situation, ce qu'il veut savoir en trois secondes, ce qu'il veut vérifier ensuite.
2. **Architecture de l'information** — quelles informations existent, lesquelles comptent, comment
   elles se regroupent, se hiérarchisent, se nomment ; ce qui est visible, ce qui est replié, ce
   qui est calculé, ce qui est cité.
3. **Design** — la forme : carte, fiche longue, détails ; PICTO + MOT-CLÉ + VALEUR ; maquette ou
   capture avant tout code, conforme à la [charte graphique](docs/design/charte-graphique.md) : un rendu
   premium, qui simplifie sans jamais être enfantin.
4. **Technique** — seulement ensuite : schéma Zod, modèle de données, moteur, composants. Le
   schéma **exécute** un design de données déjà validé ; il ne le remplace jamais.

Concrètement : un chantier qui commence par « écrire le schéma Zod » est mal ordonné. Il commence
par « quelles données servent à l'utilisateur, où, sous quelle forme » — un document court, des
exemples réels (Carolina Reaper, Rawit, Psychedelic Black Pearl), une maquette — puis le schéma en
découle. Si un champ n'a pas d'usage utilisateur identifié (affichage, recherche, filtre, verdict du
moteur, honnêteté sur la provenance), il n'entre pas dans le modèle.

## 2. Autorité des documents

| Document | Autorité |
| --- | --- |
| [docs/product/vision.md](docs/product/vision.md) | **Le produit.** Texte du propriétaire, verbatim ; on ne le modifie pas, on le cite. |
| [docs/superpowers/specs/](docs/superpowers/specs/) | **Les décisions de conception**, par sujet (socle, setups, moteur). Une feature non spécifiée ne se construit pas par inférence. |
| [docs/design/charte-graphique.md](docs/design/charte-graphique.md) | **Le rendu** : images, typographie, couleurs, composition. Toute page et toute image s'y conforment ; références dans `docs/design/reference/charte-2026-11/`. |
| [docs/content/REDACTION.md](docs/content/REDACTION.md) | **La notice du rédacteur** : ce qu'on peut écrire, où, avec quelles commandes, quelles valeurs et quels messages d'erreur. Tout agent qui ajoute du contenu (fiche, page, parcours, terme, modèle, image) la suit ; les gabarits sont dans `packages/content/__templates__/`. |
| [docs/content/variety-card-structure.md](docs/content/variety-card-structure.md) | **La fiche variété** : périmètre du catalogue, trois niveaux, modèle, règles. Le schéma Zod en est la version exécutable ; les deux changent dans le même commit. |
| [docs/content/guide-plan.md](docs/content/guide-plan.md) | **Le plan du guide** et, en annexe A, le backlog des variétés. |
| [docs/content/sources-catalogue.md](docs/content/sources-catalogue.md) et [sources/readme.md](sources/readme.md) | **Les sources** : quels sites, quelle fiabilité, quel format, quels droits. |
| [TODO.md](TODO.md) | **Les chantiers** : but, décisions prises (on ne les rediscute pas), étapes, questions ouvertes. |
| [TODO-CODEX.md](TODO-CODEX.md) | **Les travaux propres aux capacités de Codex** : images ([TODO-IMAGES.md](TODO-IMAGES.md), la liste) et lecture de Reddit pour l'axe goût. Le développement général reste piloté par `TODO.md` et les plans. |
| `docs/content/*-notes.md` + `*-evidence.json` | **Les preuves** par axe (fenêtre sans LED, taille compacte, gel, climats, meilleures ventes…) ; les six scores de la fiche (goût, précocité, taillé court, petit pot, productivité, facilité) en sont **dérivés** par `scripts/build-<axe>-scores.mjs` sur le moteur `scripts/lib/evidence-engine.mjs`, jamais saisis. |
| [docs/content/variety-ids.json](docs/content/variety-ids.json) | **Les identifiants de fiches** : un slug par dossier `sources/guide/varietes/`, alias déclarés ; `scripts/check-variety-ids.mjs` avant tout commit qui cite une variété. |
| [SPEC.md](SPEC.md) | **Le résumé de l'état du produit** : il ne crée pas de décision et renvoie aux specs d'autorité. |
| [CLAUDE.md](CLAUDE.md) | **Les contraintes propres à Claude Code** : elles complètent cette méthode sans la remplacer. |
| [README.md](README.md) | **La porte d'entrée du dépôt** : installation, commandes et liens ; aucun arbitrage produit. |
| [docs/decisions/](docs/decisions/) | **Les décisions structurantes acceptées** : contexte, décision et conséquences ; une nouvelle ADR remplace une ancienne sans la réécrire. |

En cas de conflit : vision > spec et charte graphique > structure de fiche > plan > notes. Une décision du propriétaire
prise en conversation est reportée dans le document concerné le jour même, datée.

## 3. Contenu et sources

- Le contenu final est de la **donnée validée** (JSON + Zod), jamais du texte libre dans le code.
- **Chaque URL citée a été ouverte et lue** ; pas d'URL devinée ; droits notés sur chaque entrée
  (« inspiration seule » par défaut) ; images seulement libres de droits, licence lue par fichier.
- Un chiffre vendeur est un chiffre vendeur (niveau D) : on le note tel quel, avec ses
  contradictions, on ne l'arrondit pas en vérité.
- Hiérarchie des sources : A études primaires · B institutions · C documentation spécialisée ·
  D obtenteurs et semenciers · E horticulture et communauté. E ne crée jamais seul une règle.
- Le catalogue vise **toutes les variétés du commerce**, une fiche par lignée, réponse honnête à
  toute recherche (structure § 0).

## 4. Rédaction

- Deux lecteurs à la fois : microphrases, PICTO + MOT-CLÉ + VALEUR, jamais infantilisant, détail à
  la demande. Simple ne veut pas dire enfantin : ni le ton ni l'image ne s'adressent à un petit enfant.
- Français d'abord (`fr` obligatoire), puis en, de, es, it ; identifiants et énumérations jamais
  localisés.
- On n'écrit jamais « adapté à 30 cm » ni « adapté à l'Auvergne » : des traits universels, et le
  moteur juge par setup.

## 5. Travail et dépôt

- **Capi est un projet à côté, entièrement réalisé et administré par les agents.** Règle du
  2026-09-19, élargie par le propriétaire le 2026-10-06 : il ne code pas, n'administre pas le
  serveur et ne réalise aucune étape opérationnelle ou collecte manuelle pour ce projet. Cela couvre
  notamment les sources, URL, copier-coller, vidéos, journaux de culture, mesures, comptes techniques,
  CI/CD, DNS, VPS, Caddy, Docker, secrets et déploiements. **On fait avec ce qu'on a et ce qu'on peut atteindre**, on le dit
  honnêtement (grade, statut « non relue », « à confirmer »), et on avance. On ne propose jamais
  une étape qui dépend du temps du propriétaire (« à visionner à la main », « à lire à la main »,
  « journal à tenir », « mesure à produire », « attendre une saison ») ; on ne conçoit pas non plus
  l'application en attendant une observation de terrain — l'app se conçoit avec la
  documentation disponible et se corrigera quand des données arriveront, de n'importe où. Une
  source inaccessible à l'agent est notée comme telle dans le `sources.md`, sans consigne
  d'action pour un humain.

- Après validation d'une décision par le propriétaire : plan → réalisation → commit → push sans
  redemander à chaque étape ; on rend compte à la fin. On ne lui délègue aucune manipulation. On ne
  demande que les vraies décisions produit ou l'autorisation indispensable d'un service externe ;
  l'agent effectue ensuite lui-même l'opération avec les outils disponibles.
- **Les questions au propriétaire se posent une par une, clairement, en rappelant le contexte.**
  Règle du 2026-11-22. Chaque question dit d'abord de quoi il s'agit (ce qui existe, pourquoi la
  question se pose, ce qui change selon la réponse), en langage simple, sans jargon interne
  (pas d'identifiant de champ, de numéro de lot ou d'abréviation non expliquée), puis propose des
  réponses possibles, la recommandation en premier. On attend la réponse avant de poser la
  suivante ; jamais une liste de décisions en vrac en fin de compte rendu. Confirmé par le
  propriétaire le 2026-12-01 : c'est **bien mieux** ainsi. Après une relecture ou une analyse, on
  ne lui livre pas un rapport dense : on lui pose les décisions qui en sortent, une par une, en
  langage simple ; le détail technique reste dans le fichier écrit pour les agents.
- **Plusieurs sessions travaillent souvent en parallèle sur `main`** : on ne commite que ses
  propres fichiers (`git add` explicite), on ne touche pas aux fichiers modifiés par une autre
  session, on ne regénère pas un index (`build-guide-tree.mjs`) pendant qu'une autre session y
  travaille.
- Messages de commit en français, descriptifs ; pas d'identifiant de modèle dans les artefacts du
  dépôt.
- Les scripts jetables vont dans `tmp/` (hors git) ; les scripts qui servent deux fois vont dans
  `scripts/` avec un commentaire d'usage.

### Ressources du poste (2026-12-20)

- Pour le gate, lancer **une fois** `pnpm --filter web build:production`, puis `e2e` et
  `lighthouse` séparément avec le même `SITE`. Pour une préversion, garder `build` sans
  `STAGE`. Passer par les scripts pnpm du dépôt, y compris dans les worktrees. Le verrou
  commun met les tâches lourdes en attente. Laisser la commande attendre, sans la doubler
  avec `astro build`, `playwright test` ou un autre dossier de travail.
- Utiliser la copie en cours quand c'est possible. Pour une isolation indispensable, vérifier
  `git worktree list` et l'état de la copie. Ne jamais écraser une copie occupée, créer un
  clone du dépôt sous `tmp/` pour gagner du temps ou enlever automatiquement un worktree.
- Exécuter les lots d'images en série. Pour un nouveau script Sharp, appeler
  `await limitImages(sharp)` de `scripts/lib/dev-lock.mjs` avant toute lecture du manifeste.
  Pour les captures, utiliser le Playwright du paquet web et fermer le navigateur en `finally`.
  Arrêter uniquement les serveurs et processus créés par la tâche.
- Consacrer un dossier temporaire **neuf** à chaque tâche. En retirer à la fin uniquement
  ses sorties régénérables. Séparer originaux, reçus d'images, sauvegardes et résultats métier.
  Ne jamais purger `tmp/`, `.astro/`, les profils existants ou les fichiers ignorés en bloc.
  `pnpm dev:clean --dry-run` inventorie les rapports gérés. Après examen, `--apply` les
  retire si leur empreinte est intacte. `--include-build` ajoute le seul `dist` de la copie
  courante, à éviter si elle sert à une préversion ou à un déploiement.
  `--legacy-html` ne vise que d'anciens HTML Lighthouse reconstruits exactement depuis leurs JSON.
  Voir [l'audit et les limites](docs/developpement-ressources.md).

## 6. Architecture et règles de dépendance

Monorepo pnpm ([spec socle](docs/superpowers/specs/2026-09-16-capi-foundation-design.md) § 3) :
`packages/content` (données), `packages/domain` (logique pure), `packages/tokens` (jetons),
`apps/web` (Astro statique + îlots React, application sous `/app`), `tools/validate-content`,
`tools/refs`. Cinq règles, vérifiées par ESLint (`eslint.config.js`) et par les `dependencies`
de chaque paquet ; une violation fait échouer le gate.

1. **`packages/domain` n'importe rien de React, du DOM, d'Astro, de Dexie ni d'Expo.** Tout ce qui
   décide (verdict, dérivation, format d'archive) est là, testé en Vitest pur.
2. **`packages/content` est de la donnée.** Le code lit `packages/content` par `@capi/content`
   (entrée navigateur : `pick`, `LANGS`, types, index léger) et `@capi/content/node` (chargeur
   fichiers, outils et tests) ; les pages Astro par les collections déclarées dans
   `apps/web/src/content.config.ts` sur les mêmes schémas Zod. `apps/web` n'importe jamais
   l'entrée `node`.
3. **`packages/tokens` ne connaît aucune plateforme** : des valeurs, rendues en CSS par `apps/web`
   (`packages/tokens/dist/tokens.css`).
4. **Les apps implémentent les interfaces de `domain/repo`** (`DexieSetupRepo` sur le web) et ne
   contiennent aucune règle métier ; les pages Astro ne font que du rendu.
5. **`apps/web/src/ui` ne connaît ni la base, ni le contenu, ni les écrans** : `RatingRow` reçoit
   un entier, pas une variété.

## 7. i18n obligatoire

- Pages de contenu générées par langue par le routage i18n natif d'Astro (`/fr/…`, `/en/…`,
  `defaultLocale: 'fr'`, `hreflang` et sitemap multilingues) ; i18next seulement dans `/app`,
  langue persistée par le store `apps/web/src/app/store/lang.ts`.
- **Aucune chaîne visible en dur** dans un écran ou un composant : `apps/web/src/i18n/locales/<lang>.json`
  pour l'interface (`react/jsx-no-literals` sur `src/app/**` le vérifie), champs localisés
  (`{ fr, en? }`) pour le contenu. `fr` obligatoire, les autres langues optionnelles avec repli.
- Identifiants, énumérations, clés : jamais localisés (§ 4). Dates et nombres via `Intl`.

## 8. Contenu = données validées

- Un fichier JSON par fiche, page, parcours, terme, modèle de setup dans `packages/content/` ;
  le contrat est dans `packages/content/schemas/*.ts` (Zod). Le schéma et
  [variety-card-structure.md](docs/content/variety-card-structure.md) changent dans le même commit.
- `pnpm validate:content` (`tools/validate-content`) vérifie Zod, références croisées, images et
  licences (`packages/content/images.json`) ; un fixture invalide doit être rejeté.
- Données de référence (climat, scores) : produites par `tools/refs` dans `packages/content/refs/`,
  jamais éditées à la main ; `pnpm build:refs` échoue si la sortie diffère du commit.
- Deux niveaux à l'exécution : l'index léger (`/varieties.index.json`, pré-caché) et les fiches
  complètes à la demande ; jamais tout le catalogue dans un bundle.

## 9. Quality gate

Depuis la racine, chaque commande séparément, **chaque code de sortie lu** — jamais une chaîne
`a; b; c` dont on ne regarde que la fin :

```
pnpm lint                    # règles de couches
pnpm typecheck               # tsc strict par paquet, astro check
pnpm test                    # vitest : packages/*, tools/*, apps/web
pnpm validate:content        # Zod + références + images + licences
pnpm build:refs              # tools/refs, échoue si refs/ diffère
pnpm build:tokens            # packages/tokens, échoue si dist/tokens.css diffère des jetons
pnpm --filter web build:production # même production que Lighthouse
pnpm --filter web e2e        # playwright + axe sur chaque page visitée
pnpm --filter web lighthouse # vérifie la production puis audite à chaque fois. Performance ≥ 90, accessibilité ≥ 95, SEO ≥ 90
```

La même séquence est décrite dans `.github/workflows/ci.yml`, mais depuis le 2026-12-06 les jobs
GitHub ne démarrent plus : quota gratuit épuisé, et le propriétaire refuse de payer la CI. Le gate
local est donc le seul contrôle. Un run rouge sur GitHub n'est pas un échec du code. Le déploiement
se fait depuis le poste, après push, avec `bash scripts/deploy-local.sh` (README, « Déploiement » ;
DevOps réservé à Opus). On ne coche une case de
`TODO.md` que quand les neuf sont à 0. Pas de `--no-verify`, pas de test désactivé pour passer.

## 10. Git

- `git status` avant de commiter ; `git add` **des chemins explicites**, jamais `-A`, `.`, ni
  `commit -am` (§ 5 : plusieurs sessions sur `main`).
- Message en français, descriptif (quoi et pourquoi, lisible dans six mois) ; aucune mention de
  modèle dans le message, hormis la ligne de signature imposée par l'outil.
- Commit et push à chaque étape autonome ; pas de branche sauf demande. Aucun secret, jeton ni
  identifiant de compte dans le dépôt.

## 11. ADR

Chaque décision structurante a un fichier court dans [docs/decisions/](docs/decisions/) :
Contexte / Décision / Conséquences, daté, numéroté. On n'édite pas un ADR accepté : on en écrit un
nouveau qui le remplace et on le dit dans les deux. Les six premiers couvrent la stack (spec § 8).

## 12. Agents et répartition

**Décision du propriétaire du 2026-10-06, qui remplace la répartition restrictive du 2026-10-02.**
Tout le travail de Capi est du ressort des agents : conception, développement, contenu, données,
images, recherche, contrôle visuel, comptes techniques et DevOps. Le propriétaire prend les
décisions produit et donne, si nécessaire, une autorisation ou une authentification ; il n'exécute
aucune procédure manuelle pour le projet.

- **Claude Code, Codex et les autres agents** peuvent exécuter tout chantier décrit dans `TODO.md`,
  les specs et les plans. La répartition se fait selon les capacités disponibles, le contexte et le
  risque, jamais selon une exclusivité générale d'outil. Les mentions historiques « pour Opus »,
  « pour Sonnet », « pour Codex » ou « pour un modèle moins cher » décrivent l'origine du travail,
  pas une restriction actuelle.
- **Contenu éditorial, données validées et schémas de contenu** : l'agent qui les modifie suit
  `docs/content/REDACTION.md`, les documents d'autorité, les règles de provenance et le gate complet.
- **Images et Reddit** : [TODO-IMAGES.md](TODO-IMAGES.md) et [TODO-CODEX.md](TODO-CODEX.md) restent
  les listes spécialisées, sans réserver ces tâches à un outil particulier. Chaque image livrée
  reçoit son entrée dans `packages/content/images.json`, validée en CI, et suit la
  [charte graphique](docs/design/charte-graphique.md) § 2 : photo réelle libre, sinon photoréaliste généré
  et signalé ; plus aucun dessin à plat ni planche peinte.
- **DevOps sensible** : les agents prennent aussi en charge le VPS, Caddy, Docker, DNS, secrets,
  clés SSH, comptes techniques et déploiements. Avant toute action destructive ou susceptible
  d'affecter un autre service du VPS, l'agent inspecte l'état, borne exactement la cible, prévoit le
  retour arrière, applique le changement minimal et vérifie Brindilo ainsi que les services partagés.
