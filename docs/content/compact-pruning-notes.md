# Tenir un piment à 30 cm par la taille et le garder productif : ce qu'on sait, ce qu'on ne sait pas

Note de synthèse du 2026-09-19. Axe documentaire **transversal** : il alimente le catalogue des
variétés (trait `pruningTolerance`, bloc `evidence.compactPruning`, [structure v2 § 4.5](variety-card-structure.md)),
le moteur de recommandation (mode `LOW_CANOPY_PRUNED_PRODUCTION`, dérivation « hauteur atteignable
avec taille »), la collection « Piments pour étagère basse », les fiches de setups et cinq pages
du domaine 17 (« Taille pour limiter la hauteur », « Pincement », « Topping », « Taille de
formation », « Conduire un piment sous étagère »). Les observations structurées sont dans
[compact-pruning-evidence.json](compact-pruning-evidence.json) ; les fiches source, une par URL,
dans [`sources/guide/17-taille-et-conduite/taille-pour-limiter-la-hauteur/sources.md`](../../sources/guide/17-taille-et-conduite/taille-pour-limiter-la-hauteur/sources.md).

Frère de l'axe [fenêtre sans LED](window-production-notes.md) : mêmes grades, même discipline
(observation originale + niveau de preuve + réserve), même statut exploratoire.

## 0. Statut : la question exacte n'a presque pas été étudiée

La littérature sur le pincement et la taille du piment est abondante **mais elle porte sur autre
chose** : des plants de plein champ pincés une ou deux fois pour multiplier les branches, des
poivrons de serre palissés à 2-3 m et taillés à deux tiges, des ornementaux nains évalués en pot de
10 cm. **Aucune étude relue ne tient un piment à une hauteur cible de 30 cm par pincements répétés
et ne mesure ce qu'il produit.** Les seules observations directes de ce scénario viennent de
forums (bonchi, « Chillipflanzen klein halten ») et de journaux de culture.

Règles de rédaction qui en découlent :

- On distingue toujours les **trois leviers** de la hauteur — génétique, volume de pot, taille — et
  on dit lequel a produit le chiffre cité (§ 2). « Apache, 27 cm » (4 L, Munich) et « Apache,
  65 cm » (7,5 L, RHS) sont la même variété.
- On n'écrit jamais « la taille augmente le rendement » ni « la taille réduit le rendement » sans
  préciser espèce, taille des fruits, saison disponible et lumière (§ 5, § 8) : le corpus contient
  + 69 % et − 40 % sur *C. annuum*.
- « Compact » dans un catalogue signifie « pas besoin de tuteur », c'est-à-dire souvent 45-65 cm
  (§ 6.B). Sous une étagère de 45 cm, seule une poignée de cultivars tient **sans** taille.
- La liste de variétés du § 6 est une **shortlist documentaire**, pas un classement. Les réserves
  se recopient avec chaque dossier.

Sur les 37 URL, **27 ont été relues** (3 PDF téléchargés) ; 10 sont consignées sur extrait de
recherche avec le statut *non relue* — dont deux qui portent des chiffres importants (jalapeños
étêtés, Scotch Bonnet) et qu'il faudra rouvrir.

## 1. Le scénario : `LOW_CANOPY_PRUNED_PRODUCTION`

Nom français : **« Tenir bas et produire »** (étagère, placard, mini-serre d'intérieur : une
hauteur de canopée imposée, 30 cm dans le cas de référence, lumière artificielle ou fenêtre).

Question étudiée : *une variété donnée peut-elle être tenue à ≈ 30 cm de haut par pincements et
coupes répétés, et continuer à fleurir, nouer et mûrir des fruits en quantité utile ?*

Ce que ce n'est **pas** — chaque ligne a sa page et ne compte pas comme preuve ici :

| Ce que ce n'est pas | Pourquoi c'est autre chose | Page du guide |
| --- | --- | --- |
| Bonchi | taille et réduction racinaire bien plus sévères, but esthétique, récolte accessoire | Former un bonchi |
| Variété naturellement naine, non taillée | la hauteur vient de la génétique, pas du geste | fiche variété, collection « étagère basse » |
| Plante limitée par un très petit pot | Tabasco à 25 cm dans 7 cm de pot : le pot commande | Pot trop petit |
| Taille d'hivernage | la plante ne produit pas pendant la période rabattue | Taille d'hivernage |
| Taille à deux tiges de serre (système « V ») | on **retire des tiges**, on ne limite pas la hauteur (2-3 m) | Palissage |
| Étêtage unique de plein champ | un seul geste, hauteur libre ensuite | Topping |

