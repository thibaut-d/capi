# Sources — Piments qui résistent à un gel léger

Collection calculée sur les preuves de l'axe `FROST_SURVIVAL` (2026-09-19) :
[frost-tolerance-notes.md](../../../../docs/content/frost-tolerance-notes.md) (synthèse, grades,
valeurs de `traits.frostTolerance` par fiche) et
[frost-tolerance-evidence.json](../../../../docs/content/frost-tolerance-evidence.json) (54
observations, 70 sources dont 19 travaux scientifiques, 10 dossiers variétés). La fiche source complète, une entrée par URL, est
dans [Résister à un gel léger — sources.md](../../07-temperature-humidite-et-climat/resister-a-un-gel-leger-ce-que-rustique-veut-dire-pour-un-piment/sources.md).

Requête proposée : `evidence.frostSurvival.grade ∈ {A, B}`, tri par grade puis `minObservedC`.
Aujourd'hui, elle renvoie :

| Fiche | Grade | Minimum observé | Ce que ça veut dire |
| --- | --- | --- | --- |
| [capsicum-flexuosum](../../varietes/capsicum-flexuosum/sources.md) | A | −22 °C (1 sur 22) ; −5 à −12 °C répliqués | vivace caduque de pleine terre, repart du collet ; selon la lignée, l'âge et le sol |
| [rocoto-canario](../../varietes/rocoto-canario/sources.md) et la lignée rocoto ([de Seda](../../varietes/rocoto-de-seda/sources.md), Mini Red, Montúfar, Orange CAP 867, Turbo Pube) / [manzano](../../varietes/rocoto-manzano/sources.md) | B | −2 °C, une nuit | une nuit de gel passe, pas un hiver ; sa force est le froid non gélif — la science dit « frost-free » (Palombo 2026) et « no es tolerante a heladas » (Chapingo 2025) |
| [chiltepin](../../varietes/chiltepin/sources.md) | B | −7 °C (souche), −4 °C (une nuit, feuillage perdu) | le feuillage gèle, la souche repart si le sol ne gèle pas |

Sortent de la collection malgré le plan initial (grade D, aucune observation) :
[capsicum-eximium](../../varietes/capsicum-eximium/sources.md),
[capsicum-cardenasii](../../varietes/capsicum-cardenasii/sources.md),
[rocopica](../../varietes/rocopica/sources.md), [putapario](../../varietes/putapario/sources.md)
(*C. chacoense*), [capsicum-praetermissum](../../varietes/capsicum-praetermissum/sources.md) (= *C. rabenii*),
[capsicum-tovarii](../../varietes/capsicum-tovarii/sources.md). Faux amis :
[siberian-indoor-pepper](../../varietes/siberian-indoor-pepper/sources.md), Bulgarian Carrot.

La littérature scientifique (notes § 9) ne contient aucun essai sous 0 °C sur un Capsicum entier :
la collection repose sur des observations de cultivateurs gradées, et le dit.

Intro attendue : « rustique ≠ tropical d'altitude » et « une nuit ≠ un hiver » ; chaque carte montre le
grade, le minimum observé, « repart de la souche » et la réserve ; jamais une liste écrite à la main,
jamais un −15 °C déduit d'une pépinière. Référence de lecture : un piment cultivé meurt dès 0 °C
([SDSU Extension](https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables),
[Sandia Seed](https://www.sandiaseed.com/blogs/news/can-peppers-withstand-a-light-frost)).

## Fiche brouillon confrontée (2026-09-19)

La fiche brouillon **« Chasse aux piments résistants au gel »** (`e286e945-…json`, 8 candidats classés par
confiance) a été relue contre l'axe ; verdicts détaillés dans `frost-tolerance-evidence.json` → `draftCardCheck`.
En résumé : flexuosum 5/5 juste (mais ajouter « 1 sur 22 sous −20 °C ») ; CGN 19198 « froid excellent, gel
inconnu » exact mais surnoté (affirmation de vendeur — [Fatalii](https://fataliiseeds.net/product/cgn-19198/) : « tolerates cold very well … grows best outdoors, even here in Finland », c'est l'été ; [Pepperfriends](https://www.pepperfriends.org/dbpf/cgn19198_001.asp?param=1) : *C. eximium* de Bolivie, pour collectionneurs) ; Putapario « −2 à −5 °C » et CAP 215 « −5 °C à tester » ne reposent sur aucune source ; cardenasii et eximium « gel non démontré » exact. Le rocoto, seul « outsider » documenté (une nuit), manque à la carte. La collection finale ne reprend pas ce classement : elle se calcule sur `evidence.frostSurvival`.
