# Capi — vision produit

Texte du propriétaire, 2026-09-17, verbatim. C'est **la source du produit** : `SPEC.md` en dérive, la
[spec du socle](../superpowers/specs/2026-09-16-capi-foundation-design.md) s'y conforme. En cas de
conflit entre ce texte et une décision technique, ce texte gagne — ou il est modifié ici, en toute
connaissance de cause.

---

## 1. Vision

L'application aide l'utilisateur à répondre à trois questions :

Quoi planter ? Où ? Quand ?

Elle croise :

- espaces de culture ;
- contraintes réelles ;
- climat et saison ;
- graines disponibles ;
- préférences utilisateur ;
- catalogue structuré de variétés.

Puis elle accompagne simplement :

Découvrir → Planifier → Planter → Suivre → Diagnostiquer → Partager

La V1 est centrée sur les piments, mais le modèle doit pouvoir accueillir ensuite tomates, aubergines, basilics, fraises, etc.

---

## 2. Public cible

Deux niveaux de lecture doivent cohabiter.

Jeune utilisateur

Référence : 11 ans, dyslexique.

L'app doit être :

- plaisante ;
- très visuelle ;
- peu textuelle ;
- facile à comprendre sans vocabulaire technique.

Utiliser surtout :

- grandes images ;
- schémas ;
- pictogrammes ;
- scores ;
- microphrases ;
- comparaisons visuelles.

Utilisateur expérimenté

Référence : adulte connaissant déjà bien la culture.

Il doit pouvoir accéder aux détails :

- PPFD ;
- volumes ;
- températures ;
- Scoville ;
- précocité ;
- explication du scoring ;
- sources.

Principe :

« simple au premier regard, détaillé à la demande. »

---

## 3. UX mobile

Le smartphone est le support de référence.

Les contenus ne doivent pas être des fiches papier réduites.

Inspiration principale :

« Webtoon / défilement vertical »

Règles :

- une colonne ;
- très grandes polices ;
- peu de texte par écran ;
- une idée principale à la fois ;
- beaucoup d'espace ;
- illustrations fréquentes ;
- pas de tableaux larges ;
- pas de petits caractères.

Mieux vaut une fiche longue à faire défiler qu'une fiche dense.

Design :

- premium ;
- jeune ;
- naturel ;
- moderne ;
- collectionnable ;
- jamais infantilisant.

---

## 4. Catalogue de variétés

Le catalogue est la base de connaissance centrale.

Une variété est un objet unique utilisé par :

- fiches ;
- recherche ;
- filtres ;
- recommandations ;
- comparaisons ;
- Mes graines ;
- planification ;
- futurs contenus éditoriaux.

Une fiche peut contenir :

- identité ;
- espèce ;
- hauteur ;
- largeur ;
- port ;
- lumière ;
- températures ;
- froid / chaleur ;
- précocité ;
- saison courte ;
- volume racinaire ;
- petit contenant ;
- productivité ;
- difficulté ;
- goût ;
- usages ;
- couleur ;
- aspect décoratif ;
- forces ;
- faiblesses ;
- conseils ;
- photos ;
- sources.

Les critères doivent rester universels.

Ne pas stocker :

« adapté à 30 cm »
« adapté à l'Auvergne »

mais :

- hauteur ;
- tolérance à la taille ;
- besoin lumineux ;
- tolérance au froid ;
- saison courte ;
- petit contenant ;
- durée de maturation.

Le moteur fait ensuite le lien avec le setup utilisateur.

---

## 5. Axes spécifiques piments

Pour les Capsicum :

- goût ;
- force ;
- Scoville ;
- précocité ;
- facilité ;
- productivité ;
- culture en petit pot ;
- hauteur ;
- pot recommandé ;
- profil aromatique ;
- couleur ;
- aspect décoratif ;
- forces ;
- faiblesses ;
- conseils ;
- photos ;
- sources.

Le profil aromatique peut inclure :

- fruité ;
- floral ;
- sucré ;
- citronné ;
- tropical ;
- fumé ;
- végétal.

Le piquant n'est jamais considéré automatiquement comme une qualité.

---

## 6. Fiche variété mobile

La fiche doit être très visuelle.

Structure type :

1. grande photo ;
2. nom + phrase courte ;
3. gros scores :
   - goût ;
   - force ;
   - précocité ;
   - facilité ;
   - productivité ;
   - petit pot ;
4. photo/illustration de la plante entière ;
5. fruits ;
6. goût et arômes ;
7. culture ;
8. forces / faiblesses ;
9. conseils ;
10. mode expert et sources.

