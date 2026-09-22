# Semenciers et boutiques de graines de piment en France — relevé du 2026-09-22

**But.** Le relevé de septembre (chantier 2, étape 1) portait sur quinze semenciers-producteurs
européens dont quatre français. Le propriétaire a demandé un balayage plus large : **toutes les
entreprises françaises qui vendent des graines de piment** (pas les particuliers). Chaque URL
ci-dessous a été ouverte le 2026-09-22 (urllib avec en-tête de navigateur, ou
`scripts/fetch-with-chrome.mjs` quand le site refusait) ; les plateformes et les flux publics ont été
sondés par `tmp/probe-feeds.py` et le comptage « piment » des flux par `tmp/count-fr-chili.py`.
Rien ici ne vient d'un extrait de moteur de recherche seul : ce qui n'a pas pu être ouvert est noté
comme tel.

**Ce que « type » veut dire** (référentiel `suppliers.json`, structure v4 § 4.7) : `producer` cultive
et multiplie ses propres graines ; `reseller` a un catalogue propre mais achète ses lots ; les places
de marché ne comptent jamais. Le niveau d'une lignée (courante / spécialité / rare) se calcule sur ces
deux premiers rôles : **ajouter ces vendeurs déplacera des niveaux**, c'est une décision à prendre
avant de lancer le relevé (étape 2 du chantier 2).

## 1. Spécialistes du piment (déjà au référentiel)

