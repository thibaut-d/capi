# Inventaire des fiches brouillon (ChatGPT, format papier / webtoon)

Établi le 2026-09-18 à partir de `tmp/fiches chat gpt en vrac/` (4 063 fichiers, 8,8 Go, hors
git). Ces fiches ont été produites entre le 8 et le 17 septembre 2026 quand le projet visait un
format papier ou webtoon. **Elles ne seront pas utilisées directement dans l'app** (décidé le
2026-09-18) : ni leurs images, ni leur texte tel quel. Elles sont le **fil directeur de la densité** :
elles montrent à quel point il faut éviter le texte et illustrer avec quelques mots — un picto,
un mot-clé, une valeur, une image. Quand une page est en cours de rédaction, la question à se poser
est : « est-ce aussi peu textuel que la fiche brouillon ? ». Accessoirement elles inspirent des
**formats de blocs** et donnent une **structure de départ** par sujet. Elles restent hors git
(poids) ; ce document est l'index.

Nettoyage du 2026-09-18 (`scripts/clean-draft-cards.mjs`) : 3 328 doublons exacts déplacés dans
`_doublons/` ; **733 fiches uniques** restent, préfixées par format — 185 « Mobile » (allongées),
519 « A4 », 26 carrées ou paysage sans préfixe (deux fiches A4 portaient déjà le préfixe).

Chiffres avant nettoyage : ≈ 1 000 fichiers sans titre (`image-gen-*`, `ChatGPT Image…`, `file_…`), **487 titres
distincts** en 1 à 27 variantes chacun, un sous-dossier `Piments/` (237), un mp3, un zip. Trois
chartes cohabitent : la charte crème / pinceau (majoritaire, celle du produit), une charte
« enfant » à cadres colorés (carences, protocoles), et des essais « graffiti / street-art »
à écarter. Quelques titres portent des caractères parasites de génération (à ignorer).

## 0. Descriptions structurées (2026-09-18)

Chacune des 727 fiches en périmètre a une **description JSON** dans
[draft-cards/](draft-cards/README.md) (schéma dans le README, index par famille dans
[draft-cards/index.md](draft-cards/index.md)), écrite par des sous-agents Claude Sonnet à partir de
l'image : titre lu, charte, famille, page du plan devinée, sections avec type de bloc et items
PICTO + MOT-CLÉ + VALEUR, images, densité de texte, messages clés, à garder / à éviter, problèmes.
Six images de `tmp/` ont été écartées parce qu'elles ne sont pas des fiches piment (trois photos
personnelles, une page de garde scolaire, deux variantes d'un logo de mascotte sportive) — à
déplacer hors de `tmp/`.

Ce que les 727 descriptions disent en chiffres : densité **faible ou très faible pour 454 fiches**,
moyenne pour 211, élevée pour 62 (les fiches variété à paragraphes et quelques tableaux) — la
cible du produit est « très faible / faible ». Par famille : 234 fiches variété (≈ 60 variétés,
Carolina Reaper décliné une trentaine de fois), 84 diagnostic, 57 collections, 52 nutrition, 32
coco, 26 sol vivant, 26 pH/EC. Les agents ont signalé dans `issues` une centaine de quasi-doublons
(mêmes prompts régénérés), un gabarit vide (« Piment XXXXX »), des coquilles de génération
(« CAROLNA », « Chaparita », « proxoquer »), quelques valeurs douteuses (SHU, hauteurs) et des
fiches qui parlent de poivrons — tous à lire comme des indices, pas comme du contenu.

## 1. Ce que les brouillons apportent au design system