Les blocs complexes peuvent être ouverts à la demande.

---

## 7. Recherche, filtres et comparaison

Le catalogue doit être :

- recherchable ;
- filtrable ;
- triable.

Exemples de filtres piments :

- force ;
- goût ;
- précocité ;
- facilité ;
- productivité ;
- hauteur ;
- petit pot ;
- couleur ;
- décoratif ;
- froid ;
- chaleur ;
- saison courte.

Des classements dynamiques peuvent être générés :

- meilleurs goûts ;
- plus précoces ;
- plus faciles ;
- meilleurs petits pots ;
- plus décoratifs ;
- meilleurs doux ;
- meilleurs superhots.

L'utilisateur peut sélectionner plusieurs variétés et les comparer.

Le mode simple montre surtout les différences importantes.

Le mode expert donne le détail complet.

---

## 8. Mes graines

Deux états simples :

❤️ Ça m'intéresse

📦 J'ai les graines

Pas de gestion complexe de stock dans la V1.

Mes graines permet ensuite de répondre :

« Parmi ce que je possède déjà, qu'est-ce qui convient le mieux ici ? »

---

## 9. Lieux de culture

L'utilisateur décrit rapidement ses setups.

Exemples :

- étagère LED ;
- tente ;
- baie vitrée ;
- serre ;
- balcon ;
- terrasse ;
- potager ;
- hydroponie.

Utiliser surtout :

- cartes ;
- sélecteurs ;
- presets ;
- sliders.

Pas de formulaire long.

---

## 10. Lumière et contenant

Pour la LED, proposer des niveaux approximatifs :

- ~250 PPFD ;
- ~300 ;
- ~400 ;
- ~600 ;
- ~800 ;
- ~1000+.

Valeur précise facultative.

Pour le contenant :

- petit pot → volume ;
- grand bac → volume ou surface ;
- pleine terre → surface / espacement.

Les sliders doivent être non linéaires afin de couvrir aussi bien 1 L que plusieurs centaines de litres.

---

## 11. Hauteur intérieure

Pour une étagère :

hauteur totale
− pot
− lampe
− distance lampe/plante
= hauteur végétale utile

Cette valeur est essentielle pour les recommandations.

L'utilisateur peut aussi préciser :

- aucune taille ;
- taille légère ;
- taille forte acceptable.

---

## 12. Extérieur et calendrier

Pour l'extérieur :

- localisation approximative ;
- altitude si disponible ;
- exposition ;
- protection ;
- durée de saison ;
- démarrage éventuel en intérieur.

La localisation précise reste privée.

Le moteur doit répondre non seulement :

« quoi planter ? »

mais aussi :

« quand commencer ? »

Exemple :

« Démarrage intérieur : février
Sortie : mai
Récolte probable : août »

---

## 13. Emplacements et planification

Un lieu contient plusieurs emplacements.

Exemple :

« Étagère = 4 pots = 4 emplacements. »

Chaque emplacement peut être :

- libre ;
- en réflexion ;
- planifié ;
- planté.

Depuis un emplacement libre :

Mes graines | Favoris | Catalogue

L'application propose les variétés les plus adaptées.

L'utilisateur peut :

- ajouter des candidats ;
- comparer ;
- choisir ;
- marquer comme prévu ;
- confirmer comme planté.

---

## 14. Moteur de recommandation

Le moteur distingue :

Adaptation

Compatibilité réelle avec :

- hauteur ;
- racines ;
- lumière ;
- climat ;
- saison ;
- substrat ;
- températures ;
- taille.

Préférences

Pour les piments :

- goût ;
- piquant recherché ;
- facilité.

Éventuellement :

- productivité ;
- précocité ;
- décoratif.

L'adaptation reste prioritaire.

Un excellent goût ne doit pas compenser une incompatibilité majeure.

---

## 15. Explication des recommandations

Ne pas afficher seulement un score numérique.

Exemple :

« Très adaptée »

✅ Bonne hauteur
✅ Bon volume de pot
✅ Lumière suffisante
✅ Très précoce
⚠️ Taille légère conseillée

Le détail horticole complet reste accessible en mode expert.

---

## 16. Suivi de culture

Une fois plantée, l'interaction principale est :

« ouvrir la plante → prendre une photo »

Une photo enregistre automatiquement :

- date ;
- âge ;
- variété ;
- emplacement.

Optionnel :