| Maison | Où | Rôle | Ce qui a été lu |
|---|---|---|---|
| [CoqHot](https://www.coqhot.com/shop/) | Région nantaise | producteur | déjà relevé (flux WooCommerce) ; le plus gros producteur français du relevé |
| [Inferno Peppers](https://www.inferno-peppers.fr/categories/graines) | Prunay (Marne) | producteur | déjà relevé ; « plus de 300 variétés cultivées sans pesticide depuis 2016 » (page d'accueil) |
| [Passion Piment — La Maison du Piment](https://www.passionpiment.com/en/graines-de-piments) | La Réunion | producteur | déjà relevé ; créations maison (PHR v.1, Reaper Lava Volcano) |
| [Capsicums.fr](https://www.capsicums.fr/graines-plants-de-piments/) | France | revendeur | épicerie fine piment depuis 2012, graines et plants ; pas de flux public lisible |
| [Graines Piment](https://grainespiment.com/) | Nouvelle-Aquitaine | producteur | ferme, « variétés anciennes, gastronomiques, rares » ; boutique fermée au 2026-09-19, site toujours en ligne |

## 2. Trouvés le 2026-09-22 — boutiques à gamme piment réelle

Flux public = lisible tel quel par `scripts/survey-seed-catalogues.mjs` (adaptateurs `woo` et
`shopify`). Le compte « piment » est celui du flux ou de la page de catégorie, lu le 2026-09-22.

| Maison | Où | Rôle | Piments | Plateforme / flux |
|---|---|---|---|---|
| [Graines Baumaux](https://www.graines-baumaux.fr/169904-graines-de-piments-tres-forts) | Nancy (54) | revendeur | 106 réf. dans la seule catégorie « très forts » | PrestaShop, pas de flux |
| [Graines de Folie](https://grainesdefolie.com/95-piments) | France | revendeur | 106 réf. | PrestaShop, pas de flux |
| [Boutique Végétale](https://www.boutique-vegetale.com/) | France | revendeur | 57 réf. | **WooCommerce, flux public** |
| [Graines et Bio](https://www.graines-et-bio.fr/graines-de-poivron-et-piment) | France | revendeur | 47 réf. (marques Sativa, Ernest Turc, Vilmorin, Sainte Marthe) | PrestaShop |
| [Alsagarden](https://www.alsagarden.com/) | Alsace | revendeur | 35 réf. | **WooCommerce, flux public** |
| [enGraineToi](https://www.engrainetoi.com/50-piment) | France | revendeur | 33 réf. | PrestaShop |
| [Graines-Semences](https://www.graines-semences.com/556-piments-poivrons-paprika-capsicum) | France | revendeur | 32 réf. | PrestaShop |
| [La Bonne Graine](https://www.labonnegraine.com/424-graines-piments) | France (depuis 2008) | revendeur | « + de 30 variétés », 30 réf. | PrestaShop |
| [Graines de Bambous](https://www.graines-de-bambous.fr/boutique/graines-du-potager/graines-de-piments/) | France | revendeur | ~27 noms lus sur la page | autre |
| [La Ferme de Sainte Marthe](https://www.fermedesaintemarthe.com/collections/piments) | Brain-sur-l'Authion (49) | producteur (en partie) + revendeur | 22 réf. piment/poivron | **Shopify, flux public** |
| [La Boîte à Graines](https://www.laboiteagraines.com/categorie-produit/legumes/piments/) | Vendée (85), GAEC, AB | producteur | 20 réf. bio | **WooCommerce, flux public** |
| [Ferme du Bois Taillis](https://www.ferme-du-bois-taillis.fr/boutique/semences-potageres/legumes-fruits-graines/piments-graines) | Sarthe (72) | producteur | gamme courte lue sur la page | autre |
| [Grelin Graines](https://www.graines-grelin-grelinette.fr/) | Savoie, depuis 1928 | revendeur historique | 10 réf. (dont « Piment de la Bresse ») | **WooCommerce, flux public** |
| [Sauce-Piquante.fr](https://www.sauce-piquante.fr/) | France | revendeur | rayon graines confirmé (fiche Carolina Reaper) | PrestaShop, **403 aux agents** (lu via Chrome) |
| [Graines de Style](https://www.graines-de-style.fr/37-graines-de-piments) | Maine-et-Loire (49) | revendeur | 6 réf. seulement | PrestaShop |
| [Willemse France](https://www.willemsefrance.fr/collections/graines-de-piments) | Nord | revendeur (jardinerie) | 7 réf. piment/poivron dans le flux | **Shopify, flux public** |
| [Plants-Pro](https://plants-pro.com/) | France | revendeur pro (B2B et particuliers) | 8 réf. (surtout des plants) | **WooCommerce, flux public** |

## 3. Artisans semenciers bio — producteurs, gamme piment courte

Repérés par l'annuaire des [Jardins du Coudré](https://lesjardinsducoudre.fr/content/10-artisans-semenciers-france)
(liste des artisans qui **produisent** leurs graines, ouverte le 2026-09-22) puis vérifiés un par un.
Gammes courtes (5 à 20 piments) mais variétés souvent absentes des catalogues spécialisés : piments
doux régionaux, variétés paysannes, sélections d'altitude.

| Maison | Où | Lu le 2026-09-22 |
|---|---|---|
| [Kokopelli](https://kokopelli-semences.fr/fr/c/semences/potageres/legumes-fruits/piments) | Ariège | 227 produits dans le rayon piments/poivrons — déjà au référentiel, **403 aux agents** hors session Chrome |
| [Le Biau Germe](https://biaugerme.com/) | Lot-et-Garonne, depuis 1981 | site en JS, gamme piment à ouvrir via Chrome |
| [Germinance](https://www.germinance.com/) | Maine-et-Loire, depuis 1995, réseau Demeter | page d'accueil lue, catalogue piment à retrouver |
| [Mille Variétés Anciennes](https://www.millevarietesanciennes.org/) | Loir-et-Cher, conservatoire | 5 réf. dans le flux (« Long des Landes », « de Navdanya ») ; **flux WooCommerce public** |
| [La Graine Libre](https://www.graine-libre.com/) | Aude | 5 réf. (Jalapeño, Bonnet d'Évêque, Espelette Gorria) ; **flux WooCommerce public** |
| [Le Potager de Santé](https://www.lepotagerdesante.com/) | Hérault (Pascal et Rachel Poot) | boutique PrestaShop, solanacées sélectionnées sans arrosage |
| [Jardin'enVie](https://www.jardinenvie.com/) | Drôme | artisan semencier collectif, site vitrine |
| [Agrosemens](https://www.agrosemens.com/) | Aix-en-Provence | catalogue pro bio ; rayon piment vide au 2026-09-22 (saison) |
| [Essem'Bio](https://www.essembio.com/) | Gers | gamme pro (750 variétés), gamme amateur « anecdotique » selon l'annuaire |
| [Graines del Païs](https://www.grainesdelpais.com/) | Aude | **domaine injoignable au 2026-09-22** (DNS), à retenter |
| [Le Potager d'un Curieux](https://lepotagerduncurieux.org/) | Vaucluse | le `.org` sert aujourd'hui un blog sans rapport ; l'association est référencée en `.fr` par l'annuaire, à vérifier |

Autres artisans de l'annuaire, gamme piment non vérifiée : Les Jardins du Coudré (79), Les Jardins de
Haute Auvergne (15), Les Graines dans le Vent (17), Pensez Sauvage (42), Le Jardin de Tantugou (65),
Pépinière des Carlines (12), Potage et Gourmands (18), Les Jardins du Largue (04), La Ferme de
Rocanadel (24), L'Aubépin (49), Le Jardin aux Graines (38), Des Racines et des Graines (07), De mains
en semences (07), Le Jardin des Thorains (89), Graines de Troc (17), Graines Rebelles (33), Histoire
de Semence (79), Le Potager nourricier (22), Graines de Liberté (29).

## 4. Maisons historiques et semenciers généralistes

[Ernest Turc](https://www.ernest-turc.com/) (Angers, depuis 1912, « créateur, producteur et
distributeur »), [Graines Bocquet](https://www.graines-bocquet.fr/) (Nord),
[Les Doigts Verts](https://www.lesdoigtsverts.com/) (Gironde, vente en jardinerie uniquement),
Vilmorin (page piment non trouvée à l'adresse essayée), [La Semence Bio](https://www.lasemencebio.com/)
(**403**), [Les Graines de France](https://www.lesgrainesdefrance.com/graine-de-piment/index.html)
(**403**). Tous vendent quelques piments ; leur intérêt pour le catalogue est la **disponibilité en
France**, pas la nouveauté variétale.

## 5. Piment d'Espelette AOP — ne vendent pas de graines

[La Maison du Piment](https://www.lamaisondupiment.com/content/55-producteur-piment-espelette) et
[La Ferme aux Piments](https://www.lafermeauxpiments.com/la-ferme-aux-piments/) (Saint-Pée-sur-Nivelle,
famille Diharce depuis 1998) ont été ouvertes : elles produisent la poudre et les cordes sous AOP et
**gardent leurs graines pour leur propre semis** (« nos propres graines issues de la sélection »).
Aucune vente de semences au public. À citer comme source sur la variété Gorria, pas comme vendeur.

## 6. Hors France, trouvé en chemin

[Royal Chili](https://royalchili.com/fr/12-graines-de-piment) : 137 références de graines, boutique
**italienne** (mentions légales et tunnel de commande en italien) avec une façade en français — à
traiter comme semencier italien, pas français. [Semailles](https://www.semaille.com/fr/693-piment) est
belge.

## Ce qu'il faut en faire (étape 2 du chantier 2)

1. **Neuf boutiques françaises ont un flux public** immédiatement lisible par le script de relevé :
   `boutique-vegetale`, `alsagarden`, `laboiteagraines`, `fermedesaintemarthe`, `millevarietes`,
   `grainelibre`, `grainesgrelin`, `willemse`, `plants-pro` (plateformes `woo` / `shopify`). Les
   ajouter à `SITES` dans `scripts/survey-seed-catalogues.mjs` est une ligne chacune.
2. **Les PrestaShop** (Baumaux, Graines de Folie, enGraineToi, La Bonne Graine, Graines-Semences,
   Graines de Style, Graines et Bio, Agrosemens, Sauce-Piquante) demandent soit un adaptateur
   `presta`, soit le relevé HTML (`scripts/survey-seed-catalogues-html.mjs`).
3. **Décision à prendre avant de lancer** : ces maisons sont surtout des **revendeurs**. Les compter
   dans le nombre de vendeurs d'une lignée fera monter des variétés de « rare » à « spécialité » ou
   « courante » — ce qui est juste du point de vue du jardinier français, mais change les niveaux
   déjà écrits. À trancher avec le propriétaire.
4. **Intérêt variétal réel** : les artisans bio (piments doux régionaux : Long des Landes, Piment de
   la Bresse, Doux d'Anglet, Gorria) apportent des lignées que les spécialistes superhot n'ont pas.
