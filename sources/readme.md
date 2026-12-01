# Sources de travail

Matière première pour rédiger le contenu de Capi. Rien ici n'est du contenu final ; le contenu
final vit dans `src/content/` (JSON validé par Zod) et sa planification dans `docs/content/`.

Les fichiers lourds hors Git se sauvegardent et se récupèrent avec `pnpm sources:backup` et
`pnpm sources:restore` ; configuration et garde-fous sont décrits dans le
[README du dépôt](../README.md#sauvegarder-les-sources-hors-git).

- [`illustrations/`](illustrations/readme.md) — illustrations de travail rangées par thème,
  avec leurs originaux entiers et un registre d'empreintes.
- [Inventaire de novembre 2026](inventaires/novembre-2026/readme.md) — accès par thème aux 6 912
  originaux du versement de décembre, avec leur sujet et une description de repérage.
- `guide/` — arborescence du [plan du guide](../docs/content/guide-plan.md) : un dossier par
  domaine, par page, par collection, par variété ; chaque dossier a un `readme.md` (ce que la page
  doit contenir, fiches brouillon présentes). Généré par `scripts/build-guide-tree.mjs` ; les fiches
  brouillon ChatGPT y ont été rangées par `scripts/sort-draft-cards.mjs`. Les images restent hors Git.
  Les readmes, descriptions et inventaires JSON sont versionnés. Les 826 références retenues
  et leur usage sûr sont indexés dans
  [draft-card-exploitation.md](../docs/content/draft-card-exploitation.md) : structure visuelle,
  couverture ou comparaison, jamais preuve factuelle ni image publiable par défaut. Son premier lot
  de 144 sujets est entièrement qualifié dans
  [draft-card-first-batch-source-audit.json](../docs/content/draft-card-first-batch-source-audit.json),
  [draft-card-second-batch-source-audit.json](../docs/content/draft-card-second-batch-source-audit.json)
  et [draft-card-third-batch-source-audit.json](../docs/content/draft-card-third-batch-source-audit.json) :
  les 43 sujets prêts sont publiés depuis le 2026-10-16 ; restent les sujets prêts avec limites,
  les comparaisons de produits seulement et les dossiers à renforcer.
- `guide/**/sources.md` — sources web par domaine et par page. Deux campagnes le 2026-09-18 :
  **498 fichiers, 585 URL distinctes** toutes ouvertes et lues avant citation, 30 PDF enregistrés
  hors git, droits notés pour chaque entrée ; 66 variétés sur 78 avec au moins une source ; ~120
  photos Wikimedia Commons / USDA citées au niveau du fichier avec leur licence (symptômes,
  ravageurs, fleurs, variétés, planches anciennes). Restes : 7 variétés rares sans source
  (aji-minas-gerais, aji-pineapple, aji-russian-yellow, apricot-apple, guindilla-amarilla, inferno,
  putapario, thai-hot-compact ; alma-paprika et westlandia sourcés le 2026-09-19, bulgarian-hot-wax
  fusionné dans hungarian-hot-wax — erreur de nom des fiches, confirmée) ; pages
  sans photo libre : œdème, tiges violettes, chute des fleurs, carence en phosphore, anthracnose ;
  sites toujours inaccessibles aux agents : Haifa, Kew POWO, Pepperlovers, Chilli Seed Bank, MIGRO,
  Bugwood (NC), forums thehotpepper.
  Campagnes ciblées du 2026-09-18 au 2026-09-19 (sol vivant, coco, mèches, pleine terre, zones
  climatiques, tropical d'altitude, Amérique centrale et du Sud) : au 2026-09-19, **608 fichiers,
  ≈ 1 560 URL distinctes, 85 PDF** hors git. L'étude latino-américaine (≈ 110 sources, 14 PDF,
  8 photos Commons) est synthétisée dans
  [docs/content/latin-america-notes.md](../docs/content/latin-america-notes.md) ; ses trous :
  Équateur (INIAP), Salvador, Honduras, Haïti, Panama, Cuba, République dominicaine, Paraguay,
  Uruguay, Misiones, Patagonie ; PDF INIFAP et FIA illisibles ; SciELO Colombie refusé.
  Axe « gel » du 2026-09-19 (`FROST_SURVIVAL`, 70 URL dont 19 travaux scientifiques, 67 relues, 5 PDF) : synthèse dans
  [docs/content/frost-tolerance-notes.md](../docs/content/frost-tolerance-notes.md), 54 observations gradées A-E dans
  [frost-tolerance-evidence.json](../docs/content/frost-tolerance-evidence.json) ; fiche source de la page « Résister à un
  gel léger », fiches variétés flexuosum, rocotos + manzano + de Seda, chiltepin, eximium, cardenasii, rocopica, putapario,
  praetermissum (= *C. rabenii*), tovarii (identité, science, photos Commons) ; acquis scientifique : aucun essai sous 0 °C sur un Capsicum entier, rocoto
  « frost-free » (Palombo 2026) et « no es tolerante a heladas » (Chapingo 2025) ; trous : fils thehotpepper (403), article
  *Il Manifesto* et PDF Pepperfriends de Dal Zovo (Vérone, −12 °C), manuel UTTT et thèse BUAP (illisibles), texte
  intégral d'Agnello 2024 et protocole de Lee 2026.
  Recensement des **semenciers-producteurs de piment en Europe et au Royaume-Uni** (2026-09-19,
  ≈ 45 URL, 25 producteurs qui cultivent leurs graines + 12 grands revendeurs, zones d'expédition
  post-Brexit) : `guide/varietes/sources.md` et catalogue § 3 quater ; inaccessibles :
  Pepperworld Hot Shop, seminka-chilli.cz, mopeppers.at.
  Meilleures ventes de onze de ces producteurs (tri « popularité » lu, 2026-09-19) :
  `docs/content/seed-bestsellers.json` + notes ; 91 lignées ajoutées au backlog (plan v1.10, ✪).
  **Réputation gustative** (2026-09-19, ≈ 60 URL lues, 4 PDF dont le livre INIA/UPCH 2016 en CC BY 4.0
  avec panel sensoriel entraîné sur 50 ajíes péruviens) : 21 nouveaux dossiers `guide/varietes/<slug>/`
  (Jimmy Nardello, Poblano, Aleppo, Urfa, Piquillo, Senise, Diavolicchio, Corno di Toro, Ají Amarillo,
  Lemon Drop, Bishop's Crown, Sugar Rush Peach, Habanero Orange et Chocolate, Scotch Bonnet, Fatalii,
  Bahamian Goat, Datil, Cumari do Pará, Ají Limo, Malagueta) et 7 complétés (charapita, Trinidad Perfume,
  Fish Pepper, Padrón, Espelette, Biquinho, chiltepin) ; signaux patrimoniaux (AOP/DOP/IGP via EUR-Lex et
  BOE, DO habanero du Yucatán via DOF, Arche du goût Slow Food) et cultivateurs ; onze variétés ajoutées
  au backlog (plan v1.11, ✓). Inaccessibles : reddit.com (bloqué), shop.seedsavers.org (403), pages HTML
  du dépôt INIA (timeout, API DSpace OK), eAmbrosia (application JS). Ces sources sont reprises en
  **200 observations typées** (au soir du 2026-09-19, 89 fiches, 145 sources) dans [docs/content/taste-reputation-evidence.json](../docs/content/taste-reputation-evidence.json)
  (axe `TASTE_REPUTATION`), d'où `scripts/build-taste-scores.mjs` dérive `scores.taste` avec grade
  et réserve ([taste-reputation-notes.md](../docs/content/taste-reputation-notes.md)) : toute
  nouvelle source de goût lue doit y entrer, une observation par URL.
  Ouverture du domaine **33. Superhots** (2026-09-19, 16 URL lues) : définition du mot, chronologie
  des records, niveau de preuve des chiffres SHU, défis des réseaux et cas médicaux, graine qui pique
  déjà : `guide/33-superhots/sources.md` ; superhots majeurs ajoutés au backlog des variétés
  (`guide/varietes/sources.md` § Superhots). Inaccessibles : pages de record Guinness, Medscape, Springer.
  Approfondissement **saison courte tempérée, l'air et le sol** (2026-09-19, 48 URL dont 44 nouvelles,
  7 PDF ; cinq résumés récupérés via l'API OpenAlex, deux pages via la Wayback Machine) : lumière, nuits et durée de grossissement chiffrées (thèse Wubs 2010, Wageningen), unités
  OSU vérifiées, engorgement du piment (quatre études : 1 jour / 3 jours / 10 jours, *C. pubescens*
  tolérant, *C. chinense* sensible), sol froid (INRAE, 4 200 J/kg/K), andosols d'Auvergne (fixation du
  phosphore > 85 %), limons battants, mythes du sable et du gypse (Chalker-Scott) — synthèse dans
  [docs/content/short-season-notes.md](../docs/content/short-season-notes.md). Au 2026-09-19 soir :
  **620 fichiers, ≈ 1 820 URL distinctes, 103 PDF** hors git (toutes campagnes du jour confondues).
  Variétés **réputées pour le climat tempéré frais** (2026-09-19, 33 URL) : Hungarian Hot Wax (1 → 9
  sources, RHS AGM 2006 reconfirmé 2023), De Bresse (calendrier de plein champ bressan, contradictions
  de taille de fruit), Bulgarian Carrot, Koral (obtenteur PNOS, Pologne), Hot Portugal, Gabi Hot Wax,
  Alma Paprika, Westlandia, Canoncito, Cascabella, Prairie Fire ; liste AGM RHS déc. 2024 enregistrée
  (PDF) ; 25 candidates hors catalogue (Apache, Hot Thai, Fuego, Nigel's Outdoors, Early Green
  Jalapeño, Black Hungarian, Lemon Drop…) dans `guide/varietes/sources.md`.
  Revue des **créateurs et passionnés** (2026-09-19) : ≈ 45 chaînes YouTube, blogs et forums ouverts
  et mesurés (abonnés, vidéos, ancienneté, climat ; chaînes lues par `scripts/yt-channel.sh`),
  catalogue dans [docs/content/creators-catalogue.md](../docs/content/creators-catalogue.md) ; entrées
  dans `01-bases/chez-les-passionnes…/sources.md`, `14-hydroponie`, `26-reproduction…`, `30-histoire`.
  Inaccessibles : fil YouTubers de thehotpepper, reddit, Chilli Seed Bank, thechileman.org, kcdgarden.

