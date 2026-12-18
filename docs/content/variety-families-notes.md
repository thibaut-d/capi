# Familles du catalogue · premier tri du 18 décembre 2026

## Ce que le lecteur doit distinguer

    Air de famille · 7 Pot
    Que dit le nom ?   Des piments très forts associés à Trinidad.
    Ce qui change      La couleur, la forme et les parents déclarés.
    Types de Trinidad  Barrackpore · Chaguanas · Douglah
    Croisements        7 Pot Primo · Madballz · Naga × 7 Pod
    Nom trompeur       Elizabeth provient d’un Habanero Giant White.
    [Comparer les variétés]     [D’où vient cette information ?]

Maquette de travail. Ne pas attribuer une note commune ni une parenté certaine
à tout le groupe. Une fiche de variété conserve ses formes et ses notes.
Pour le second pilote, **Rocoto**, vérifier l’espèce dans chaque fiche, y compris
les noms locaux sans le mot Rocoto. Un nom seul ne suffit pas.

## Inventaire

Reproduire depuis la racine avec
`node scripts/build-family-candidates.mjs > docs/content/variety-families.json`.
Le [résultat](variety-families.json) confronte 26 pistes et quatre témoins au
référentiel et au relevé des semenciers du 22 septembre. Compter une forme par
couple identifiant et libellé de forme, un vendeur une seule fois par piste.
Les chiffres commerciaux incluent les identifiants sans fiche publiée.
Ils décrivent le relevé, pas nécessairement les stocks actuels. Des regroupements
automatiques anciens, comme « 7 pot » attribué à Bubblegum, demandent une relecture.

Le premier tri distingue les types (Rocoto, Jalapeño), les séries (NuMex, Sugar Rush)
et les croisements modernes (7 Pot). Écarter comme critères autonomes les couleurs
Black et Red, le terme générique Ají et l’origine Trinidad. Garder les autres pistes
à examiner. Les statistiques se chevauchent.

## 7 Pot · 33 fiches examinées

Les preuves sont les notices `sources/guide/varietes/<identifiant>/sources.md`
et les fiches du catalogue. Ce tri porte sur les déclarations, souvent commerciales,
sans validation génétique. Les alias ne créent pas de nouvelles fiches.

| Traitement proposé | Fiches | Motif |
| --- | --- | --- |
| Types et sélections à présenter ensemble | 7-pot-barrackpore, 7-pot-chaguanas, 7-pot-douglah, 7-pot-jonah, 7-pot-rennie, 7-pot-yellow, 7pot-brainstrain | Les notices relient explicitement le type ou sa sélection à Trinidad. |
| Croisements à présenter séparément | 7-pot-primo, 7-pot-katie, 7-pot-lava, 7-pot-lucy, 7-pot-madballz, 7-pot-nebru, 7-pot-prigo, 7-pot-shardana-bbg7, carbon-bhut-7-pot, madballz-chocolate-7-pot-burgundy, naga-7-pod | Au moins un parent déclaré relève du groupe. Pour Katie, l’identité précise du parent est discutée. Pour Carbon Bhut, ne pas déduire une origine du qualificatif commercial. |
| Homonyme à écarter | 7-pot-elizabeth | L’obtenteur décrit une sélection de Habanero Giant White. |
| Parenté à préciser | 7-pot-cinder, 7-pot-guty, 7-pot-infinity, bbg7-mamp, defcon | Ascendance indirecte, semis surprise, croisement spontané ou récits divergents. Infinity n’apparaît ici que grâce aux données d’identification. |
| Formes et lignées à départager | 7-pot-brown-gravedigger, 7-pot-bubblegum, 7-pot-burgundy, 7-pot-congo, 7-pot-congo-sr-gigantic, 7-pot-ivory, 7-pot-lobotomy, 7-pot-orange-sr-gigantic, 7-pot-slimer | Vérifier les couleurs, synonymes et sélections avant de relier ces fiches. Ne créer aucune lignée à partir d’un suffixe de couleur. |

L’identifiant supplémentaire `7-pot-sr` reste hors des 33 fiches publiées.
Les deux ajouts par rapport au relevé des 31 noms et alias sont Infinity et Naga × 7 Pod.
La publication attend la vérification des groupes, des formes et des liens inverses.

## Rocoto · contrôle par espèce

    Air de famille · Rocoto
    Nom local          Locoto peut aussi désigner un rocoto.
    Exemples           Alberto’s Locoto · Ají Lucento · Cuencano
    Ce qui change      La forme du fruit et son nom d’une région à l’autre.
    À distinguer       Rocopica Cross, Large est un croisement.

Les 42 fiches repérées par le nom ou un alias portent toutes l’espèce
*C. pubescens*. Le filtre d’espèce en retrouve 11 autres. Le champ
`speciesCheck.pubescensOnly` indique les résultats supplémentaires du filtre,
sans préjuger de la pureté d’une lignée.

- Les [notes d’Ají Lucento](../../sources/guide/varietes/aji-lucento/sources.md)
  et [de Cuencano](../../sources/guide/varietes/cuencano/sources.md) décrivent des
  rocotos d’Équateur. Les garder avec les deux Locoto, JB Variegrande, Le Diable,
  les deux Minirocoto, Rocky Road et San Miguel de Tucuman comme dix pistes de plus.
- La [notice de Rocopica](../../sources/guide/varietes/rocopica/sources.md) décrit
  un hybride avec *C. cardenasii* recroisé avec un rocoto. Le présenter à part.
- Pour [Peron](../../sources/guide/varietes/peron/sources.md), la mise à jour du
  21 novembre apporte la fiche de semencier absente en septembre. Maintenir le
  niveau de preuve commercial.

Restent 52 candidats au type, à contrôler pour les synonymes et les formes avant
publication. Les huit identifiants sans fiche variété restent exclus de la liste.