Dans le modèle de setup ([spec § 6](../superpowers/specs/2026-09-17-growing-setup-model-design.md)),
la contrainte est `environment.usableHeightCm` (ou `constraints[maxHeight]`) ; `usablePlantHeightCm`
retire pot, lampe et distance lampe-plante, et `checkHeight` compare le résultat à
`plant.heightCm.min × pruningTolerance` avec `management.pruningAccepted`. Ce mode ajoute une
**preuve directe** quand elle existe (§ 9). Le setup de référence est le cas 1 de la spec (étagère
LED basse, hauteur utile 30-46 cm, 4 pots de 7 L).

## 2. Trois leviers pour la hauteur, plus un piège

| Levier | Effet mesuré dans le corpus | Source | Grade |
| --- | --- | --- | --- |
| **Génétique** | QuickFire 15 cm (AAS) ; Prairie Fire ≤ 20-30 cm (RHS) ; NuMex Twilight 24-30 cm (NMSU) ; Pot-a-peño 30-38 cm ; Apache 65 cm en 7,5 L ; Cayennetta 60 cm | AAS, RHS, HortScience 1994 | C |
| **Volume de pot** | NuMex Centennial **27 cm en 0,35 L → 34 cm en 1,25 L**, largeur 23 → 35 cm, sans taille ; Apache 27 cm en 4 L (forum) contre 65 cm en 7,5 L (RHS) ; « le pot joue surtout sur le rendement » (Jerry, Hot-Pain) vs « le pot commande tout » (Franken-Chili) | Bosland 1994 ; chili-pepper 1639 ; hot-pain 18597 | C / B |
| **Taille** | pincement : hauteur « significativement réduite » (Népal ×2), **− 25 à − 50 %** sur un ornemental ; rapport hauteur/diamètre 2,3 → ≈ 1 | Acharya 2022 ; Aryal 2023 ; HortTechnology 2015 | E |
| **Piège : la lumière** | trop peu de lumière → tiges qui filent (étiolement), donc plus de hauteur à couper pour moins de fleurs ; Pepper Geek a cessé d'étêter *parce que* ses plants avaient assez de lumière au départ ; sous LED, 250 → 500 µmol = + 33 à 57 % de rendement chez des nains | Pepper Geek ; Wittmann 2025 | C / E |

Conséquence pratique : **on commence par la génétique et le pot, on finit par les ciseaux.** Une
variété de 1 m en 15 L demande 70 cm de coupe ; la même en 4-5 L en demande 20 (Charapita : 50 cm
en 5 L, forum). Le petit pot réduit aussi les fruits (« Kleiner Topf, kleine Beeren ») et exige un
engrais à mi-dose plus fréquent (Pepper Geek bonchi).

## 3. Base botanique : le piment avance par fourches

Chez le piment, « the basic sympodial unit … comprises two leaves and a single terminal flower »
(Elitzur et al. 2009, *J. Exp. Bot.*). La tige principale s'arrête sur une première fleur ; la
croissance repart des bourgeons latéraux juste dessous, qui forment une fourche (Y), chacune de ses
branches refait deux feuilles, une fleur, une fourche. Autrement dit :

- **chaque fourche est un étage de fleurs** ; la production d'un plant tenu bas dépend du nombre de
  fourches qu'il porte, pas de sa hauteur ;
- pincer une pointe supprime une fleur terminale **et** déclenche la fourche suivante plus bas
  (levée de la dominance apicale : l'auxine de l'apex freinait les bourgeons — Cao et al. 2023, cité
  par le podcast) ; un plant bien pincé a plus de fourches par centimètre ;
- la longueur d'une unité (deux feuilles + fleur) dépend de l'espèce et de la variété : les *baccatum*
  du type Lemon Drop « font de très longues pousses avant d'ajouter des nœuds » (DerLiebeJ), les
  piquins ornementaux NuMex ont une **ramification polychotome basale** qui les rend compacts sans
  intervention ; *C. chinense* porte **plusieurs fleurs par nœud** (Frontiers 2022, non relue),
  *C. annuum* une seule.

