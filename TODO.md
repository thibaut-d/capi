# TODO — Chantiers ouverts

Chantiers de contenu et de modèle, distincts des images ([TODO-IMAGES.md](TODO-IMAGES.md)). Chaque
chantier a un but, les décisions déjà prises (on ne les rediscute pas), les étapes, les livrables
et les questions encore ouvertes. Décisions du propriétaire du 2026-09-19, reprises dans
[variety-card-structure.md](docs/content/variety-card-structure.md) v3 et dans la
[spec socle](docs/superpowers/specs/2026-09-16-capi-foundation-design.md) § 4.2 (révision 3).

---

## Chantier 1 — Formalisation de la fiche d'une variété

**But.** Une fiche = un fichier JSON validé par Zod, rendu en **trois niveaux** : la **carte**
(résumé « carte Pokémon » pour les listes et comparatifs), la **fiche longue** (webtoon, une colonne,
lisible au pouce) et les **détails** (repliés derrière un bouton par section : justifications,
provenance, semenciers, stabilité, sources). Le contenu n'est saisi qu'une fois ; la carte et les
détails sont des projections.

**Décisions prises.**
- Carte : photo, nom, espèce, goût sur 5, arômes en pictos, piquant en SHU, hauteur, jours avant
  les premiers fruits, une ou deux particularités, badge courant / spécialité. Rien d'autre.
- Fiche longue : les sections 1 à 9 de la structure (photo, nom, six scores, plante, fruits, goût,
  culture et verdicts du moteur, forces/faiblesses, conseils), empilées, jamais deux blocs côte à
  côte, PICTO + MOT-CLÉ + VALEUR.
- Détails : un bouton par section ; on y trouve aussi « Où trouver des graines » (semenciers, rôle,
  rang de vente, date de lecture), « Stabilité », « Formes et autres noms », « Sources ».
- Bloc `market` : `suppliers[]`, `stability`, `generation`, `proprietary`, `breeder`, `tier`
  dérivé. Descriptif, hors scores et hors moteur.
- Regroupement : une fiche par lignée, `forms[]` pour les formes proches, fiche séparée seulement
  si la forme apporte quelque chose (Psychedelic Black Pearl oui, flexuosum à fleurs différentes non).
- Réponse honnête : `aliases[]` et `forms[]` indexés ; nom inconnu → « pas dans le catalogue » +
  fiches les plus proches ; jamais de fiche vide ou inventée.

**Étapes.**
1. [ ] Relire [variety-card-structure.md](docs/content/variety-card-structure.md) v3 avec le
   propriétaire ; trancher les questions ouvertes ci-dessous.