Voir aussi `ideas/` (boîte d'entrée du propriétaire),
[docs/content/sources-catalogue.md](../docs/content/sources-catalogue.md) (catalogue des sites de référence),
[docs/content/creators-catalogue.md](../docs/content/creators-catalogue.md) (chaînes, blogs, forums) et
[docs/content/research-institutions-catalogue.md](../docs/content/research-institutions-catalogue.md)
(institutions et auteurs prolifiques sur Capsicum, bibliométrie OpenAlex + PubMed du 2026-09-19 :
qui interroger avant d'écrire une règle chiffrée) et
[docs/content/veille-piment.md](../docs/content/veille-piment.md) (qui surveiller et par quel canal
pour faire vivre l'application : requêtes, labos, entreprises, congrès, flux ; digest par
`scripts/veille-piment.mjs`).

## Format des fichiers `sources.md`

Un `sources.md` par domaine (`sources/guide/<NN-domaine>/sources.md`) et, quand une source est
précise, un `sources.md` dans le dossier de la page. Ne jamais modifier les `readme.md` (générés).

```markdown
# Sources — <domaine ou page>

## Guides et articles
- [Titre de la page](https://url) — site, langue, type (article / guide / fiche technique / vidéo / étude)
  · Droits : **inspiration seule** (© site) | **réutilisable** (CC BY 4.0, attribution « … ») | domaine public
  · Pages : « Titre de page du plan », « … »
  · Ce qu'on y prend : une ligne.

## Documents (PDF)
- [Titre](https://url) — éditeur, année, langue · Droits : … · Fichier : `nom.pdf` (dans ce dossier, hors git) · Pages : …

## Images
- [Description](https://commons.wikimedia.org/…) — auteur · **Licence : CC BY-SA 4.0** (réutilisable avec attribution) | CC0 | domaine public | © (inspiration seule)
  · Pages : … · Usage : illustration de … / référence de style pour Codex
```

Règles : chaque URL a été ouverte et lue (pas d'URL devinée) ; les droits sont ceux affichés par
la page ou la licence du site, sinon « inspiration seule » ; on privilégie les sources primaires
(universités, instituts, extension services, fabricants pour leurs produits, jardiniers reconnus
pour l'expérience) ; les images réutilisables viennent de Wikimedia Commons, Flickr CC, Unsplash,
USDA/NASA (domaine public) ; une source couvrant plusieurs pages est listée au niveau du domaine.
