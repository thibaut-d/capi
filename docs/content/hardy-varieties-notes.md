# Les piments increvables : qui résiste à quoi, d'après les sources

Note de synthèse du 2026-09-19. Axe documentaire transversal `HARDY_VARIETIES` : il alimente la page
« Les piments increvables : qui résiste à quoi ? » (plan v1.8, marque ⚒), les collections par axe
(sol lourd, canicule, sol pauvre, « increvables ET bons », « pardonnent la négligence ») et les traits
`droughtTolerance`, `heatTolerance`, `waterloggingTolerance`, `lowFertilityTolerance`, `lightNeed`
des fiches variétés ([structure v2](variety-card-structure.md)). Fiches source, une par URL :
[`sources/guide/01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md`](../../sources/guide/01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md)
(57 URL, 42 lues). L'axe gel a sa propre note : [frost-tolerance-notes.md](frost-tolerance-notes.md).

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

## 4. Ce qui reste à faire

- Lire en bibliothèque les trois HortScience bloqués (Stommel 2005, Niu 2006, Gajanayake 2011) pour
  les chiffres par cultivar.
- Ouvrir dans un navigateur Oklahoma Proven, garden.org, Wildflower Center, thehotpepper (Cloudflare).
- Chercher des retours datés de cultivateurs sur Black Olive, Purple Flash, Calico, Basket of Fire,
  Apache dans un vrai stress (oubli de trois semaines, argile, mi-ombre) — aujourd'hui aucun.
- Décider si `lowFertilityTolerance` se remplit au phosphore seul (Pereira-Dias) ou attend une mesure
  azote.
