# PepperLab — Encyclopédie interactive et simulateur de culture du piment

## 1. Vision produit

PepperLab est une encyclopédie interactive de la culture du piment dont Roblox constitue le simulateur vivant.

Le produit combine quatre briques utilisant les mêmes données :

1. un **guide horticole réel**, très complet et utilisable pour cultiver de vrais piments ;
2. un **catalogue exhaustif de variétés, setups et matériels** ;
3. des **moteurs de recommandation** ;
4. un **simulateur 3D de culture** dans Roblox.

Le jeu ne doit pas être séparé du guide.

Ce qu’un utilisateur apprend dans le guide doit fonctionner dans la simulation et, autant que possible, dans une vraie culture.

---

# 2. Public cible

## Public principal

Deux profils doivent pouvoir utiliser le même produit.

### Jeune utilisateur

Environ 10–17 ans.

Objectifs :

* jouer ;
* collectionner ;
* expérimenter ;
* apprendre progressivement ;
* comprendre sans devoir lire beaucoup.

Le produit doit être particulièrement adapté aux lecteurs dyslexiques.

### Cultivateur réel

Adolescent ou adulte cultivant ou souhaitant cultiver des piments.

Objectifs :

* choisir ses variétés ;
* choisir ou améliorer un setup ;
* comprendre les problèmes ;
* consulter des valeurs précises ;
* tester virtuellement des stratégies ;
* utiliser le guide dans la vraie vie.

---

# 3. Principe UX général

PepperLab doit pouvoir être utilisé comme une application mobile à l'intérieur de Roblox.

L'utilisateur peut rester entièrement dans l'interface 2D s'il le souhaite.

La 3D intervient lorsqu'elle apporte quelque chose.

Navigation principale :

**Accueil**

**Catalogue**

**Guide**

**Mes plantes**

**Mes setups**

**Cultiver**

**Collection**

---

# 4. Design

## Priorité absolue

Lisibilité sur petit smartphone.

Le design doit être adapté aux lecteurs dyslexiques.

Principes :

* très grandes polices ;
* phrases très courtes ;
* une information importante par bloc ;
* une seule colonne ;
* scroll vertical ;
* très peu de texte simultanément ;
* pictogrammes explicites ;
* nombreuses illustrations ;
* schémas plutôt que paragraphes ;
* valeurs numériques très visibles ;
* interaction tactile avec grandes zones cliquables.

Inspiration :

**webtoon + cartes Pokémon + guide illustré**.

Les données peuvent être très riches en arrière-plan sans être toutes affichées simultanément.

---

# 5. Catalogue des variétés

Le catalogue constitue la base du produit.

Il doit pouvoir contenir à terme plusieurs milliers de variétés.

Toutes les variétés peuvent être consultées indépendamment du gameplay.

## Chaque variété possède trois représentations

### Carte

Format très compact type carte Pokémon.

Elle sert notamment :

* au catalogue ;
* aux recommandations ;
* à la collection ;
* aux comparaisons.

Informations essentielles :

* nom ;
* espèce ;
* photo ;
* force ;
* goût ;
* rapidité ;
* difficulté ;
* productivité ;
* quelques caractéristiques distinctives.

### Fiche longue

Format vertical type webtoon.

Très visuelle.

Sections possibles :

* identification ;
* fruits ;
* goût ;
* force ;
* précocité ;
* taille ;
* productivité ;
* climat ;
* culture extérieure ;
* serre ;
* baie vitrée ;
* LED ;
* volume de pot ;
* particularités ;
* forces ;
* faiblesses ;
* conseils.

Le contenu complet reste scientifique et sourcé, mais l'affichage privilégie illustrations et microphrases.

### Modèle 3D

Chaque variété possède une représentation 3D.

Pour le MVP, ces modèles sont volontairement simples.

Ils sont construits automatiquement à partir de primitives Roblox et de paramètres issus du catalogue :

* hauteur ;
* largeur ;
* port ;
* densité du feuillage ;
* taille des feuilles ;
* position des fruits ;
* forme approximative des fruits ;
* couleur ;
* quantité de fruits.