| Format vu | Fiches | Bloc à créer |
| --- | --- | --- |
| **Progression en 5 étapes** : plante entière + feuille à chaque stade, « où ça commence / ça évolue comment / signe clé / que faire » | *Évolution d'une carence en Mg / Fe / Mn / K / N / Ca / P*, *Évolution de l'asphyxie racinaire*, *des dégâts d'engrais*, *des dégâts lumineux*, *du choc de transplantation*, *du sous-arrosage*, *du pH*, *du manque d'engrais*, *d'un manque de lumière*, *Piment transi : évolution du froid*, *L'évolution face à la chaleur* | `progression` — le meilleur format de diagnostic du corpus ; il devient le cœur des pages de diagnostic |
| **Échelle verticale** avec paliers, icône et conséquence par palier | *Le thermomètre du piment*, *L'échelle de Scoville en couleurs*, *L'échelle colorée du piquant* | `scale` |
| **Calendrier mois par mois** : image, action, sous-titre | *Le calendrier complet du semis à la récolte* | `monthCalendar` |
| **Tableau de classement** : rang, vignette, nom, 4 scores en pictos, profil | *Top 10 piments – étagère LED 30 cm*, *Top 10 pour Tylian*, *Guide des 12 … (compacts, au goût, gastronomiques d'automne, rocotos, géants, bonbon, favoris pour l'Auvergne)*, *20 piments les plus forts* | `rankingTable` — c'est le rendu naturel d'une **collection** |
| **Carte** avec zones colorées et étiquettes | *Carte des grandes familles de piments*, *Carte du monde des piments*, *Le grand voyage des piments* | `map` |
| **Coupe technique** annotée (pot, couches de sol, racines) | *Comment fonctionne le pot à mèches ?*, *Quel paillage* (coupe du bac en trois couches), *Infographie du pot à réserve*, *Guide Blumat*, *ollas automatiques* | `crossSection` |
| **Comparatif deux colonnes** | *Comparatif coco pur et coco perlite*, *Hydroponie ou…* | `comparison` |
| Étapes, do/don't, points clés, dosages, matériel, formule | déjà prévus (`steps`, `doDont`, `keyPoints`, `dosageTable`, `materials`, `formula`) | — |

## 2. Familles de fiches et pages du plan qu'elles alimentent

Une fiche ✎ = une page du [plan](guide-plan.md) qui a une source visuelle. Le rédacteur part de la
fiche, garde la structure, réécrit en microphrases, remplace l'image entière par des images
individuelles (voir [images.md](images.md)).

