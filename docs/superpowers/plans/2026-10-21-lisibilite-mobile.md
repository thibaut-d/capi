# Lisibilité et mise en page mobile

Demande du propriétaire du 2026-10-21 : améliorer la séparation des contenus, alléger
l'interface, corriger les textes qui dépassent et l'ergonomie, en priorité sur téléphone.
Application des décisions existantes : [vision, § 3](../../product/vision.md),
[design system](../../decisions/0002-design-system-maison.md), specs du catalogue et du guide.

## Lecture attendue

En trois secondes : reconnaître la page et son action principale. Ensuite : distinguer
la navigation, la recherche, les réglages et les résultats. Dans une fiche, lire un
mot-clé puis sa valeur sans devoir suivre une colonne réduite à quelques lettres.
Les détails experts et leurs sources restent accessibles à la demande.

## Mise en forme

- Conserver le papier crème, Luciole et les accents rouges et verts ; réserver les
  effets de titre aux titres, limiter ombres et contours concurrents.
- Navigation avec cibles d'au moins 44 px et page courante identifiable ; navigation
  de l'application regroupée dans son propre panneau.
- Accueil : alignement à gauche et entrées pictogramme + titre + explication.
- Catalogue : quatre filtres visibles dans un panneau, actions et tri distincts,
  compteur séparé ; noms longs, notes, boutons et menus bornés par la carte.
- Guide : un espacement et un filet entre les liens, titre distinct du résumé.
- Fiche : mot-clé puis valeur sur la largeur disponible sur petit écran ; garder
  les valeurs à droite lorsque la largeur permet la lecture en trois colonnes.
- Titres adaptatifs, grilles réductibles et retours à la ligne sans masquage du
  contenu ; aucune correction par suppression du défilement horizontal du document.

## Réalisation et vérification

Captures initiales et maquette CSS examinées avant modification des composants
(`tmp/mobile-layout/`, hors git). Modifier les styles communs, sans ajout de
fonctionnalité, sans modification du contenu ni des règles métier.

La relecture a aussi révélé 35 illustrations déjà validées dans
`packages/content/images/guide/` mais absentes des URL publiques utilisées par le
guide. Un endpoint statique les publie à ces URL depuis les originaux existants,
sans duplication dans `public/` ni dans les bundles du navigateur. Un contrôle
HTTP couvre les images des sept pages du parcours.

Contrôle navigateur : 320, 375, 390, 768 et 1280 px, français et anglais, catalogue avec
filtres ouverts, fiche avec détails ouverts, guide, comparaison, formulaire et app.
Vérifier les débordements du document et des conteneurs de lecture, les cibles
tactiles et le clavier. Actualiser les références visuelles après inspection.
Exécuter les neuf commandes du gate ; rapporter les obstacles éventuels sans
modifier les fichiers des autres sessions. Commit explicite puis push.

## Résultat de la réalisation

Styles partagés corrigés ; actions des cartes regroupées sur une ligne ; 35 images
du guide publiées depuis leurs originaux ; dix références visuelles actualisées.
Relecture des captures mobiles, du parcours illustré, des filtres ouverts, de la
fiche et de ses rails d'ordinateur. Les contrôles de largeur couvrent aussi
375 px : à cette largeur, la navigation passe en deux rangées équilibrées.

Validation locale : lint, typage, 552 tests unitaires, 70 tests navigateur,
contenu (aucune erreur),
références, jetons et build réussis. Lighthouse : performance 93/98/100 et
accessibilité 100/100/100 pour catalogue/fiche/application ; SEO 100 sur les deux
pages publiques, avertissement attendu sur l'app volontairement non indexable.

Hors de ce chantier : le contrôle séparé `check-variety-ids.mjs` signale 17 dossiers
de sources déjà présents hors référentiel et quatre alias historiques. Aucun
identifiant de contenu n'est créé ou changé ici ; les fichiers de contenu en
cours de modification dans d'autres sessions restent intacts.