Claude Code peut générer ces modèles paramétriques.

L'objectif n'est pas le photoréalisme botanique mais la reconnaissance visuelle et la simulation.

---

# 6. Collection

Toutes les fiches restent consultables.

La collection mesure ce que le joueur a réellement expérimenté.

Exemples de statuts :

**Découverte**

**Cultivée**

**Récoltée**

**Maîtrisée**

Des distinctions supplémentaires pourront être ajoutées :

* récolte exceptionnelle ;
* rendement record ;
* fruit particulièrement gros ;
* culture difficile réussie ;
* réussite en conditions inhabituelles.

Le catalogue ne doit jamais être artificiellement verrouillé pour pousser à jouer.

---

# 7. Guide horticole réel

Le guide est une composante majeure du MVP.

Il doit être suffisamment fiable et complet pour être utilisé pour une culture réelle.

Exemples de grandes thématiques :

* germination ;
* lumière ;
* arrosage ;
* nutrition ;
* substrats ;
* pleine terre ;
* coco ;
* hydroponie ;
* living soil ;
* température ;
* humidité ;
* VPD ;
* pH ;
* EC ;
* fertilisation ;
* taille ;
* floraison ;
* pollinisation ;
* fructification ;
* récolte ;
* conservation ;
* diagnostics ;
* carences ;
* excès ;
* ravageurs ;
* maladies ;
* acclimatation ;
* serre ;
* intérieur ;
* climat tempéré ;
* matériel.

## Hiérarchie pédagogique

Chaque sujet doit pouvoir être compris progressivement.

### Niveau 1

Illustration principale.

### Niveau 2

Quelques mots ou une microphrase.

### Niveau 3

Explication visuelle supplémentaire.

### Niveau 4

Valeurs et données détaillées pour utilisateur avancé.

Le guide doit éviter les longs textes même lorsqu'un sujet est complexe.

---

# 8. Catalogue des setups

Un setup représente un environnement de culture.

Exemples :

* pleine terre ;
* pot extérieur ;
* serre ;
* baie vitrée ;
* étagère LED ;
* tente ;
* hydroponie ;
* coco ;
* living soil.

Chaque setup possède également :

* une carte compacte ;
* une fiche pédagogique ;
* une représentation 3D ;
* des paramètres utilisables par le moteur de simulation.

Les setups peuvent être prédéfinis ou configurés par le joueur.

---

# 9. Moteur de recommandation

Deux niveaux de recommandation.

## Étape 1 — Quel setup ?

Le moteur utilise notamment :

* emplacement ;
* intérieur / extérieur ;
* dimensions disponibles ;
* lumière ;
* climat ;
* budget ;
* niveau ;
* contraintes ;
* objectifs.

Il propose les setups adaptés.

## Étape 2 — Quelles variétés ?

À partir du setup choisi :

* volume disponible ;
* hauteur ;
* lumière ;
* température ;
* saison ;
* durée de culture ;
* goût recherché ;
* niveau de piquant ;
* rendement souhaité ;
* difficulté acceptable ;
* usages culinaires.

Le moteur propose les variétés compatibles.

Chaque recommandation doit expliquer simplement **pourquoi**.

---

# 10. Grow Your Pepper

Cœur ludique du produit.

Le joueur choisit :

* une variété ;
* un setup ;
* du matériel ;
* des réglages.

Puis la plante pousse automatiquement en temps accéléré.

## Règle fondamentale

**Pas de click-to-win.**

Le joueur ne doit pas cliquer 500 fois pour faire pousser une plante.

Il agit sur les conditions de culture.

La plante réagit ensuite au fil du temps.

La compétence vient de la compréhension et des décisions.

---

# 11. Trois niveaux de simulation

Un seul moteur horticole existe.

Les trois modes déterminent quelles variables sont visibles et contrôlables.

## Débutant — MVP

Variables principales :

**Eau**

**Lumière**

**Nutriments**

Objectif :

comprendre les grands équilibres.

Les phénomènes complexes restent calculés en arrière-plan mais sont simplifiés dans l'interface.