C'est ce qui rend une variété « facile à tenir à 30 cm » : des unités courtes, une ramification
spontanée, des fleurs groupées. Et c'est ce qui rend un *baccatum* à longs entre-nœuds difficile,
quelle que soit la dextérité aux ciseaux.

## 4. Hiérarchie des preuves

| Grade | Nature | Exemple |
| --- | --- | --- |
| **A** | plante tenue ≤ 35 cm par la taille, floraison, nouaison et fruits mûrs documentés, plusieurs saisons ou cultivateurs | *aucun dossier n'atteint A aujourd'hui* |
| **B** | observation directe limitée : un cultivateur, une plante ou une saison, chaîne incomplète | Bonsai-Chili hivernée qui fructifie trois fois par an ; Golden Limon qui redébourre 8 jours après une taille radicale ; VTJ étêtés 160-259 fruits contre 73-146 |
| **C** | hauteur d'essai institutionnelle, prix, fiche d'obtenteur, règle de praticien reconnu | QuickFire 15 cm (AAS) ; Apache 65 cm (RHS) ; « petits fruits oui, poivrons non » |
| **D** | plausibilité : petits fruits, port buissonnant, hivernable, sans preuve à 30 cm | Charapita « compact and bushy » (Pepper Geek) |
| **E** | preuve indirecte expérimentale : essais de pincement ou de taille en champ ou en serre, jamais à hauteur imposée | Acharya 2022 ; Jovicich 2004 ; Scotch Bonnet 2018 |

**E ne dépasse jamais A ou B.** Un + 69 % de rendement en plein champ népalais n'est pas une
preuve qu'un Charapita pincé toutes les deux semaines sous 45 cm produira. Dans le JSON, chaque
observation porte son grade ; la fiche variété reçoit le meilleur grade disponible, étiqueté
« état de la documentation ».

## 5. Ce que disent les études (grade E, mais convergentes)

**Le pincement multiplie les branches et, en saison longue, le rendement.** Acharya 2022 (NS-1701,
Népal) : témoin 4,3 branches primaires et 10,6 t/ha ; un pincement 5-5,7 branches et 12-13 t/ha ;
**deux pincements (25 + 40 jours) 10,3 branches, 12,3 secondaires, 17,8 t/ha**. Aryal 2023, même
cultivar : le meilleur moment est 30 jours après plantation ; **20 jours, c'est trop tôt**. Duhok
2019 : la bonne conduite change d'un cultivar *annuum* à l'autre.

**Chaque pincement coûte du temps.** Acharya : floraison à 50 % retardée de **10 jours** pour deux
pincements ; Pepper Geek : « 1-2 week setback » ; podcast : **2 à 4 semaines de retard de récolte**
; ASEJ 2025 : pincer à 20 jours « reduced fruit set ». Sous LED 16-18 h, à 22-26 °C, la repousse est
plus rapide qu'en champ — mais on n'a **aucune mesure** de ce délai sous étagère.

**La plante compense la perte de nœuds.** Jovicich 2004 (poivron, serre) : les plants taillés à deux
tiges ont **50 % de nœuds florifères en moins mais un taux de nouaison plus élevé** ; rendement
commercialisable total identique, extra-gros + 38 % chez les non taillés. Humadi 1980 (pimiento,
cité par le podcast) : première récolte plus forte après étêtage, total de saison inchangé.

**Le pincement rend large plutôt que haut.** HortTechnology 2015 : − 25 à − 50 % de hauteur,
diamètre presque conservé, rapport H/D de 2,3 à ≈ 1. C'est exactement la forme cherchée sous une
lampe : une canopée plate qui remplit la zone éclairée.

**Pas la même réponse selon l'espèce et la taille des fruits.** Scotch Bonnet (*chinense*, 2018,
non relue) : les non taillés dépassent les taillés à deux tiges ; homesteadandchill et le podcast :
étêter les petits fruits, pas les gros poivrons. Les études positives sont toutes sur des *annuum* à
petits fruits.

## 6. Ce que disent les sources, par variété

### 6.A Les quatre de l'étagère du salon (setup de référence, [setups-from-the-field.md](setups-from-the-field.md))

**QuickFire F1** — *C. annuum*, Tozer, AAS 2022

- Preuve : **15 cm** en essais AAS, « compact, bushy, sturdy », « tremendous yield », sans tuteur ;
  50 j du repiquage ; production ≥ 3 mois (Tozer). Grade **C**.
