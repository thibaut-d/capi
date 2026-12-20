# Charte graphique de Brindilo

**Document d'autorité sur le rendu**, posé le 2026-11-05 après la remarque du propriétaire : « J'étais
parti sur un catalogue haut de gamme et le résultat est enfantin ; les illustrations semblent sorties
d'un livre pour enfants alors que je voulais des photos ou du photoréaliste généré. » Il applique la
[vision](../product/vision.md) § 3 : *premium, jeune, naturel, moderne, collectionnable, jamais
infantilisant.* Décision : [ADR 0009](../decisions/0009-charte-premium-photorealiste.md).

Référence à regarder avant toute page ou toute image :
[reference/charte-2026-11/](reference/charte-2026-11/). Maquette de la traduction sur téléphone :
[mockups/charte-premium-fiche.html](mockups/charte-premium-fiche.html).

## 1. L'idée

Une revue d'horticulture qu'on a envie de garder, lisible par un lecteur dyslexique de 11 ans. C'est
**l'image et la typographie** qui parlent au jeune lecteur, jamais un style enfantin. Le fruit est la
vedette : une grande image réaliste, un nom immense, le reste en retrait.

**Test avant de livrer une page ou une image :** posée sur la table d'un adulte passionné, cette page
ressemble-t-elle à un beau catalogue ou à un cahier d'activités ? Au moindre doute, c'est refusé.

## 2. Images

| Rang | Source | Règle |
| --- | --- | --- |
| 1 | **Photo réelle sous licence libre** | toujours cherchée d'abord pour une variété, un symptôme, un ravageur ; licences acceptées, CC BY 2.0 et 2.5 comprises depuis le 2026-11-06, dans [images.md](../content/images.md) § 3 |
| 2 | **Photoréaliste généré** | quand aucune photo libre n'existe ; marqué « Générée » à l'écran, au même endroit que la licence d'une photo : en bas à droite de l'image |

**Interdit dans le contenu publié :** dessin à plat, contours épais, aquarelle, planche botanique,
rendu 3D de jouet, mascotte, et toute main d'enfant mise en scène. Les mains, quand il en faut, sont
des mains d'adulte ou gantées, cadrées serré. Le schéma reste permis quand une photo ne peut pas
montrer la chose (coupe de godet, cycle) : réaliste de matière, comme la coupe de pot de la référence
Stratiolaelaps, jamais un dessin d'enfant.

**Style commun des prompts** (à recopier en tête de chaque prompt, jamais en le raccourcissant) :

> Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible
> profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures
> des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire
> uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la
> page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de
> dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant.

**Exactitude.** Une image générée d'une variété nommée suit les données de sa fiche : couleur, forme,
taille, port, fruit dressé ou pendant. Elle est relue contre `fruit` et `plant` avant livraison, et refusée
si elle montre un autre piment. Pour un **symptôme ou un ravageur**, où l'image sert à reconnaître, la
photo réelle est exigée dès qu'elle existe ; une image générée y est marquée, et un organisme grossi porte
« Vue très agrandie », comme dans la référence.

**Traitement à l'écran.** L'image n'est jamais recouverte d'un voile ni enfermée dans un panneau de
couleur. Elle touche les bords de l'écran et se fond dans le papier. Peu d'images, mais grandes.

**Sans image.** Décision du propriétaire du 2026-11-29 (audit de rendu) : tant qu'une fiche n'a ni
photo ni image générée, on assume l'absence par la typographie, jamais par une image de remplacement.
Sur la fiche, le nom remplit la largeur et l'accroche monte. Sur une grille de cartes, le nom
immense prend la place de l'image, au même format, entre deux filets, et les cartes d'une même ligne
alignent leurs noms, leurs notes et leurs actions ; sur téléphone, la carte reste compacte. Les
portraits continuent d'arriver par lots, en priorité pour les fiches les plus consultées.

**Dessin indicatif de dernier recours (décision du propriétaire, 20 décembre 2026).** Une fiche de
variété peut afficher un croquis au crayon sur papier ivoire lorsque la recherche d’une photo libre
et plusieurs tentatives de portrait photoréaliste n’ont pas permis d’obtenir un résultat fidèle.
Lorsque les sources ne permettent pas d’engager une reconstitution fidèle, le dossier de sources
consigne les pistes examinées et les caractéristiques encore incertaines. Le croquis évoque le piment
sans lui attribuer une forme, une taille ou une couleur non documentée. Le cartouche
« Dessin indicatif · généré » signale cette limite sur la fiche et les cartes. Une photo libre ou un
portrait photoréaliste fidèle remplace le croquis dès que les sources le permettent. Cette exception
s’applique notamment à Goan Hot Sweet, Kerela Kerela, Rocoto Choco Grande et Rocoto Puerto Rico Red.

## 3. Typographie

| Rôle | Police | Usage |
| --- | --- | --- |
| Nom et grands titres | **Montserrat** 900, capitales, très serré | le nom remplit la largeur de l'écran |
| Une ligne forte par page | **Kaushan Script**, rouge piment, légèrement inclinée | l'accroche ; les mots Forces et Faiblesses |
| Annotation sur une image | **Caveat** 600 | une ou deux par page, reliée au sujet par une flèche fine |
| Titres de section | **Montserrat** 800, capitales espacées, trait de pinceau rouge dessous | jamais de bandeau rempli |
| Lecture | **Luciole** | inchangée, choisie pour la dyslexie |

