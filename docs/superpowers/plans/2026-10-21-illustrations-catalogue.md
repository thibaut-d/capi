# Illustrations du catalogue

Demande du propriétaire du 2026-10-21 : créer les illustrations qui manquent aux
fiches. Inventaire initial des fiches versionnées : 97 fiches, dont 96 commerciales ;
84 fiches commerciales sans image principale. Les créations de contenu non
versionnées des autres sessions ne font pas partie de cet inventaire.

## Besoin du lecteur et rendu

Reconnaître les grandes différences entre les piments dès le catalogue : forme,
couleur, peau, orientation des fruits. Retrouver cette illustration en grand dans
la fiche. Une image principale par variété, recadrable en vignette carrée ; pas de
nouvelle coupe ni de plante entière lorsque leur anatomie ou leur port sont inconnus.

Illustrations botaniques réalistes sur ivoire, sans texte intégré, fruits frais
avec quelques feuilles. Les variantes de couleur distinctes ne sont pas mélangées
sur une seule plante. Les stades de maturation documentés peuvent coexister.
Les proportions sont illustratives : aucune image générée ne sert de preuve de
taille, de rendement ou d'identification fine. La mention localisée « Image générée »
est visible sur la carte et la fiche, y compris le rail et la comparaison.

Les photos existantes sont conservées. Pepper X, fiche d'information sans phénotype
assez documenté dans le dépôt, conserve son aplat plutôt qu'une représentation inventée.

## Production et provenance

Une entrée par image avant génération dans `TODO-IMAGES.md` (liste de travail locale).
Le prompt exact est conservé au manifeste `packages/content/images.json`, avec
licence `generated`, auteur Brindilo, dimensions finales et alt français/anglais.
Les fichiers WebP sont déposés dans `apps/web/public/images/varieties/<id>/` ; les
originaux générés sont conservés hors du dépôt. Génération par l'outil intégré.

Les formes et couleurs viennent des fiches et de leurs `sources.md`, complétées
par des lectures ciblées de semenciers lorsque le texte existant est insuffisant.
Ces annonces de vendeurs restent de niveau D ; les images sont des interprétations
et n'ajoutent aucune mesure ni aucun trait aux données de variété. Le relevé de
production décrit les références, choix de formes et candidats rejetés.

## Vérification et livraison

Contrôle de chaque image, puis du catalogue, d'une fiche, du rail et de la comparaison
à 320/375/390/1280 px. Vérifier les liens image, la mention de provenance, les tailles
de téléchargement, l'absence de débordement et la conservation des photos.
Gate complet, commit avec chemins explicites, push et vérification du déploiement.

## Réalisation du 2026-10-22

84 WebP de 960 × 1200 intégrés : 9,13 Mo au total, fichier maximal de 145 ko.
Neuf premiers candidats corrigés après contrôle des couleurs, feuilles et formes.
Les 12 images principales antérieures et la fiche Pepper X sont conservées.
La provenance est affichée dans les cartes, le rail, le héros et la comparaison,
en français et en anglais. Pour une illustration générée, le héros présente le
dessin entier à côté du texte, puis sous le texte sur petit écran ; aucun voile
coloré n'en masque les couleurs.

Les planches de contrôle et captures locales sont dans `tmp/variety-images/`.
La provenance pérenne et les limites sont dans
`docs/content/variety-illustrations-2026-10-21-sources.md` et le relevé JSON associé.
Les autres sessions conservent leurs créations non versionnées et leurs documents.

Validation : lint, types, 553 tests unitaires, validation du contenu, références,
jetons, build et budgets Lighthouse réussis. Le SEO de `/app` garde l'avertissement
prévu pour sa page `noindex`. La capture catalogue a été relue : le carré vide
du premier Aji Amarillo est remplacé par son illustration et le nom retrouve son
espacement normal. La référence visuelle correspondante est actualisée.

Le contrôle supplémentaire `check-variety-ids.mjs` retrouve les 17 dossiers source
absents du référentiel et les quatre alias préexistants, également constatés avant
ce chantier. Aucun nouvel identifiant n'est créé par cette livraison.

Gate local final : neuf commandes réussies, dont 553 tests unitaires et 71 tests
Playwright. Le test ajouté charge les 84 nouveaux fichiers, contrôle la provenance
française/anglaise, les largeurs 320/375/390/1280 et axe sur fiche et comparaison.
Une passe intermédiaire de Playwright pendant la reconstruction Lighthouse avait
rencontré des pages transitoirement absentes ; la passe séquentielle finale est verte.