- Ce que ça implique : **la seule des quatre qui n'a pas besoin des ciseaux** ; on retire au plus une
  branche gênante. Cohérent avec la fiche brouillon (« hauteur visée 15-20 cm, pas de topping »).
- Réserve : hauteur AAS = extérieur, pleine lumière ; sous LED faible, un plant file et peut
  dépasser.

**Aji Charapita** — *C. chinense*

- Preuve : « compact and bushy … hundreds of peppers » (Pepper Geek, D) ; **50 cm en seau de 5 L**,
  très productif, lent à nouer puis « schlag auf schlag » (mefa, Hot-Pain, B) ; 1-1,2 m en 12 L
  dehors. Aucune source ne l'a taillé à hauteur.
- Ce que ça implique : ≈ 20 cm à retirer en 4-5 L ; petits fruits + *chinense* = le profil que les
  bonchistes disent « fantastique » pour la taille sévère (Talismann) ; **plusieurs fleurs par nœud**
  compensent la hauteur perdue. Repousse *chinense* plus lente (Golden Limon : 8 jours pour
  redébourrer). La fiche brouillon (« taille douce, 3 branches, hauteur visée 20-26 cm ») est
  plausible, pas prouvée.
- État : **D** (+ B pour la hauteur en 5 L). Réserve : lent au démarrage, gélif, à pincer *tôt*.

**Aji Fantasy Stripey** — *C. baccatum*, Fatalii

- Preuve : Aji Fantasy « compact plant that stays under 1 m » (semenciers, C faible) ; la variante
  Sparkly White « quite compact for a *C. baccatum* ». Espèce : Lemon Drop « fait de très longues
  pousses avant de nouveaux nœuds », donc « difficile à ramifier finement » (DerLiebeJ, B).
- Ce que ça implique : c'est **la plus difficile des quatre** à tenir à 30 cm — non par intolérance
  à la coupe, mais parce que chaque unité est longue : entre deux pincements elle a déjà gagné les
  centimètres qu'on voulait garder. Il faut pincer **plus tôt** (dès 22-24 cm) et **plus souvent**,
  et plier (LST) plutôt que couper quand une branche part. La fiche brouillon (« le plus à
  surveiller, difficulté 4/5 ») dit la même chose.
- État : **D** (espèce : B). Réserve : aucune observation de Fantasy taillé bas ; hauteur naturelle
  incertaine (les semenciers disent < 1 m ou 1,5 m).

**Carolina Reaper** — *C. chinense*, superhot

- Preuve : aucune observation de Reaper tenu bas. Espèce : les bonchistes travaillent des *chinense*
  (Habanero, Fatalii White, Golden Limon) et les jugent bons pour la taille sévère ; **mais** Scotch
  Bonnet taillé à deux tiges produit moins que non taillé (E, non relue) ; cycle long
  (100-120 j après repiquage), plante naturellement 90-120 cm.
- Ce que ça implique : tolère la coupe, repousse lentement, **chaque pincement repousse une récolte
  déjà tardive** ; sous étagère, une récolte réduite est le scénario probable. La fiche brouillon
  (« patient et prudent, taille douce, 4-6 branches ») est la bonne posture.
- État : **D**. Réserve : c'est la variété où le rapport effort/récolte est le plus incertain.

### 6.B Compacts sans taille (grade C : hauteurs d'essais et de prix)

| Variété | Espèce | Hauteur déclarée | Source | Remarque |
| --- | --- | --- | --- | --- |
| **QuickFire F1** | annuum | **15 cm** | AAS 2022 | tient sous 30 cm sans geste |
| **Prairie Fire** | annuum | **≤ 20-30 cm**, « dwarf, bushy » | RHS AGM | idem ; très nombreux petits fruits |
| **NuMex Twilight / Centennial** | annuum (piquin) | **24-30 cm** en 0,35 L, 30-34 cm en 1,25 L | Bosland 1994 | piquant non évalué ; ramification basale polychotome |
| **Pot-a-peño F1** | annuum (jalapeño) | 30-38 cm | AAS 2021 | un pincement suffit probablement |
| **Apache F1** | annuum | 27 cm en 4 L (forum) / **65 cm en 7,5 L** (RHS) | chili-pepper 1639 ; RHS 2023 | l'exemple du levier « pot » |
| **Hot Thai** | annuum | 60 × 65 cm, « very compact » | RHS 2023 | compact ≠ bas |
| **Cayennetta F1** | annuum | 60 cm | AAS 2012 | sans tuteur, pas sous étagère |
| Basket of Fire, Demon Red, Medusa (Naschzipfel), Bonsai-Chili, Pequin from Ischia, Peruvian Purple, Black Prince | annuum | non chiffrée | Chilli Workshop ; Hot-Pain 18597 et 34617 | C faible / B ; à chiffrer |
| 'Sweet Heat', 'Snackor' | annuum | ≈ 40 cm | Wittmann 2025 | utilisés en culture en étages, LED 250-500 µmol |

