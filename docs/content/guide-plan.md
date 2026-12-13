# Plan officiel du guide de la culture des piments

Version 1.17 — 2026-09-20 (v1.17 ajoute le relevé des catalogues complets de 23 semenciers-producteurs (6604 produits piment, flux publics, pages HTML, une archive), marqué ✪✪✪ dans l'annexe A : les lignées vendues par au moins trois producteurs et absentes du projet, 1936 autres au backlog par fichier — [seed-catalogues-notes.md](seed-catalogues-notes.md) ; v1.16 — 2026-09-19 (v1.16 ajoute à l'axe ⚒ « piments increvables » le trait `saltTolerance` (sel, eau dure : Niu 2010, Baath 2016 — Early Jalapeño A, Habanero sensible, seuil 3 dS/m), la collection « Piments pour eau dure ou salée » et la page « Lire les codes de résistance d'un sachet » ; v1.15 ajoute le climat de naissance des variétés, marqué ⚑ : champ `identity.selectedAt` (lieu, ville de référence, zone, environnement de sélection — [breeders-geography.json](breeders-geography.json)) et cinq collections par zone de sélection, d'après [breeders-geography-notes.md](breeders-geography-notes.md) ; v1.14 v1.14 ajoute la page et le parcours « Du cannabis au piment », marqués ☘, pour les pays où la culture domestique du cannabis est légale — un public déjà équipé en tente, LED et coco ([cannabis-legal-markets-notes.md](cannabis-legal-markets-notes.md)) ; v1.13 v1.13 complète l'axe fenêtre sans LED ⌂ : les douze variétés de la shortlist documentaire et les candidats secondaires observés ont chacun un dossier `sources/guide/varietes/<slug>/sources.md` avec une section « Production derrière une fenêtre sans LED » générée par `scripts/window-evidence-variety-sources.py` depuis [window-production-evidence.json](window-production-evidence.json) ; sept variétés ajoutées au backlog (Apache F1, Malawi Bird's Eye, Mako Akokosrade, Peruvian White Habanero, Purple Tiger, Cayenne Gold, Rocoto Peru) puis, à la demande du propriétaire, un dossier pour chacun des 46 candidats secondaires et le case study, même sans observation (59 dossiers ⌂ au total) ; les deux pages « baie vitrée » reçoivent une section « Les limites, dites franchement » ; v1.12 relit les catalogues CoqHot, Fatalii Seeds, Tummelsta Chili, Sea Spring Seeds et Real Seeds pour les piments doux ✿ : 85 variétés ≤ 5 000 SHU hors poivrons ont chacune un dossier `sources/guide/varietes/<slug>/sources.md` avec les fiches produit lues ; 36 variétés ajoutées au backlog, marquées ✿✿ ; v1.11 marque ✓ dans l'annexe A les variétés à réputation gustative établie — signal patrimonial (AOP/DOP/IGP, DO mexicaine, Arche du goût Slow Food) ou consensus des cultivateurs pour la saveur — et en ajoute onze au backlog (Aleppo, Urfa biber, Diavolicchio, Ají Amarillo, Lemon Drop, Bishop's Crown, Sugar Rush Peach, Habanero Orange et Chocolate, Ají Limo, Malagueta) ; sources par variété dans `sources/guide/varietes/<slug>/sources.md` et section « Réputation gustative » de `sources/guide/varietes/sources.md` ; v1.10 ajoute les meilleures ventes des semenciers-producteurs européens et britanniques, marquées ✪ dans l'annexe A : tri « popularité » lu chez onze producteurs ([seed-bestsellers.json](seed-bestsellers.json), [seed-bestsellers-notes.md](seed-bestsellers-notes.md)), 136 lignées en tête de tri dont 91 sans fiche prévue — Habanero classique, Aji Amarillo, Rawit, Kashmiri, Piri Piri en tête des manques ; v1.9 ajoute les piments doux à intérêt gustatif (≤ 5 000 SHU, hors poivrons), marqués ✿ : sept pages dans Cuisine, le parcours « Piments doux et gourmands », une collection calculée sur un nouveau champ `chili.bellPepper`, vingt-huit variétés ajoutées au backlog (à frire, à rôtir, à sécher, chinense et baccatum sans piquant) ; v1.8 le même jour ajoute l'axe « piments increvables », marqué ⚒ : une page « qui résiste à quoi ? » qui sépare les axes de résistance (manque d'eau, sol lourd, froid, canicule, peu de lumière, sol pauvre, vent et pluie, gel, taille et petit pot) au lieu d'un score global, pose la question du goût des ornementales coriaces (Black Pearl : belle, increvable, goût correct), quatre collections par axe, deux traits ajoutés au schéma (`waterloggingTolerance`, `lowFertilityTolerance`) ; v1.7 le même jour ajoute l'axe « tenir bas et produire », marqué ✂ : bloc `evidence.compactPruning`, collection « étagère basse » triée par levier, page « Taille pour limiter la hauteur » réécrite d'après [compact-pruning-notes.md](compact-pruning-notes.md) ; v1.6 le même jour ajoute le domaine « Superhots », marqué ♨ : ce que le mot veut dire, la course au record, les défis et faux records des réseaux, la graine qui pique déjà, le rappel que le piquant n'est pas tout ; le parcours « Superhots en sécurité » composé, deux collections, les superhots majeurs ajoutés au backlog des variétés — sources dans `sources/guide/33-superhots/sources.md` ; v1.5 ajoute l'axe « production derrière une fenêtre sans LED », marqué ⌂ : une collection sur preuves, le parcours Baie vitrée réordonné, la page « Produire des fruits derrière une baie vitrée » réécrite d'après [window-production-notes.md](window-production-notes.md) ; v1.4 le 2026-09-18 ; v1.3 le même jour ; v1.4 ajoute la typologie des zones climatiques à la place de toute page régionale, marquée ◈, affinée en dix zones sur données puis étendue au monde entier en quatorze zones le 2026-09-19 ([climate-zones.md](climate-zones.md)) ; v1.0 le 2026-09-17 ; v1.1 intègre la [revue des sources](sources-catalogue.md), ajouts marqués ◆ ; v1.2 complète les modes de culture exotiques, ajouts marqués ◇ ; v1.3 comble les trous révélés par le tri des [fiches brouillon](draft-cards-inventory.md), ajouts marqués ◈). Document de référence pour `content/pages/`, `content/paths/` et
`content/collections/`. Retravaillé à partir du plan en 32 rubriques (fichier `ideas/catalogue_organisation_ideas.md`, supprimé le 2026-09-18 après intégration)
du propriétaire, du plan en 21 chapitres (obsolète) et de la [lecture critique](knowledge-base-organisation.md).
Il se conforme à la [vision](../product/vision.md) : le guide est un livre secondaire par rapport au
planificateur, très visuel, peu textuel, lisible par un enfant de 11 ans dyslexique, détaillé à la
demande pour l'adulte.

Ce plan est un **inventaire**, pas un engagement de rédaction : tout existe en `planned` jusqu'à ce
qu'une page soit écrite. On n'invente pas de contenu pour remplir.

## 1. Règles du plan

- **Une page = un sujet, une seule fois.** Identifiée par un slug figé à la création (dérivé du
  titre français), titre localisé. Aucune numérotation d'identité.
- **Les pages sont à plat**, regroupées ici par **domaine** pour la lisibilité du plan. Le domaine
  est un tag, pas un conteneur : la navigation passe par les parcours.
- **Un parcours** est une liste ordonnée de pages, curaté (« Commencer ») ou contextuel (montré
  selon les setups de l'utilisateur : coco, LED, pleine terre…). Une page peut être dans dix
  parcours.
- **Une collection** est une vue calculée sur les fiches variétés (requête sur les traits + titre +
  intro). Jamais une liste de variétés écrite à la main.
- **Chaque page porte** : un niveau — **1** débutant (l'enfant), **2** confirmé, **3** expert ; une
  portée — **★** universelle (écrite au neutre, bloc « pour le piment » si besoin) ou **🌶** propre
  au piment ; des tags ; des synonymes de recherche ; des pages liées.
- **Une page peut varier selon l'approche** de l'utilisateur — `frugal` (le moins cher, le moins
  d'achats), `balanced`, `premium` (kits, instruments, produits spécialisés) — par des blocs
  `variants` ; et selon ses **motivations** (bio et goût, tranquillité, coût) portées par les
  objectifs de ses setups. Un conseil qui suppose un achat dit toujours ce qu'on peut faire sans.
- **Titres** en question ou en action quand c'est naturel. Le titre est ce que l'enfant lit dans
  la liste : pas de jargon sans le mot courant à côté.
- **Format** : blocs typés du design system, une colonne, PICTO + MOT-CLÉ + VALEUR, 3 à 5
  informations par section, images grandes et rares, texte minimal ; le détail en mode expert.
- **Jamais un nom de mois pour dire quand** ◈ : les moments s'expriment par rapport à la saison
  (« 8 semaines avant la dernière gelée », « au cœur de l'été ») ou dans un bloc `monthCalendar` en
  positions de saison, rendu avec les mois de l'utilisateur — l'hémisphère Sud inverse le calendrier
  ([climate-zones.md § 4](climate-zones.md)). Seule la page « Ma région mois par mois » nomme des mois.
- **Statuts** : `planned` (titre seul), `draft` (rédigée, visible en développement), `published`.
- **Retours d'expérience** : des pages de type `story`, à la première personne, en chronologie
  (ce que j'ai fait → ce qui s'est passé → ce que j'ai changé), sans prétendre à la règle ; chacune
  illustre un archétype de setup et s'appelle depuis l'[assistant de setup](../superpowers/specs/2026-09-17-setup-advisor-design.md).
  Les pages marquées ✎ ont déjà une fiche visuelle : dans `docs/design/reference/` ou dans les
  brouillons ChatGPT inventoriés dans [draft-cards-inventory.md](draft-cards-inventory.md).

Légende des listes : `Titre · niveau · portée`.

### 1 bis. Guide visuel — décisions du propriétaire du 2026-12-01

Prises en relisant la [proposition du Guide visuel](proposition-guide-visuel.md) ; détail et
exemples dans la [relecture](relecture-guide-visuel-claude.md). Elles complètent les règles
ci-dessus et **amendent** celle qui dit « le domaine est un tag, pas un conteneur » : les chapitres
deviennent aussi une porte d'entrée, à côté des parcours.

- **Un guide qu'on picore, pas un cours.** Le lecteur lit ce qui l'intéresse, selon sa
  préoccupation du moment, son envie et son attention ; il ouvre le guide par besoin ou par
  plaisir, une petite chose à la fois. Aucune organisation n'oblige à tout lire dans l'ordre.
- **Accueil : cinq boutons.** « Suivre un parcours », « Mon plant a un problème », « Chercher »,
  « Explorer », « Quel piment choisir ? ». « Explorer » ouvre les chapitres ; « Quel piment
  choisir ? » ouvre l'écran « Choisir son premier piment » et le catalogue des variétés (avec le
  sélecteur de cultures, ce bouton suivra la culture choisie).
- **Les chapitres restent** (la proposition en compte 12). Ils peuvent mettre en avant ce qui
  concerne le mode de culture de l'utilisateur, sans rien cacher. Leur liste exacte reste à
  arrêter après le re-tri du Référentiel des notions : chaque sujet est rangé selon la question
  à laquelle il répond, pas selon son dossier d'origine.
- **Le mode de culture d'abord** (terreau, coco, sol vivant, hydroponie, pleine terre), connu par
  les setups ou demandé une fois, pour choisir les fiches proposées. Une même personne peut en
  avoir plusieurs (étagère en coco et grand bac de sol vivant) : on passe de l'un à l'autre en un
  geste, jamais verrouillé.
- **Une fiche peut apparaître à plusieurs endroits** quand elle y est utile (le sol vivant et la
  coco sont deux parcours distincts), mais on ne disperse pas les morceaux d'un même sujet : une
  page par sujet, montrée là où le parcours de l'utilisateur en a besoin.
- **Catalogues = fiches de choses nommables** : ce qu'on met dans le pot ou au sol, organismes,
  matériel, plantes, recettes.
- **Un seul catalogue pour les matières et les produits**, à entrées multiples. Une même chose a
  plusieurs usages : un engrais biologique solide s'apporte en surface (top-dressing) ou se
  mélange au substrat ; le neem existe en tourteau et en huile. Une chose = une fiche, retrouvée
  par plusieurs critères (mélanger, nourrir en surface, corriger, protéger…) plutôt que rangée
  dans une seule case. L'atlas des symptômes rejoint « Mon plant a un problème » ; les climats
  rejoignent le chapitre Climat.
- **Sécurité transversale.** Un pictogramme de sécurité sur chaque page où il y a un risque
  (semis de superhot, GA₃, KNO₃, poudre, cuisine), qui ouvre le geste utile ; le parcours
  « Superhots en sécurité » est proposé dans « Suivre un parcours ».
- **Petites bêtes du substrat.** Avant tout traitement, une étape « Est-ce vraiment un
  ravageur ? » compare en photos larves de sciarides, collemboles et enchytréides et dit
  lesquels laisser tranquilles.
- **Deux approches des problèmes de la plante.** Le **savoir** : une fiche principale par élément
  nutritif (calcium, azote, phosphore…) dit ce qu'il apporte, ce que provoquent un manque et un
  excès (selon l'élément, l'un compte plus que l'autre), comment on l'apporte et comment il réagit
  avec le sol (le phosphore est un cas à part). L'**action** : Plant Doctor part du symptôme
  observé et guide vers la cause et le remède.
- **Chaque chapitre se lit seul.** On ne sait pas par quel chapitre le lecteur commence : on ne
  suppose jamais qu'il a lu les autres. Un même élément (le calcium) revient donc dans plusieurs
  chapitres (CEC, rôle dans la plante, circulation des nutriments), avec un peu de répétition
  acceptée, et renvoie à sa fiche principale.
- **Les fiches suivent l'organisation du guide.** Les fiches visuelles sont une source
  d'inspiration et d'information pour le site, complétée par nos propres recherches. À la fin,
  elles sont triées selon l'organisation des chapitres et des cours du guide, et non plus selon
  leurs dossiers de travail. Elles seront aussi réunies dans un grand PDF à l'unité graphique
  soignée : chantier à part ([TODO.md](../../TODO.md), chantier 8).
- **Liste des chapitres** (arrêtée question par question à partir de
  [referentiel-tri.md](referentiel-tri.md), commencé le 2026-12-02) :
  - « Arroser » et « Nourrir » sont deux chapitres distincts : l'eau (quand, combien, arroseurs,
    qualité de l'eau) d'un côté ; engrais, éléments nutritifs, pH et EC de l'autre.
  - Un chapitre par façon de cultiver : « Terreau et coco », « Sol vivant et pleine terre »,
    « Hydroponie et aquaponie ». Les fiches sur les racines s'affichent en tête de chacun
    (une fiche peut apparaître à plusieurs endroits) ; « Quel milieu choisir ? » va dans Démarrer,
    avec le choix de l'installation.
  - « Les bêtes du jardin » réunit ravageurs, alliés et bêtes du sol, chacune avec son rôle selon
    la situation (nuisible, utile, sans danger). « Mon plant a un problème » garde les symptômes,
    les maladies et la prévention.
  - « La vie invisible du sol » est un chapitre à part : bactéries, champignons, mycorhizes,
    Trichoderma. Un organisme vendu comme allié garde un lien depuis « Les bêtes du jardin » ;
    un agent de maladie, depuis « Mon plant a un problème ».
  - « Comprendre le piment » (la plante, le piquant, les espèces, l'histoire) et « Graines,
    boutures et croisements » (garder ses graines, bouturer, croiser, créer une variété) sont deux
    chapitres distincts.
  - **« Explorer » range les chapitres en cinq familles**, une image chacune ; les chapitres du
    mode de culture de l'utilisateur passent en premier ; « Méthode, sources et glossaire »
    devient un lien en bas de page. Répartition proposée par l'agent, à confirmer à l'usage :
    - **Bien démarrer** : Démarrer et planifier · Semer et lancer les plants · Installer et équiper.
    - **Faire pousser** : Lumière, température et climat · Arroser · Nourrir · Terreau et coco ·
      Sol vivant et pleine terre · Hydroponie et aquaponie · Conduire la plante et faire mûrir
      les fruits.
    - **Soigner** : Mon plant a un problème · Les bêtes du jardin.
    - **Récolter** : Récolter, conserver et cuisiner.
    - **Comprendre** : Comprendre le piment · La vie invisible du sol · Graines, boutures et
      croisements.
  - Les autres cultures attendent le sélecteur de cultures (chantier 7 de TODO.md).
- **Retours du propriétaire sur les essais pilotes (2026-12-02)** :
  - « Couvrir le terreau de sable » et « arroser par le dessous » : chercher une source fiable ; si
    elle existe, les ajouter au parcours des moucherons avec elle, sinon ils restent absents.
  - Ajouter une fiche « drosophile » (moucheron des fruits et du compost, sans danger pour la
    plante) et l'ajouter à la comparaison des sosies.
  - Ajouter au lieu de culture de l'app une question facultative « Dans quoi poussent tes
    plants ? » (terreau, coco, sol vivant, hydro, pleine terre) ; le guide s'en sert pour « pour
    toi » dans Explorer et pour la suggestion de l'accueil.
    Précisé le même jour : placée juste après le contenant, cartes à photo (Terreau · Fibre de
    coco · Sol vivant · Hydroponie (dans l'eau) · Pleine terre · Je ne sais pas), **plusieurs
    réponses possibles par lieu** (une tente peut mêler terreau et coco) ; « Je ne sais pas »
    exclut les autres ; coco + perlite compte comme coco.
    Complété le même jour : la question reste après le volume du contenant ; chaque case a une
    image (photo libre pour Terreau, Hydroponie, Pleine terre ; picto pour « Je ne sais pas ») ;
    l'app enregistre « Je ne sais pas » à part de « pas de réponse », pour proposer plus tard une
    page « Comment savoir dans quoi poussent tes plants ? ».
  - Accepter les licences libres CC BY-SA 2.0 et CC BY-SA 3.0 DE (crédit affiché comme les
    autres) et remplacer les photos du collembole et de l'enchytréide par les meilleures écartées.
  - Le crédit d'une photo reste sur la fiche, pas sur la vignette de liste.
  - Pas de récapitulatif à cocher en fin de parcours.
  - « Mon plant a un problème » ne renvoie plus au parcours des moucherons : il ouvre un premier
    écran de Plant Doctor, « Qu'est-ce que tu vois ? », en grandes cartes à photo par partie du
    plant (feuilles, tiges, fleurs et fruits, racines et terreau, petites bêtes). Une vignette
    et un titre par symptôme permettent de comparer les signes avant d’ouvrir la fiche.
    « Petites mouches au-dessus du terreau » ouvre le parcours des
    moucherons ; les autres symptômes affichent « En préparation » jusqu'à ce que leur fiche soit
    écrite.
- **Au-delà du piment.** Capi ne restera pas un site sur le seul piment : le piment reste la
  plante d'exemple de la base de connaissances, et un sélecteur de cultures viendra. Voir
  [TODO.md](../../TODO.md), chantier 7.

## 2. Inventaire des pages par domaine

### 2.1 Bases

- Le cycle complet du piment · 1 · 🌶
- De la graine au fruit en images · 1 · 🌶
- Les besoins essentiels d'une plante ✎ · 1 · ★
- Les stades de développement en images · 1 · 🌶
- Choisir son mode de culture ✎ · 1 · ★
- Choisir son emplacement · 1 · ★
- Quand semer ? ✎ · 1 · 🌶
- Quand sortir les plants ? · 1 · 🌶
- Quand récolter ? · 1 · 🌶
- Planifier sa saison ✎ · 1 · ★
- Tenir un journal de culture · 1 · ★
- La routine : que regarder chaque jour, chaque semaine ◈ ✎ · 1 · ★
- Cultiver avec un enfant · 1 · ★
- Un premier piment facile · 1 · 🌶
- Les piments increvables : qui résiste à quoi ? ⚒ ✎ · 1 · 🌶 — *Black Pearl et les ornementales coriaces en tête ; neuf axes de résistance distincts (manque d'eau, sol argileux ou trempé, froid, canicule, peu de lumière, sol pauvre, vent et pluie, gel léger, taille et petit pot), jamais un score global ; répond d'abord « sont-ils bons ? » (goût correct mais quelconque : on les plante pour le feuillage noir, les fruits dressés et la survie) ; chaque variété citée porte son grade de preuve ; synthèse et grille par axe dans [hardy-varieties-notes.md](hardy-varieties-notes.md) (91 URL : l'obtenteur de Black Pearl revendique chaleur et humidité, pas la sécheresse ; sensible à la chaleur pour la nouaison ; aucune variété du commerce documentée en sol trempé ; chiltepin = piment d'ombre ; landraces = un stress chacune, celles des régions sèches sont irriguées ; hybrides « résistants » = une maladie codée HR/IR ; porte-greffes CM-334, pubescens d'altitude, A57 ; axe « sel et eau dure » ajouté, Early Jalapeño A ; forums : Apache « verzeiht fast alle Fehler » = increvable ET comestible, baccatum et Serrano sous l'été pluvieux 2025) ; fiches brouillon « Piments de survie extrême » et « Top piments ornementaux — résistance à la sécheresse »*
- Combien ça coûte de cultiver un piment ? · 2 · ★
- Exemples de setups avec budget : fenêtre, étagère, tente, balcon ◆ · 1 · ★
- Quel setup pour moi ? ◇ · 1 · ★
- Comparer les setups : place, coût, temps, bio, rendement ◇ · 1 · ★
- Les erreurs classiques de setup ◇ · 1 · ★
- Copier une technique d'un autre substrat : les pièges ◇ · 2 · ★
- Du cannabis au piment : même tente, autre plante ☘ · 1 · 🌶 — *pour les pays où la culture domestique du cannabis est légale (Allemagne 3 plants depuis 2024, Canada hors Québec, 21 États américains, Tchéquie 2026, Malte, Luxembourg, Uruguay, Afrique du Sud, ACT) : ce qui se transfère (tente, LED, extracteur, coco, EC/pH, VPD, ravageurs) et ce qui change (pas de photopériode, cycle long, plante pérenne, nouaison et mûrissement, potassium et calcium, pas de flush, nuits < 24 °C, pas de training lourd) ; [cannabis-legal-markets-notes.md](cannabis-legal-markets-notes.md)*
- Retour d'expérience : de la tente dans le dressing au bac sol vivant ◇ · 1 · 🌶
- Retour d'expérience : quatre piments sur l'étagère du salon ◇ · 1 · 🌶
- Chez les passionnés : comment ils cultivent (Pepper Geek, ChilliChump, Fatalii, BuildASoil, Dowding, le Potager du Paresseux…) ◇ · 1 · ★
- Photographier ses plantes ◆ · 1 · ★
- Déguster et noter un piment ◆ · 1 · 🌶

### 2.2 Graines et germination

- Comment germe une graine ? ✎ · 1 · ★
- Anatomie d'une graine · 2 · ★
- De la graine aux cotylédons · 1 · ★
- Température de germination · 1 · 🌶
- Humidité et germination · 2 · ★
- Oxygène et germination · 2 · ★
- Lumière et germination · 2 · ★
- Combien de temps pour germer ? · 1 · 🌶
- Le germoir idéal · 1 · ★
- Choisir son support de germination · 2 · ★
- Semer une graine de piment ✎ · 1 · 🌶
- Arroser pendant la germination · 1 · ★
- Quand retirer le dôme ? · 1 · ★
- Que faire juste après la levée ? ✎ · 1 · ★
- Première lumière · 1 · ★
- Pourquoi une graine ne germe pas ? · 1 · ★
- Réveiller une vieille graine ✎ · 2 · ★
- Trempage des graines · 1 · ★
- Scarification et bain de thé ◆ · 2 · ★
- Eau oxygénée (H₂O₂) et germination ◆ · 2 · ★
- Désinfecter les graines ◆ · 2 · ★
- Arrosage par le bas ◆ · 1 · ★
- Hydropriming · 3 · ★
- KNO₃ et germination · 2 · 🌶
- Protocole KNO₃ : bain et cubes ✎ · 2 · 🌶
- GA₃ et germination ✎ · 3 · ★
- Préparer une solution de GA₃ ✎ · 3 · ★
- Quand utiliser le GA₃ ? ✎ · 3 · ★
- Priming commercial · 3 · ★
- Moisissure sur les graines · 1 · ★
- Algues dans un germoir · 2 · ★
- Graines qui pourrissent · 1 · ★
- Germination trop lente · 1 · ★
- Plantule bloquée dans la graine · 1 · ★
- Combien de temps une graine reste viable ? · 2 · 🌶
- Tester la viabilité d'un lot · 2 · ★
- Lire un sachet de graines ◆ · 1 · ★
- F1, lignée stable, variété population : ce que dit le sachet ◆ · 2 · ★
- Lire les codes de résistance d'un sachet : HR, IR, Tm, TSWV, Xcv… ⚒ · 2 · 🌶 — *une résistance = un pathogène + une race, jamais « résistant » tout court ; les limites (Tsw contourné par des souches et par la chaleur, gène N des nématodes qui faiblit au-dessus de 28 °C de sol) ; sources UF/IFAS CV130 et codes ISF ([hardy-varieties-notes.md](hardy-varieties-notes.md) § 5)*

### 2.3 Jeunes plants

- Les cotylédons · 1 · ★
- Les premières vraies feuilles · 1 · ★
- Arroser une plantule · 1 · ★
- Nourrir une plantule · 1 · ★
- Quand commencer l'engrais ? · 1 · ★
- Éviter les plantules qui filent · 1 · ★
- Croissance bloquée d'un jeune plant · 2 · ★
- Endurcir un plant · 1 · ★
- Acclimater au soleil · 1 · ★
- Acclimater au vent · 1 · ★
- Passer de l'intérieur à l'extérieur · 1 · ★
- Un ventilateur pour renforcer les tiges ◆ · 1 · ★

### 2.4 Racines

- Comprendre les racines ✎ · 1 · ★
- Comment les racines absorbent l'eau · 2 · ★
- Comment les racines absorbent les nutriments · 2 · ★
- Les racines ont besoin d'oxygène · 1 · ★
- Reconnaître des racines saines · 1 · ★
- Racines asphyxiées ✎ · 2 · ★
- Température de la zone racinaire · 2 · ★
- Racines à l'étroit · 1 · ★
- Drainage et eau stagnante ✎ · 1 · ★

### 2.5 Contenants et rempotage

- Choisir son pot ✎ · 1 · ★
- Quel volume de pot ? · 1 · 🌶
- Pot minimum ou pot recommandé ? · 1 · 🌶
- Pot trop petit · 1 · ★
- Pots textiles ou plastique ? · 2 · ★
- Pots textiles : quand oui, quand non ◇ · 1 · ★
- Terre cuite, plastique, bois : quel contenant ? · 2 · ★
- Pots à racines aériennes ◇ · 2 · ★
- Bac auto-irrigant (SIP, EarthBox) ◇ · 2 · ★
- Quand rempoter ? ✎ · 1 · ★
- Rempoter sans stresser la plante ✎ · 1 · ★
- Le premier rempotage ✎ · 1 · ★
- Volume partagé : plusieurs plants dans un bac · 2 · ★
- Calculer le volume d'un pot · 2 · ★

### 2.6 Lumière

- Comment la plante utilise la lumière ✎ · 1 · ★
- Photosynthèse · 2 · ★
- Photopériode · 2 · ★
- Intensité lumineuse · 1 · ★
- PPFD · 2 · ★
- DLI · 3 · ★
- Durée d'éclairage · 1 · ★
- Lux ou PPFD ? · 2 · ★
- Mesurer le PPFD avec son téléphone · 2 · ★
- Lire une carte PPFD · 3 · ★
- PPF et efficacité d'une lampe (µmol/J) ◆ · 3 · ★
- Quelle puissance de LED ? ✎ · 1 · 🌶
- Distance entre lampe et plante · 1 · ★
- Lumière en croissance · 2 · 🌶
- Lumière en floraison · 2 · 🌶
- Lumière en fructification · 2 · 🌶
- Lumière latérale · 3 · ★
- Trop de lumière ✎ · 1 · ★
- Pas assez de lumière ✎ · 1 · ★
- Lumière derrière une vitre · 2 · ★
- Orientation d'une fenêtre · 1 · ★
- Survivre ou produire : ce que la lumière permet · 1 · 🌶
- Rouge lointain et étirement ◆ · 3 · ★
- Écart jour / nuit et étirement (DIF) ◆ · 3 · ★
- Brûlure de lumière ◆ ✎ · 1 · ★

### 2.7 Température, humidité et climat

- Température idéale du piment ✎ · 1 · 🌶
- Température de croissance · 2 · 🌶
- Température de floraison · 2 · 🌶
- Température de fructification · 2 · 🌶
- Température minimale · 1 · 🌶
- Stress dû au froid ✎ · 1 · 🌶
- Stress dû à la chaleur ✎ · 1 · 🌶
- Humidité de l'air ✎ · 1 · ★
- VPD ✎ · 3 · ★
- Déshumidifier, humidifier ◆ · 2 · ★
- CO₂ : utile ou pas ? ◆ · 3 · ★
- Humidité et floraison · 2 · ★
- Humidité et maladies · 2 · ★
- Vent · 1 · ★
- Microclimats · 2 · ★
- Créer un microclimat ✎ · 2 · ★
- Saison courte · 1 · 🌶
- Prolonger la saison · 2 · 🌶
- Miser sur l'automne : rocotos et variétés tardives mais résistantes ◇ ✎ · 2 · 🌶
- Premières gelées · 1 · ★
- Résister à un gel léger : ce que « rustique » veut dire pour un piment ◇ · 2 · 🌶
- Protéger un piment d'un gel léger : voile, paillage, mur, pot rentré une nuit ◇ · 1 · ★
- Après un gel : la plante est-elle perdue ? ◇ · 1 · ★
- Dernières gelées · 1 · ★
- Altitude et saison · 2 · ★
- Les zones de culture du piment dans le monde : quatorze climats ◈ · 1 · 🌶 — *la typologie du guide, à la place de toute page régionale : deux axes mesurables — l'été (chaleur des nuits de juillet et somme de chaleur) qui dit quelles variétés mûrissent, l'hiver (gel) qui dit comment on rentre les plants — donnent neuf zones ; détail et seuils dans [climate-zones.md](climate-zones.md)*
- Cultiver en climat méditerranéen littoral (Nice, Palerme, Athènes, Split) ◈ · 1 · 🌶 — *été chaud (nuits ≥ 19 °C, GDD10 ≥ 2 000), gel exceptionnel : le piment peut rester dehors sous voile, pérenne possible*
- Cultiver en climat subtropical humide et méditerranéen intérieur (Marseille, Rome, Madrid, plaine du Pô, New York) ◈ · 1 · 🌶 — *même été chaud, mais gel l'hiver : rentrer ou annuelle ; Madrid = eau, plaine du Pô = humidité et brouillard*
- Cultiver en climat océanique à été doux (Bordeaux, Pays basque, Galice, Nantes) ◈ · 1 · 🌶 — *été tempéré (nuits 14-17 °C, GDD10 1 250-2 000), gel modéré, humide : précoces et mi-saison, maladies ; Espelette est ici*
- Cultiver en climat tempéré de plaine (Paris, Lyon, Alsace, Allemagne, Suisse, Autriche) ◈ · 1 · 🌶 — *été tempéré, gel modéré à franc, gelées tardives : la saison courte classique*
- Cultiver en climat océanique frais (Bretagne, Angleterre, Irlande, Belgique côtière) ◈ · 1 · 🌶 — *été long mais frais (nuits 12-14 °C, GDD10 700-1 250), gel rare, humide : la chaleur manque, pas les semaines*
- Cultiver en moyenne montagne (Massif central, Vosges, Jura, Préalpes) ◈ · 1 · 🌶 — *100-140 j sans gel, nuits fraîches tout l'été, altitude : cloche, tunnel, pots, précoces ; écarts énormes entre stations*
- Cultiver en climat continental à été chaud et court (Montréal, Ontario, Grands Lacs, Minnesota) ◈ · 1 · 🌶 — *été chaud (nuits ≥ 16 °C) mais < 160 j sans gel, hiver rigoureux, jours longs : le temps manque, pas la chaleur*
- Cultiver en climat nordique et continental frais (Scandinavie, Baltique, Prairies, Québec, Maritimes) ◈ · 1 · 🌶 — *été court et frais (nuits 12-15 °C, GDD10 700-1 250), hiver rigoureux, jours de 17-19 h : serre courante, précoces seulement*
- Cultiver en climat subarctique et subpolaire (Laponie, Islande, Écosse du nord, Alaska) ◈ · 2 · 🌶 — *été insuffisant (nuits < 12 °C, GDD10 < 700), hiver doux (Islande) ou rigoureux (Laponie) : intérieur ou serre, jamais de pleine terre*
- Cultiver en climat continental à été chaud (Chicago, Kansas City, St. Louis) ◈ · 1 · 🌶 — *été chaud (nuits 20-22 °C, GDD10 ≥ 1 800) mais hiver rigoureux : toute variété dehors, rentrer obligatoire — combinaison sans équivalent en Europe de l'Ouest*
- Cultiver en climat tropical de plaine (Bangkok, Lagos, Manaus, La Havane) ◈ · 1 · 🌶 — *aucun mois sous 18 °C la nuit : pas de saison froide, la saison est celle des pluies ; plante pérenne ; chaleur, humidité, ravageurs et virus*
- Cultiver en climat subtropical chaud à hiver doux (Canton, Hong Kong, Delhi, Monterrey, Houston) ◈ · 1 · 🌶 — *été à nuits > 24 °C (parfois > 38 °C le jour), hiver à 10-17 °C sans gel : on cultive en saison fraîche, pas en été*
- Cultiver en climat aride et désertique (Le Caire, Riyad, Phoenix, Marrakech) ◈ · 1 · 🌶 — *moins de 300 mm de pluie : tout dépend de l'eau ; chaleur extrême l'été, culture d'hiver ou d'intersaison*
- Cultiver en climat tropical d'altitude (Mexico, Bogotá, Nairobi, São Paulo) ◈ · 1 · 🌶 — *jamais de gel, jamais chaud : croissance toute l'année mais lente ; nuits fraîches permanentes en altitude — le berceau des Capsicum*
- Ma région mois par mois : le calendrier climatique ◈ ✎ · 1 · 🌶 — *page calculée : zone climatique (carte Köppen-Geiger + altitude) et normales nationales ouvertes (`refs/climate/`) quand elles existent, sinon les dates de gel données par l'utilisateur*
- Réussir le piment en climat frais : les règles d'or ◈ ✎ · 1 · 🌶 — *vaut pour les zones océanique, montagne, nordique et subarctique*

### 2.8 Eau et arrosage

- Comment la plante utilise l'eau · 1 · ★
- Évapotranspiration · 2 · ★
- Quand arroser ? ✎ · 1 · ★
- Combien arroser ? ✎ · 1 · ★
- Le test du doigt · 1 · ★
- Le test du poids du pot · 1 · ★
- Arroser un piment adulte ✎ · 1 · 🌶
- Arroser en pleine terre · 1 · ★
- Trop d'eau ✎ · 1 · ★
- Pas assez d'eau ✎ · 1 · ★
- Reconnaître un stress hydrique · 2 · ★
- Substrat trop humide · 1 · ★
- Substrat trop sec · 1 · ★
- Drybacks : laisser sécher entre deux arrosages ◆ · 2 · ★
- Température de l'eau · 2 · ★
- Eau douce, eau dure ✎ · 2 · ★
- Alcalinité · 3 · ★
- Eau du robinet · 1 · ★
- Chlore et chloramine ◆ · 2 · ★
- Eau de pluie · 1 · ★
- Eau osmosée et filtrée · 3 · ★
- Réserve d'eau, mèches et ollas ✎ · 2 · ★
- Goutte-à-goutte · 2 · ★
- AutoPot et sub-irrigation ◆ · 2 · ★
- Partir en vacances · 1 · ★

### 2.9 pH et EC

- Comprendre le pH ✎ · 1 · ★
- Pourquoi le pH est important · 1 · ★
- Mesurer le pH ✎ · 1 · ★
- pH trop haut ✎ · 2 · ★
- pH trop bas ✎ · 2 · ★
- Corriger le pH vers le bas ✎ · 2 · ★
- Corriger le pH vers le haut ✎ · 2 · ★
- Blocage des nutriments par le pH ✎ · 2 · ★
- Comprendre l'EC ✎ · 1 · ★
- Mesurer l'EC ✎ · 1 · ★
- mS/cm, ppm 500, ppm 700 : les unités de l'EC · 2 · ★
- EC trop basse ✎ · 2 · ★
- EC trop élevée ✎ · 2 · ★
- EC de la solution nutritive · 2 · ★
- EC du drainage · 2 · ★
- EC entrée et EC sortie ✎ · 3 · ★
- Accumulation de sels ✎ · 2 · ★
- Quand rincer ? · 2 · ★
- Calibrer un pH-mètre · 2 · ★
- Calibrer un EC-mètre · 2 · ★
- Entretenir ses sondes · 2 · ★

### 2.10 Nutrition

- Comprendre les engrais ✎ · 1 · ★
- Lire une étiquette d'engrais · 2 · ★
- Comprendre NPK · 1 · ★
- Macroéléments ✎ · 2 · ★
- Oligoéléments · 2 · ★
- Comment la plante absorbe les nutriments · 2 · ★
- Quand commencer à fertiliser ? · 1 · ★
- Fertiliser en croissance · 2 · 🌶
- Fertiliser en floraison · 2 · 🌶
- Fertiliser en fructification · 2 · 🌶
- Excès d'engrais ✎ · 1 · ★
- Manque d'engrais : la plante pâlit, étape par étape ◈ ✎ · 1 · ★
- Excès d'azote : feuilles en griffe ◆ ✎ · 1 · ★
- Excès de potassium, de magnésium, de calcium, de phosphore ◇ ✎ · 2 · ★
- Excès d'oligoéléments (Mn, Zn, Cu, Fe) ◈ ✎ · 3 · ★
- Toxicité au bore ◈ ✎ · 3 · ★
- Engrais minéral ou organique ? · 2 · ★
- Azote ✎ · 2 · ★
- Phosphore ✎ · 2 · ★
- Potassium ✎ · 2 · ★
- Calcium ✎ · 2 · ★
- Magnésium ✎ · 2 · ★
- Soufre ✎ · 2 · ★
- Fer · 2 · ★
- Manganèse ✎ · 3 · ★
- Zinc · 3 · ★
- Bore · 3 · ★
- Cuivre · 3 · ★
- Molybdène · 3 · ★
- Chlore · 3 · ★
- Nickel · 3 · ★
- CalMag · 2 · ★
- Silicium · 3 · ★
- Enzymes · 3 · ★
- Mycorhizes · 2 · ★
- Trichoderma et bactéries utiles · 3 · ★
- Acides humiques et fulviques · 3 · ★
- Stimulateurs racinaires · 2 · ★
- Extrait d'algues ◆ · 2 · ★
- Frass d'insectes ◆ · 2 · ★
- Biochar ◆ · 2 · ★
- Thé de compost ◆ · 2 · ★
- Préparations maison : KNF, JADAM ◆ · 3 · ★
- Fiches produit et dosages : Plagron Cocos A+B ✎ · 2 · 🌶 — *première d'une série de pages
  `product` (Biobizz, Canna, Plagron, engrais organiques courants), une par produit ; s'étend aux
  substrats du commerce (Coco Kaya, Light-Mix, Canna Coco…) ◈*

### 2.11 Terreau

- Cultiver en terreau ✎ · 1 · ★
- Choisir son terreau ✎ · 1 · ★
- Terreau horticole, terreau aéré, terreau riche : lequel ? · 1 · ★
- Améliorer un terreau · 2 · ★
- Faire son mélange · 2 · ★
- Arroser en terreau · 1 · ★
- Fertiliser en terreau · 1 · ★
- Réutiliser le terreau · 2 · ★

### 2.12 Coco

- Cultiver en coco ✎ · 1 · ★
- Comprendre la fibre de coco ✎ · 2 · ★ — *CEC variable selon l'origine et la méthode de mesure (21-117 meq selon les études), toujours saturée en K/Na au départ ; ne devient pas hydrophobe en séchant, mais un coco à fond sec se réhumecte en plusieurs passes*
- Coco et perlite ✎ · 1 · ★
- Préparer la coco ✎ · 2 · ★
- Tamponner la coco · 3 · ★
- Fertiliser en coco · 1 · ★
- pH en coco · 2 · ★
- EC en coco · 2 · ★
- Arroser en coco ✎ · 1 · ★
- Fréquence d'arrosage en coco · 2 · ★
- Mesurer le runoff ✎ · 2 · ★
- Rincer la coco · 2 · ★ — *distinguer drainage régulier (prouvé) et flush pré-récolte (aucune preuve)*
- Culture en coco par mèches ✎ · 2 · ★ — *réservoir à l'eau claire, engrais par le dessus : les fiches brouillon qui mettent Coco A+B dans le réservoir sont à contredire ; synthèse et chiffres dans [wick-irrigation-notes.md](wick-irrigation-notes.md)*
- Concevoir une alimentation par mèches sous une étagère basse ◇ ✎ · 2 · ★
- Table à marée : pour la coco, pas pour la terre ◇ · 2 · ★
- Coco trop humide · 1 · ★
- Coco trop sèche · 1 · ★
- Réutiliser la coco · 2 · ★

### 2.13 Living soil et no-till

- Qu'est-ce que le living soil ? · 1 · ★
- Pourquoi le sol vivant ? Trois motivations : le bio et le goût, la tranquillité, le coût ◇ · 1 · ★
- Le goût : engrais minéral ou sol vivant ? ◇ · 2 · 🌶
- Sol vivant à petit budget : luzerne, ortie, vers et paillage ◇ · 1 · ★
- Sol vivant premium : kits, mélanges et ce qu'ils apportent vraiment ◇ · 2 · ★
- Le sol vivant, méthode paresseuse : ce qu'on ne fait plus ◇ · 1 · ★
- Sol vivant pour piments : ce qui change par rapport au cannabis ◇ · 2 · 🌶
- Les erreurs du débutant en sol vivant ◇ · 1 · ★
- Reconnaître un sol en bonne santé ◇ · 1 · ★
- Sol vivant en petit pot : possible ? ◇ · 2 · ★
- Passer du terreau au sol vivant ◇ · 2 · ★
- Nourrir le sol plutôt que la plante ✎ · 1 · ★
- Vie biologique du sol · 2 · ★
- Construire un living soil ✎ · 2 · ★
- Choisir le volume du bac · 2 · ★ — *le grand volume espace surtout les réamendements (KIS), pas seulement l'eau*
- Démarrer un living soil · 2 · ★
- Arroser un living soil ✎ · 1 · ★
- La règle des 5–10 % d'arrosage ◆ · 1 · ★
- Mesurer l'humidité du sol ✎ · 2 · ★
- Tensiomètre ✎ · 3 · ★
- Blumat ✎ · 2 · ★
- Olla · 1 · ★
- Olla automatique ✎ · 2 · ★
- Arrosage piloté par capteurs · 3 · ★
- Top-dressing ✎ · 2 · ★
- Amendement équilibré ✎ · 2 · ★
- Amendement riche en azote · 3 · ★
- Amendement riche en phosphore · 3 · ★
- Amendement riche en potassium · 3 · ★
- Calcium et magnésium en living soil · 3 · ★
- Compost · 1 · ★
- Vermicompost · 1 · ★
- Réamender un living soil · 2 · ★
- Quand ne pas réamender ? · 3 · ★
- Faut-il analyser son sol ? Non, sauf si… ◇ · 2 · ★
- Analyse de sol en laboratoire ◆ · 3 · ★
- Un sol qui produit depuis cinq ans : que faire ? Rien, ou presque ◇ · 1 · ★
- Jaunissement en sol vivant : eau, biologie ou azote ? ◇ · 2 · ★
- Rapport carbone / azote ◇ · 3 · ★
- Le calendrier d'un sol vivant : top-dressing, chop-and-drop, réamendement, analyse ◇ · 2 · ★
- Catalogue des amendements : ce que chaque matière apporte ◇ · 2 · ★
- Ramasser ses amendements dehors sans ramener de parasites ◇ · 1 · ★
- Acheter ses amendements : Terralba, jardinerie, grow shop, tout-fait ◇ · 1 · ★
- Les pièges des composts et terreaux du commerce ◇ · 1 · ★
- Vers Eisenia · 2 · ★
- Lombricompost · 2 · ★
- Un lombricomposteur à la maison ◇ · 1 · ★
- Mycorhizes et champignons du sol ◇ · 2 · ★
- Couverts végétaux · 2 · ★
- Chop and drop · 2 · ★
- Plantes amendantes · 3 · ★
- Pourquoi pailler ? ✎ · 1 · ★
- Paillage protecteur ✎ · 1 · ★
- Paillage nutritif ✎ · 2 · ★
- Choisir son paillage ✎ · 1 · ★
- Paillage avec des plantes séchées · 2 · ★
- Living soil en bac intérieur · 2 · ★
- Living soil en bac extérieur · 2 · ★
- Living soil sur dalle béton · 2 · ★
- Living soil en pleine terre · 2 · ★
- No-till · 2 · ★
- Sol vivant et hivernage : garder le même sol et la même plante ◇ · 2 · 🌶 — *à trancher avec sources : la pratique piment dominante rempote en terreau neuf ; la page pose les deux options et leurs risques (recherche sol vivant du 2026-09-18)*
- Sol vivant en intérieur : moucherons, humidité, odeurs ◇ · 1 · ★

### 2.14 Hydroponie

- Cultiver en hydroponie ✎ · 1 · ★
- Pourquoi choisir l'hydroponie ? ✎ · 1 · ★
- Les systèmes hydroponiques ✎ · 1 · ★
- Solution nutritive · 1 · ★
- pH en hydroponie · 2 · ★
- EC en hydroponie · 2 · ★
- Température de la solution · 2 · ★
- Oxygénation de la solution · 2 · ★
- DWC · 2 · ★
- RDWC · 3 · ★
- Kratky · 1 · ★
- NFT · 3 · ★
- DFT et radeau flottant · 3 · ★
- Ebb and flow · 3 · ★
- Aéroponie · 3 · ★
- Tour hydroponique · 2 · ★
- Mini-hydroponie de comptoir · 1 · ★
- Mini-hydro : ce que ça donne vraiment et pour qui (Lilo, Aerogarden) ◇ · 1 · 🌶
- Hydroponie dans une bouteille recyclée ◇ · 1 · ★
- Dutch bucket (seau hollandais) ◇ · 2 · ★
- Drain-to-waste ◇ · 2 · ★
- Laine de roche et cubes ◇ · 2 · ★
- Billes d'argile ◇ · 1 · ★
- Fogponie ◇ · 3 · ★
- Aquaponie : cultiver avec des poissons ◇ · 2 · ★
- Aquaponie et piment : potassium, calcium, pH ◇ · 3 · 🌶
- Choisir ses poissons pour une aquaponie ◇ · 2 · ★
- Bioponie : hydroponie organique ◇ · 3 · ★
- Vermiponie ◇ · 3 · ★
- Comment on cultive le piment en serre industrielle ◇ · 2 · 🌶
- Sacs de coco et laine de roche en serre : la fertigation à grande échelle ◇ · 3 · ★
- Serre high-tech : climat, CO₂, lumière d'appoint, pollinisation par bourdons ◇ · 3 · ★
- Ce que l'amateur peut copier de la serre industrielle ◇ · 2 · ★
- Rendements par système : ce que disent les études ◈ ✎ · 3 · 🌶
- Préparer une solution nutritive · 1 · ★
- Compléter un réservoir · 2 · ★
- Changer une solution nutritive · 2 · ★
- Nettoyer un système · 2 · ★
- Algues en hydroponie · 2 · ★
- Panne de pompe · 2 · ★
- Quel système pour un piment ? · 2 · 🌶
- Hydroponie ou coco ? · 2 · ★
- Hydroponie ou living soil ? · 2 · ★
- Hydroponie ou pleine terre ? · 2 · ★

### 2.15 Pleine terre et sol

- Cultiver en pleine terre · 1 · ★
- Contraintes du climat tempéré ✎ · 1 · 🌶
- Quand planter ? · 1 · 🌶
- Température du sol · 2 · ★
- Préparer le sol · 1 · ★
- Connaître son sol : le test du bocal · 1 · ★
- Connaître son sol : le test du boudin · 1 · ★
- Connaître son sol : le test du trou d'eau · 1 · ★
- Sol argileux · 2 · ★
- Sol sableux · 2 · ★
- Sol calcaire · 2 · ★
- Fertilité du sol · 2 · ★
- Amender un sol · 2 · ★
- Espacement des plants · 1 · 🌶
- Protéger de la pluie · 2 · ★
- Protéger du froid · 1 · ★
- Protéger de la chaleur ✎ · 1 · ★
- Protéger du vent ✎ · 1 · ★
- Cultiver dans un emplacement très sec · 2 · ★
- Cultiver avec peu d'arrosage · 2 · ★
- Le coin négligé : cultiver sans s'en occuper ◇ · 1 · 🌶
- Plantes compagnes · 2 · ★ — *listes classiques sans base scientifique (Chalker-Scott) : présenter prouvé / folklore*
- Biodiversité et auxiliaires au jardin · 2 · ★
- Culture sur botte de paille ◇ · 2 · ★
- Butte et hügelkultur ◇ · 2 · ★
- Lasagne de jardin ◇ · 2 · ★
- Planche permanente et permaculture ◇ · 2 · ★
- Cultiver directement dans le sac de terreau ◇ · 1 · ★
- Keyhole garden ◇ · 3 · ★
- Récolter avant les premières gelées · 1 · 🌶

### 2.16 Environnements

- Cultiver derrière une baie vitrée · 1 · 🌶
- Démarrer des plants derrière une baie vitrée · 1 · ★
- Produire des fruits derrière une baie vitrée ⌂ · 2 · 🌶 — *quatre marches distinctes (fleurir, nouer, grossir, mûrir), jamais confondues ; ce qu'on sait variété par variété avec son niveau de preuve ; sans LED, sans véranda, sans serre ; synthèse et données dans [window-production-notes.md](window-production-notes.md) et [window-production-evidence.json](window-production-evidence.json)*
- Cultiver sous LED · 1 · ★
- Cultiver sur une étagère · 1 · ★
- Cultiver en tente · 1 · ★
- Ventilation et brassage ✎ · 2 · ★
- Extraction d'air · 2 · ★
- Consommation électrique d'une culture · 2 · ★
- Sécurité électrique et eau · 1 · ★
- Cultiver sous serre · 1 · ★
- Cultiver sous mini-serre · 1 · ★
- Aérer une serre · 1 · ★
- Serre non chauffée · 2 · ★
- Serre ouverte en été · 2 · ★
- Serre chauffée ◇ · 2 · ★
- Châssis froid ◇ · 1 · ★
- Tunnel bas et voile ◇ · 1 · ★
- Cultiver en bac potager · 1 · ★
- Cultiver en pot sur une terrasse · 1 · ★
- Cultiver en pot extérieur · 1 · ★
- Le pot qui chauffe au soleil · 2 · ★
- Cultiver sur un toit ◇ · 2 · ★
- Balcon peu ensoleillé ◇ · 1 · ★
- Jardinière suspendue et mur végétal ◇ · 2 · ★
- Cave ou pièce sans fenêtre sous LED ◇ · 1 · ★
- Armoire ou placard de culture ◇ · 2 · ★
- Grow box du commerce ◇ · 1 · ★

### 2.17 Taille et conduite

- Pourquoi tailler ? ✎ · 1 · 🌶
- Quand ne pas tailler ? · 1 · 🌶
- Pincement ✎ · 1 · ★
- Topping · 2 · ★
- Taille de formation · 2 · 🌶
- Taille pour limiter la hauteur ✎ ✂ · 2 · 🌶 — *le piment pousse par fourches ; trois leviers avant les ciseaux (variété, pot, lumière) ; méthode en huit gestes et coût de chaque pincement ; par espèce : annuum petits fruits facile, chinense lent, baccatum à plier ; synthèse et données dans [compact-pruning-notes.md](compact-pruning-notes.md) et [compact-pruning-evidence.json](compact-pruning-evidence.json)*
- Taille et rendement · 3 · 🌶
- Taille et précocité · 2 · 🌶
- Défoliation · 2 · ★
- Tuteurage · 1 · ★
- Palissage · 2 · ★
- LST : plier plutôt que couper ◆ · 1 · ★
- Filet de support ◆ · 2 · ★
- Supercropping ◆ · 3 · ★
- Conduire un piment sous étagère · 2 · 🌶
- Conduire un piment sous LED ✎ · 2 · 🌶
- Rajeunir un vieux pied · 2 · 🌶
- Garder un pied mère ◆ · 2 · 🌶
- Former un bonchi · 2 · 🌶
- Entretenir un bonchi · 2 · 🌶
- Hiverner un piment · 1 · 🌶
- Préparer l'hivernage · 2 · 🌶
- Taille d'hivernage · 2 · 🌶
- Lumière et arrosage en hiver · 2 · 🌶
- Ravageurs d'hiver · 2 · ★
- Reprise au printemps · 1 · 🌶
- Cultiver un piment plusieurs années · 2 · 🌶

### 2.18 Fleurs et pollinisation

- Anatomie d'une fleur de piment · 1 · 🌶
- Comment une fleur devient un fruit · 1 · ★
- Autopollinisation · 2 · 🌶
- Pollinisation croisée · 2 · 🌶
- Autofertilité, allogamie, auto-incompatibilité · 3 · 🌶
- Polliniser sous LED · 2 · 🌶
- Vibrer les fleurs · 1 · ★
- Polliniser à la main ✎ · 1 · ★
- Température et pollen · 2 · 🌶
- Humidité et pollen · 2 · 🌶
- Fleur fécondée ou fleur perdue ? · 1 · 🌶
- Premières fleurs : les garder ou les retirer ? · 1 · 🌶

### 2.19 Fructification et maturation

- De la fleur au fruit · 1 · ★
- Nouaison · 2 · ★
- Croissance du fruit · 2 · 🌶
- Charge en fruits · 2 · 🌶
- Maturation · 1 · 🌶
- Changement de couleur · 1 · 🌶
- Pourquoi un fruit tarde à mûrir · 1 · 🌶
- Accélérer la maturation en fin de saison · 2 · 🌶
- Piquant et conditions de culture · 2 · 🌶
- Liège et stries sur les fruits (corking) ◆ · 1 · 🌶
- Fruits qui noircissent : normal ? ◆ · 1 · 🌶

### 2.20 Récolte et conservation

- Reconnaître un piment mûr · 1 · 🌶
- Que faire de ma récolte ? (vue d'ensemble) ◈ ✎ · 1 · 🌶
- Comment récolter ? · 1 · 🌶
- Récolter sans abîmer la plante · 1 · 🌶
- Récolter régulièrement · 1 · 🌶
- Vert ou mûr ? · 1 · 🌶
- Que faire des fruits verts en fin de saison ? · 1 · 🌶 — *mythe à contredire : la banane ne fait pas mûrir un piment (non climactérique)*
- Conserver des piments frais · 1 · 🌶
- Congeler des piments · 1 · 🌶
- Sécher des piments · 1 · 🌶
- Déshydrateur · 2 · ★
- Reconnaître un piment parfaitement sec · 1 · 🌶
- Stocker les piments séchés · 1 · 🌶
- Faire des flocons · 1 · 🌶
- Faire de la poudre · 1 · 🌶
- Faire un moulin à piment · 2 · 🌶
- Fumer des piments (chipotle) ◆ · 2 · 🌶
- Après la récolte : refroidir et stocker ◆ · 2 · 🌶

### 2.21 Cuisine

- Manger un piment frais · 1 · 🌶
- Quel piment pour quel usage ? · 1 · 🌶
- Retirer graines et placenta · 1 · 🌶
- Cuisson et piquant · 2 · 🌶
- Associer goût et force · 2 · 🌶
- Doser le piment dans un plat · 1 · 🌶
- Piment rôti · 1 · 🌶
- Sauce pimentée simple · 1 · 🌶
- Sauce vinaigrée · 2 · 🌶
- Sauce fermentée · 2 · 🌶
- Pickles de piments · 1 · 🌶
- Huile pimentée · 1 · 🌶
- Pâte et purée de piment · 2 · 🌶
- Condiments · 2 · 🌶
- Sel pimenté ◈ ✎ · 1 · 🌶
- Sauce sweet chili ◈ ✎ · 1 · 🌶
- Concentré de superhots : la sauce à doser à la goutte ◈ ✎ · 2 · 🌶
- Accords culinaires · 2 · 🌶
- Recettes par niveau de piquant · 1 · 🌶
- Les piments doux : du goût sans la brûlure (≤ 5 000 SHU, pas les poivrons) ✿ · 1 · 🌶 — *porte d'entrée de la section : ce qu'on gagne à cultiver un piment qu'on mange entier*
- Piment doux ou poivron : quelle différence ? ✿ · 1 · 🌶
- Piments à frire : Padrón, Shishito, Friggitello, Fushimi ✿ · 1 · 🌶
- Piments doux à rôtir et à farcir : Corno di Toro, Marconi, Jimmy Nardello, Piquillo, Poblano ✿ · 1 · 🌶
- Chinense et baccatum sans piquant : Habanada, Trinidad Perfume, Aji Dulce, Biquinho, Aji Delight ✿ · 1 · 🌶
- Piments doux à sécher et à moudre : paprika, Ñora, Ancho, Senise, Espelette ✿ · 2 · 🌶
- Cultiver un piment doux : ce qui change ✿ · 2 · 🌶 — *gros fruits, charge et tuteur, calcium, cueillir mûr et non vert*

### 2.22 Sécurité

- Manipuler un piment très fort · 1 · 🌶
- Manipuler un superhot · 1 · 🌶
- Utiliser des gants · 1 · 🌶
- Protéger les yeux · 1 · 🌶
- Manipuler de la poudre de piment · 1 · 🌶
- Cuire des superhots · 2 · 🌶
- Que faire après avoir mangé trop fort ? · 1 · 🌶
- Que faire en cas de contact avec les yeux ? · 1 · 🌶
- Piments forts et enfants · 1 · 🌶
- Piments forts et animaux · 1 · 🌶
- Produits de culture et sécurité (engrais, KNO₃, GA₃) · 1 · ★

### 2.23 Diagnostic : lire la plante

- Lire les feuilles d'un piment ✎ · 1 · 🌶
- Feuilles jaunes · 1 · ★
- Feuilles pâles · 1 · ★
- Jaunissement entre les nervures · 1 · ★
- Vieilles feuilles jaunes · 1 · ★
- Jeunes feuilles jaunes · 1 · ★
- Feuilles violettes · 2 · 🌶
- Pointes brûlées · 1 · ★
- Bords bruns · 1 · ★
- Taches sur les feuilles · 1 · ★
- Trous dans les feuilles · 1 · ★
- Feuilles recroquevillées · 1 · ★
- Feuilles déformées ou tordues ◆ · 1 · ★
- Feuilles molles ou tombantes · 1 · ★
- Feuilles qui tombent · 1 · ★
- Œdème ✎ · 2 · ★
- Croissance bloquée · 1 · ★
- Tiges noires ou molles · 1 · ★
- Choc de transplantation ◇ ✎ · 1 · ★
- Tiges violettes : normal ou pas ? ◆ · 1 · 🌶
- Brûlure de vent ◆ · 2 · ★
- Chute des fleurs · 1 · 🌶
- Chute des jeunes fruits · 1 · 🌶
- Pourriture apicale ✎ · 1 · 🌶
- Fruits déformés · 1 · 🌶
- Fruits fendus · 1 · 🌶
- Coup de soleil sur les fruits · 1 · 🌶
- Fruits qui ne mûrissent pas · 1 · 🌶
- Absence de fruits · 1 · 🌶
- Carence ou problème de pH ? · 2 · ★
- Corriger une carence : vérifier avant d'agir (pH, arrosage, racines, engrais) ◈ ✎ · 1 · ★
- Carence ou problème racinaire ? · 2 · ★
- Carence ou excès d'engrais ? · 2 · ★
- Carence ou manque d'eau ? · 2 · ★
- Carence ou excès d'eau ? · 2 · ★
- Carence ou stress lumineux ? · 2 · ★
- Carence ou stress thermique ? · 2 · ★
- Carence en azote ✎ · 1 · ★
- Carence en phosphore ✎ · 2 · ★
- Carence en potassium ✎ · 2 · ★
- Carence en calcium ✎ · 1 · ★
- Carence en magnésium ✎ · 1 · ★
- Carence en soufre ✎ · 3 · ★
- Carence en fer ✎ · 2 · ★
- Carence en manganèse ✎ · 3 · ★
- Carence en zinc ✎ · 3 · ★
- Carence en bore ✎ · 3 · ★
- Carence en cuivre ✎ · 3 · ★
- Carence en molybdène ✎ · 3 · ★
- Carence en chlore ✎ · 3 · ★
- Carence en nickel ✎ · 3 · ★

### 2.24 Maladies, ravageurs, lutte

- Reconnaître une maladie · 1 · ★
- Quel ravageur ? Reconnaître en un coup d'œil ◈ ✎ · 1 · ★
- Fonte des semis · 1 · ★
- Pourriture racinaire · 1 · ★
- Oïdium · 1 · ★
- Botrytis · 2 · ★
- Anthracnose des fruits · 2 · 🌶
- Fusariose et verticilliose · 3 · ★
- Maladies bactériennes · 2 · ★
- Virus (TMV, TSWV) · 2 · 🌶
- Moisissures en surface · 1 · ★
- Pourriture du collet (Phytophthora) ◆ · 2 · ★
- Pucerons ✎ · 1 · ★
- Aleurodes (mouches blanches) · 1 · ★
- Thrips · 1 · ★
- Araignées rouges (tétranyques) · 1 · ★
- Moucherons du terreau (sciarides) · 1 · ★
- Cochenilles · 2 · ★
- Chenilles · 1 · ★
- Punaises · 2 · ★
- Mineuses · 2 · ★
- Nématodes · 3 · ★
- Limaces et escargots · 1 · ★ — *barrières cuivre / coquilles / laine sans effet en essai RHS*
- Tarsonèmes (broad mites) ◆ · 2 · ★
- Altises ◆ · 1 · ★
- Vers gris ◆ · 1 · ★
- Cicadelles ◆ · 2 · ★
- Sphinx et grosses chenilles ◆ · 1 · ★
- Picudo del chile (charançon du piment) ◈ · 2 · 🌶 — *Anthonomus eugenii, seuil 5 % / 1 adulte pour 200 plantes, Amériques*
- Prévenir plutôt que guérir · 1 · ★
- Mettre un nouveau plant en quarantaine · 1 · ★
- Hygiène du matériel · 1 · ★
- Pièges jaunes et bleus · 1 · ★
- Savon noir · 1 · ★
- Huile de neem · 2 · ★
- Bacillus thuringiensis · 2 · ★
- Auxiliaires : coccinelles, chrysopes · 1 · ★
- Auxiliaires : acariens prédateurs et parasitoïdes · 2 · ★
- Nématodes auxiliaires · 2 · ★
- Traiter sans nuire aux pollinisateurs · 1 · ★
- Rotation des traitements ◆ · 2 · ★
- Un calendrier IPM hebdomadaire ◆ · 2 · ★

### 2.25 Matériel et équipement

- Choisir une LED horticole · 1 · ★
- Lire la fiche technique d'une lampe · 2 · ★
- LED blanche, LED horticole, HPS : les différences · 2 · ★
- Choisir une tente · 1 · ★
- Minuterie et programmateur · 1 · ★
- Thermo-hygromètre · 1 · ★
- Ventilateur oscillant ◆ · 1 · ★
- pH-mètre : choisir · 2 · ★
- EC-mètre : choisir · 2 · ★
- Tapis chauffant · 1 · ★
- Germoir et mini-serre d'intérieur · 1 · ★
- Balance de précision · 2 · ★
- Pulvérisateur · 1 · ★
- Tuteurs et attaches · 1 · ★
- Étiqueter ses plants · 1 · ★
- Le kit de départ · 1 · ★

### 2.26 Reproduction, bouturage, hybridation

- Comment se forme une graine · 1 · ★
- Choisir les fruits porte-graines · 1 · 🌶
- Extraire les graines · 1 · 🌶
- Sécher ses graines · 1 · ★
- Conserver ses graines · 1 · ★
- Conservation au réfrigérateur · 2 · ★
- Isoler une fleur · 2 · 🌶
- Préserver une variété · 2 · 🌶
- Bouturer un piment · 2 · 🌶
- Faire raciner une bouture · 2 · ★
- Greffer un piment : pourquoi et quand ◇ · 2 · 🌶
- Greffe par épissure : le protocole et la chambre de cicatrisation ◇ · 3 · 🌶
- Un pied, plusieurs variétés ◇ · 2 · 🌶
- Hybridation accidentelle · 2 · 🌶
- Croiser deux variétés · 2 · 🌶
- Plante mère et plante père · 2 · ★
- Génération F1 · 2 · ★
- Génération F2 · 2 · ★
- Ségrégation génétique · 3 · ★
- Sélectionner un caractère · 3 · ★
- Stabiliser une variété · 3 · ★
- Étiqueter ses croisements · 2 · ★
- Suivre une lignée · 3 · ★
- Créer sa propre variété · 3 · 🌶

### 2.27 Science du piquant

- Pourquoi un piment pique · 1 · 🌶
- Capsaïcine · 2 · 🌶
- Le récepteur TRPV1 · 3 · 🌶
- Échelle de Scoville ✎ · 1 · 🌶
- Comment mesure-t-on le piquant ? · 2 · 🌶
- Scoville et HPLC · 3 · 🌶
- Où se trouve la capsaïcine ? · 1 · 🌶
- Pourquoi deux fruits de la même variété piquent différemment ? · 2 · 🌶
- Stress et piquant · 2 · 🌶
- Pourquoi la brûlure continue après avoir avalé ? · 1 · 🌶
- Lait, pain, eau : que faire contre la brûlure ? · 1 · 🌶

### 2.28 Biologie de la plante

- Anatomie d'un plant de piment : tige, nœud, bourgeon, fourche ◈ ✎ · 1 · 🌶
- La sève · 2 · ★
- Xylème et phloème · 3 · ★
- Stomates · 2 · ★
- Absorption de l'eau · 2 · ★
- Absorption des nutriments · 2 · ★
- Croissance végétative · 1 · ★
- Floraison · 1 · ★
- Fructification · 1 · ★

*(Photosynthèse, évapotranspiration, maturation : pages des domaines Lumière, Eau, Fructification,
référencées par le parcours Science.)*

### 2.29 Botanique

- Le monde des Capsicum ✎ · 1 · 🌶
- Les espèces cultivées ✎ · 1 · 🌶
- Capsicum annuum · 1 · 🌶
- Capsicum baccatum · 1 · 🌶
- Capsicum chinense · 1 · 🌶
- Capsicum frutescens · 1 · 🌶
- Capsicum pubescens · 1 · 🌶
- Le rocoto : lent, frileux de la chaleur, increvable en automne ◇ ✎ · 1 · 🌶
- Capsicum flexuosum : le piment qui supporte le gel ◇ ✎ · 2 · 🌶
- Autres espèces rustiques : eximium, cardenasii, chacoense ◇ · 3 · 🌶 — *titre à garder pour la recherche, contenu inversé : espèces d'altitude ou de climat sec, aucune observation de gel survécu (relecture 2026-09-19, [frost-tolerance-notes.md](frost-tolerance-notes.md) § 6.4) ; la page explique pourquoi altitude ≠ rusticité*
- Espèces sauvages de Capsicum · 2 · 🌶 — *brief réécrit le 2026-09-21 d'après Barboza et al. 2022 : 43 espèces, 11 clades, une vingtaine achetables, 17 introuvables ; menace, piquant polymorphe, aucune rustique hors flexuosum*
- Les piments sauvages dans la nature : chiltepin, où et comment ils poussent ◇ · 1 · 🌶
- Les oiseaux, disperseurs des piments sauvages ◇ · 1 · 🌶
- Cultiver un piment sauvage chez soi ◇ · 2 · 🌶 — *brief inversé le 2026-09-21 : « germination lente », « plante petite et rustique » étaient des idées reçues ; la page enseigne lumière de sous-bois, fruits caducs, plusieurs plants, hivernage hors gel*
- Récolte sauvage et respect des populations ◇ · 2 · 🌶
- Formes des fruits · 1 · 🌶
- Couleurs des fruits · 1 · 🌶
- Arômes des piments · 1 · 🌶
- Différences entre espèces · 2 · 🌶
- Piments d'ornement ◆ ✎ · 1 · 🌶

### 2.30 Histoire

- Origine des piments ✎ · 1 · 🌶
- Domestication des Capsicum · 2 · 🌶
- Les piments dans les Amériques · 1 · 🌶
- Diffusion mondiale du piment ✎ · 1 · 🌶
- Arrivée du piment en Europe · 1 · 🌶
- Arrivée du piment en Afrique · 2 · 🌶
- Arrivée du piment en Asie · 2 · 🌶
- Pourquoi le piment est devenu essentiel dans tant de cuisines · 1 · 🌶
- Comment naît une variété : Carolina Reaper, Aji Charapita, Aji Fantasy Stripey, Quickfire ◈ ✎ · 1 · 🌶
- Anecdotes et records du piment ◈ ✎ · 1 · 🌶

### 2.31 À propos de ce guide

- Comment sont calculées les notes des variétés ? · 1 · ★
- Comment marche la recommandation ? · 1 · ★
- Ce que « très adaptée » veut dire · 1 · ★
- D'où viennent nos données ? · 2 · ★
- Crédits des images · 1 · ★
- Unités et conversions · 2 · ★
- Le piment n'est pas une note : force et goût · 1 · 🌶

### 2.32 Glossaire

Une entrée = une définition en une phrase + un picto + un lien vers la page qui approfondit.
Liste de départ (≈ 60) : acclimatation · aération · allogamie · amendement · anthèse · auxiliaire ·
autofertile · bouture · calibrage · capsaïcine · carence · chlorose · cotylédon · DLI · drainage ·
EC · endurcissement · engrais · évapotranspiration · F1 · fertigation · fonte des semis · gelée ·
germination · hybride · humus · hydroponie · lessivage · living soil · lux · macroélément ·
maturation · microclimat · mulch (paillage) · nécrose · no-till · nouaison · NPK · oligoélément ·
ovaire · paillage · perlite · pH · photopériode · pincement · placenta · PPFD · rempotage · runoff ·
Scoville (SHU) · stomate · substrat · tamponner · topping · tuteur · vermiculite · VPD · xylème ·
superhot ♨ · HPLC ♨.

### 2.33 Superhots

Le domaine répond à la question que pose l'enfant qui a vu une vidéo : « c'est quoi le piment le
plus fort du monde, et je peux en faire pousser un ? ». Il dit ce que le mot recouvre, qui sont les
variétés qui comptent, ce qui est vrai et faux dans ce qu'on voit sur les réseaux, et pourquoi la
première graine manipulée pique déjà. Les gestes de sécurité restent dans le domaine 2.22 (une
page = un sujet) ; le parcours « Superhots en sécurité » les enchaîne. Sources et notes :
`sources/guide/33-superhots/sources.md`.

- Qu'est-ce qu'un superhot ? ♨ · 1 · 🌶
- Les superhots qui comptent : Reaper, Pepper X, Scorpion, Bhut Jolokia, 7 Pot, T-Rex ♨ ✎ · 1 · 🌶
- La course au record : de Red Savina à Pepper X ♨ · 1 · 🌶
- Pourquoi le chiffre SHU d'un superhot est toujours flou ♨ · 2 · 🌶
- Ce qu'on voit sur YouTube et TikTok : défis, records bidons, graines miracles ♨ · 1 · 🌶
- Le défi du piment : pourquoi on dit non ♨ · 1 · 🌶
- Une graine de superhot pique déjà : semer sans se frotter les yeux ♨ · 1 · 🌶
- Acheter des graines de superhot : vraies, fausses, instables ♨ · 2 · 🌶
- Cultiver un superhot : ce qui change ♨ · 2 · 🌶
- Le piquant n'est pas tout : les autres intérêts du piment ♨ · 1 · 🌶

## 3. Parcours

### Navigation validée le 2026-12-13

Le lecteur choisit son objectif, voit la photo et le nombre d’étapes, puis ouvre
la liste et commence ou reprend. Les 8 parcours généralistes et les 16 parcours
par situation ci-dessous sont accessibles sans configuration, ainsi que le diagnostic
des moucherons. Garder les 7 étapes courtes de Commencer. Les intitulés ci-dessous
sont des intentions éditoriales, les listes publiées dans `paths/` font foi pour
les étapes regroupées. Aucun inventaire résiduel sous les parcours. Explorer donne
accès aux articles par chapitre, y compris ceux des deux outils de diagnostic.

Maquette mobile, sur papier ivoire, rubriques séparées par un filet :

    ‹ Guide
    Suivre un parcours
    [Débuter] [Lieu] [Substrat] [Soins] [Récolte] [Comprendre]
    Débuter
    [photo] Commencer                  ›
            De la graine à la récolte.
            7 étapes
    …
    ‹ Suivre un parcours
    [photo créditée] Derrière une fenêtre
    [Commencer / Reprendre à l’étape 3]
    1  [vignette] …
    …
    ‹ Derrière une fenêtre
    Étape 3 sur 10
    [article commun à plusieurs parcours]
    [Étape suivante …]  [Précédent …]

Au 13 décembre, les 25 parcours comptent 247 étapes pour 222 articles.
Les 28 étapes en extrait renvoient à leur article intégral. Les 25 couvertures
sont distinctes, dont 24 reprises du manifeste et le nouveau bonchi.
Sur « Comprendre Brindilo », les pages sur les notes et les sources s’appuient sur
la structure des fiches et les règles de provenance, celles du verdict sur
`packages/domain/src/recommend/indoor.ts` et `verdict.ts`, les crédits sur
`ImageCredit.astro`. Les gestes regroupés dans un article ne sont lus qu’une fois
(par exemple les yeux et la cuisson dans « Manipuler un superhot »).

Le repère « pour toi » s’appuie sur les lieux actifs, la lumière, le contenant
et les milieux renseignés. Les champs absents du formulaire (fiabilité de
l’arrosage, culture antérieure, nutrition, phase de culture) ne sont pas déduits.
La pleine terre indique le mode de culture, sans verdict sur le climat du lieu.

La même page peut servir plusieurs parcours. Son retour, ses voisines et sa
progression suivent le parcours choisi, même après rechargement. La lecture
libre depuis Explorer doit rester possible.


Un parcours référence des pages de n'importe quel domaine, dans l'ordre de lecture.

### 3.1 Parcours curatés

**Commencer** (niveau 1 — la porte d'entrée de l'enfant)
Le cycle complet du piment → De la graine au fruit en images → Les besoins essentiels d'une
plante → Les stades de développement en images → Choisir son mode de culture → Choisir son
emplacement → Choisir son pot → Quel volume de pot ? → Quand semer ? → Le germoir idéal → Semer une
graine de piment → Quand retirer le dôme ? → Que faire juste après la levée ? → Première lumière →
Éviter les plantules qui filent → Arroser une plantule → Quand commencer l'engrais ? → Quand
rempoter ? → Endurcir un plant → Quand sortir les plants ? → Quand arroser ? → Le test du doigt →
Pincement → Fleur fécondée ou fleur perdue ? → Reconnaître un piment mûr → Comment récolter ? →
Manipuler un piment très fort → Un premier piment facile → Cultiver avec un enfant → Tenir un
journal de culture.

**Comprendre ce que dit l'app** (niveau 1)
Comment sont calculées les notes des variétés ? → Le piment n'est pas une note → Comment marche la
recommandation ? → Ce que « très adaptée » veut dire → Survivre ou produire → Quel volume de pot ? →
Saison courte → D'où viennent nos données ? → Unités et conversions → Crédits des images.

~~Chaque parcours curaté se termine par une page récapitulative « Ce que j'ai appris » ◈ : une
liste à cocher d'une ligne par page lue, générée depuis le parcours (pas rédigée).~~ Abandonné
le 2026-12-02 par le propriétaire : faire cocher au lecteur ce qu'il a appris n'a pas d'intérêt.

**Superhots en sécurité** ♨ (niveau 1 — le parcours de celui qui a vu une vidéo)
Qu'est-ce qu'un superhot ? → Le piquant n'est pas tout : les autres intérêts du piment → Les
superhots qui comptent → Une graine de superhot pique déjà → Manipuler un superhot → Utiliser des
gants → Protéger les yeux → Que faire en cas de contact avec les yeux ? → Cuire des superhots →
Manipuler de la poudre de piment → Que faire après avoir mangé trop fort ? → Piments forts et
enfants → Piments forts et animaux → Le défi du piment : pourquoi on dit non → Ce qu'on voit sur
YouTube et TikTok → Acheter des graines de superhot → Cultiver un superhot : ce qui change →
*(collection ♨ : superhots compacts pour étagère LED)*.

**Piments doux et gourmands** ✿ (niveau 1 — pour qui veut le goût du piment sans la brûlure)
Les piments doux : du goût sans la brûlure → Piment doux ou poivron : quelle différence ? →
Échelle de Scoville → Arômes des piments → Piments à frire → Piments doux à rôtir et à farcir →
Chinense et baccatum sans piquant → Piments doux à sécher et à moudre → Piment rôti → Quel piment
pour quel usage ? → Cultiver un piment doux : ce qui change → Reconnaître un piment mûr →
*(collection ✿ : piments doux à intérêt gustatif)*.

**Faire ses graines** · **Cuisiner ses piments** · **Science et histoire** · **Devenir
sélectionneur** (bouturage, hybridation) — composés à partir des domaines 2.26, 2.21, 2.27–2.30.

### 3.2 Parcours contextuels (montrés selon les setups)

| Parcours | `showWhen` | Pages, dans l'ordre |
| --- | --- | --- |
| **Étagère LED** | environment shelf, light led | Cultiver sur une étagère → Quelle puissance de LED ? → Distance entre lampe et plante → Durée d'éclairage → Conduire un piment sous étagère → Taille pour limiter la hauteur → Polliniser sous LED → Consommation électrique → Trop de lumière → Pas assez de lumière |
| **Je viens du cannabis** ☘ | user came from cannabis growing | Du cannabis au piment : même tente, autre plante → Cultiver en tente → Conduire un piment sous LED → Cultiver en coco → Copier une technique d'un autre substrat : les pièges → Polliniser à la main → Hiverner un piment |
| **Tente LED** | environment tent | Cultiver en tente → Choisir une tente → Ventilation et brassage → Extraction d'air → Humidité de l'air → VPD → Conduire un piment sous LED → Sécurité électrique et eau |
| **Baie vitrée** | light window, pas de led | Cultiver derrière une baie vitrée → Orientation d'une fenêtre → Lumière derrière une vitre → Survivre ou produire → Démarrer des plants derrière une baie vitrée → Produire des fruits derrière une baie vitrée → Vibrer les fleurs → Chute des fleurs → Pas assez de lumière → Hiverner un piment → *(collection ⌂ : piments qui produisent derrière une fenêtre, sans LED)* |
| **Terreau** | medium pottingMix | Cultiver en terreau → Choisir son terreau → Arroser en terreau → Le test du poids du pot → Fertiliser en terreau → Quand rempoter ? → Réutiliser le terreau |
| **Coco** | medium coco / cocoPerlite | Cultiver en coco → Coco et perlite → Préparer la coco → Fertiliser en coco → Plagron Cocos A+B → EC en coco → Arroser en coco → Mesurer le runoff → Accumulation de sels → Rincer la coco → Culture en coco par mèches → Réutiliser la coco |
| **Living soil** | medium livingSoil / noTill | Qu'est-ce que le living soil ? → Pourquoi le sol vivant ? Trois motivations → Sol vivant pour piments : ce qui change → Les erreurs du débutant → *(selon l'approche : Sol vivant à petit budget · Sol vivant premium)* → Nourrir le sol plutôt que la plante → Construire un living soil → Choisir le volume du bac → Arroser un living soil → La règle des 5–10 % → Reconnaître un sol en bonne santé → Top-dressing → Catalogue des amendements → Ramasser sans ramener de parasites → Compost → Vermicompost → Pourquoi pailler ? → Couverts végétaux → Le calendrier d'un sol vivant → Jaunissement en sol vivant → Réamender un living soil → Faut-il analyser son sol ? → No-till → Sol vivant et hivernage → Un sol qui produit depuis cinq ans |
| **Hydroponie** | medium hydro / dwc / kratky / sponge | Cultiver en hydroponie → Les systèmes hydroponiques → Solution nutritive → Préparer une solution nutritive → pH en hydroponie → EC en hydroponie → Température de la solution → Oxygénation → Changer une solution → Algues en hydroponie → Panne de pompe |
| **Pleine terre, climat tempéré** | container ground, location outdoor | Cultiver en pleine terre → Contraintes du climat tempéré → Connaître son sol (bocal, boudin, trou d'eau) → Préparer le sol → Quand planter ? → Espacement des plants → Endurcir un plant → Protéger du vent → Pourquoi pailler ? → Arroser en pleine terre → Prolonger la saison → Récolter avant les premières gelées |
| **Serre** | environment greenhouse / miniGreenhouse | Cultiver sous serre → Cultiver sous mini-serre → Aérer une serre → Serre non chauffée → Serre ouverte en été → Stress dû à la chaleur → Humidité et maladies → Prolonger la saison → Miser sur l'automne : rocotos et variétés tardives |
| **Bac et pot dehors** | container raisedBed / trough / pot, location outdoor | Cultiver en bac potager → Cultiver en pot sur une terrasse → Le pot qui chauffe au soleil → Réserve d'eau, mèches et ollas → Goutte-à-goutte → Protéger du vent → Partir en vacances |
| **Coin négligé** | objectives autonomy, irrigation reliability none | Les piments increvables : qui résiste à quoi ? ⚒ → Le coin négligé : cultiver sans s'en occuper → Cultiver avec peu d'arrosage → Pourquoi pailler ? → Protéger du vent → *(collection : piments qui pardonnent la négligence)* |
| **Peu d'arrosage** | irrigation none / reliability low | Cultiver dans un emplacement très sec → Cultiver avec peu d'arrosage → Pourquoi pailler ? → Olla → Réserve d'eau, mèches et ollas → Les piments increvables : qui résiste à quoi ? ⚒ → *(collection : piments qui supportent la sécheresse)* |
| **Aquaponie** | nutrition aquaponics | Aquaponie : cultiver avec des poissons → Choisir ses poissons → Aquaponie et piment : potassium, calcium, pH → pH en hydroponie → Oxygénation de la solution → Panne de pompe |
| **Bonchi** | objectives bonchi / ornamental | Former un bonchi → Entretenir un bonchi → Topping → Défoliation → Hiverner un piment |
| **Hivernage** | phase overwintering, ou octobre + plant actif dehors | Hiverner un piment → Préparer l'hivernage → Taille d'hivernage → Lumière et arrosage en hiver → Ravageurs d'hiver → Reprise au printemps |

## 4. Collections (vues calculées sur les variétés)

Chaque collection = requête sur les traits et scores de la [structure v2](variety-card-structure.md)
+ titre + intro rédigée. Les classements de `crops/chili.json` en font partie.

| Collection | Requête (esquisse) |
| --- | --- |
| Piments pour petits pots | `scores.smallContainer ≥ 4`, tri `smallContainer` |
| Piments pour étagère basse ✂ | `plant.heightCm.min ≤ 50` ou `traits.pruningTolerance = high` ; tri : d'abord ceux qui tiennent la hauteur **sans taille** (C : QuickFire, Prairie Fire, NuMex), puis `evidence.compactPruning.grade` A-B, puis hauteur ; chaque carte dit le **levier** qui produit la hauteur (variété / pot / taille) et le coût de la taille ([compact-pruning-notes.md](compact-pruning-notes.md)) |
| Piments pour lumière limitée | `traits.lightNeed ∈ {low, medium}` |
| Piments qui produisent derrière une fenêtre, sans LED ⌂ | `evidence.windowProduction.grade ∈ {A, B, C}`, tri grade puis nombre d'événements F/N/G/M démontrés ; l'intro dit le statut et **les limites** : « observés chez des cultivateurs, pas classés ; une douzaine de variétés documentées seulement, presque toutes à petits fruits ; tout dépend de ta fenêtre (orientation, heures de soleil direct, latitude, saison) — ce qui a marché sur une fenêtre sud galloise n'est pas promis sur une fenêtre est lyonnaise » ; chaque carte montre le grade, la chaîne F/N/G/M, `winterEvidence` et la réserve ([window-production-notes.md](window-production-notes.md)) — jamais une liste écrite à la main, jamais un grade déduit d'un vendeur |
| Piments pour saison courte | `traits.shortSeason ≥ medium`, tri `earliness` |
| Piments pour nuits fraîches (océanique, montagne) ◈ | `traits.coldTolerance ≥ medium` (tolérance aux nuits fraîches, variétale et continue — Rajametov 2021), tri `earliness` |
| Piments pour climat méditerranéen (chaleur et sécheresse) ◈ | `traits.heatTolerance ≥ medium` et `traits.droughtTolerance ≥ medium` |
| Piments pour jours longs et été court (nordique) ◈ | `traits.shortSeason = high` et `scores.earliness ≥ 4` ; intro : « ce qui compte, c'est de fleurir avant août » |
| Piments pour gros bacs | `plant.heightCm.max ≥ 100`, `scores.productivity ≥ 4` |
| Piments pour bonchi | `traits.pruningTolerance = high`, `traits.perennial` |
| Piments qui supportent la sécheresse | `traits.droughtTolerance ≥ medium` |
| Piments qui pardonnent la négligence | `traits.droughtTolerance ≥ medium` et `scores.ease ≥ 4` et `traits.heatTolerance ≥ medium` ; intro : « pour le coin du jardin qu'on oublie » — Black Pearl en tête ; chaque carte affiche les axes tenus et le score `taste`, parce que la question « mais sont-ils bons ? » vient toujours (« Les piments increvables : qui résiste à quoi ? ») |
| Piments pour eau dure ou salée ⚒ | `traits.saltTolerance ≥ medium` ; intro : « eau de puits, bord de mer, robinet très calcaire : jusqu'à 3 dS/m, pas au-delà — Early Jalapeño et Santa Fe Grande tiennent, Habanero meurt » (Niu 2010, Baath 2016) |
| Piments pour sol lourd, argileux ou trempé ⚒ | `traits.waterloggingTolerance ≥ medium` *(trait à ajouter)* ; intro : « le piment déteste les pieds dans l'eau ; ceux-là le supportent un peu mieux, pas beaucoup » — collection courte par nature, vide tant que rien n'est sourcé |
| Piments qui encaissent la canicule ⚒ | `traits.heatTolerance = high` ; intro : « plein soleil contre un mur sud, pot qui chauffe : ceux-là continuent de nouer » |
| Piments pour sol pauvre et jamais d'engrais ⚒ | `traits.lowFertilityTolerance ≥ medium` *(trait à ajouter)* ; intro : « dix centimètres de terre, pas d'engrais : petits fruits, mais des fruits » |
| Increvables ET bons ⚒ | `scores.taste ≥ 4` et au moins deux traits de tolérance ≥ medium parmi `droughtTolerance`, `heatTolerance`, `coldTolerance`, `lowFertilityTolerance` ; intro : « la plupart des coriaces sont des ornementales au goût quelconque ; voici les exceptions » — vide tant que les traits ne sont pas remplis |
| Piments pour mini-hydro de comptoir | `scores.smallContainer ≥ 4` et `plant.heightCm.max ≤ 40` ; intro : « compacts, pas forcément les meilleurs : tout dépend de ce qu'on cherche » |
| Piments pour automne tardif | `traits.lateSeason ≥ medium` et `traits.coldTolerance ≥ medium` ; intro : « lents, mais ils tiennent en septembre et octobre quand les autres s'arrêtent — rocotos en tête » |
| Les plus précoces · les plus productifs · les plus faciles · les plus compacts · les plus grands · les plus résistants au froid · les plus décoratifs | tri sur l'axe ou le trait |
| Piments qui résistent à un gel léger | `evidence.frostSurvival.grade ∈ {A, B}`, tri grade puis `minObservedC` — aujourd'hui flexuosum (A, −5 à −12 °C répliqués, −22 °C une fois), la lignée rocoto / manzano (B, une nuit de gel léger) et chiltepin (B, repart de la souche) ; eximium, cardenasii, chacoense, tovarii en sortent (aucune observation) ; intro : « rustique ≠ tropical d'altitude », « une nuit ≠ un hiver » ; chaque carte montre grade, minimum observé, « repart de la souche » et la réserve ([frost-tolerance-notes.md](frost-tolerance-notes.md)) — jamais une liste écrite à la main, jamais un −15 °C déduit d'une pépinière |
| Doux et fruités · agrumes · tropicaux · sucrés · fumés · à manger frais | `taste.aromas.tags ∋ …` ; `taste.uses.tags ∋ fresh` |
| Doux · modérés · forts · très forts · superhots | tranches de `chili.scovilleShu` ♨ : doux < 2 500 · modérés 2 500–30 000 · forts 30 000–100 000 · très forts 100 000–1 000 000 · superhots ≥ 1 000 000 (seuil d'usage, pas une norme : voir « Qu'est-ce qu'un superhot ? ») |
| Superhots compacts pour étagère LED ♨ | `chili.scovilleShu.range.min ≥ 1 000 000` et `scores.smallContainer ≥ 3` et `traits.pruningTolerance ≥ medium`, tri `taste` ; intro : « le Reaper reste la référence, mais d'autres tiennent mieux sous 30 cm » — c'est le « Top 5 superhots » des fiches brouillon, calculé au lieu d'être écrit |
| Pour sauces · fermentation · pickles · séchage · poudre · flocons · huile | `taste.uses.tags ∋ …` |
| Par espèce | `chili.species` |
| Par origine géographique (carte) ◈ | `lineage.origin` sur une carte du monde |
| Sélectionnées sous tunnel britannique ⚑ | `identity.selectedAt.zone = 5` et `environment ∈ {tunnel, greenhouse}` ; intro : « nées pour mûrir un été anglais sous abri — Dorset Naga, lignées galloises : les bonnes candidates des zones 5, 6 et 8 » |
| Sélectionnées en serre nordique ⚑ | `identity.selectedAt.zone ∈ {8, 9}` ; intro : « compacité, précocité, lumière artificielle : la source des collections étagère, fenêtre et tente » |
| Nées dans le Sud-Est humide et aux Caraïbes ⚑ | `identity.selectedAt.zone ∈ {2, 11, 12}` et `chili.scovilleShu.range.min ≥ 100 000` ; intro : « 200 jours d'été et des nuits à 22 °C : ce que leurs fiches supposent sans le dire » |
| Nées en désert irrigué ⚑ | `identity.selectedAt.zone = 13` ; intro : « air sec, goutte-à-goutte, nuits à 18-20 °C : NuMex et superhots californiens » |
| Nées entre 1 000 et 2 500 m ⚑ | `identity.selectedAt.zone = 14` ; intro : « rocoto, manzano, Arka, BRS : les variétés des nuits fraîches, à tester en zones 5 et 6 » |
| Piments bonbon : doux et sucrés, pour les enfants ◈ | `chili.scovilleShu ≤ 1 000` et `taste.aromas.tags ∋ sweet`, tri `taste` |
| Piments doux à intérêt gustatif (≤ 5 000 SHU, hors poivrons) ✿ | `chili.scovilleShu.range.max ≤ 5 000` et `chili.bellPepper ≠ true` et `scores.taste ≥ 4`, tri `taste` ; intro : « des piments qu'on mange entiers, frits, rôtis, farcis ou séchés — le goût d'abord, la brûlure en option » ; les cartes montrent l'usage de cuisine (`taste.uses`) en premier ; distincte des « bonbons » (≤ 1 000 SHU, sucrés, pour les enfants) par le seuil et par le critère de goût |
| Grands et précoces ◈ | `plant.heightCm.max ≥ 100` et `scores.earliness ≥ 4` |
| Les plus forts du monde ◈ | tri `chili.scovilleShu` décroissant ; chaque carte affiche `chili.scovilleEvidence` ♨ (mesuré en laboratoire · annoncé par le sélectionneur · indicatif vendeur), comme le code couleur de fiabilité de la fiche brouillon « Top 20 » ; l'intro renvoie à « Pourquoi le chiffre SHU d'un superhot est toujours flou » |
| *Par emplacement de l'utilisateur* ◈ | générée par le moteur pour chaque slot : variétés dont le verdict est ≥ « adaptée », titrée du nom de l'emplacement (« Placard LED », « Bac de terrasse »…) — c'est la forme que prenaient la moitié des fiches collection brouillon |

## 5. Câblage avec l'app

| Depuis | Pages appelées |
| --- | --- |
| `checkHeight` | Taille pour limiter la hauteur · Pincement · Conduire un piment sous étagère |
| `checkRootVolume` | Quel volume de pot ? · Pot minimum ou pot recommandé ? · Pot trop petit · Volume partagé |
| `checkLight` | PPFD · Survivre ou produire · Pas assez de lumière · Trop de lumière · Distance entre lampe et plante |
| `checkSeason` | Saison courte · Quand semer ? · Quand planter ? · Prolonger la saison · Premières gelées |
| `checkTemperature` | Température minimale · Stress dû au froid · Stress dû à la chaleur |
| `checkMedium` / `checkWater` | Cultiver en (coco, terreau…) · Cultiver avec peu d'arrosage · Les piments increvables : qui résiste à quoi ? ⚒ (quand le verdict est ❌ sur un axe d'eau, de sol ou de température : « voici celles qui tiennent cet axe ») |
| `checkPruning` | Quand ne pas tailler ? · Taille et rendement |
| Questionnaire de setup | Mesurer le PPFD avec son téléphone · Lire la fiche technique d'une lampe · Calculer le volume d'un pot · Tests du bocal / boudin / trou d'eau · Orientation d'une fenêtre · Dernières gelées |
| Phase `germination` | Le germoir idéal · Quand retirer le dôme ? · Que faire juste après la levée ? |
| Phase `seedling` | Première lumière · Éviter les plantules qui filent · Arroser une plantule · Quand commencer l'engrais ? |
| Phase `vegetative` | Quand rempoter ? · Pincement · Lumière en croissance · Fertiliser en croissance |
| Phase `acclimation` | Endurcir un plant · Acclimater au soleil · Acclimater au vent |
| Phase `flowering` | Fleur fécondée ou fleur perdue ? · Vibrer les fleurs · Chute des fleurs |
| Phase `fruiting` / `ripening` | Charge en fruits · Pourquoi un fruit tarde à mûrir · Reconnaître un piment mûr |
| Phase `overwintering` | parcours Hivernage |
| Événement de setup `topDressing` / `amendment` / `soilTest` | Top-dressing · Catalogue des amendements · Analyse de sol en laboratoire · Le calendrier d'un sol vivant |
| Plant doctor | domaines 2.23 et 2.24 : les nœuds `observe` sont les pages de symptômes, les nœuds `question` sont les pages « Carence ou … ? », les `diagnosis` pointent vers carences, maladies, ravageurs et leur lutte |
| Assistant de setup | Quel setup pour moi ? · Comparer les setups · Les erreurs classiques de setup · le retour d'expérience de chaque archétype |
| Fiche variété | `tips[].page` ; `chili.species` → page de l'espèce ; `taste.uses` → pages de cuisine ; « Le piment n'est pas une note » depuis le score de force ; « Qu'est-ce qu'un superhot ? » et « Une graine de superhot pique déjà » depuis toute fiche dont `chili.scovilleShu.range.min ≥ 1 000 000` ♨ |
| Glossaire | balisage `[[terme]]` dans tout texte |

## 6. Lots de rédaction

| Lot | Contenu | Pages ≈ |
| --- | --- | --- |
| **1 — Ce que l'app appelle** | toutes les pages de la section 5 (moteur, questionnaire, phases), le glossaire de départ, le domaine « À propos » | 70 + 60 termes |
| **2 — Commencer** | le parcours complet, avec les stades de développement illustrés | 30 |
| **3 — Le doctor** | symptômes des feuilles et des fruits, différentiel, carences N-P-K-Ca-Mg-Fe, arrosage, six ravageurs courants et leur lutte, fonte des semis, pourriture racinaire | 45 |
| **4 — Les setups du propriétaire** | parcours Étagère LED, Coco, Baie vitrée, Bac et pot dehors, Pleine terre climat tempéré, Peu d'arrosage — on écrit ce qu'on peut vérifier | 60 |
| **5 — Le reste** | par demande, par saison, par retour des utilisateurs | ≈ 450 |

Total de l'inventaire : **754 pages** et **62 termes**. Le lot 1 conditionne le verdict
expliqué et « ce qui manque pour affiner » ; il précède toute fiche variété au-delà de la première.

## 7. Outils de l'app (pas des pages)

La revue des sources montre que les meilleurs sites offrent des **calculateurs**. Chez nous ce sont
des features, adossées aux fonctions pures de `domain/` et appelées depuis les pages concernées :
DLI (PPFD × heures) · PPFD estimé depuis les watts et la surface · volume d'un pot depuis ses
dimensions · convertisseur EC (mS/cm ↔ ppm 500 / 700) · dosage d'engrais (mL/L × volume) · date de
semis depuis la date de dernière gelée et la maturation · hauteur végétale utile. Chacun a sa page
d'explication (« PPFD », « Calculer le volume d'un pot », « Unités et conversions »…).

## 8. Ce qui change dans le contenu à cause de ce plan

- `content/pages/` à plat, `content/paths/`, `content/collections/`, `content/glossary/` (spec §4.3, réécrite le 2026-09-17).
- Traits ajoutés au schéma de variété : `droughtTolerance`, `lateSeason`, `diseaseResistance` ;
  ⚒ `waterloggingTolerance` (sol lourd, argileux, pot qui reste trempé), `lowFertilityTolerance`
  (sol pauvre, jamais d'engrais, petit volume) et `saltTolerance` (eau dure ou salée, seuil en dS/m) — chacun avec son `why` et sa preuve, sinon absent ;
  relation `lineage` entre fiches (structure v2, 2026-09-17).
- Champs de page : `level`, `crops`, `tags`, `aliases`, `related`, `prerequisites`, `access`.
- Champ de variété `chili.bellPepper` ✿ (booléen, *à ajouter*) : vrai pour les poivrons (Mini Chocolate Bell, poivrons carrés, Carmagnola…) ; sert à les exclure de la collection « piments doux à intérêt gustatif » sans se fier à `fruit.shape.tags ∋ bell`, qui attraperait Jamaican Bell (baccatum en couronne d'évêque).
- Champ de variété `chili.scovilleEvidence` ♨ ∈ {`measured` (HPLC, Guinness ou NMSU), `breederClaim`, `vendorEstimate`} ; les fiches dont `range.min ≥ 1 000 000` portent un bloc d'avertissement superhot (sécurité + « le piquant n'est pas tout »).
- Types de bloc supplémentaires probables : `glossaryTerm`, `stageStrip` (stades en images),
  `productDosage` (déjà prévu), `testProtocol` (bocal, boudin, trou d'eau).

## Annexe A — Backlog des fiches variétés

Corrigé d'après le plan du propriétaire ; l'espèce définitive est établie par le prompt de
recherche, pas ici. Les lignées (`lineage`) sont regroupées.

**Capsicum annuum** : Bangalore Whippet's Tail · Basket of Fire · Bulgarian Carrot · Canoncito New
Mexico · Cayenne · Cayennetta F1 · Cherry Bomb · Demon Red · Espelette (Gorria) · Guindilla
Amarilla · Hot Portugal · Hungarian Hot Wax · Inferno F1 · Jalapeño · Koral (Orange, Red) · Padrón ·
Pequin · Black Pearl · Pot-a-Peño F1 · Prairie Fire ⌂ · Fish Pepper · Mini Chocolate Bell (poivron, `bellPepper`) · QuickFire F1 ✎ · Serrano · Siberian Indoor Pepper ⌂ · Super
Chili F1 · Thai Hot · Thai Hot Compact · Omnicolor · Psychedelic Black Pearl · Westlandia ·
Citron (à vérifier) · San Felipe (à vérifier).
Fenêtre sans LED ⌂ (ajout 2026-09-19, shortlist documentaire de [window-production-notes.md](window-production-notes.md) § 6 — état de la documentation entre parenthèses, jamais une note) : Apache F1 ⌂ (B, quatre témoignages indépendants dont un hiver complet et une fenêtre nord) · Malawi Bird's Eye ⌂ (B, cinq saisons sur fenêtre chez Spicemad) · Purple Tiger / Trifetti ⌂ (B, un cultivateur) · Cayenne Gold ⌂ (B, un cultivateur) ; déjà listés : Siberian Indoor Pepper, Prairie Fire, Sweet Banana ✿. Candidats secondaires ⌂ (tous avec dossier, état D ou C sauf mention) : Ring of Fire (B) · Ata small (B) · Riot (B) · Super Chilli (B) · Jalapeño M (B) · Early Jalapeño (B, marginal) · Demon Red (C) · C. annuum var. minimum (B) · Jasmina White (B) · Tabasco (*frutescens*, B) · Pequin de Ischia · Hontaka · Thai Dragon · Cherry Bomb · NuMex Twilight · Rooster Spur · Stumpy · Basket of Fire · Heat n' Neat · Santa Fe · Black Hungarian · Bolivian Rainbow · Ecuador Purple · Chinese Pot Chilli · Kashmiri Mirch (contre-exemple).
Piments doux à intérêt gustatif ✿ (≤ 5 000 SHU, hors poivrons) : à frire — Shishito · Fushimi
Amanaga · Manganji · Friggitello · Pepperoncini (Golden Greek) · Gernika (Guernica) ; à rôtir et à
farcir — Jimmy Nardello · Corno di Toro (Rosso, Giallo) · Marconi (Red, Golden) · Piquillo de
Lodosa · Cubanelle · Sweet Banana ⌂ · Lipstick · Sweet Cherry · Piment doux des Landes · Piment
d'Anglet · Kapia ; à sécher et à moudre — Alma Paprika · Szegedi (paprika hongrois) · Peperone di
Senise · Ñora · Guindilla de Ibarra ; mexicains doux — Poblano (Ancho séché) · Chilaca (Pasilla
séché) · Mulato · Anaheim · Cascabel · Guajillo. Padrón et Espelette, déjà listés, en font partie.
Relevés dans les catalogues ✿✿ (2026-09-19 : CoqHot, Fatalii, Tummelsta, Sea Spring, Real Seeds ; chaque
variété douce a son dossier `sources/guide/varietes/<slug>/sources.md`) : à frire — Sivri Biber (Sea
Spring, « very mild ») · Corbaci (Turquie, 25-30 cm, 500-1 500 SHU) ; à rôtir et farcir — Aconcagua
(Argentine, 100 SHU) · Beaver Dam (Hongrie → Wisconsin 1912, 750 SHU, Arche du goût) · Sucette de
Provence (1 500-2 500) · Santa Fe Grande (Güero, 500-700 ; « medium » chez Sea Spring) · Nadapeño, TAM
Mild Jalapeño, Jalapeño Sweet (jalapeños sans piquant, 0-2 250) · Apple Crisp (Sea Spring, ≈ 400) ·
Hungarian Round (500, cerise à farcir) · Aji Monagre (Équateur, à vérifier : mild/medium) ·
Bolivian Rainbow Sweet Giant (F6, sélection Fatalii) · Tangerine Dream (ornemental doux, 50 SHU) ;
à sécher et moudre — Feher Ozon (paprika hongrois, 500) · Žitava Sweet Paprika (Slovaquie, Real
Seeds) · Rezha Macedonian (1 200-5 000) · Lombardo (250-750, pickles) · Chilhuacle Negro (Oaxaca,
mole negro, 1 850) · Costeño Amarillo (Oaxaca, 1 500) · Cascabella (3 500, cône jaune des pickles) ·
Piment de Bresse (poivre rouge de Romenay, 1 500-2 500, CoqHot ; dossier `de-bresse`).
Réputation gustative ✓ (ajout 2026-09-19, sources dans `sources/guide/varietes/<slug>/sources.md`) :
Aleppo (Halaby ; Arche du goût, épice turco-syrienne) · Urfa biber (Isot ; fumé-raisin par « sweating »)
· Diavolicchio calabrese (à cadrer : « peperoncino calabrese » couvre plusieurs variétés). Déjà listés et
sourcés pour le goût : Jimmy Nardello, Poblano, Piquillo de Lodosa (DOP), Peperone di Senise (IGP),
Corno di Toro, Padrón (DOP Herbón), Espelette (AOP), Fish Pepper (Arche du goût).

**Capsicum baccatum** : Aji Cristal · Aji Delight · Aji Fantasy (Stripey, Yellow, Red, Orange,
White) · Aji Finlandia · Aji Golden · Aji Lemon Horn · Aji Mango · Aji Minas Gerais · Aji Norteño ·
Aji Pineapple · Aji Rico F1 · Aji Russian Yellow · Blondie · Champion · Inca Red Drop · Jamy · Aji Panca ✿ (doux, séché, Pérou) ·
Starfish (Red, Yellow) · Sugar Rush (Amarillo, Cream, Stripey, Peach ✓) · Trepadeira Werner · Jamaican Bell ·
Malawi Peppadew · Criolla Sella · Madre Vieja (à vérifier) · Peron (à vérifier) · Apricot Apple (à vérifier).
Fenêtre sans LED ⌂, candidats secondaires (tous avec dossier) : Inca Red Drop (B, Tampere) · Aji Cristal · Champion · Cajamarca · Petit Marseillais et Jimmy Nardello (*annuum* doux, B, Terre-Neuve).
Relevés dans les catalogues ✿✿ (2026-09-19) : Dedo de Moça Sweet Ají (Real Seeds, sans piquant, fumé) ·
Achard (La Réunion, 1 500-2 500 ; *baccatum* chez Tummelsta, *chinense* chez CoqHot) · Peachadew
(Chris Fowler, 1 000-3 000) · Uba Tuba (Brésil, 300) · Pequante (cerise creuse à farcir, Fatalii) ·
Aji Ayuyo (Pérou, 1 000-2 000) · Aji Calabaza (800-2 000) · Mad Hatter F1 (PanAmerican, AAS 2017,
750 ; couronne d'évêque douce) · Peppapeach Stripey (Matt Layton, Refining Fire Chiles, 2021 ; 1 000-1 500,
pêche rayé de rouge — distinct du Peppapeach de Chris Fowler listé ci-dessous).
Réputation gustative ✓ (ajout 2026-09-19) : Ají Amarillo (pilier de la cuisine péruvienne, « Flavor of
the Year » McCormick 2025 ; 800 SHU frais sur l'accession INIA 2016) · Lemon Drop ⌂ (Ají Limón, *baccatum*
jaune ; ≠ Ají Limo ; fenêtre sans LED : B, le cas de Birmingham non relu) · Bishop's Crown (Christmas Bell ; ailes douces, cœur piquant) · Sugar Rush Peach
(Chris Fowler, Welsh Dragon Chilli).

**Capsicum chinense** : Aji Charapita ✎ · Aji Dulce Amarillo · Aji Habanero · Aji Jobito · Aji
Margariteño · Aji Mochero ⌂ (fenêtre sans LED : B répété, deux cultivateurs, candidat A) · Bahamian Goat · Bico Roxa · Biquinho (Red, Yellow) · Bhut Jolokia ·
Carolina Reaper ✎ · Chupetinho White · Cumari do Pará · Datil · Fatalii · Habanero Mellow · Naga
Morich · Scotch Bonnet · Trinidad Perfume · Rocotillo (à vérifier) · Habanada ✿ (déplacé d'*annuum* : habanero
sans piquant, sélection Cornell) · Aji Dulce ✿ (rouge, Venezuela) · Aji Cachucha ✿ (Cuba).
Relevés dans les catalogues ✿✿ (2026-09-19) : Piment végétarien (Antilles, 1 500-3 000, CoqHot) ·
Quintisho (Bolivie, 500-2 000) · Sweet Bonnet (Scotch Bonnet sans piquant, 0-500) · Habanero El Remo
(≈ 100) · Habanero Mild Orange (lignée Fatalii en cours) · Pink Habanero (Fatalii, ≈ 0) · Moruga Sweet
(mutation douce du Moruga Scorpion, Chris Fowler) · Fairytale Cachucha (500-2 500, tacheté de violet).
Réputation gustative ✓ (ajout 2026-09-19) : Habanero (Orange — DO « Chile Habanero de la Península de
Yucatán », 2010 ; Chocolate — terreux-fumé, alias Congo Black ; lignée de Habanero Mellow et Habanada) ·
Scotch Bonnet MoA (souche du ministère de l'Agriculture jamaïcain, manuel MoA/FAO sourcé) · Ají Limo
(*chinense* du ceviche, ≠ Lemon Drop ; Aji Mochero en est un écotype). Déjà listés et sourcés pour le
goût : Aji Charapita (les sources péruviennes primaires le classent *C. frutescens* — espèce à trancher),
Bahamian Goat, Cumari do Pará, Datil (Arche du goût), Fatalii, Trinidad Perfume, Biquinho (BRS Moema, Embrapa).
Fenêtre sans LED ⌂ (ajout 2026-09-19) : Mako Akokosrade ⌂ (B, un cultivateur, trois saisons sur fenêtre) · Peruvian White Habanero ⌂ (B, trois saisons, fruits sous-dimensionnés en 9 L) ; candidats secondaires ⌂ (tous avec dossier) : Habanero Orange (B) · Habanero Chocolate (B) · Fatalii (B) · Papa Joe's Scotch Bonnet (B répété) · Aribibi Gusano (B) · Dorset Naga (B) · Scotch Bonnet Brown · X-Strain · Golden Limón (sélection de mph) ; case study exclu de la shortlist : Super Chinense Yellow (clone de Hero depuis 2008).
Superhots ♨ (≥ 1 000 000 SHU, tous *chinense*) : Pepper X (fiche d'information seulement : variété
brevetée, graines non diffusées par PuckerButt — toute graine vendue sous ce nom est fausse) ·
Trinidad Moruga Scorpion ✎ · Trinidad Scorpion Butch T · 7 Pot (Yellow ✎, Primo, Douglah, Brain
Strain, Bubblegum) · Primotalii (7 Pot Primo × Fatalii, sélection Fatalii) · T-Rex (Yellow, Red,
Chocolate ; Douglah × Bhutlah, chiffres vendeurs seulement) · Chocolate Bhutlah · Naga Viper · Dorset
Naga · Infinity · Red Savina (record 1994–2007) · Armageddon F1 · Komodo Dragon · Dragon's Breath
(à vérifier : 2,48 M SHU annoncés en 2017, jamais certifiés) · Apocalypse Scorpion.

**Capsicum frutescens** : Jindungo · Limon Chile · Short Yellow Tabasco · Sili-a-top · Malagueta ✓
(ajout 2026-09-19 : piment du monde lusophone, base du piri-piri, Arche du goût).

**Capsicum pubescens** : Rocoto (Canario, de Seda, Mini Red, Montúfar, Orange CAP 867, Turbo Pube, Rocoto Peru ⌂ — fenêtre sans LED : B pour grossissement et maturation jusqu'en février dans un cellier à fenêtres sud à ≈ 18 °C, Tampere ; San Isidro ⌂ (B) — noue en intérieur selon hot-pain 25361, comme de Seda ⌂, CAP 1492 ⌂ et Vasco-Strain ⌂ ; Rocoto M2 ⌂ (B, rebord sud à Tampere) ; Aji Largo ⌂ (B, fenêtre de chambre chez Spicemad), Manzano — la forme mexicaine, sous laquelle les gelées sont documentées : « no es tolerante a heladas », Chapingo 2025).

**Espèces sauvages et rustiques** : Capsicum flexuosum (accessions à sourcer ; seule espèce rustique
documentée, grade A) · Capsicum eximium · Capsicum cardenasii · Capsicum chacoense · Capsicum praetermissum (= C. rabenii
selon Barboza 2022, baccatum sauvage de plaine, pas rustique) ·
Capsicum tovarii · Putapario (chacoense) · Chiltepin (annuum var. glabriusculum ; repart de la souche) ·
Rocopica (cardenasii × pubescens, Fatalii, à vérifier). Hors flexuosum, rocoto et chiltepin, « rustique » est
une étiquette du backlog, pas une preuve : voir [frost-tolerance-notes.md](frost-tolerance-notes.md) § 8.

**Meilleures ventes des semenciers-producteurs européens et britanniques ✪** (2026-09-19, tri
« popularité » chez onze producteurs, données dans [seed-bestsellers.json](seed-bestsellers.json),
synthèse dans [seed-bestsellers-notes.md](seed-bestsellers-notes.md)). Les lignées déjà listées
ci-dessus ne sont pas répétées ; ✪✪ = en tête de tri chez au moins deux semenciers (fiche
prioritaire ; dossier de sources créé dans `sources/guide/varietes/<slug>/` avec les fiches produit des semenciers concernés), ✪ = chez un seul ; l'espèce reste à confirmer par le prompt de recherche.

*Capsicum annuum* ✪✪ : Rawit (3 semenciers) · Kashmiri (3) · Ring of Fire (2) · NuMex Twilight (2) ·
Buena Mulata (2) · Bolivian Rainbow (2) · Peter Pepper (2) · Korean Gochu (Kimchi, Gochugaru) (2) ·
Spaghetti (2). ✪ : Bird's Eye (thaï) · Kung Pao · Chi-Chien · Aci Kil · Sivri Biber · Yesil Tatli ✿ ·
Goat's Weed · Goat Horn · Fairy Lights · Dusk · Dawn · Purple Flash · Chinese 5 Colour · Blue Christmas ·
Ohnivec · Black Hungarian · Zou Pi · Picante a Mazzetti · Caviar Calabrais · Takanotsume · Mini Meanie ·
Comstock Purple · Bellaforma · Vallero (à vérifier) · Sombrero (à vérifier) · Wild Purple Guatemala (à
vérifier). Doux ✿ : Petit Marseillais · Petit Cévenol · Lesya (Rouge, Jaune) · Zorza · Candy Cane
(Chocolate Cherry) · Boldog Hungarian Spice Paprika (paprika de Kalocsa).

*Capsicum baccatum* ✪✪ : Aji Amarillo (4 semenciers ; l'ají escabeche péruvien, à ne pas confondre
avec Sugar Rush Amarillo — listé ci-dessus ✓) · Bishop's Crown (Bishop's Hat, Campanilla) (2 ; listé
ci-dessus ✓) · Peppapeach (Chris Fowler ; Peachadew) (2). ✪ : Aji Orchid · Aji Ahuachapan · Icicle (Istapp, sélection Tummelsta) · Bolivian
Bumpy (Carmen) · Aji Lilly Teolinda (à vérifier) · Clavo Peach (à vérifier).

*Capsicum chinense* ✪✪ : Habanero (Orange, Red, Chocolate, White, Big Sun, Paper Lantern, Peruvian
Red, Lemon, Mustard, Cotton Candy) — 7 semenciers, la lignée classique manquait au backlog (Orange et
Chocolate listés ci-dessus ✓, sources dans `sources/guide/varietes/habanero-orange/` et `habanero-chocolate/`) · Madame
Jeanette (2) · Big Black Mama (Big Yellow, Big Red, Big Mustard) (2). ✪ : Zebrange (à vérifier) ·
Pimenta Lisa · Pimenta da Dog (à vérifier) · Pimenta Bela Purple (à vérifier) · Pimenta Puma · Pimenta de
Cheiro do Pará · Saco de Velho · Raj's Wiri Wiri · Hainan Yellow Lantern · Ecuadorian Brown · Burkina
Yellow · Grenada Seasoning · Hallows Eve · Black Panther · Bengal Naga Peach · KS Lemon Starrburst ·
Jay's Pink (Ghost Scorpion) ♨ · CC Jigsaw Brain ♨ · MA Warthog ♨ · Purple Death ♨ · Hot Chocolate ·
Lemonella · Trinity · Faddas White · Monkey Face Orange · Uchu Cream · Aji Bodysnatcher · Madre de
Rios · Gasoline · Starfire Purple · Dame Blanche · Erotica · Fried Chicken · Intergalactic · Zambia
(tous « à vérifier » pour l'espèce). Doux ✿ : NuMex Suave (Orange, Yellow ; habanero sans piquant NMSU).

*Capsicum frutescens* ✪✪ : Piri Piri (African Bird's Eye ; Moz Piri Piri, Bahian Sauce) (2).

**Toutes les lignées du commerce ont une fiche** (décision du 2026-09-20) : le backlog complet
n'est plus recopié ici mais porté par [variety-ids.json](variety-ids.json) (1962 identifiants,
un dossier de sources chacun, priorité 1 courante / 2 spécialité / 3 rare : 343 / 266 / 1309) ; ce qui
suit liste les courantes ajoutées par le relevé.

**Relevé des catalogues des producteurs ✪✪✪** (2026-09-20, quinze flux produits publics,
5403 produits, [seed-catalogues-notes.md](seed-catalogues-notes.md)). Lignées **vendues par au
moins trois producteurs** et absentes du projet — courantes par la règle du niveau, donc fiche
obligatoire ; espèce = celle annoncée par les vendeurs, à confirmer ; le chiffre = nombre de
producteurs. Les 1461 lignées inconnues chez un ou deux producteurs sont au backlog par
[seed-catalogues-lineages.json](seed-catalogues-lineages.json) (`known = none`).

*Capsicum annuum* (73) : Golden Nugget (8) · Royal Black · Royal Gold (8) · California Wonder (7) · Purple Pumpkin (7) · Purple UFO (7) · Explosive Ember (6) · Filius Blue (6) · Thai (Orange, Red, Yellow — formes de Thai Hot, à rattacher) (6) · Thunder Mountain Longhorn (6) · Facing Heaven (5) · Little Elf (5) · Mattapeno (5) · NuMex Joe E Parker (5) · Oda (5) · Vampire (5) · Ancho 101 (4) · Aurora (4) · Black Scorpion Tongue (4) · Caloro (4) · Candlelight (4) · Chinese 5 Color (4) · Chocolate Beauty (4) · de Arbol (4) · Etna (4) · Fresno (4) · Goats Weed (4) · Gusto (4) · NuMex Pinata (4) · NuMex Sandia (4) · NuMex Vaquero (4) · Quadrato d'Asti (4) · Thai Culinary (4) · Thunder Cacho (4) · Aji Cacho de Cabra (3) · Ancho Grande (3) · Big Jim (3) · Black Olive (3) · Cap 1546 (3) · Cedrino (3) · Chiluacle (3) · Cobanero Teardrop (3) · Count Dracula (3) · Cyklon (3) · de Onza (3) · Diamond (3) · Dream Catcher (3) · Elephant (3) · Etiuda (3) · Ferenc Tender (3) · Firecracker (3) · Fresno Supreme (3) · Georgia Flame (3) · Hamik (3) · Holiday Cheer (3) · Hot Palette (3) · KS White Thai (3) · Loco (3) · Lunchbox (3) · Masquerade (3) · Maya Sunrise (3) · Mirasol (3) · Nepal Snakebite (3) · NuMex Bailey (3) · Onza (3) · Palmichal (3) · Pasilla Bajio (3) · Peperoncino Calabrese Tondo (3) · Pimenta Puta La Madre (3) · Purple Prince (3) · Sangria (3) · Tapas (3) · Tequila (3) · Tricolor (3).

*Capsicum chinense* (88) : Death Spiral (8) · Pimenta da Neyde (8) · 7 Pot Chaguanas (7) · 7 Pot Douglah (6) · Bhut Orange Copenhagen (6) · Borg 9 (6) · Jay S Peach Ghost Scorpion (6) · 7 Pot Infinity (5) · 7 Pot Katie (5) · Big Yellow Mama (5) · Cheiro Roxa (5) · Coyote Zan (5) · Fidalgo Roxa (5) · Jamaican Hot (5) · Jamaican Mushroom (Red, Yellow) (5) · Orion (5) · Big Jamaican (4) · Big Mustard Mama (4) · Black Naga (4) · Bleeding Jigsaw (4) · Bonda MA Jacques (4) · Brown Egg (4) · California Reaper (4) · Carbonero (4) · CGN 21500 (4) · Devils Tongue (4) · Ganzo (4) · Gator Jigsaw (4) · Goronong (4) · Habalokia (4) · Hot Paper Lantern (4) · Krishna Jolokia (4) · Murupi (4) · Naga (4) · Olho de Peixe (4) · Scarlet Lantern Peru (4) · Scotch Brain (4) · Skunk (4) · Tiberius Mauler (4) · White Moruga (4) · Yaki Blue Fawn (4) · Yellow Bumpy (4) · 7 Pot Barrackpore (3) · 7 Pot Jonah (3) · 7 Pot Lava (3) · 7 Pot Lucy (3) · 7 Pot Rennie (3) · Antillais Caribbean (3) · Bbg Naga (3) · Big Red Mama (3) · Bih Jolokia (3) · Black Monster (3) · Black Stinger (3) · Bleeding Heart (3) · Brain Collapse (3) · Cabaca (3) · Chocolate Ghost Jami (3) · Congo Trinidad (3) · da Hulk (3) · Devil S Tongue (3) · Evergreen (3) · Goat Brains (3) · Hellboy (3) · Jay S Ghost Scorpion (3) · Jay S Pink Reaper Lemon (3) · Jay S Red Ghost Scorpion (3) · KS Peach Starrkist (3) · Machu Picchu (3) · Maldivian Heart (3) · Mustard Monster (3) · Naga Jolokia (3) · Nagabrain (3) · Naglah (3) · Neyde White Bullet (3) · Olho de Mutum (3) · Orange Ripple (3) · Pimenta Caixo (3) · Pimenta Moranga (3) · Primo Boc (3) · Primo Lucifer (3) · Puerto Rican (3) · Puma Bbg (3) · Rb003 (3) · Smooth (3) · Taj Mahal (3) · Thunderstorm (3) · Yellow Pointy (3) · Zing (3).

*Capsicum baccatum* (26) : Aji Benito (7) · Aji Challuaruro (6) · Aji Guyana (5) · Aji White Fantasy (5) · Brazilian Pumpkin (5) · El Oro de Ecuador (5) · Aji Angelo (4) · Aji Cito (4) · Aji Colorado (4) · Aji Crystal (4) · Aji Flor Morado (4) · Aji Melocoton (4) · Aji Peanut (4) · Curry (4) · Aji Cereza (3) · Aji Cochabamba (3) · Aji Confusion (3) · Aji Little Finger (3) · Aji Rosita (3) · Aji Verde (3) · Flor Morado (3) · Hot Lemon (3) · Inca Hot (3) · Pimenta Barra Do Ribeiro (3) · Spangles (3) · Tangerine Tiger (3).

*Capsicum frutescens* (4) : Zimbabwe (4) · Aji Gusanito (3) · Bird Eye Baby (3) · Vulcain (3).

*Capsicum pubescens* (3) : Rocoto Arequipa (3) · Rocoto La Paz (3) · Rocoto Oculto Clef (3).
Complément du 2026-09-20 — neuf semenciers de plus relevés par pages HTML et une archive
(Victoriana, Passion Piment, DiavoloPiccante, Rühlemann's, Gorol, Inferno, Pali2Razy, Pepperworld
partiel ; 6604 produits, 23 semenciers) : 31 lignées de plus chez ≥ 3 producteurs.

*Capsicum annuum* (14) : Thai (7) · Oda (5) · Etna (4) · Black Prince (3) · Cow Horn (3) · Dark Thai Italia (3) · Indian Pc 1 (3) · Loco (3) · Lucifer S Dream (3) · NuMex Centennial (3) · Onza (3) · Pimientos de Padron (3) · Uchu (3) · Yolo Wonder (3).

*Capsicum chinense* (15) : Naga (5) · Genghis Khan Brain (4) · 7 Pot Brainstrain (3) · Aji Chombo (3) · Bengle Naga (3) · Douglah Inception (3) · Golden Reaper (3) · Leviathan Gnarly Scorpion (3) · Naga Smooky Rainbow (3) · Orange Lantern (3) · Peach Ghost Jami (3) · Peach Miasma (3) · The Beast (3) · Wartryx (3) · Zing (3).

*Capsicum baccatum* (1) : Peito de Moca (3).

*Capsicum pubescens* (1) : Rocoto Marlene (3).


Retiré : « Habanero Mix » (mélange de graines, pas une variété).
