# Intérêt gustatif : une note dérivée des preuves, jamais saisie

Axe `TASTE_REPUTATION` — données dans [taste-reputation-evidence.json](taste-reputation-evidence.json),
scores dérivés dans [taste-scores.json](taste-scores.json) (généré), script
`scripts/build-taste-scores.mjs`. Décision du propriétaire du 2026-09-19 : le score `scores.taste`
de la fiche variété n'est plus écrit à la main ; il sort de ce pipeline, avec son grade et sa réserve.

## 1. Le problème et la réponse

Avant : `scores.taste` était un entier 1-5 avec un `label` et un `why` rédigés par l'agent qui
convertissait la fiche — c'est-à-dire, en pratique, l'impression laissée par les fiches brouillon
ChatGPT et les pages de semenciers. Rien ne garantissait qu'un « 4 » de l'Aji Mango valait un « 4 »
du Poblano, ni qu'un 5 ne soit pas une hallucination locale.

Après : le goût est traité comme les axes fenêtre, taille compacte et gel — **des observations
sourcées, typées et gradées, et un grade « état de la documentation »** — avec une différence de
fond : le goût n'est pas un événement observable, c'est une **réputation**. On ne note donc pas
un goût, on note *l'état des preuves qu'une variété a bon goût*, et le chiffre en est une
fonction déterministe.

**Définition (à afficher telle quelle sur la page « Comment sont calculées les notes ») :**
intérêt gustatif = *à quel point des sources indépendantes, qui ne vendent pas la graine, disent
que cette variété vaut d'être cultivée pour sa saveur.* Pas « sucré », pas « j'aime », pas la
force (axe `heat`), pas l'usage.

## 2. Les signaux

| Signal | Définition | Base | Indépendant ? |
| --- | --- | --- | --- |
| **O** officiel | description organoleptique d'un cahier des charges AOP / DOP / IGP / DO | 4 | oui |
| **S** sensoriel | panel entraîné ou étude publiée (INIA/UPCH 2016, Embrapa) | 4 | oui |
| **P** patrimonial | Arche du goût, institution, rôle établi dans une cuisine de référence rapporté par une encyclopédie | 4 | oui |
| **E** éditorial | site spécialisé indépendant avec profil décrit (Pepper Geek, PepperScale, Chili Pepper Madness) | 3 | oui |
| **G** cultivateur | personne identifiée, dégustation décrite (forum, blog, growlog) | 3 | oui |
| **V** vendeur | fiche semencier ; compte seulement avec des descripteurs précis, jamais un « délicieux » | 2 | **non** |
| **D** brouillon | fiche ChatGPT | — | ne compte jamais |

`polarity` : `+` le goût est un motif de culture · `0` description sans jugement, ou autre matériel
sous le même nom (l'Arche du goût « malagueta » parle de l'ají malagueta péruvien) · `−` goût
ordinaire ou secondaire (« cultivée pour la couleur », « pour le piquant seulement »). Sans signal
négatif possible, tout finit à 4 ; c'est lui qui tient la distribution.

## 3. Vocabulaire d'arômes fermé

`taste.aromas.tags` n'accepte que l'énumération `aromaTag` de
[variety-card-structure.md](variety-card-structure.md) § 4.2 (le script la lit là, pas ailleurs).
Table de traduction depuis les sources :

| Source dit | Tag |
| --- | --- |
| fruity, frutal, afrutado, fruttato, fruité | `fruity` |
| citrus, citrusy, lemon, lime, cítrico, agrumes | `citrus` |
| tropical, passion fruit, mango, pineapple, papaya, maracuyá | `tropical` |
| floral, flowery, perfume | `floral` |
| sweet, dulce, doce, sucré, candy-like | `sweet` |
| smoky, grilled, roasted, grillé, ahumado | `smoky` |
| earthy, terreux | `earthy` |
| green, grassy, vegetal, hierba, herbaceous | `vegetal` |
| herbal, oregano, orégano | `herbal` |
| chocolate, cocoa, tobacco | `chocolate` |
| nutty, almond, noix | `nutty` |
| berry, fruits rouges, baies | `berry` |
| apple, manzana, pomme | `apple` |
| melon | `melon` |
| cucumber, concombre (rocotos) | `cucumber` |
| raisin, dried fruit, raisin sec | `raisin` |
| tomato, sun-dried tomato, tomate | `tomato` |
| cumin | `cumin` |
| hay, foin coupé | `hay` |
| cinnamon | `cinnamon` |