### 6.C Ce qu'on peut dire par espèce (B et E, à confirmer variété par variété)

- ***C. annuum* à petits fruits** (thaï, piquin, cayenne court, jalapeño compact) : **candidats de
  premier rang**. Toutes les études positives de pincement sont sur *annuum* ; règle « petits fruits
  oui » des praticiens ; Black Prince bonchi fructifie ; Tabasco (*frutescens*) à 25 cm avec 17
  fruits en pot de 7 cm.
- ***C. annuum* à gros fruits** (poivron, poblano) : **non** — les praticiens le déconseillent, la
  serre montre que couper des tiges réduit les extra-gros ; et un fruit de 150 g sur un plant de
  30 cm n'a pas de sens physique.
- ***C. chinense* à petits fruits** (Charapita, Limón/Mochero, habaneros, Fatalii) : **bonne tolérance
  à la coupe, repousse lente**, plusieurs fleurs par nœud ; risque de récolte réduite si on coupe
  des tiges entières (Scotch Bonnet). Superhots : idem, cycle plus long encore.
- ***C. baccatum*** : **entre-nœuds longs**, le plus difficile à tenir bas ; plier avant de couper ;
  préférer les sélections « compactes » (Aji Fantasy Sparkly White).
- ***C. frutescens***, ***C. pubescens*** : une observation (Tabasco) pour le premier, **rien** pour le
  second ; les rocotos (1,5-2 m, cycle long) sont a priori les moins indiqués.

## 7. Comment on taille pour rester à 30 cm (méthode, avec le niveau de preuve de chaque geste)

Objectif : une plante **basse, large, à beaucoup de fourches**, qui remplit la zone éclairée. La
méthode ci-dessous consolide les fiches brouillon de la page et de « Conduire un piment sous LED »
avec ce que le corpus permet d'affirmer.

1. **Choisir et dimensionner avant de couper** (C). Variété à petits fruits ; pot de 3-5 L plutôt
   que 10 ; assez de lumière dès la levée pour éviter l'étiolement (sinon on coupe de la tige vide).
   Un nain (QuickFire, Prairie Fire) ne sera peut-être jamais taillé.
2. **Laisser pousser jusqu'à 10-15 cm et 5-6 nœuds**, puis **étêter au-dessus du 3ᵉ ou 4ᵉ nœud** en
   gardant les feuilles (C : Pepper Geek, Homestead and Chill ; E : Aryal — pas avant ≈ 4 semaines
   de croissance, « 20 jours, c'est trop tôt »). Coupe nette, outil propre, **toujours au-dessus
   d'un nœud feuillé** (« cut above the leaf-level », Fatalii).
3. **Former 3 à 6 branches charpentières** à partir des bourgeons libérés, **ouvertes vers
   l'extérieur** ; plier et attacher (LST) une branche qui monte plutôt que la couper (B : Hive
   blog ; C : fiches brouillon). Supprimer ce qui pousse au centre et les pousses grêles sans
   feuilles (Fatalii).
4. **Deuxième pincement** des pointes quand les charpentières atteignent 22-25 cm — **jamais
   attendre 30** : la plante gagne encore 3-5 cm pendant la reprise, et un *baccatum* davantage
   (E : Acharya, le double pincement est ce qui multiplie le plus les branches ; B : DerLiebeJ pour
   la vitesse des *baccatum*).
5. **Ensuite, pincer peu mais souvent** : la pointe d'une branche qui dépasse, en laissant la fleur
   ou le fruit de la fourche en dessous — le geste du système « V » en miniature (« pruned when they
   reached 3 to 4 cm long, leaving two adjacent source leaves », Jovicich 2004). Ne pas retirer plus
   d'un tiers du feuillage d'un coup (C, fiches ; sagesse générale sans essai).
