# Sources — Collections

Sources pour construire les classements et sélections (piquant, précocité, compacité, tolérance au
froid, variétés d'ornement). Les collections sont des vues calculées sur les fiches variété : ces
sources servent à vérifier/compléter les traits utilisés par les requêtes (`scores`, `traits`,
`chili.scovilleShu`), pas à écrire une liste à la main. Toutes les URLs ci-dessous ont été ouvertes
avec WebFetch et lues.

## Référence SHU (piquant)

- [PepperScale — Hot Pepper List](https://www.pepperscale.com/hot-pepper-list/) — site spécialisé (anglais)
  · Droits : **inspiration seule** (© PepperScale)
  · Collections : « Doux · modérés · forts · très forts · superhots », « Les plus forts du monde »
  · Ce qu'on y prend : SHU min/max/médian comparables entre variétés (base déjà utilisée dans
    `sources/guide/varietes/sources.md`), sert à trancher les tranches de piquant.

- [NMSU H-237 — Measuring Chile Pepper Heat](https://pubs.nmsu.edu/_h/H237/index.html) — publication universitaire (Nouveau-Mexique, anglais)
  · Droits : **réutilisable pour un usage éducatif** (reproduction libre en contexte éducatif, citer NMSU)
  · Collections : « Doux · modérés · forts · très forts · superhots », mode expert de tout classement SHU
  · Ce qu'on y prend : méthode HPLC comme référence de fiabilité pour qualifier un chiffre SHU
    (mesuré vs estimé) dans les classements.

## Compacité, précocité, tolérance au froid

- [Chile Pepper Institute (NMSU)](https://cpi.nmsu.edu/) — institution (Nouveau-Mexique, anglais)
  · Droits : **inspiration seule** (© NMSU, pas de licence ouverte affichée)
  · Collections : « Piments pour saison courte », « Les plus précoces… », « Piments qui résistent à un gel léger »
  · Ce qu'on y prend : cultivars documentés par le programme de sélection NMSU, base pour vérifier
    précocité et adaptation climatique d'une variété avant de la classer.

- [Fatalii's Empire — Growing chile peppers](https://fatalii.net/Growing_chile_peppers/) — sélectionneur finlandais (anglais)
  · Droits : **inspiration seule** (© Fatalii.net, tous droits réservés)
  · Collections : « Piments pour saison courte », « Piments pour bonchi », « Piments pour lumière limitée »
  · Ce qu'on y prend : conseil explicite pour climat froid/saison courte (« mieux vaut être trop tôt que
    trop tard »), et la technique bonchi (pied mère taillé, hiverné, repris chaque année) comme critère
    de sélection pour la collection « Piments pour bonchi » (`traits.pruningTolerance = high` +
    `traits.perennial`).

- [All-America Selections — Peppers](https://all-americaselections.org/?s=pepper) — organisme de trial nord-américain (anglais)
  · Droits : **inspiration seule** (© All-America Selections)
  · Collections : « Les plus compacts », « Piments pour petits pots », « Piments pour mini-hydro de comptoir »
  · Ce qu'on y prend : primés testés en essais comparatifs indépendants — **Quickfire F1** (type thaï,
    « compact pour la culture en pot, grande valeur ornementale ») et **Pot-a-peño F1** (jalapeño nain
    « pour pots et paniers suspendus, sans tuteur ») confirment directement deux variétés déjà dans la
    liste (`quickfire`, `jalapeno-pot-a-peno`) comme candidates fortes aux collections compacité/petit
    pot ; utile aussi pour croiser d'autres primés (Wildcat, San Joaquin, Dragonfly) non présents dans
    la liste actuelle.

## Variétés d'ornement

- [Missouri Botanical Garden](https://www.missouribotanicalgarden.org/) — jardin botanique et service de vulgarisation (États-Unis, anglais)
  · Droits : **inspiration seule** (© 2018–2026 Missouri Botanical Garden, tous droits réservés)
  · Collections : « Les plus décoratifs », entrée `plant.decorative` des fiches variété
  · Ce qu'on y prend : autorité de référence en vulgarisation horticole nord-américaine pour les
    Capsicum annuum ornementaux ; la fiche Plant Finder dédiée (sous-domaine `plantfinder.mobot.org`)
    n'a pas pu être ouverte (certificat SSL invalide côté serveur au moment de la recherche) — à
    retenter plus tard pour des données précises (hauteur, port, exposition) variété par variété.

- [All-America Selections — Peppers](https://all-americaselections.org/?s=pepper) — organisme de trial nord-américain (anglais)
  · Droits : **inspiration seule** (© All-America Selections)
  · Collections : « Les plus décoratifs »
  · Ce qu'on y prend : **Quickfire F1** est explicitement crédité d'une « valeur ornementale
    considérable » en plus de sa compacité — double usage pour cette variété dans les collections.

## Variétés pour saison courte (recherche ciblée pleine terre, angle 4, 2026-09-18)

Détail complet dans [`piments-pour-saison-courte/sources.md`](piments-pour-saison-courte/sources.md) :
précocité chiffrée (jours à maturité) chez Johnny's Selected Seeds, Territorial Seed Company, Real
Seeds UK et Frosty Garden (climat subarctique) ; variétés traditionnelles françaises/européennes de
plein champ tempéré (piment de Bresse, Doux des Landes, Gorria, Anglet, Kurtovska Kapia bulgare) ; mise
en garde sur le rocoto (*C. pubescens*), souvent classé « résistant au froid » mais dont le cycle mesuré
au Pérou est de 207 à 296 jours — pas un candidat « saison courte » malgré sa tolérance au froid.
Aucune source française/YouTube auvergnate spécifique trouvée pour les fiches brouillon « 12 piments
favoris pour l'Auvergne » ; ces classements restent non sourcés au-delà de l'estimation par traits.

## Sources tentées sans succès (à retenter plus tard)

`chiliworld.com` (contenu non récupérable par WebFetch, aucune information extraite) et la page
`plantfinder.mobot.org` du Missouri Botanical Garden (certificat SSL invalide) n'ont pas pu être lues
— ne pas les citer avant relecture réussie. Pas de source finlandaise/scandinave dédiée à la saison
courte trouvée au-delà de Fatalii.net (basé en Finlande) ; à chercher : forums chili scandinaves,
Nordic Chilifestival.