Sortent du site : Anton, Permanent Marker, Oswald. La marque Brindilo n'est pas écrite au pinceau : elle
reste discrète, le nom de la variété est la vedette. Le pinceau ne vaut que si on s'en prive : **une seule
ligne au pinceau par écran**.

Le corps ne descend jamais sous 16 px. Seuls passent à 14 px : la provenance d'une image, l'espèce au-dessus du nom,
les libellés des onglets, sous leur pictogramme ; le texte d'un badge rond, à 12 px au plus serré. Toute commande
fait au moins 44 px de haut. Les exemples du
propriétaire sont des affiches A4 très denses : on en reprend le **langage**, jamais la densité. Sur
téléphone, la vision fait foi : une colonne, très grandes polices, une idée à la fois.

## 4. Couleurs

| Jeton proposé | Valeur | Rôle |
| --- | --- | --- |
| Ivoire | `#F8F3E8` | le papier, la seule surface des pages |
| Encre | `#0D0D0D` | titres et texte |
| Gris chaud | `#5A564E` | précisions |
| Filet | `#D9D1BF` | séparations |
| Piment | `#C5161D` | accent principal, plus profond que le rouge actuel |
| Feuille | `#1E6B2E` | forces, réussite |
| Soleil | `#E9A400` | précocité, repères |

Pas de grands aplats de couleur, pas de dégradés décoratifs. La couleur vient des images.

## 5. Composition

- **Filets plutôt que cartes.** Les infos sont posées sur le papier, séparées par un filet. La carte blanche
  arrondie est réservée à ce qui se manipule : un résultat, une action.
- **Notes en pictogrammes** : cinq cœurs, piments, éclairs, pousses ou paniers, puis la valeur en grand.
  Plus de pastilles jaunes identiques pour toutes les notes.
- **Pictogrammes SVG dessinés, unis et recolorables.** Plus aucun emoji dans l'interface : les emoji changent
  d'un téléphone à l'autre et donnent à eux seuls l'air enfantin. L'[ADR 0002](../decisions/0002-design-system-maison.md)
  prévoyait déjà ces SVG et [images.md](../content/images.md) § 5 les laissait en cible non réalisée.
- **Annotations et vignettes rondes** : une flèche fine et quelques mots à la main ; une vignette ronde pour
  un détail ou une vue agrandie.
- **Motif végétal gravé**, très pâle, à la manière des feuilles en marge des exemples : seulement s'il est
  fin. Une forme grossière est pire que rien.
- **Pas de bouton jaune criard ni de pastille en sucre d'orge** : un seul accent par écran.
- **L'accueil oriente, il ne répète pas le catalogue** (décision du propriétaire du 2026-11-29,
  audit de rendu) : trois portes, une idée à la fois. D'abord « Commencer », le parcours débutant,
  en grand avec sa photo ; puis six variétés notées faciles qui ont une vraie photo, et le lien vers
  tout le catalogue ; puis le guide et Mon jardin.
- **Le premier écran de l'accueil porte l'action** (décision du propriétaire du 2026-12-03, revue sur
  téléphone) : le nom, l'accroche, la photo du parcours « Commencer » et son bouton, sans photo décorative
  avant. Une seule grande image par écran, jamais deux images empilées.
- **Provenance discrète** (même décision) : « Générée » ou la licence reste au coin bas droit de l'image,
  en 14 px, graisse normale, sur un voile semi-transparent ; elle ne doit pas se lire avant l'image.
- **Barre d'onglets au ton du papier** (même décision) : fond ivoire, filet fin en haut ; un libellé trop
  long pour sa colonne passe à la ligne au lieu de déborder ou de descendre sous 14 px, même quand le
  téléphone agrandit le texte.

## 6. Ce qui reste

PICTO + MOT-CLÉ + VALEUR, 3 à 5 informations par section, une colonne au téléphone, détail à la demande,
mention « Générée », contrôles de contraste et d'accessibilité : ces règles ne changent pas.
Les **contenus** des exemples (doses, valeurs de biochar, seuils) ne sont pas vérifiés : ils ne servent
jamais de source.

## 7. État

Réalisé le 2026-11-05 : jetons et polices, héros de fiche, pictogrammes SVG et notes, filets à la place des cartes,
carte de catalogue, accueil, guide. Les images suivent par lots :

- **Vraies photos libres** posées sur 30 emplacements de fiches et 14 écrans du guide, retenues image par image.
- **94 images photoréalistes générées livrées le 2026-11-06** : le pilote de six images, puis les 88 restantes
  (31 pour le guide et 57 fiches). Les 34 images du guide sont actives ; les 60 portraits remplacent leurs planches peintes.
  Prompts réellement utilisés et statuts dans [TODO-IMAGES.md](../../TODO-IMAGES.md), provenance et dimensions dans le manifeste.