6. **Ralentir pendant la floraison-nouaison** : garder fleurs et fruits, pincer seulement ce qui
   touche la lampe (C : fiches brouillon ; E : Jovicich — la nouaison compense les nœuds perdus, à
   condition de ne pas retirer les fleurs qui restent).
7. **Après une vague de récolte, rabattre un peu plus fort** pour relancer une génération de
   fourches (E : ASEJ 2025 — repousse et deuxième phase productive après retrait des pointes ;
   B : Bonsai-Chili trois récoltes par an ; Fatalii : bonchis productifs sous une lampe).
8. **Nourrir en proportion** : petit volume + taille répétée = engrais à mi-dose plus fréquent
   (C : Pepper Geek bonchi) ; sous LED, viser plutôt 400-500 µmol au niveau de la canopée basse
   (E : Wittmann 2025).

Ce que le corpus **ne permet pas** d'écrire : un délai de repousse sous LED (on a « 8 jours » pour
un *chinense* en intérieur et « 1-2 semaines » en général), un nombre de fruits attendu par plant à
30 cm, une comparaison chiffrée taillé / non taillé à hauteur égale.

## 8. Contre-exemples et variables confondantes

- **Le même geste, deux résultats** : Vietnamese Tear Jerker étêtés 160-259 fruits contre 73-146
  non étêtés (zone 10, saison très longue) ; Early Jalapeño étêtés **− 40 % de poids, − 59 % de
  fruits**, deux semaines de retard au début et à la fin (non relue). Différence probable : la
  saison disponible pour amortir le retard. Sous LED, la saison est celle qu'on veut — argument pour
  l'étagère, pas une preuve.
- **Pepper Geek a arrêté d'étêter** : ce n'est pas que ça nuise, c'est que ça ne sert à rien si la
  plante a assez de lumière. Ici on n'étête pas pour le rendement mais pour la hauteur ; la
  question n'est pas « faut-il » mais « combien ça coûte ».
- **Le pot confond tout** : Tabasco à 25 cm en 7 cm de pot, Apache à 27 cm en 4 L — ni l'un ni
  l'autre n'est une preuve de tolérance à la taille.
- **La lumière confond tout** : un plant étiolé est haut *et* peu florifère ; un plant sous 250 µmol
  donne un tiers à moitié moins qu'à 500 (nains, Wittmann). Quand on lira « taillé à 30 cm, peu de
  fruits », la lumière sera la première suspecte.
- **Fruits réduits** : « Kleiner Topf, kleine Beeren » ; les nains de Wittmann donnent 12-29 g de
  matière sèche par plant. Un plant de 30 cm donne des fruits de 30 cm de plant.

## 9. Ce que le moteur et le catalogue en font

**Décision du 2026-09-19** : l'aptitude devient aussi une **note visible**, `pruning` (« taillé
court »), septième axe de `crops/chili.json`, distincte de « petit pot » ; barème et règle du « ~ »
dans [variety-data-design.md § 7](variety-data-design.md). Le trait `pruningTolerance` et le bloc
`evidence.compactPruning` ci-dessous en sont la provenance.

- Le trait **`traits.pruningTolerance`** (low / medium / high) reste la valeur universelle de la
  fiche ; cet axe lui donne une **provenance** : `high` s'appuie sur B (Charapita, Limón, Black
  Prince…) ou sur l'espèce (E) ; le validateur signale un `high` sans observation ni justification.
- La fiche variété peut porter un bloc optionnel **`evidence.compactPruning`** ([structure v2
  § 4.5](variety-card-structure.md)) : grade le plus élevé disponible, **`heightHeldCm`** (hauteur à
  laquelle la plante a été tenue), **`fruitAfterPruning`** (fruits noués sur la repousse), identifiants
  d'observations, réserve. Comme pour la fenêtre : de la preuve, pas un verdict.
- La hauteur atteignable reste une **dérivation** (`heightCm.min` × `pruningTolerance`), jamais un
  champ ; quand une observation B existe, le moteur affiche « observé à 25 cm (Munich, 4 L) »
  plutôt que « ~ 30 cm estimé ».