Exemple :

> Nutriments insuffisants.

plutôt que :

> carence Ca liée à un pH trop élevé et une mauvaise transpiration.

---

## Avancé — MVP

Expose notamment :

* eau ;
* lumière ;
* N ;
* P ;
* K ;
* Ca ;
* Mg ;
* pH ;
* EC ;
* température ;
* humidité ;
* VPD ;
* ventilation ;
* substrat ;
* drainage ;
* volume racinaire.

Les instruments deviennent importants.

Le joueur doit mesurer, interpréter et corriger.

Le mode avancé permet potentiellement de meilleurs rendements lorsqu'il est correctement maîtrisé.

---

## Expert — Post-MVP

Simulation beaucoup plus détaillée.

Exemples :

* micronutriments ;
* antagonismes nutritifs ;
* alcalinité ;
* composition détaillée de l'eau ;
* température racinaire ;
* DLI ;
* photopériode ;
* dynamique de transpiration ;
* salinité ;
* interactions racinaires ;
* activité biologique ;
* pathogènes détaillés ;
* physiologie avancée.

Le mode Expert n'est pas nécessaire au lancement.

---

# 12. Symptômes et diagnostic

Lorsqu'une plante rencontre un problème, le modèle 3D doit le montrer approximativement.

Exemples :

* jaunissement ;
* chlorose ;
* feuilles brûlées ;
* feuilles tombantes ;
* croissance lente ;
* feuilles déformées ;
* manque de fruits ;
* fruits endommagés.

Le joueur observe et émet une hypothèse.

Il peut :

* modifier directement ses réglages ;
* utiliser un instrument ;
* demander une analyse ;
* faire intervenir un expert.

---

# 13. Instruments

Les instruments servent principalement à **obtenir de l'information**.

Ils ne donnent pas arbitrairement un bonus.

Exemples :

**Loupe**

Gratuite.

Permet d'observer certains symptômes et ravageurs.

**Thermomètre / hygromètre**

Donne température et humidité.

**pH-mètre**

Donne le pH.

**EC-mètre**

Donne l'EC.

**Capteur de lumière**

Donne PPFD / lumière.

**Analyse de substrat**

Service consommable.

Donne une analyse beaucoup plus complète.

**Expert**

Service consommable.

Donne :

* diagnostic ;
* cause ;
* corrections recommandées.

---

# 14. Économie

Les cultures produisent des piments.

Les piments peuvent être vendus.

Leur valeur doit être inspirée autant que possible de données réelles.

Le revenu dépend notamment de :

* variété ;
* rendement potentiel ;
* durée du cycle ;
* setup ;
* état de la plante ;
* maîtrise du joueur ;
* qualité ;
* valeur économique approximative de la variété.

Il ne faut pas simplement utiliser :

`kg × prix/kg`

sans normalisation, afin d'éviter qu'une variété rare et chère déséquilibre entièrement le jeu.

---

# 15. Progression

L'argent du jeu sert principalement à améliorer les capacités de culture.

Exemples :

* pots ;
* substrats ;
* LED ;
* tente ;
* ventilation ;
* capteurs ;
* irrigation ;
* serre ;
* hydroponie ;
* automation.

Le principe général :

**meilleur matériel = plus d'informations, plus de possibilités ou meilleur contrôle.**

Éviter autant que possible les bonus abstraits du type :

> +20 % croissance.

---

# 16. Monétisation Roblox

Le jeu doit être jouable gratuitement.

Les achats Robux accélèrent principalement la progression.

Principe :

**argent du jeu OU Robux** pour une grande partie du matériel avancé.

Exemples :

* pH-mètre ;
* EC-mètre ;
* tente ;
* meilleure LED ;
* serre ;
* ventilation ;
* hydroponie ;
* setups avancés.

Les services consommables peuvent également être achetés :

* analyse de substrat ;
* diagnostic expert.

Le contenu éducatif essentiel ne doit pas être bloqué derrière un paiement.

---

# 17. Setups gratuits

Le joueur démarre avec quelques environnements simples.

Exemples :

