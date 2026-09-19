# Sources — rocoto-canario

## Images
- [File:Rocoto.jpg](https://commons.wikimedia.org/wiki/File:Rocoto.jpg) — Sebastian Aguilar (DrCooling, 2008)
  · **Licence : CC BY-SA 4.0** (l'auteur propose aussi 3.0/2.5/2.0/1.0 et GFDL — réutilisable avec attribution)
  · Pages : « Photo (fiche variété) »
  · Ce qu'on y prend : photo générique de fruit Rocoto (Capsicum pubescens) — aucun cultivar « Canario »
    précis trouvé sur Commons ; sert de référence de forme/couleur pour le genre rocoto. Même fichier
    réutilisé pour les autres cultivars de rocoto de la liste (rocoto-mini-red, rocoto-montufar,
    rocoto-orange-cap-867, rocoto-turbo-pube, rocotillo).

## Bibliographie maîtresse ChatGPT, lot 2 (2026-09-18)

Publications remontées par le propriétaire ; DOI résolus via CrossRef, notices lues via PubMed quand elles y sont ; les éditeurs (ScienceDirect, Wiley) bloquent les robots, le texte intégral n'a pas été relu ici sauf mention.

- Pepperfriends — fiches rocoto : [Rocoto Aji Largo](https://www.pepperfriends.org/dbpf/rocoto-aji-largo_001.asp), [Rocoto De Seda](https://www.pepperfriends.org/dbpf/rocoto-de-seda_001.asp), [Rocoto Canario](https://www.pepperfriends.org/dbpf/rocoto-canario_001.asp) — association Pepperfriends, italien ★★
  · Droits : **inspiration seule** (© Pepperfriends)
  · Ce qu'on y prend : descriptions et photos de cultivars de *C. pubescens* cultivés en Europe (port, fruits, saison) — pour les fiches rocoto et la collection « automne tardif ».
- [Kokopelli — Rocoto Mini Red](https://kokopelli-semences.fr/fr/p/L0917-Rocoto-Mini-Red) — Kokopelli, français, fiche variété ★★
  · Droits : **inspiration seule** (© Kokopelli) · Ce qu'on y prend : description française du Rocoto Mini Red (source utilisée par le propriétaire pour la fiche).
- [FAO EcoCrop — *Capsicum pubescens* (rocoto)](https://ecocrop.apps.fao.org/ecocrop/srv/en/cropView?id=4183) — FAO, anglais, base écologique ★★
  · Droits : © FAO (données ouvertes selon la politique FAO) — **inspiration seule** pour le texte
  · Ce qu'on y prend : « highly cold-tolerant », pérenne 10 ans et plus, cycle 120-150 jours, altitude 1 500-2 900 m dans les Andes, ne supporte pas la chaleur tropicale de plaine ; noms locaux (tree chile, siete caldos, apple chile). Source institutionnelle complémentaire, moins précise qu'une expérience contrôlée.

## Axe « gel » (`FROST_SURVIVAL`, 2026-09-19)

Synthèse dans [frost-tolerance-notes.md](../../../../docs/content/frost-tolerance-notes.md), observations dans
[frost-tolerance-evidence.json](../../../../docs/content/frost-tolerance-evidence.json) (identifiants `obs-*`), fiche source complète, une entrée
par URL, dans [Résister à un gel léger — sources.md](../../07-temperature-humidite-et-climat/resister-a-un-gel-leger-ce-que-rustique-veut-dire-pour-un-piment/sources.md). Ci-dessous : ce qui concerne cette
fiche, avec la valeur proposée pour `traits.frostTolerance` et le bloc `evidence.frostSurvival`.

**Valeur proposée** : `frostTolerance = light` (≈ −2 °C, **une nuit**), `coldTolerance = high`,
`lateSeason = high` ; `evidence.frostSurvival.grade = B`, réserve : « une nuit de gel passe, pas un
hiver ; rentre-le ». Aucune preuve qu'un cultivar de rocoto soit plus rustique qu'un autre au jardin ;
le dossier vaut pour toute la lignée *C. pubescens* (observations `obs-rocoto-*`, `obs-manzano-*`,
`obs-pubescens-*`).

- [Rocotos / Locotos – Wieviel Kälte vertragen sie?](https://chiliforum.hot-pain.de/threads/rocotos-locotos-wieviel-kaelte-vertragen-sie.32599/) — forum Hot-Pain.de, 2017 ★★★ · Droits : **inspiration seule**
  · Ce qu'on y prend : une nuit de gel passe, deux ou trois nuits tuent (Günter) ; pleine terre sous plastique, deux jours de sol gelé, survie et production (Hangu, Natalia et Gigante de los Incas) ; garage sous −10 °C : Marlene et Orange Locoto survivent, Rote Riesen et Red Giant meurent (Micky6686) ; les tiges lignifiées résistent mieux que les pousses vertes (60N).
- [Sind Chilis winterhart?](https://chili-pepper.de/threads/sind-chilis-winterhart.3514/) — Chili-Pepper.de, 2023 ★★ · Droits : **inspiration seule** · Contre-exemple : rocoto en serre froide mort après des semaines à 5-10 °C ; « on ne peut pas en conclure que les rocotos supportent particulièrement bien le froid ».
- [Plantas de chile: temperatura](https://pikantista.com/es/pages/plantas-de-chile-temperatura) — Pikantista ★★★ · Droits : **inspiration seule** · « −5 °C dans certaines publications », mais « selon nos expériences la limite basse est vers −0,8 °C » ; protéger avant tout vrai gel.
- [A Pepper for Colder Climates (Manzano)](https://www.sandiaseed.com/blogs/news/a-pepper-for-partial-shade-cooler-weather) — Sandia Seed, 2018 ★★ · Droits : **inspiration seule** · « they still do not tolerate frost » ; 45-60 °F, mi-ombre, 15 ans si protégé.
- [Gao et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9224482/) — [DOI 10.3390/ijms23126683](https://doi.org/10.3390/ijms23126683), CC BY 4.0 ★★★ · **Confirmé** : *C. pubescens* HNUCP0001 sans flétrissement après 12 h à 4 °C, *C. chinense* HNUCC0001 meurt — c'est le froid non gélif (`coldTolerance`), pas le gel.
- [Barboza et al. 2022 — *C. pubescens* (Plazi)](https://tb.plazi.org/GgServer/html/70EEF32D59F72F60B94181F34E4C5D06) — CC BY 4.0 ★★★ · (800-) 1 200-3 500 m dans les Andes, populations sauvages non confirmées ; noms mexicains manzano, perón, ciruelo, chile cera.
- [Villaseñor Villa 2022 — heladas tempranas en chile manzano](https://rinacional.tecnm.mx/jspui/handle/TecNM/4453) — thèse TecNM Valle de Morelia, Michoacán ★★ · Droits : **inspiration seule** · voile, antigel et « tabardillo » testés contre les gelées précoces : au Mexique le gel est une contrainte de production du manzano, pas une rusticité.