- Le mode `LOW_CANOPY_PRUNED_PRODUCTION` combine : (1) variétés qui tiennent la hauteur **sans
  taille** (C : QuickFire, Prairie Fire, NuMex) ; (2) preuve directe A-B de tenue par la taille ;
  (3) plausibilité D par `fruit.sizeCm` (petits), `chili.species` (annuum > chinense > baccatum),
  `pruningTolerance`, `potMinL` ; jamais E seul. L'écran dit laquelle des trois parle, et rappelle le
  coût : « + 2 à 4 semaines avant la première récolte ».
- La collection « Piments pour étagère basse » garde sa requête (`plant.heightCm.min ≤ 50` ou
  `pruningTolerance = high`) mais **trie d'abord ceux qui tiennent sans taille**, puis les B, et
  affiche pour chacun le levier (génétique / pot / taille) qui produit la hauteur.
- Les pages « Taille pour limiter la hauteur » (niveau 1, enfant) et « Conduire un piment sous
  étagère » (niveau 2) s'appuient sur le § 7 ; la page enfant garde les trois règles d'or des fiches
  brouillon (pincer tôt, ouvrir les branches, couper peu mais souvent) et les repères 10-12 cm /
  22-25 cm / 27 cm, qui sont **cohérents** avec le corpus mais restent des repères de praticien.

## 9 bis. Complément du 2026-09-19 : les guides de taille

Une quatrième campagne a relu 16 guides de praticiens (anglais, français, allemand, espagnol) et
consigné 7 vidéos non visionnées ([sources du domaine 17](../../sources/guide/17-taille-et-conduite/sources.md),
« quatrième campagne »). Ce que ça change ici :

- **Le consensus a tourné** : Pepper Geek (2024), Sandia Seed (2025), Peter Pech (2021) ont
  abandonné l'étêtage systématique faute de gain de rendement. Aucun ne dit que ça nuit — ça
  coûte du temps. Notre cas est justement l'exception que Sandia Seed nomme : « growing peppers
  indoors in containers needing height management ».
- **Peter Pech, Bratislava 2015** (13 variétés × 2, étêtées sous la première fourche) : **Aji
  Fantasy (*baccatum*) a très bien ramifié**, comme les autres *baccatum* et Caramel Bhut Jolokia ;
  les *annuum* ramifient déjà seuls ; la plus grêle (Aji Habanero) est la plus lente à repartir.
  Ça nuance le § 6.A : le *baccatum* n'a pas de mal à **ramifier**, il a du mal à **rester court**.
- **Chilli King** déconseille l'étêtage des superhots lents (Habanero, Naga, Reaper) — cohérent
  avec la réserve du § 6.A sur le Reaper.
- **chili-balkon.de** : on ne retire jamais les pousses des aisselles (elles portent les fruits),
  et la taille est *obligatoire* sur Tabasco et sur les *baccatum* de 1,5 m.
- **INTAGRI** (habanero en serre, système hollandais à 3 tiges) : pincer un latéral après 3-4 nœuds
  fructifères, le retirer une fois récolté — la règle de **rotation des branches** qui manquait au
  geste n° 7.
- Les repères d'étêtage des guides vont de « 1 cm de pointe à 15 cm » à « 40-50 cm » : pour rester
  sous 30 cm, seul le premier a un sens, ce que la page dira explicitement.

## 10. État de la documentation et suite

La preuve directe sur ce scénario reste de grade **D** pour Charapita, Fantasy Stripey et Reaper,
**C** pour QuickFire. C'est suffisant pour concevoir : le moteur affiche « estimé » et le coût de
la taille, la page dit le statut, et les fiches se corrigeront si des données arrivent — d'où
qu'elles viennent. Aucune étape de cet axe n'attend une observation de terrain ni un travail du
propriétaire.

Ce que les agents peuvent encore faire, quand l'occasion se présente :

- retenter les sources bloquées par un autre chemin (miroir, version auteur, notice de revue) :
  The Hot Pepper 78364, Scotch Bonnet 2018, Coon 2017, ASEJ 2025, Frontiers 2022 ;
- chiffrer les hauteurs de Basket of Fire, Demon Red, Medusa, Bonsai-Chili, Stumpy sur les fiches
  des semenciers (Sea Spring, Chilli Workshop) ;
- ajouter *C. pubescens* et *C. frutescens* si une source les traite ;
- si une transcription des comparaisons filmées (Epic Gardening 2025, Advanced Basics 2020, Khang
  Starr 2015) devient accessible à l'agent, en tirer des observations B ; sinon elles restent des
  fiches de métadonnées, ce qui suffit.
