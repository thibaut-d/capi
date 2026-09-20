# AGENTS.md — la méthode

Pour tout agent (Claude Code, Codex, autre) et toute personne qui travaille sur Capi. Indépendant
de l'outil ; les spécificités Claude Code sont dans [CLAUDE.md](CLAUDE.md). Ce fichier dit *comment*
on travaille ; *quoi* construire est dans les documents d'autorité ci-dessous.

## 1. Penser utilisateur avant technique

**Règle du 2026-09-19, posée par le propriétaire.** Avant tout schéma, toute table, tout type,
toute API : on conçoit d'abord ce qui est **utile à l'utilisateur** — quelle question il se pose,
quelle réponse il attend, dans quel ordre, avec quels mots, sur quel écran. L'ordre est toujours :

1. **UX** — qui lit (les deux lecteurs : l'enfant dyslexique de 9 ans et l'adulte expert), dans
   quelle situation, ce qu'il veut savoir en trois secondes, ce qu'il veut vérifier ensuite.
2. **Architecture de l'information** — quelles informations existent, lesquelles comptent, comment
   elles se regroupent, se hiérarchisent, se nomment ; ce qui est visible, ce qui est replié, ce
   qui est calculé, ce qui est cité.
3. **Design** — la forme : carte, fiche longue, détails ; PICTO + MOT-CLÉ + VALEUR ; maquette ou
   capture avant tout code.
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
| [docs/content/variety-card-structure.md](docs/content/variety-card-structure.md) | **La fiche variété** : périmètre du catalogue, trois niveaux, modèle, règles. Le schéma Zod en est la version exécutable ; les deux changent dans le même commit. |
| [docs/content/guide-plan.md](docs/content/guide-plan.md) | **Le plan du guide** et, en annexe A, le backlog des variétés. |
| [docs/content/sources-catalogue.md](docs/content/sources-catalogue.md) et [sources/readme.md](sources/readme.md) | **Les sources** : quels sites, quelle fiabilité, quel format, quels droits. |
| [TODO.md](TODO.md) | **Les chantiers** : but, décisions prises (on ne les rediscute pas), étapes, questions ouvertes. |
| [TODO-CODEX.md](TODO-CODEX.md) | **Ce qui est sous-traité à Codex** : images ([TODO-IMAGES.md](TODO-IMAGES.md), la liste) et lecture de Reddit pour l'axe goût. |
| `docs/content/*-notes.md` + `*-evidence.json` | **Les preuves** par axe (fenêtre sans LED, taille compacte, gel, climats, meilleures ventes…) ; les six scores de la fiche (goût, précocité, taillé court, petit pot, productivité, facilité) en sont **dérivés** par `scripts/build-<axe>-scores.mjs` sur le moteur `scripts/lib/evidence-engine.mjs`, jamais saisis. |
| [docs/content/variety-ids.json](docs/content/variety-ids.json) | **Les identifiants de fiches** : un slug par dossier `sources/guide/varietes/`, alias déclarés ; `scripts/check-variety-ids.mjs` avant tout commit qui cite une variété. |

En cas de conflit : vision > spec > structure de fiche > plan > notes. Une décision du propriétaire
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
  la demande.
- Français d'abord (`fr` obligatoire), puis en, de, es, it ; identifiants et énumérations jamais
  localisés.
- On n'écrit jamais « adapté à 30 cm » ni « adapté à l'Auvergne » : des traits universels, et le
  moteur juge par setup.

## 5. Travail et dépôt

- **Capi est un projet à côté, fait par les agents.** Règle du 2026-09-19, posée par le
  propriétaire : il ne passe pas de temps à relire des sources, à chercher des URL, à copier-coller,
  à visionner des vidéos, à tenir un journal de culture ni à mesurer quoi que ce soit pour
  alimenter le guide. **On fait avec ce qu'on a et ce qu'on peut atteindre**, on le dit
  honnêtement (grade, statut « non relue », « à confirmer »), et on avance. On ne propose jamais
  une étape qui dépend du temps du propriétaire (« à visionner à la main », « à lire à la main »,
  « journal à tenir », « mesure à produire », « attendre une saison ») ; on ne conçoit pas non plus
  l'application en attendant une observation de terrain — l'app se conçoit avec la
  documentation disponible et se corrigera quand des données arriveront, de n'importe où. Une
  source inaccessible à l'agent est notée comme telle dans le `sources.md`, sans consigne
  d'action pour un humain.

- Après validation d'une décision par le propriétaire : plan → réalisation → commit → push sans
  redemander à chaque étape ; on rend compte à la fin. On ne demande que ce qui exige son téléphone
  ou une vraie décision produit.
- **Plusieurs sessions travaillent souvent en parallèle sur `main`** : on ne commite que ses
  propres fichiers (`git add` explicite), on ne touche pas aux fichiers modifiés par une autre
  session, on ne regénère pas un index (`build-guide-tree.mjs`) pendant qu'une autre session y
  travaille.
- Messages de commit en français, descriptifs ; pas d'identifiant de modèle dans les artefacts du
  dépôt.
- Les scripts jetables vont dans `tmp/` (hors git) ; les scripts qui servent deux fois vont dans
  `scripts/` avec un commentaire d'usage.