- hauteur ;
- petite note ;
- événement.

La timeline doit être principalement visuelle.

Évolutions possibles :

- avant/après ;
- mosaïque ;
- timelapse.

---

## 17. Plant Doctor

Le diagnostic part de ce que l'utilisateur voit.

Exemples :

- feuilles jaunes ;
- feuilles tombantes ;
- taches ;
- pointes brûlées ;
- trous ;
- insectes ;
- moisissure ;
- croissance lente.

L'interface utilise :

- grandes photos ;
- schémas ;
- actions très simples.

Exemple :

« Regarde sous la feuille. »

« Mets un doigt dans le substrat. »

Le système propose plusieurs diagnostics possibles plutôt qu'une fausse certitude.

---

## 18. Guides pédagogiques

L'app peut progressivement intégrer des mini-guides très visuels :

- coco ;
- hydro ;
- living soil ;
- pH ;
- EC ;
- lumière ;
- arrosage ;
- nutriments ;
- pollinisation ;
- taille ;
- récolte ;
- maladies.

Même règle :

« format mobile vertical, très visuel, peu de texte. »

Des contenus pédagogiques peuvent aussi expliquer :

- photosynthèse ;
- racines ;
- sève ;
- évapotranspiration ;
- génétique ;
- hybridation.

Ils restent secondaires par rapport au planificateur.

---

## 19. Sauvegarde

La perte d'un téléphone ne doit jamais faire perdre plusieurs années de cultures.

La sauvegarde doit protéger :

- lieux ;
- graines ;
- planning ;
- cultures ;
- photos ;
- préférences.

Sauvegarde, restauration et récupération de ses propres données ne doivent pas être bloquées par le paywall.

---

## 20. Partage

Pas de réseau social propriétaire dans le MVP.

L'utilisateur partage vers :

- Reddit ;
- Bluesky ;
- Instagram ;
- Facebook ;
- Discord ;
- etc.

Deux cas principaux :

Montrer sa plante

Photo + nom + âge.

Demander de l'aide

Photo + informations utiles déjà connues de l'app.

---

## 21. Modèle économique

Application gratuite avec déblocage payant.

La partie gratuite doit être réellement utile.

Elle permet notamment :

- créer ses setups ;
- découvrir le catalogue ;
- essayer les recommandations ;
- suivre ses cultures ;
- prendre ses photos ;
- sauvegarder/restaurer.

Le payant peut débloquer :

- toutes les fiches ;
- données expertes ;
- filtres avancés ;
- comparaisons avancées ;
- recommandations approfondies ;
- certains guides ;
- fonctions de planification avancées.

Direction actuelle :

« freemium + déblocage simple, plutôt qu'un abonnement obligatoire. »

---

## 22. MVP

Priorités :

1. application mobile ;
2. UX très visuelle et lisible ;
3. catalogue piments ;
4. Mes graines ;
5. setups ;
6. emplacements ;
7. recommandations quoi / où / quand ;
8. candidats et planning ;
9. fiches variétés mobiles ;
10. suivi photo ;
11. sauvegarde fiable.

Secondaire si le cœur est solide :

- Plant Doctor ;
- premiers guides ;
- partage externe.

---

## 23. Hors MVP

Explicitement reportés :

- site public SEO ;
- livres ;
- fiches papier automatisées ;
- QR codes livre → app ;
- réseau social propriétaire ;
- analyse IA avancée des photos ;
- agrégation statistique des cultures utilisateurs.

Le modèle de catalogue doit permettre ces évolutions sans les développer maintenant.

---

## 24. Extensions futures

Même moteur avec des axes propres à chaque culture.

Tomates

- goût ;
- acidité ;
- douceur ;
- productivité ;
- précocité ;
- petit espace ;
- tuteurage.

Aubergines

- précocité ;
- chaleur ;
- rendement ;
- goût.

Basilics

- intensité aromatique ;
- profil ;
- repousse ;
- facilité.

Fraises

- goût ;
- productivité ;
- remontance ;
- pot ;
- précocité.

---

## 25. Critère de réussite

Un enfant de 11 ans doit comprendre très vite :

« ce piment est bon ;
il est fort ;
il est facile ;
il convient à ce pot. »

Un adulte expérimenté doit pouvoir ouvrir les détails techniques derrière ces informations.

Et le cœur du produit doit réussir cette promesse :

« Décris où tu peux cultiver. Dis-moi ce que tu aimes et quelles graines tu as. Je te montre quoi planter, où et quand, et pourquoi. »
