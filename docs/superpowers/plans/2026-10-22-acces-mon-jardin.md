# Accéder à son espace depuis le site

Demande du propriétaire du 2026-10-22 : retrouver ses setups, ses graines possédées
et ses envies depuis le menu. Le menu public ne montre actuellement que le contenu.

Ajouter « Mon jardin » dans la navigation commune, sur toutes les pages, vers
`/app/`. L'application possède déjà ses entrées « Mes lieux de culture » et
« Mes graines » ; cette dernière contient les envies et les graines possédées.
Le fonctionnement de l'accueil personnel reste celui de la spec parcours du
jardinier : Chez moi sans plant, Mes plantes ensuite. Aucun nouvel écran nécessaire.

Maquette avant code : `docs/design/mockups/acces-mon-jardin.html`. Sur mobile,
la marque et l'accès personnel occupent la première ligne ; les quatre entrées
de contenu se répartissent ensuite sur deux lignes. L'accès personnel reste visible
sans ouvrir un menu. Sur ordinateur, il complète la barre existante.

Contrôler le chemin catalogue → Mon jardin → graines et lieux, le repère actif,
fr/en, les cibles tactiles et le rendu à 320/375/390/768/1280 px. Vérifier les noms
des lieux dans la destination. Gate complet, commit propre, push et déploiement.

## Réalisation et vérification

Entrée fr/en ajoutée à la navigation commune, ordre du clavier cohérent avec
l'ordre visuel. Le repère actif couvre aussi les URL internes `/app/*` ouvertes
directement. Les noms de setups utilisent leur largeur normale dans la liste,
sans la colonne de pictogramme des listes du guide.

Les neuf commandes locales passent : lint, types, 554 tests unitaires, contenu,
références, jetons, build, 75 tests navigateur (passe finale à deux workers) et
Lighthouse. Huit références visuelles du menu ont été relues et actualisées.
Captures et journaux : `tmp/garden-access/`. Le contrôle supplémentaire des slugs
retrouve les 17 dossiers source hors référentiel et quatre alias déjà connus ;
aucun nouvel identifiant n'est introduit ici.
