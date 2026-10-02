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