| Famille | Titres (dédoublonnés) | Pages du plan |
| --- | --- | --- |
| **Carences** (toutes) | azote, phosphore, potassium, calcium, magnésium, soufre, fer, manganèse, zinc, bore, cuivre, molybdène, chlore, nickel — chacune en « guide », « infographie » et souvent « évolution » ; *Guide des carences*, *corriger les carences*, *correcteurs d'azote / de phosphore* | domaine 2.23, les 14 pages « Carence en … » ; « Solutions azotées » → pages Nutrition |
| **Excès et déséquilibres** | excès d'azote, de potassium, de magnésium, de calcium, de phosphore, de micronutriments, toxicité au bore, *Deux excès d'engrais*, *déséquilibres nutritifs*, *dégâts d'engrais*, *manque d'engrais* | « Excès d'engrais », « Excès d'azote » ; **à ajouter** : *Excès de potassium, de magnésium, de calcium, de phosphore* |
| **pH** | comprendre, trop haut, trop bas, abaisser, remonter, mesurer (5 méthodes), nutriments bloqués, évolution du pH | domaine 2.9, toutes les pages pH |
| **EC et sels** | comprendre l'EC, EC trop basse, trop élevée, entrée et runoff, stress salin, le piment face au sel | domaine 2.9 ; « Accumulation de sels » |
| **Eau et arrosage** | arrosage des piments heureux, du jeune piment, en coco, en sol vivant (9 règles), diagnostic d'arrosage, sous-arrosage, racines asphyxiées, drainage, préparer l'eau, mesurer l'humidité du sol, tensiomètre, Blumat, ollas, pot à réserve, pot à mèches, pot auto-arrosant de Tylian | domaine 2.8, 2.4, 2.13 (eau) |
| **Nutrition et engrais** | comprendre les engrais (26 variantes), nutriments essentiels, azote, phosphore, potassium, calcium, magnésium, soufre, manganèse, Plagron coco, arrosage et nutrition | domaine 2.10 |
| **Coco** | la magie de la fibre, cultiver en coco, pot de coco heureux, préparer un pot de coco, pots pour coco, rempoter en coco, arroser en coco, runoff, comparatif coco / coco-perlite | domaine 2.12, 2.5 |
| **Sol vivant** | le sol vivant pour tes piments, nourrir le sol pas la plante, fabriquer / construire son bac, amendements organiques, équilibrés, minéraux, top-dressing, paillage (26 variantes), arroser, systèmes d'arrosage, mesurer l'humidité, ollas | domaine 2.13 ; [catalogue des amendements](amendments-catalogue.md) |
| **Lumière et LED** | guide lumière, guide LED pour étagère, manque ou excès de lumière, dégâts lumineux, tailler sous LED (26), taille des piments heureux (26), 6 meilleurs sous LED, top 10 étagère LED | domaines 2.6, 2.17 |
| **Climat, VPD, ventilation** | thermomètre du piment, climat idéal, microclimat, protéger du vent et de la chaleur, VPD (3 séries), ventilation, humidité idéale, mieux respirer, le piment transi, l'évolution face à la chaleur, le piment face aux températures | domaine 2.7, 2.16 |
| **Germination** | faire germer (ludique, pratique, illustré), piments difficiles, la levée réussie, KNO₃, GA₃, GA₃ + KNO₃, préparation du GA₃ | domaine 2.2 |
| **Rempotage, pots, substrats, drainage** | premier rempotage, rempotage, choisir son pot, substrats, terreau, drainage, modes de culture | domaines 2.5, 2.11, 2.1 |
| **Hydroponie** | cultiver en hydroponie, systèmes hydroponiques (26), rendements en hydroponie (27) | domaine 2.14 |
| **Taille et conduite** | tailler (26), tailler pour récolter plus, sous LED, large pas haut | domaine 2.17 |
| **Pollinisation** | pollinisation illustrée | domaine 2.18 |
| **Ravageurs et diagnostic** | pucerons (7 séries), ravageurs du poivron, lire les feuilles, docteur des piments, problèmes des plantes, stress des plantes, œdème, nécrose apicale, choc de transplantation | domaines 2.23, 2.24 ; **à ajouter** : *Choc de transplantation* |
| **Extérieur, Auvergne, saison courte** | cultiver dehors, en Auvergne (8 séries), quatre règles d'or, climat tempéré, saison courte, calendrier des semis, thermomètre en Auvergne, Rocoto sous mini-serre, Rocoto en sol argileux | domaines 2.15, 2.7, 2.1 ; « en Auvergne » = le cas *climat tempéré, été court* — à écrire au neutre avec l'Auvergne en exemple |
| **Botanique, histoire, Scoville** | carte des familles, carte du monde, grand voyage, origines, histoires colorées, comprendre la plante, comprendre les racines, besoins essentiels, échelle de Scoville (3 séries), culture moderne et hybridation, Capsicum flexuosum (2 séries), C. tovarii, Putapario, « l'inconnu argentin » | domaines 2.27–2.30, 2.4, 2.1 |
| **Fiches variétés** | Carolina Reaper (≈ 15 séries), Aji Charapita, QuickFire, Aji Fantasy Stripey, Aji Habanero, Aji Delight, Aji Mango, Aji Minas Gerais, Criolla Sella (4), Jamaican Bell, Madre Vieja, Aji Omnicolor, Bhut Jolokia, Fish Pepper, Aji Russian Yellow, Mini Chocolate Bell, Habanada, Starfish Yellow, Blondie, Trepadeira Werner, Habanero Mellow, Thai Hot, Sugar Rush Amarillo, Hungarian Hot Wax, Peppadew, Trinidad Perfume, Rocoto Orange, Rocoto Montufar, Superhots de Tylian | [structure de fiche](variety-card-structure.md) ; **à ajouter au backlog** : Criolla Sella, Madre Vieja, Fish Pepper, Mini Chocolate Bell, Habanada, Putapario, Capsicum tovarii |
| **Classements et sélections** | 12 favoris pour l'Auvergne, 12 gastronomiques d'automne, 12 compacts, 12 meilleurs au goût, 12 rocotos, 6 sous LED, top 10 étagère LED, top 10 / top 12 pour Tylian, piments bonbon, 12 géants, 20 plus forts, ornementaux résistants, superhots, quatre variétés | **collections** du plan (§4) — toutes se calculent sur les traits ; « pour Tylian » = une collection **personnelle** (l'utilisateur nomme et garde une sélection) |

## 3. Ce qu'on en tire, concrètement

1. **Sept blocs nouveaux** dans le design system (section 1) ; `progression` en premier, parce
   qu'il porte tout le diagnostic.
2. **Une centaine de pages du plan passent en « source visuelle disponible »** (✎) ; elles sont
   prioritaires à rédiger : la structure est faite, il reste à réécrire et à produire les images.
3. **Pages à ajouter** : excès de potassium / magnésium / calcium / phosphore, choc de
   transplantation.
4. **Variétés à ajouter** au backlog (section 2).
5. **Une feature** que les fiches « pour Tylian » révèlent : des **collections personnelles**
   nommées (« l'étagère de Tylian ») — proche de Mes graines, à spécifier avec elle.
6. **L'Auvergne** n'est pas un sujet de page : c'est le climat *tempéré à été court* du
   propriétaire. Les pages s'écrivent au neutre ; l'Auvergne est l'exemple, et le moteur fait le
   reste avec le setup.

## 4. Comment s'en servir sans les mettre dans git

- **Tri du 2026-09-18** (`scripts/sort-draft-cards.mjs`) : les doublons (`_doublons/`, 6,8 Go) et six
  images hors sujet ont été supprimés ; les **727 fiches** restantes ont été déplacées dans
  `sources/guide/`, arborescence calquée sur le plan : un dossier par domaine (`02-graines-et-germination`
  … `30-histoire`), un sous-dossier par page du plan devinée (`_sans-page` sinon), `varietes/<variété>/`
  (78 variétés, dont la série de 100 fiches Carolina Reaper), `collections/` (57), `_a-classer/` (6 couvertures
  et planches). Chaque image y est accompagnée d'une copie de sa description JSON ; la source de
  vérité des descriptions reste `docs/content/draft-cards/`. Relancer le script sur un autre dossier
  source refait le tri.
- **Arborescence complète** (`scripts/build-guide-tree.mjs`) : crée dans `sources/guide/` un dossier pour
  chacune des 718 pages du plan et des 21 collections, même vides, et écrit un `readme.md` dans chaque
  dossier (titre, niveau, portée, résumé de ce que la page doit contenir, fiches brouillon présentes
  avec leur résumé et leurs messages clés). Les résumés viennent de `guide-plan-pages.json` (une entrée
  par page du plan, rédigée par lots par des agents Sonnet). Le script reclasse aussi les dossiers nommés
  comme une page d'un autre domaine (les « Carence en X » rangées en nutrition rejoignent le diagnostic).
- Le tri a révélé 17 sujets absents du plan (routine d'entretien, manque d'engrais, excès
  d'oligoéléments, méthode « vérifier avant de corriger », anatomie du plant, calendrier régional,
  identification des ravageurs, rendements hydro, sel pimenté, sweet chili, histoires de variétés…),
  ajoutés en v1.3 du plan avec le marqueur ◈, plus cinq collections (dont les collections « par
  emplacement » générées par le moteur, forme que prenaient la moitié des fiches collection).
- Les fichiers restent dans `tmp/` (ou sur un stockage du propriétaire) ; ce document est l'index.
- Quand une page se rédige, le rédacteur ouvre la meilleure variante de la fiche (la plus lisible,
  charte crème / pinceau), en garde la structure et les microphrases, et demande à Codex les images
  individuelles via `TODO-IMAGES.md` **en citant la fiche brouillon comme référence de style**
  (chemin dans `tmp/`), jamais comme source de l'image finale.
- Une sélection de 20 à 30 fiches représentatives (une par format de bloc, une par famille) peut
  rejoindre `docs/design/reference/` en WebP réduit (< 300 Ko) si on veut les versionner ; à
  décider.
