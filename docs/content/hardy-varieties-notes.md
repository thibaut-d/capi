# Les piments increvables : qui résiste à quoi, d'après les sources

Note de synthèse du 2026-09-19. Axe documentaire transversal `HARDY_VARIETIES` : il alimente la page
« Les piments increvables : qui résiste à quoi ? » (plan v1.8, marque ⚒), les collections par axe
(sol lourd, canicule, sol pauvre, « increvables ET bons », « pardonnent la négligence ») et les traits
`droughtTolerance`, `heatTolerance`, `waterloggingTolerance`, `lowFertilityTolerance`, `lightNeed`
des fiches variétés ([structure v2](variety-card-structure.md)). Fiches source, une par URL :
[`sources/guide/01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md`](../../sources/guide/01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md)
(91 URL, 68 lues, en deux passages). L'axe gel a sa propre note : [frost-tolerance-notes.md](frost-tolerance-notes.md).

## 0. Statut : la réputation « increvable » est un mélange de trois choses

Quand un vendeur, un jardin botanique ou un forum dit qu'une variété « résiste à tout », il parle
en réalité de l'une de ces trois choses, rarement des trois :

1. **le feuillage tient** (la plante reste belle en massif sous canicule et humidité — ce que les
   essais AAS et les programmes Texas Superstar ou Oklahoma Proven jugent) ;