2. [ ] Écrire le schéma Zod `packages/content/schemas/variety.ts` (tronc commun + bloc `chili` +
   `market` + `forms` + `aliases` + `highlights`) et `content/suppliers.json` (référentiel des
   semenciers : id, nom, pays, type producteur/revendeur/marketplace, `groupId`, zones
   d'expédition, URL du catalogue, date de dernière lecture) — à partir de `sources/guide/varietes/sources.md` et de
   [seed-bestsellers.json](docs/content/seed-bestsellers.json).
3. [ ] Écrire le validateur : `tier` calculé et vérifié, `proprietary ⇒ breeder`, un `parent` par
   `lineage.family`, `variant ⇒ differs`, ids de `suppliers` existants, `evidence` cohérent,
   avertissement pour un score sans `why`.
4. [ ] Définir la projection **carte** (fonction pure dans `packages/domain`, testée) et la
   projection **détails** ; le comparateur et les listes ne lisent que la carte.
5. [ ] Maquettes des trois niveaux (Figma ou captures Playwright) : carte dans une liste, fiche
   longue au défilement, un bloc de détails ouvert. Vérifier la lisibilité par les deux lecteurs
   (enfant dyslexique, adulte expert).
6. [ ] Mettre à jour le [prompt de recherche](docs/content/prompts/variety-research.md) pour qu'il
   produise directement le JSON v3 (traits universels, `market`, `forms`, `aliases`) et le
   [prompt de fiche visuelle](docs/content/prompts/variety-visual-card.md) pour la carte.
7. [ ] Convertir cinq fiches pilotes de familles différentes (Carolina Reaper, Aji Charapita,
   Rocoto Turbo Pube, Black Pearl + Psychedelic Black Pearl, Rawit) et faire passer
   `npm run validate:content`.
8. [ ] Écrire la recherche : index sur `name`, `aliases`, `forms[].name`, tolérant aux accents et
   aux fautes ; réponse « pas dans le catalogue » avec les plus proches ; tests sur vingt requêtes
   réelles (noms vendeurs, fautes, synonymes).

**Livrables.** Schéma Zod + validateur + tests ; `content/suppliers.json` ; cinq fiches pilotes ;
maquettes des trois niveaux ; prompts mis à jour ; structure v3 amendée si la pratique l'exige.

**Questions ouvertes.**
- ~~Seuils du niveau `tier` : qui compte dans « ≥ 3 semenciers » ?~~ **Tranché le 2026-09-19 :
  producteurs et revendeurs à catalogue propre, jamais les places de marché ; un groupe à
  plusieurs enseignes compte une fois (`groupId` dans `suppliers.json`).** À faire dans l'étape 3 :
  le validateur ignore les entrées `marketplace` et dédoublonne par `groupId`.
- Les piments obscurs connus mais exclus : une liste `excluded.json` (nom, raison) pour que la
  recherche puisse répondre « connu, non listé : introuvable dans le commerce » plutôt que
  « inconnu » ? Proposition : oui, sans fiche.
- Hybrides F1 des grands semenciers généralistes (Apache, Cayennetta, Armageddon) : même fiche que
  les populations, avec `stability = f1` ; ou une mention « ne se ressème pas » dans la carte ?
- ~~Force en SHU ou en score sur 5 sur la carte ?~~ **Tranché le 2026-09-19 : score sur 5,
  normalisé depuis le SHU par une échelle unique dans `crops/chili.json` ; le SHU va dans les
  détails pour le lecteur averti.** À faire dans l'étape 2 : écrire l'échelle (bornes SHU → 1 à 5
  par pas de 0,5) et la faire vérifier par le validateur.

---

## Chantier 2 — Recherche de toutes les variétés commerciales à lister

**But.** Une couverture maximale : toute variété vendue par un semencier-producteur ou un grand
revendeur a une fiche prévue dans le plan (annexe A) et un dossier dans `sources/guide/varietes/`,
avec ses fournisseurs, sa stabilité et son statut courant / spécialité. Exclus seulement les piments
obscurs impossibles à obtenir ou tenus par des particuliers.

**Point de départ (2026-09-19).**
- 25 semenciers-producteurs et 12 grands revendeurs recensés en Europe et au Royaume-Uni
  (`sources/guide/varietes/sources.md`, catalogue § 3 quater).
- Meilleures ventes lues chez 11 producteurs : 136 lignées, toutes au backlog (marque ✪) ;
  16 lignées présentes chez ≥ 2 producteurs ont leur dossier de sources.
- Backlog de l'annexe A : ≈ 300 lignées ; 179 dossiers dans `sources/guide/varietes/` (dont les fiches brouillon ChatGPT).
- Aucun catalogue complet de semencier n'a encore été relevé de bout en bout.

**Décisions prises.**
- Le périmètre est le commerce des graines, pas les banques de gènes ni les forums.
- On liste par **lignée**, on regroupe les formes proches (§ 0.3 de la structure).
- Chaque fiche prévue doit pouvoir dire : qui la produit (≥ 1 URL ouverte et datée), stabilité
  annoncée, variété propre ou non, courante ou spécialité.
- Priorité de relevé : producteurs (leurs sélections maison sont introuvables ailleurs) avant
  revendeurs (leurs catalogues recoupent les producteurs).

**Étapes.**
1. [ ] **Relever les catalogues complets des producteurs**, un par un, toutes pages (pas seulement
   le tri popularité) : Fatalii, Tummelsta (≈ 500 lignes, 26 pages), Semillas.de, Sea Spring,
   South Devon, Red Dragon, ChilliChump, Victoriana, Real Seeds, Sow Diverse, CoqHot (234),
   Passion Piment, Inferno Peppers, Dreschflegel, Chilibaron (300+), Rühlemann's, DiavoloPiccante,
   Faddas, Peperhof, KWEEK, ChiliLovers (390), Svenskafrön, Runåbergs, Gorol Chilli (400+),
   Pali2Razy, Welsh Dragon Chilli, Kokopelli (à la main, 403). Sortie : un fichier
   `docs/content/seed-catalogues.json` (semencier, URL de page, nom vendeur, espèce annoncée,
   SHU annoncé, stabilité annoncée, prix, date) — un relevé brut, sans interprétation.
2. [ ] **Relever les grands revendeurs** pour la disponibilité et les noms : Pepperworld (600+,
   à la main), Chili Food (≈ 3 000 : espèces et lignées seulement, pas chaque couleur),
   Capsicums.fr, The Chilli Pepper Co., Simpson's, Bjarne's, Peperzaden.nl, Magic Garden Seeds ;
   puis Amérique du Nord (Pepper Joe's, Refining Fire, Baker Creek, PuckerButt) et
   Australie (Hippy Seed Company, Chilli Seed Bank) pour les obtenteurs d'origine.
3. [ ] **Normaliser en lignées** : étendre `scripts/seed-bestsellers-gap.mjs` (règles `ALIASES`) en
   un `scripts/seed-catalogues-lineages.mjs` qui ramène chaque nom vendeur à une lignée, liste ses
   formes et compte ses fournisseurs par rôle ; relire la sortie à la main (les règles créent de
   fausses lignées). Décider pour chaque lignée : fiche, forme d'une fiche, ou exclue (avec raison).
4. [ ] **Compléter l'annexe A** du plan avec toutes les lignées retenues, marquées par niveau
   (courante / spécialité / rare) et par obtenteur quand il est connu ; regrouper les entrées
   actuelles qui sont des formes (Aji Fantasy ×5, Rocoto ×6, Carolina Reaper ×n) selon § 0.3.
5. [ ] **Créer les dossiers `sources/guide/varietes/<slug>/`** manquants avec un `sources.md`
   minimal mais réel : au moins une fiche produit ouverte par fournisseur relevé, la stabilité
   annoncée, la page de l'obtenteur si elle existe. Regénérer l'index
   (`node scripts/build-guide-tree.mjs sources/guide`).
6. [ ] **Ficher les exclusions** : `docs/content/varieties-excluded.json` (nom, pourquoi : aucun
   vendeur, lignée de particulier, doublon d'une lignée existante) pour la réponse « connu, non
   listé ».
7. [ ] **Refaire les meilleures ventes en février-mars** (pic de saison) et comparer avec
   septembre ; noter les entrées et sorties.

**Livrables.** `seed-catalogues.json` ; script de normalisation ; annexe A complète et regroupée ;
un dossier de sources par fiche prévue ; liste des exclusions ; note de synthèse
`docs/content/seed-catalogues-notes.md` (combien de lignées, combien de spécialités par semencier,
qui copie qui, trous géographiques).

**Questions ouvertes.**
- Jusqu'où descendre chez Chili Food (≈ 3 000 références) : lignées seulement, ou aussi les
  formes ? Proposition : lignées et formes nommées, pas les mélanges ni les kits.
- Les variétés vendues seulement en plants (Rühlemann's, Chilibaron plants) comptent-elles comme
  disponibles ? Proposition : oui, avec `role = producer` et une mention « plants seulement ».
- Amérique du Nord et Australie : relever tout, ou seulement les obtenteurs des variétés déjà
  présentes en Europe ? Proposition : les obtenteurs d'abord, le reste après le premier lot.
- Les sites bloqués aux agents (Pepperworld, seminka-chilli.cz, Kokopelli) : relevé à la main par
  le propriétaire, ou export de leur sitemap ?
