# Sources — carolina-reaper

## Images
- [File:Carolina Reaper pepper pods.jpg](https://commons.wikimedia.org/wiki/File:Carolina_Reaper_pepper_pods.jpg) — Dale Thurber (SEAMSFASTER), récolté le 3 novembre 2013 à West Valley City, Utah
  · **Licence : CC BY-SA 3.0** (réutilisable avec attribution)
  · Pages : « Photo (fiche variété) »
  · Ce qu'on y prend : fruits rouges bosselés à queue de scorpion, bien identifiables — la catégorie
    Commons « Capsicum chinense 'Carolina Reaper' » contient 25 fichiers si une variante est utile
    (ex. File:Mature_Carolina_Reaper.jpg pour une photo de plante).

## Axe « réputation gustative » (2026-09-19)

Score dérivé par `scripts/build-taste-scores.mjs`. [Carolina Reaper](https://en.wikipedia.org/wiki/Carolina_Reaper) — Wikipédia, anglais (CC BY-SA 4.0) : « described as having a fruity taste, with the initial bite being sweet and then immediately turning to molten lava » ; record Guinness 2017 (1 641 183 SHU en moyenne de lot) jusqu'à Pepper X en 2023. Pepper Geek (carolina-reaper) : page renvoyée en image, illisible pour l'agent.
- [(unpopular?) opinion: Carolina Reapers have a bad flavor](https://www.reddit.com/r/HotPeppers/comments/182cx3q/) — Reddit r/HotPeppers, 2023 ; **inspiration seule**, lu le 2026-10-02. rockclimber510 trouve son propre Reaper exceptionnel ; wrwmarks a cultivé des Reapers et rejette le goût du fruit frais tout en appréciant certaines sauces. Deux avis indépendants de polarité opposée dans le même fil, conservés séparément dans les preuves.

## Tops et flops des forums allemands (2026-09-20)

Observations entrées dans les axes goût, productivité, facilité, précocité (`docs/content/*-evidence.json`).
- [2018: Welche Sorten waren top und welche ein Flop?](https://chili-pepper.de/threads/2018-welche-sorten-waren-top-und-welche-ein-flop.783/) — Chili-Pepper.de (inspiration seule) : Hanno1896 (flop) : rendement insuffisant.
- [Entdeckung des Jahres / Flop des Jahres 2019](https://chiliforum.hot-pain.de/threads/entdeckung-des-jahres-flop-des-jahres-2019.37320/) — Hot-Pain.de (inspiration seule) : torky (flop) « mieser Ertrag mit kleinen Früchten bei gleichzeitig sehr viel Platzbedarf » (forme brune).

## Fusionné depuis `hp22b-udvalgt` (2026-09-22)
Ce que disait la fiche `hp22b-udvalgt` : **HP22B (udvalgt = « sélectionné ») = Carolina Reaper** (nom de code d'Ed Currie, PuckerButt) : sélection de Bjarne's parmi des fruits de formes variables (« seules les graines des plus beaux fruits ont été gardées »). **À fusionner dans `carolina-reaper`** (déjà sourcé).
- [HP22B (udvalgt) - C. chinense (AKA Carolina Reaper)](https://www.barney.dk/products/hp22b-udvalgt-c-chinense) — Bjarne's frø og planter (Danemark), fiche semence (niveau D)
  · Droits : **inspiration seule (© 2026 Bjarne's frø og planter)**
  · Pages : « Identité », « Stabilité »
  · Ce qu'on y prend : « AKA Carolina Reaper (…) udviklet af Ed Currie » ; « Vores planter har givet forskelligt formede frugter så kun frø fra de flotteste frugter er taget fra » — même lignée que `carolina-reaper`.
Fiches produit reportées :
- [HP22B (Udvalgt) - C. chinense](https://www.barney.dk/products/hp22b-udvalgt-c-chinense) — Bjarne's frø og planter, Danemark, fiche semence
  · Droits : **inspiration seule** (© Bjarne's frø og planter)
  · Pages : « Identité », « Où trouver des graines »
  · Ce qu'on y prend : prix 25.00 · espèce annoncée *C. chinense* (lu par script le 2026-09-20).

## Dimensions et cycle (2026-09-23)

- [Carolina Reaper Chilli Seeds](https://southdevonchillifarm.co.uk/products/carolina-reaper) — South Devon Chilli Farm (Royaume-Uni), fiche semence (niveau D)
  · Droits : **inspiration seule** (© South Devon Chilli Farm)
  · Pages : « La plante », « Le fruit », « Culture » (fiche variété)
  · Ce qu'on y prend (page rouverte le 2026-09-23) : « 1m High » · « fruits 5cm green to red » ·
    « about 120 days from potting-on ». Ce sont des chiffres de vendeur, annoncés et non mesurés :
    la fiche les porte en **estimations marquées** (`estimated`, `basis: derived`), fourchettes
    élargies vers le bas, jamais comme des mesures.
- [Carolina Reaper](https://en.wikipedia.org/wiki/Carolina_Reaper) — Wikipédia, anglais (CC BY-SA)
  · Relu le 2026-09-23 : ne dit **ni** la hauteur du plant, **ni** le nombre de jours à maturité.
    Donne « require growing temperatures of at least 18 °C » (base de l'estimation de tolérance au
    froid) et « growing the plants in 30–40 cm pots to restrict growth and produce fruit sooner » —
    un **diamètre** de pot, que la fiche ne sait pas porter (ses champs sont des volumes) : les
    anciens `potMinL: 5` et `potRecommendedL: 10-15 L`, sans provenance et contredits par ce
    diamètre, ont été retirés plutôt que convertis au jugé.

## Fusionné depuis `chocolate-reaper-brains` (2026-11-19)

**Chocolate Reaper Brains** — lignée relevée le 2026-09-20 dans les catalogues de **2 semenciers-producteurs** (relevé automatique des flux et pages produit, chantier 2 ; [seed-catalogues-notes.md](../../../docs/content/seed-catalogues-notes.md)). **Priorité 2 — spécialité** (2 producteurs).
Espèce annoncée : *C. chinense* (1) — à confirmer. SHU annoncés : 1,850,000 Scoville (chiffres vendeurs, niveau D). Stabilité annoncée : rien de lisible.

**Ce qu'on sait (2026-09-22)** : Nom de vente de Tummelsta pour le phénotype chocolat « en cervelle » du Carolina Reaper (Ed Currie, PuckerButt, vers 2009 pour la lignée rouge) : *C. chinense* aux fruits de 3–4 cm brun profond très ridés, fruités (chocolat, fruits tropicaux) puis chaleur dominante ; 1 850 000 SHU « moyens », pics > 2 200 000 annoncés — chiffres de la lignée rouge, pas de mesure propre ; plant de 90–120 cm, 100–120 jours, serre conseillée. **À relier à `chocolate-reaper`** (même forme, autre nom).

### Sources indépendantes (lues le 2026-09-22)
- [Chocolate Reaper Brains](https://tummelstachili.com/capsicum-chinense/chocolate-reaper-brains/) — Tummelsta Chili (Suède), fiche semence détaillée (niveau D)
  · Droits : **inspiration seule (© TummelstaChili)**
  · Pages : « Identité », « Le fruit », « Force »
  · Ce qu'on y prend : « developed around 2009 by Ed Currie at PuckerButt Pepper Company in South Carolina » (lignée Reaper) ; phénotype chocolat ; *C. chinense* ; 1 850 000 SHU en moyenne, pics > 2 200 000 ; 3–4 cm, « brain-like » ; chocolat et fruits tropicaux ; 90–120 cm ; 100–120 jours.

### Fiches produit des semenciers (ouvertes par le relevé)
- [Chocolate Reaper Brains](https://xn--svenskafrn-mcb.se/produkt/chocolate-reaper-brains/) — Svenskafrön.se, Suède, fiche semence
  · Droits : **inspiration seule** (© Svenskafrön.se)
  · Pages : « Identité », « Où trouver des graines »
  · Ce qu'on y prend : prix 69.00 SEK (lu par script le 2026-09-20).
- [Chocolate Reaper Brains](https://tummelstachili.com/capsicum-chinense/chocolate-reaper-brains/) — Tummelsta Chili, Suède, fiche semence
  · Droits : **inspiration seule** (© Tummelsta Chili)
  · Pages : « Identité », « Où trouver des graines »
  · Ce qu'on y prend : prix 5.90 EUR · espèce annoncée *C. chinense* · « 1,850,000 Scoville » (lu par script le 2026-09-20).

### À compléter
- Une source B/C (institut, Pepperfriends, page de l'obtenteur) pour confirmer espèce, origine et chiffres quand les sources ci-dessus sont de niveau D/E.
- Observations pour les fichiers de preuves (goût, précocité, petit pot, taillé court).

## Fusionné depuis `chocolate-reaper` (2026-11-19)

**Chocolate Reaper** — lignée relevée le 2026-09-20 dans les catalogues de **1 semenciers-producteurs** (relevé automatique des flux et pages produit, chantier 2 ; [seed-catalogues-notes.md](../../../docs/content/seed-catalogues-notes.md)). **Priorité 3 — rare ou spécialité d’un seul producteur** (à rédiger après les courantes).
Espèce annoncée : *C. chinense* (2) — à confirmer. SHU annoncés : aucun (chiffres vendeurs, niveau D). Stabilité annoncée : population fixée.

**Ce qu'on sait (2026-09-22)** : Forme **chocolat** du Carolina Reaper : Red Carolina Reaper × Chocolate Trinidad Moruga Scorpion selon Tyler Farms (Ed Currie, PuckerButt, Caroline du Sud), *C. chinense* aux fruits de 4–5 cm à queue, vert → brun/bordeaux, fruité-sucré-fumé ; 1 400 000–2 200 000 SHU annoncés (aucune mesure propre à la forme) ; plant > 1 m ; **« souche nouvelle, pas encore complètement stable »** (Tyler Farms, South Devon). Fiche à relier au Carolina Reaper.

### Sources indépendantes (lues le 2026-09-22)
- [Chocolate Carolina Reaper Pepper Seeds](https://www.tyler-farms.com/chocolate-carolina-reaper-pepper-seeds/) — Tyler Farms (États-Unis), fiche semence (niveau D)
  · Droits : **inspiration seule (© Tyler Farms)**
  · Pages : « Identité », « Le fruit », « Force », « Stabilité »
  · Ce qu'on y prend : Red Carolina Reaper × Chocolate Trinidad Moruga Scorpion ; 1 400 000–2 200 000 SHU ; « starts off green and ripens to brown », 4–5 cm ; « fruity, sweet, and slightly smoky » ; « still in the process of being fully stable ».
- [Chocolate Reaper Chilli Seeds](https://southdevonchillifarm.co.uk/products/chocolate-reaper-chilli-seeds) — South Devon Chilli Farm (Royaume-Uni), fiche semence (niveau D)
  · Droits : **inspiration seule (© 2026 South Devon Chilli Farm)**
  · Pages : « Force », « Stabilité »
  · Ce qu'on y prend : « 2,000,000+ SHUs » ; vert → brun → bordeaux ; > 1 m ; « there is a chance that the strain isn't fully stable ».

### Fiches produit des semenciers (ouvertes par le relevé)
- [Chocolate Reaper](https://www.gorolchilli.cz/eshop/chocolate-reaper) — Gorol Chilli, Tchéquie, fiche semence
  · Droits : **inspiration seule** (© Gorol Chilli)
  · Pages : « Identité », « Où trouver des graines »
  · Ce qu'on y prend : prix 99 Kč · espèce annoncée *C. chinense* (lu par script le 2026-09-20).
- [Chocolate Reaper Chilli Seeds](https://southdevonchillifarm.co.uk/products/chocolate-reaper-chilli-seeds) — South Devon Chilli Farm, Royaume-Uni, fiche semence
  · Droits : **inspiration seule** (© South Devon Chilli Farm)
  · Pages : « Identité », « Où trouver des graines »
  · Ce qu'on y prend : prix 5.00 · espèce annoncée *C. chinense* · population fixée (lu par script le 2026-09-20).

### À compléter
- Une source B/C (institut, Pepperfriends, page de l'obtenteur) pour confirmer espèce, origine et chiffres quand les sources ci-dessus sont de niveau D/E.
- Observations pour les fichiers de preuves (goût, précocité, petit pot, taillé court).