2. **la plante survit** à un épisode (oubli d'arrosage, gel, pot trop petit) ;
3. **la plante produit** malgré le stress (nouaison sous chaleur, rendement sous déficit d'eau).

Les sources se contredisent quand on confond les trois. Black Pearl en est l'illustration parfaite :
l'obtenteur revendique 1 (« withstand high heat and humidity », USNA 2006), une mesure en serre soutient
2 pour un déficit d'eau modéré (Niu 2006), et le seul criblage reproductif la classe **sensible à la
chaleur** pour 3 (Gajanayake 2011). La page doit donc afficher **un axe = un grade**, et préciser à
chaque fois lequel des trois sens est démontré.

## 1. Grille par axe : ce qui est documenté

| Axe | Trait | Variétés soutenues (grade) | Variétés contre-indiquées | Ce qu'on n'a pas |
| --- | --- | --- | --- | --- |
| Manque d'arrosage | `droughtTolerance` | Black Pearl (B : biomasse maintenue sous déficit modéré, Niu 2006) · ornementaux en général « once established » (C : LSU) · NuMex Easter (D : AAS) · Mitmita, petit fruit éthiopien (B : Wassie 2023) · JO109, poivron grec de terroir (A : Ntanasi 2025, non disponible) | chiltepin en pot : stress sévère en 7 j (B : Mendoza-Alatorre 2024) | aucune mesure de rendement sous sécheresse sur une variété amateur ; Basket of Fire et Apache : rien de documenté |
| Sol argileux, trempé | `waterloggingTolerance` | **personne** dans le commerce. Génotypes tolérants prouvés en Chine (A : Gong 2022, Guo 2022 — racines adventives + aérenchyme), Bangladesh (B : Molla 2022), Turquie (B : Uğur 2026) ; *C. frutescens* survit à 3 j, pas à 10 (B : Saptiningsih 2023) | tous les ornementaux : « don't tolerate waterlogged soil » (C : MSU), sol drainé exigé (C : USNA, MOBOT) | l'axe se rédige « corriger le sol », pas « choisir une variété » |
| Nuits fraîches | `coldTolerance` | Red Missile, Salsa Yellow (B : Gajanayake 2011) · lignées de Rajametov 2021 (déjà cité, collection « nuits fraîches ») · rocoto (froid non gélif, notes gel) | — | criblage sur variétés amateur |
| Canicule (nouaison) | `heatTolerance` | Serrano (A : Reddy & Kakani 2007) · Takanotsume (A : Yamazaki 2025) · Chilly Chili, Medusa, Thai Hot, Explosive Ember, Treasures Red (A : Gajanayake 2011) · Calico, Purple Flash, Sangria intermédiaires | **Black Pearl, Red Missile, Salsa Yellow sensibles** (A) · *C. pubescens* sensible (A) · poivrons plus sensibles que les piments (C : Carey & Deuter) | — |
| Canicule (feuillage, affichage) | `heatTolerance` | Black Pearl, Black Olive, NuMex, Purple Flash… (C : USNA, MOBOT, LSU, Texas, AAS) | — | ce n'est pas une preuve de production |
| Peu de lumière, mi-ombre | `lightNeed` bas | chiltepin (A : 92 % de survie à l'ombre contre 5 % au soleil en désert, Jiménez-Leyva 2022 ; B : Judd, Arizona) · Black Pearl « can take some shade » (C) · liste fenêtre sans LED (B : window-production-notes) | Black Pearl : le feuillage noir demande beaucoup de lumière (C : Pan American) | — |
| Sol pauvre, sans engrais | `lowFertilityTolerance` | Doux Long des Landes, Chile Japonés, Ñora, Pasilla Bajío, un baccatum bolivien (B : Pereira-Dias 2020, phosphore, biomasse en substrat) · Black Pearl « minimal fertilizer » (D : AAS) | Piquillo, Serrano Criollo de Morelos, NuMex Conquistador, NuMex Sandia : gros préleveurs (B) | azote : aucune variété amateur documentée |
| Vent, pluie | `diseaseResistance` | NuMex Easter « rain, wind » (D : AAS) | — | rien de mesuré ; renvoyer aux pages Vent et Protéger de la pluie |
| Gel léger | `frostTolerance` | flexuosum (A), rocoto (B, une nuit), chiltepin repart de la souche (B) | tout le reste | voir notes gel |
| Taille, petit pot | `pruningTolerance`, `smallContainer` | Black Pearl (B : petit pot, sans taille) · Apache (C : 1-5 L, Sea Spring) · Basket of Fire (C : suspension, RHS) | — | voir compact-pruning-notes |

## 2. La question du goût

Quatre cultivateurs indépendants (Hot-Pain 2014 ×3, chili-pepper.de) jugent Black Pearl quelconque
(« schmeckt nicht gut », « wie bei einer Zierchili », « bescheiden », « nichts besonderes ») ; Pepper
Geek dit « poivron rouge avec un coup de piquant » et « peu pratique en cuisine » ; l'obtenteur dit
seulement « hot to taste » ; le seul « damn good » est un vendeur. Purple Flash est « not recommended
for eating » (LSU) ; Calico, Explosive Ember/Ignite/Blast, Mad Hatter, Candy Cane Red, NuMex Easter
sont présentés comme comestibles par les mêmes services (LSU, AAS). Les alternatives « bonnes ET
solides » proposées par les cultivateurs : Peruvian Purple (Hot-Pain), Serrano (chaleur, A),
Takanotsume (chaleur, A), Doux Long des Landes (sol pauvre, B). La collection « Increvables ET bons »
reste vide tant que `scores.taste` n'est pas renseigné par la fiche.

## 3. Règles de rédaction pour la page et les fiches

- **Un axe, un grade, un sens** : dire si la preuve porte sur le feuillage, la survie ou la
  production. « Black Pearl : feuillage sous canicule C · nouaison sous canicule : sensible A ·
  sécheresse B ».
- **Une jauge sans source ne se transcrit pas** : les « sécheresse 5/5 » des fiches brouillon, le
  « chaleur extrême, faible humidité » de Basket of Fire, le « soak and dry » du chacoense sont des
  claims de vendeur (D) tant qu'aucune observation ne les soutient.
- **« Une fois établi »** : la sécheresse tolérée par les services du Sud (LSU) suppose des plants
  installés ; le même chiltepin flétrit en une semaine en pot. La page distingue plant installé en
  pleine terre et plant en pot.
- **Le sol trempé n'a pas de variété** : l'axe renvoie au drainage, aux bacs surélevés et à la page
  « Sol argileux ».
- **Le piment d'ombre existe** : chiltepin sous nourrice ; la page ne le classe pas en « canicule ».
- **Coût de la résistance** : les tolérants documentés sont des petits fruits piquants (Mitmita,
  Serrano, ornementaux) ou des variétés de terroir ; on prévient que ça produit moins et souvent moins
  bon.
- Les variétés de sélection non disponibles (JO109, ZHC2, SRC-517, BD-10906…) se citent pour dire
  « la tolérance est variétale et se mesure », jamais comme recommandation d'achat.

## 5. Second passage : landraces anciennes et hybrides spécialisés

Le premier passage cherchait les ornementales « increvables ». Le second (34 URL, 26 lues, section 11
des sources) cherche ce que les **variétés de terroir** sélectionnées dans un climat dur et les
**hybrides ou porte-greffes** créés pour un stress précis apportent de plus. Trois leçons :

1. **Une landrace tient le stress de son terroir, et un seul.** GanZi, pérenne du Sichuan, reste
   intacte à 4 °C quand l'annuelle flétrit en 24 h (Zhang 2022, A) ; les Bhut Jolokia de l'Assam
   contiennent de la résistance à l'anthracnose (Dwivedi 2022, B) ; Byadagi Kaddi pousse en sol noir
   pluvial (GI, C) ; Espelette/Gorria est conduite **sans irrigation** au-delà d'un mois après
   plantation, en pleine terre, sous abri interdit (INAO, C). Aucune n'est « increvable » ailleurs.
2. **Une landrace d'une région sèche n'est pas résistante à la sécheresse : elle est irriguée.** Le
   piment d'Alep a été détruit par la sécheresse 2007-2010 (Nabhan 2010) ; Urfa est récolté sous
   40-50 °C mais rien ne documente sa nouaison sous canicule. Ne pas déduire une tolérance d'une
   origine.
3. **Les hybrides « résistants » le sont à une maladie codée sur le sachet.** HR/IR + pathogène +
   race (Tm 0-3, TSWV 0, PVY 0-1.2, Xcv 1-10, Pc, Ma/Mi/Mj) — et ces résistances ont des limites :
   *Tsw* est contourné par des souches en Italie et en Espagne et cède au-delà de ~30 °C ; le gène *N*
   des nématodes faiblit dans un sol à 28-32 °C (UC IPM), même si le désert californien ne l'a pas
   cassé (Aguiar 2014). Un hybride « résistant » n'est pas un hybride qui pardonne la négligence.

Ce que le passage ajoute variété par variété (grade) :

| Stress | Variétés du commerce | Lignées et porte-greffes (pro ou collection) |
| --- | --- | --- |
| **Sel, eau dure** — axe proposé `saltTolerance` | Early Jalapeño, Santa Fe Grande, NuMex Sweet (A, Niu 2010) ; seuil ≤ 3 dS m⁻¹ (A, Baath 2016) ; **Habanero** 28 % de survie à 4,1 dS m⁻¹ | NMCA 10652, 3441 |
| Peu d'arrosage, pleine terre humide | Espelette / Gorria (C, cahier des charges) | — |
| Sécheresse mesurée | Dalle Khursani modéré (B) | Arka Lohit, LCA-334 (B, Inde) |
| Nuits fraîches | rien de nouveau chez les paprikas hongrois (Darina, Édesalma, Rekord : pas de différence, Rácz 2023) | GanZi (A) ; porte-greffes d'altitude *C. pubescens* CP 3 et *C. baccatum* CB 9 (A, Agnello 2024) |
| Saison courte | Ace (B, CSU 2019-2023), Early Jalapeño (D) | — |
| Canicule | Serrano (A), Takanotsume (A) ; **Cheongyang sensible** (A, Rajametov 2021) | NW Bigarim (A) ; porte-greffes A57, TERMABER®, NIBER® (A, Gisbert-Mullor 2023-2026) |
| Sol infesté (*Phytophthora*) | — | CM-334 (Serrano Criollo de Morelos) en porte-greffe : 0 % contre 70 % (A) ; PR 920-922 (A) ; commerciaux Terrano, Robusto, Snooker, Capsifort (D, extraits) |
| Flétrissement bactérien | — | Konesian Hot (A), PR 920-922 (A), lignées AVRDC MC4, MC5, PBC631 |
| Nématodes | Carolina Wonder, Charleston Belle, Carolina Cayenne (A, gène *N*) | — |
| Virus | hybrides codés Tm / TSWV 0 / PVY (C) | *Tsw* de *C. chinense* PI 152225 |
| Anthracnose (pluie) | — | landraces de Bhut Jolokia (B) ; *C. baccatum* PBC80/81 (D) |

Conséquences pour le guide :

- **Ajouter l'axe « sel et eau dure »** (`saltTolerance`) : c'est le seul stress du second passage
  avec des variétés du commerce et un seuil chiffré (3 dS m⁻¹) — utile pour l'eau de puits, les bords
  de mer et les arrosages à l'eau très calcaire. À décider par le propriétaire avant de toucher au
  schéma.
- **Le sol trempé a une réponse partielle** : greffer sur CM-334 protège du *Phytophthora* (le tueur
  des sols mouillés) sans rien changer à l'asphyxie. La page « Sol argileux » peut renvoyer à la
  greffe pour le jardinier qui perd ses plants chaque année au même endroit.
- **Le rocoto devient un porte-greffe** : sa tolérance aux nuits fraîches se transmet à un poivron
  greffé (Agnello 2024). Idée de page pour le domaine Reproduction (« Greffer un piment : pourquoi,
  sur quoi »), à proposer.
- **Une page « Lire les codes de résistance d'un sachet »** (HR, IR, T ; Tm, TSWV, Xcv…) manque au
  domaine Graines ; le tableau UF/IFAS et le PDF Enza Zaden en sont la base.
- Early Jalapeño est le seul cultivar présent sur trois axes (sel A, saison courte D, facilité) ;
  Serrano sur deux avec preuve A (canicule, *Phytophthora* via CM-334). Ce sont les meilleurs
  candidats « increvables ET bons » du catalogue actuel.

## 6. Ce qui reste à faire

- Lire en bibliothèque les trois HortScience bloqués (Stommel 2005, Niu 2006, Gajanayake 2011) pour
  les chiffres par cultivar.
- Ouvrir dans un navigateur Oklahoma Proven, garden.org, Wildflower Center, thehotpepper (Cloudflare).
- Chercher des retours datés de cultivateurs sur Black Olive, Purple Flash, Calico, Basket of Fire,
  Apache dans un vrai stress (oubli de trois semaines, argile, mi-ombre) — aujourd'hui aucun.
- Décider si `lowFertilityTolerance` se remplit au phosphore seul (Pereira-Dias) ou attend une mesure
  azote ; décider l'ajout de `saltTolerance`.
- Lire les trois sources bloquées du second passage : Kumar-Lin-Ebert (AVRDC), HortScience 1998 (Carolina
  Wonder), l'essai thaï d'anthracnose ; retrouver les résistances des porte-greffes européens (Terrano,
  Robusto, Capsifort) chez leurs obtenteurs.