Un mot qui n'est dans aucune ligne ne devient pas un tag : on l'ajoute ici **et** dans l'énumération
(par ajout, jamais par renommage), dans le même commit. Pour la page expert, les familles
« fruité / floral / vert » correspondent à des familles chimiques distinctes (He et al. 2026,
chimiotypes norisoprénoïdes-sesquiterpènes, monoterpénoïdes-floral, aldéhydes C9-vert ; Wu et al.
2026 : *chinense* riche en terpènes, *frutescens* en esters, les notes vertes baissent et les
fruitées montent à maturité) — sources dans `sources/guide/varietes/sources.md` § Réputation gustative.

## 4. Dérivation (copie lisible des `rules` du JSON ; le script fait foi)

1. **Grade** = état de la documentation : **A** un signal O ou S · **B** ≥ 2 éditeurs indépendants
   positifs distincts · **C** un seul · **D** semenciers seuls · **E** rien.
2. **Score** = base du meilleur signal positif (O, S, P → 4 ; E, G → 3 ; V → 2), **+1** si ≥ 3
   éditeurs indépendants positifs distincts, **−1** par éditeur indépendant négatif, borné [1, 5],
   **plafond 3 si grade C ou D** (une source unique ne fait jamais un 4), **pas de score si E**
   (« non noté » affiché — jamais un 3 par défaut).
3. **Label** fermé : 5 Exceptionnel · 4 Très bon · 3 Bon · 2 Correct · 1 Pour le piquant.
4. **Caveat** généré, obligatoire si grade ≤ B ou si un seul éditeur indépendant porte le score ;
   affiché avec le score, jamais séparément.
5. **`why`** assemblé (« 4 — Très bon · cahier des charges officiel (EUR-Lex) · patrimoine (Slow
   Food) »), jamais rédigé.

Un 4 A (Espelette) et un 3 C (Bahamian Goat) ne se ressemblent plus : le grade s'affiche à côté
des pictos, petit, comme ⌂ B pour la fenêtre.

## 5. Ancres et anti-dérive

- **Ancres** (`anchors` du JSON) : variétés de référence dont le score attendu est fixé par
  décision datée. Le script **échoue** si une ancre bouge. Aujourd'hui : Aji Charapita 5, Espelette 4,
  Habanero Orange 4, Jimmy Nardello 4, Diavolicchio 3. Les ancres 1 et 2 manquent : il faut d'abord
  des signaux négatifs lus (Black Pearl « goût correct », Thai Hot « pour le piquant ») — prochaine
  campagne.
- **Validateur** (dans le script, à reporter dans le schéma Zod) : refuse une observation sans
  `url`, `quote` ≤ 240, `verified: true`, `reviewedOn`, `rights` ; refuse un tag hors `aromaTag` ;
  refuse `independent: true` sur un éditeur qui vend la graine ; refuse un V positif sans descripteur
  ni `limits`. À terme : refuse `scores.taste` dans une fiche s'il diffère de `taste-scores.json`.
- **Vendeurs** : jamais indépendants, jamais un signal fort — même Fatalii, même Kokopelli. Un
  « délicieux » sans descripteur ne compte que comme présence (D).
- **Une observation par source lue**, jamais par extrait de moteur de recherche (`verified`).
- **Reprise** : quand une session lit une nouvelle source de goût, elle ajoute l'observation ici
  **et** l'entrée dans le `sources.md` de la variété ; le tableau ci-dessous est régénéré par
  `node scripts/build-taste-scores.mjs`.

## 6. Ce que ça donne sur les 29 fiches sourcées le 2026-09-19

Lecture : la colonne « Il manque » est la file de travail. Beaucoup de « 3 C » ne sont pas des
piments moyens, ce sont des piments dont une seule source indépendante a été lue ; c'est le sens
du plafond.

<!-- taste-scores:start -->

_Généré par `scripts/build-taste-scores.mjs` le 2026-09-19 — ne pas éditer._