* pot extérieur ;
* petit espace intérieur ;
* setup LED basique.

Les setups plus complexes nécessitent progression ou Robux.

---

# 18. Données communes

Une seule base de données doit alimenter :

* catalogue ;
* guide ;
* recommandations ;
* simulation ;
* cartes ;
* fiches webtoon ;
* modèles 3D paramétriques ;
* future application mobile ;
* futur site ;
* futurs livres.

Roblox ne doit pas devenir la source de vérité.

---

# 19. Images

Le catalogue peut contenir environ 10 000 images et illustrations ou davantage.

Les originaux doivent être conservés hors Roblox.

Exemple :

**stockage maître → pipeline → assets Roblox optimisés**

Pour chaque image :

* original HD ;
* version optimisée ;
* asset Roblox ;
* ID ;
* relation avec variété / guide / setup.

Le catalogue mobile ne charge que les images visibles.

Lazy loading et virtualisation obligatoires.

---

# 20. Architecture Roblox

Le produit peut être séparé en plusieurs Places.

## Place principale

Interface mobile légère.

Contient :

* catalogue ;
* guide ;
* recommandations ;
* collections ;
* gestion des plantes ;
* menus de setups.

Objectif :

démarrage rapide.

## Place 3D

Simulation et exploration.

Contient :

* plantes ;
* setups ;
* interactions ;
* croissance ;
* diagnostic visuel.

Les deux utilisent les mêmes données persistantes.

---

# 21. Principes scientifiques

Le jeu cherche à reproduire les relations réelles lorsqu'elles sont suffisamment connues.

Une donnée peut avoir différents niveaux de confiance :

* littérature scientifique solide ;
* littérature horticole ;
* données de producteurs ;
* estimation ;
* abstraction de gameplay.

Le système doit permettre de distinguer les données réellement établies des approximations.

Le gameplay peut simplifier la réalité mais ne doit pas enseigner volontairement quelque chose de faux.

---

# 22. MVP fonctionnel

Le MVP comprend :

**Catalogue complet des variétés disponibles dans notre base**

**Guide horticole complet MVP**

**Cartes type Pokémon**

**Fiches longues type webtoon**

**Modèles 3D générés automatiquement**

**Catalogue setups**

**Catalogue matériel**

**Recommandation setup**

**Recommandation variété**

**Grow Your Pepper**

**Mode Débutant**

**Mode Avancé**

**Croissance accélérée**

**Réactions visuelles des plantes**

**Diagnostic**

**Instruments**

**Analyse de substrat**

**Expert**

**Économie basée sur récoltes**

**Progression par matériel**

**Achats argent du jeu / Robux**

**Collection des variétés**

---

# 23. Hors MVP

## Mode Expert

Simulation horticole maximale.

## Cuisine

Transformation des récoltes :

* frais ;
* séchage ;
* poudre ;
* flocons ;
* sauces ;
* pickles ;
* huiles ;
* moulins ;
* conditionnements.

Chaque transformation crée de la valeur.

## Hybridation

Croisement de variétés.

Transmission de caractéristiques.

Création de lignées.

Sélection sur plusieurs générations.

## Gameplay étendu

* concours ;
* duels ;
* marché entre joueurs ;
* titres ;
* records ;
* événements ;
* ravageurs ;
* pannes ;
* systèmes sociaux.

## Application mobile native

Si le concept fonctionne :

application Android/iOS indépendante utilisant la même base de données.

Elle privilégiera :

* catalogue ;
* guide ;
* recommandation ;
* suivi de vraies cultures.

## Livre

Génération automatique depuis la même base éditoriale.

Distribution envisagée en autoédition, notamment Amazon KDP.

---

# 24. Principe directeur

PepperLab ne doit pas devenir :

**un jeu Roblox avec quelques informations sur les piments.**

Il doit rester :

**une véritable encyclopédie interactive et utilisable dans la vraie vie, dont le simulateur Roblox permet d'expérimenter les connaissances.**

La continuité entre virtuel et réel constitue le cœur du produit :

**apprendre → simuler → comprendre → cultiver réellement.**
