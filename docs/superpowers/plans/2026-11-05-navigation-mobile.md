# Gabarit et navigation au téléphone

Demande du propriétaire du 2026-11-05 : améliorer le graphisme et l'ergonomie du gabarit et de la
navigation, en particulier sur mobile. Questions sautées à sa demande : les choix ci-dessous sont ceux
de l'agent, à corriger sur simple remarque. Remplace la disposition mobile du
[plan du 2026-10-22](2026-10-22-acces-mon-jardin.md) ; sa règle reste tenue : Mon jardin est visible
sans ouvrir de menu.

## Constat, à 390 px

- Le menu occupait 157 px en haut de chaque page, puis disparaissait au défilement : plus aucune
  navigation au milieu d'une fiche de 8 000 px ou d'un catalogue de 68 000 px.
- Dans Mon jardin, deux menus empilés : le titre arrivait à 399 px, presque la moitié de l'écran.
- Le glossaire, qui compte une entrée, pesait autant que le catalogue.
- Aucun moyen de changer de langue sur le site public.
- Aucun sommaire sur une fiche au téléphone ; actions d'une fiche éparpillées.
- Le premier piment du catalogue n'apparaissait pas dans le premier écran utile.
- `--color-sun-yellow` n'existe pas : l'état sélectionné de trois groupes de boutons était invisible.
- Le lien Catalogue de l'application forçait le français.

## Décisions

- **Quatre onglets fixés en bas au téléphone** : Catalogue, Guide, Recherche, Mon jardin, en
  PICTO + MOT, avec les pictogrammes déjà employés sur le site. À partir de 700 px, barre en haut, sans
  pictogrammes. Un seul `<nav>` dans le HTML, sans JavaScript. L'onglet reste actif dans les sous-pages.
- **Marque en petit, qui défile avec la page**, dans la police brossée ; absente à l'accueil du
  téléphone, où le grand titre la dit déjà.
- **Pied de page** pour ce qui ne mérite pas un onglet : Glossaire et langue, la même page dans l'autre
  langue. Dans l'application : Glossaire et Réglages, qui contiennent le choix de la langue.
- **Sous-menu de Mon jardin en pastilles** sur deux rangées : Mes plantes, Chez moi, Mes graines, Mes
  lieux de culture.
- **Fiche** : un bloc d'actions unique sous le héros ; bouton Sommaire au-dessus des onglets, jusqu'à
  1 024 px, où le rail de gauche prend le relais.
- **Accueil** : illustration existante en héros ; entrées en tuiles de deux par deux au téléphone.
- **Catalogue** : filtres resserrés sur deux lignes, le premier piment entre dans le premier écran.

## Corrigé en chemin

Le pied de page a rendu visible un défaut ancien : au chargement du catalogue, l'îlot masquait toutes
les cartes faute d'index, puis les retriait, l'ordre du serveur étant alphabétique. Les cartes restent
désormais affichées, partent du serveur dans l'ordre par défaut (goût, avec `sortCatalogue`) et la
place des filtres est réservée.

## Complété le 2026-11-06

Le point sur la navigation a relevé trois manques, corrigés avec l'accord du propriétaire :

- **Anglais dans Mon jardin** : le menu commun restait en français et renvoyait au site français. Le gabarit porte
  les deux versions, appliquées par `lib/site-chrome.ts`, y compris quand on change de langue dans les réglages.
- **Lien de retour** vers le niveau au-dessus, à droite de la marque au téléphone : fiches, classements, comparaison,
  parcours et pages de guide. Si l'on vient de cette page, il remonte l'historique : le catalogue retrouve ses filtres
  et sa position.
- **Repère du sous-menu de Mon jardin** : J'ai semé, Photo et un plant restent rattachés à Mes plantes, Nouveau lieu à
  Mes lieux de culture.

## Hors de ce chantier

- Une carte du catalogue reste haute au téléphone : le choix d'une carte compacte par défaut change le
  catalogue, c'est une décision à part.