| Fiche | Grade | Score | Label | Éditeurs indép. | Descripteurs | Réserve | Il manque |
| --- | --- | --- | --- | --- | --- | --- | --- |
| aji-amarillo | A | 4 | Très bon | 2 | fruity, tropical, smoky | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| aji-charapita | A | 5 | Exceptionnel | 3 | — | — | descripteurs aromatiques |
| aji-limo | A | 4 | Très bon | 2 | citrus, fruity | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| aleppo-halaby | B | 4 | Très bon | 2 | fruity, cumin, tomato | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus pour +1 |
| bahamian-goat | C | 3 | Bon | 1 | fruity, citrus, floral | une seule source indépendante (Pepper Geek) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| biquinho-yellow | C | 3 | Bon | 1 | sweet | une seule source indépendante (Embrapa Hortaliças) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| bishops-crown | D | 2 | Correct | 0 | sweet, apple | seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine | signal O ou S ; 3 éditeur(s) indépendant(s) de plus pour +1 |
| chiltepin | B | 4 | Très bon | 2 | smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus pour +1 |
| corno-di-toro | D | 2 | Correct | 0 | sweet | seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine | signal O ou S ; 3 éditeur(s) indépendant(s) de plus pour +1 |
| cumari-do-para | D | 2 | Correct | 0 | — | seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine | signal O ou S ; 3 éditeur(s) indépendant(s) de plus pour +1 ; descripteurs aromatiques |
| datil | B | 4 | Très bon | 2 | sweet, fruity | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus pour +1 |
| diavolicchio-calabrese | B | 3 | Bon | 2 | fruity, smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus pour +1 |
| espelette-gorria | A | 4 | Très bon | 2 | fruity, smoky, hay | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| fatalii | C | 3 | Bon | 1 | fruity, citrus | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| fish-pepper | C | 3 | Bon | 1 | — | une seule source indépendante (Slow Food Foundation (Ark of Taste)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 ; descripteurs aromatiques |
| habanero-chocolate | C | 3 | Bon | 1 | fruity, sweet, earthy, smoky | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| habanero-orange | A | 4 | Très bon | 2 | floral, fruity, citrus | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| jimmy-nardello | B | 4 | Très bon | 2 | sweet, fruity, smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus pour +1 |
| lemon-drop-aji-limon | C | 3 | Bon | 1 | citrus | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| malagueta | C | 3 | Bon | 1 | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 ; descripteurs aromatiques |
| peperone-di-senise | C | 3 | Bon | 1 | sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| pimiento-de-padron | A | 4 | Très bon | 1 | sweet | un seul éditeur indépendant (EUR-Lex (document unique AOP)), même s'il est de premier rang | 2 éditeur(s) indépendant(s) de plus pour +1 |
| piquillo-de-lodosa | A | 4 | Très bon | 2 | sweet, smoky | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| poblano-ancho | C | 3 | Bon | 1 | earthy | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| rocoto-canario | A | 4 | Très bon | 2 | cucumber | — | 1 éditeur(s) indépendant(s) de plus pour +1 |
| scotch-bonnet | C | 3 | Bon | 1 | sweet, fruity, citrus, smoky | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| sugar-rush-peach | C | 3 | Bon | 1 | sweet, fruity, vegetal, tropical | une seule source indépendante (Pepper Geek) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| trinidad-perfume | C | 3 | Bon | 1 | citrus, smoky, tropical, melon | une seule source indépendante (Chili Pepper Madness) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |
| urfa-biber | C | 3 | Bon | 1 | smoky, raisin, chocolate, sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus pour +1 |

<!-- taste-scores:end -->

## 7. Ouvert

- Les profils sensoriels INIA sont des radars (images) : les descripteurs par accession restent à
  relever à la main dans le PDF (p. 92-131) pour remplir `descriptors` — c'est ce qui manque à
  charapita, limo, amarillo.
- Aucun signal négatif lu à ce jour : la distribution est bornée par le bas uniquement par le
  plafond C/D. Cibles : Black Pearl, ornementales NuMex, Thai Hot, Cayenne « standard ».
- Les rocotos sont rattachés provisoirement à `rocoto-canario` (observations d'espèce) ; à
  dupliquer quand les fiches pubescens existent.
- Forums (reddit bloqué, thehotpepper inaccessible) : le signal G est presque vide ; Hot-Pain.de et
  les growlogs déjà cités pour la fenêtre sont la piste.
