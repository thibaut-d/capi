# PepperLab PWA

## 1. Vision

PepperLab PWA est la version web/mobile installable de PepperLab, centrée sur la **culture réelle**.

Elle doit pouvoir fonctionner :

* directement dans un navigateur ;
* installée comme une application ;
* hors ligne pour l’essentiel ;
* sans compte ;
* sans backend utilisateur obligatoire ;
* avec synchronisation facultative entre plusieurs appareils.

Elle utilise le même socle de données que PepperLab Roblox.

Objectif principal :

**aider l’utilisateur à choisir, comprendre, cultiver et suivre ses vrais piments.**

---

# 2. Positionnement

PepperLab PWA n’est pas simplement un catalogue.

Elle réunit :

* catalogue de variétés ;
* guide horticole ;
* moteurs de recommandation ;
* collection de graines ;
* setups réels ;
* suivi des plantes ;
* diagnostic ;
* outils de comparaison ;
* sauvegarde et synchronisation facultatives.

Roblox reste la partie :

**simulation + expérimentation + jeu + 3D.**

La PWA devient principalement :

**le compagnon de terrain.**

---

# 3. Principe architectural

PepperLab PWA est conçue **local-first**.

Cela signifie :

1. l’application fonctionne sans compte ;
2. les données de l’utilisateur sont stockées localement ;
3. le réseau n’est pas nécessaire pour les opérations courantes ;
4. la synchronisation cloud est facultative ;
5. le cloud sert principalement de sauvegarde et de synchronisation, pas de base principale.

Architecture cible :

```text
pepperlab.fr
     │
     ▼
Cloudflare Pages
     │
     ├── PWA
     ├── code
     ├── catalogue
     └── guide
     
Images
     │
     ▼
Cloudflare R2 / CDN

Données personnelles
     │
     ▼
IndexedDB locale

Sauvegarde facultative
     │
     ▼
Cloud utilisateur
ex. Google Drive appData
```

---

# 4. Public cible

## Jeunes utilisateurs

Environ 10–17 ans.

Objectifs :

* découvrir les piments ;
* apprendre sans beaucoup lire ;
* comprendre visuellement ;
* choisir facilement quoi cultiver.

Le produit doit notamment convenir à un utilisateur dyslexique.

## Adultes débutants

Objectifs :

* comprendre rapidement ;
* éviter les erreurs classiques ;
* choisir un setup et des variétés adaptées.

## Cultivateurs expérimentés

Objectifs :

* accéder aux données détaillées ;
* comparer beaucoup de variétés ;
* gérer plusieurs setups ;
* suivre pH, EC, lumière, nutrition, etc.

---

# 5. Design

## Priorité absolue

Lisibilité sur petit smartphone.

Principes :

* très grandes polices ;
* une seule colonne ;
* scroll vertical ;
* gros boutons ;
* très peu de texte simultanément ;
* microphrases ;
* nombreux schémas ;
* nombreuses illustrations ;
* pictogrammes explicites ;
* pas de tableaux denses ;
* pas d’informations importantes côte à côte ;
* pas de petits textes secondaires illisibles ;
* pas d’éléments décoratifs ressemblant à des boutons.

Inspiration :

**webtoon + guide illustré + cartes de collection.**

---

# 6. Navigation principale

Navigation simple avec quelques entrées permanentes :

**Accueil**

**Catalogue**

**Guide**

**Mes plantes**

**Mes setups**

**Mes graines**

**Diagnostic**

**Recherche**

---

# 7. Accueil

L’accueil doit être immédiatement utile.

Afficher notamment :

## Mes cultures

Résumé des plantes en cours.

## À faire

Exemples :

* arroser ;
* mesurer ;
* fertiliser ;
* rempoter ;
* observer ;
* récolter.

## Raccourcis

* ajouter une plante ;
* choisir une variété ;
* trouver un setup ;
* diagnostiquer un problème ;
* consulter le guide.

L’utilisateur ne doit pas devoir parcourir plusieurs menus pour trouver ses cultures.

---

# 8. Catalogue des variétés

Le catalogue utilise la base PepperLab commune.

Il doit pouvoir contenir plusieurs milliers de variétés.

Toutes restent consultables gratuitement selon le modèle produit retenu.

## Carte compacte

Format inspiré d’une carte Pokémon.

Afficher principalement :

* photo ;
* nom ;
* espèce ;
* Scoville ;
* goût ;
* rapidité ;
* difficulté ;
* productivité ;
* caractéristique remarquable.

Utilisée pour :

* listes ;
* recherche ;
* collection ;
* recommandations ;
* comparaisons.

## Fiche longue

Format vertical type webtoon.

Sections possibles :

* identité ;
* photos ;
* fruits ;
* goût ;
* force ;
* hauteur ;
* précocité ;
* rendement ;
* difficulté ;
* pot ;
* extérieur ;
* serre ;
* baie vitrée ;
* LED ;
* bonsaï ;
* températures ;
* reproduction ;
* points forts ;
* limites ;
* conseils ;
* sources.

La fiche privilégie les images et valeurs essentielles.

Les données avancées peuvent être repliées.

---

# 9. Images

Le projet peut contenir au minimum :

**10 000 images et illustrations.**

Architecture :

```text
original HD
     ↓
pipeline image
     ↓
miniature
version intermédiaire
version HD
     ↓
Cloudflare R2
     ↓
CDN
```

Principes :

* lazy loading ;
* thumbnails dans les listes ;
* HD uniquement à la demande ;
* cache local ;
* WebP/AVIF si adapté ;
* ne jamais télécharger l’intégralité du catalogue.

Les images ne sont pas stockées dans les sauvegardes utilisateur.

---

# 10. Guide horticole

Le guide doit être utilisable pour une vraie culture.

Grandes catégories :

* comprendre le piment ;
* germination ;
* lumière ;
* eau ;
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
* ravageurs ;
* maladies ;
* diagnostics ;
* serre ;
* extérieur ;
* intérieur ;
* matériel.

## Structure pédagogique

Chaque sujet suit autant que possible :

**illustration principale**

↓

**message essentiel**

↓

**explication visuelle**

↓

**en savoir plus**

↓

**données avancées**

---

# 11. Deux niveaux de lecture

## Simple

Pour débutants et jeunes utilisateurs.

Expose principalement :

* eau ;
* lumière ;
* nutriments ;
* température ;
* actions concrètes.

## Avancé

Expose notamment :

* N ;
* P ;
* K ;
* Ca ;
* Mg ;
* pH ;
* EC ;
* PPFD ;
* DLI ;
* VPD ;
* température ;
* humidité ;
* substrat ;
* drainage ;
* ventilation.

Le niveau de lecture est indépendant du niveau de simulation Roblox.

---

# 12. Recherche

La recherche doit être centrale.

Rechercher notamment :

* noms de variétés ;
* synonymes ;
* espèces ;
* caractéristiques ;
* problèmes ;
* sujets du guide.

Exemples :

> piment rapide 20 000 SHU

> feuilles jaunes

> rocoto froid

> piment baie vitrée

---

# 13. Filtres du catalogue

Filtres possibles :

* espèce ;
* Scoville ;
* goût ;
* couleur ;
* taille du fruit ;
* hauteur ;
* port ;
* précocité ;
* productivité ;
* difficulté ;
* pot minimal ;
* pot recommandé ;
* extérieur climat tempéré ;
* serre ;
* baie vitrée ;
* LED ;
* décoratif ;
* usage culinaire.

Combinaison libre des filtres.

---

# 14. Comparaison

Permettre de comparer quelques variétés.

Comparer notamment :

* goût ;
* force ;
* rapidité ;
* productivité ;
* difficulté ;
* taille ;
* pot ;
* extérieur ;
* serre ;
* LED ;
* baie vitrée.

Affichage mobile vertical.

Éviter les grandes tables horizontales.

---

# 15. Mes graines

Collection personnelle locale.

Statuts possibles :

* recherchée ;
* favorite ;
* disponible ;
* faible stock ;
* épuisée ;
* semée.

Possibilité de filtrer le catalogue :

**uniquement mes graines.**

---

# 16. Mes setups

Un setup représente un environnement réel de culture.

Exemples :

* pot extérieur ;
* pleine terre ;
* serre ;
* baie vitrée ;
* étagère LED ;
* tente ;
* hydroponie ;
* coco ;
* living soil.

Paramètres possibles :

* dimensions ;
* hauteur ;
* volume ;
* substrat ;
* lumière ;
* PPFD ;
* photopériode ;
* température ;
* humidité ;
* ventilation ;
* irrigation ;
* climat.

---

# 17. Recommandation de setup

L’utilisateur décrit :

* son espace ;
* intérieur / extérieur ;
* lumière ;
* climat ;
* budget ;
* temps disponible ;
* niveau ;
* objectifs.

Le moteur recommande les setups adaptés.

Chaque recommandation doit expliquer :

**pourquoi cela convient.**

---

# 18. Recommandation des variétés

À partir du setup choisi et des goûts de l’utilisateur.

Critères :

* piquant ;
* goût ;
* rapidité ;
* productivité ;
* difficulté ;
* volume disponible ;
* hauteur ;
* lumière ;
* climat ;
* saison ;
* usages culinaires.

Le moteur retourne plusieurs candidats avec explications.

---

# 19. Mes plantes

Chaque vraie plante peut être enregistrée.

Informations possibles :

* variété ;
* nom personnalisé ;
* date de semis ;
* date de germination ;
* setup ;
* emplacement ;
* pot ;
* substrat ;
* engrais ;
* stade ;
* floraison ;
* récolte ;
* rendement ;
* notes.

---

# 20. Journal de culture

Timeline verticale.

Exemples :

**Semis**

**Germination**

**Rempotage**

**Taille**

**Première fleur**

**Nouaison**

**Première récolte**

Possibilité d’ajouter :

* notes ;
* mesures ;
* photos dans une version ultérieure.

Le journal doit rester facultatif et rapide à utiliser.

---

# 21. Diagnostic

Approche par symptômes.

Exemples :

* feuilles jaunes ;
* feuilles pâles ;
* feuilles molles ;
* brûlures ;
* taches ;
* feuilles déformées ;
* chute de fleurs ;
* absence de fruits ;
* croissance bloquée.

Le diagnostic demande progressivement les informations pertinentes.

Exemple :

```text
Feuilles jaunes
     ↓
anciennes ou nouvelles ?
     ↓
pH connu ?
     ↓
EC connue ?
     ↓
arrosage ?
     ↓
causes probables
```

Afficher :

* causes possibles ;
* indices permettant de les distinguer ;
* actions prudentes à essayer.

Éviter les diagnostics affirmatifs sans suffisamment de données.

---

# 22. Stockage local

Les données personnelles sont stockées principalement dans :

**IndexedDB**

Exemples :

* préférences ;
* favoris ;
* graines ;
* setups ;
* plantes ;
* journal ;
* progression dans le guide ;
* données de configuration.

L’application doit fonctionner normalement sans compte.

---

# 23. PWA installée ou non

L’installation n’est jamais obligatoire.

PepperLab fonctionne :

## Dans le navigateur

`pepperlab.fr`

## Comme PWA installée

Ajout à l’écran d’accueil.

Avantages possibles :

* accès plus direct ;
* affichage standalone ;
* meilleur usage hors ligne.

Les fonctionnalités essentielles doivent rester disponibles dans les deux cas.

---

# 24. Fonctionnement hors ligne

Le Service Worker doit mettre en cache :

* shell de l’application ;
* navigation ;
* portions utiles du catalogue ;
* guide récemment consulté ;
* images récemment utilisées.

Objectif :

la majorité de l’application reste utilisable sans connexion.

Les opérations locales doivent être enregistrées même hors ligne.

---

# 25. Sauvegarde facultative

Sans sauvegarde activée :

```text
PepperLab
     ↓
IndexedDB
     ↓
appareil uniquement
```

L’utilisateur doit être averti que supprimer les données du navigateur peut supprimer ses informations.

Prévoir également :

**Exporter une sauvegarde**

et

**Importer une sauvegarde**

---

# 26. Synchronisation multi-appareils

L’utilisateur peut choisir :

**Activer la sauvegarde et la synchronisation.**

Architecture MVP possible :

```text
Téléphone
IndexedDB
    ↕
Google Drive appData
    ↕
PC
IndexedDB
```

Les deux appareils utilisent la même sauvegarde.

Le cloud sert de couche de synchronisation.

Il n’est pas la base principale.

---

# 27. Données synchronisées

Synchroniser uniquement les données personnelles.

Exemples :

* graines ;
* favoris ;
* setups ;
* plantes ;
* événements ;
* préférences ;
* progression.

Ne pas synchroniser :

* catalogue ;
* guide ;
* images publiques.

Ces contenus sont téléchargés normalement depuis PepperLab.

---

# 28. Modèle de synchronisation

Chaque objet synchronisable possède notamment :

* identifiant stable ;
* date de création ;
* date de modification ;
* version ;
* état supprimé éventuel.

Exemple :

```text
id
createdAt
updatedAt
version
deleted
payload
```

---

# 29. Gestion des conflits

MVP :

**last-write-wins**

si deux modifications concernent le même objet.

Prévoir toutefois une détection :

> Ce setup a été modifié sur deux appareils.

Possibilité ultérieure :

* fusion automatique ;
* historique ;
* choix manuel.

---

# 30. Hébergement

## PWA

**Cloudflare Pages**

Contient :

* HTML ;
* CSS ;
* JS ;
* manifest ;
* Service Worker ;
* fichiers statiques ;
* éventuellement index catalogue.

## Images

**Cloudflare R2**

Distribuées via CDN.

## Domaine

Exemple :

**pepperlab.fr**

---

# 31. Backend

Le MVP ne nécessite pas nécessairement de backend PepperLab permanent.

Pas besoin initialement de :

* serveur applicatif ;
* compte PepperLab ;
* base utilisateurs centrale.

Le backend pourra être ajouté plus tard pour :

* premium ;
* Roblox ;
* communauté ;
* partage ;
* marketplace ;
* statistiques globales ;
* compte PepperLab.

---

# 32. Données éditoriales

Les données PepperLab restent indépendantes de la PWA.

Une base centrale alimente :

* PWA ;
* Roblox ;
* future application native ;
* livres ;
* éventuel site public.

La PWA n’est qu’un client de ces données.

---

# 33. Mise à jour du catalogue

Les nouvelles données sont générées et publiées.

Exemple :

```text
Pepper DB
    ↓
build
    ↓
JSON / index / contenu
    ↓
Cloudflare Pages
```

L’utilisateur récupère automatiquement les nouvelles versions.

Le Service Worker gère les mises à jour du cache.

---

# 34. Monétisation future

Pas nécessaire pour le MVP technique.

Architecture à prévoir pour ne pas la bloquer.

Possibilités :

* Premium ;
* recommandations avancées ;
* diagnostics avancés ;
* fonctions de suivi avancées ;
* fonctionnalités spécialisées.

Pour une PWA :

paiement externe possible, par exemple via Stripe.

Les droits premium ne doivent jamais être stockés uniquement dans IndexedDB car ils seraient modifiables localement.

Un petit backend devra alors devenir l’autorité sur :

```text
user
entitlements
purchases
subscriptions
```

---

# 35. Connexion avec Roblox

Post-MVP ou version ultérieure.

Possibilités :

* compte commun ;
* setups partagés ;
* collection partagée ;
* variétés cultivées ;
* progression ;
* passage réel ↔ virtuel.

Exemple :

**Créer dans la PWA → Voir ce setup dans Roblox**

ou :

**Construire dans Roblox → Ajouter à mes projets réels**

---

# 36. Performance mobile

Objectif :

fonctionner correctement sur smartphone moyen et entrée de gamme.

Principes :

* listes virtualisées ;
* lazy loading ;
* peu de DOM simultané ;
* images adaptées à la taille d’affichage ;
* cache ;
* chargement progressif ;
* index de recherche optimisé ;
* pas de téléchargement massif initial.

Le nombre total de variétés ou images ne doit pas directement déterminer la mémoire consommée.

---

# 37. Sécurité et confidentialité

Principe :

**minimum de données centralisées.**

En local-first :

* les données personnelles restent principalement sur l’appareil ;
* aucune création de compte obligatoire ;
* aucune collecte inutile ;
* sauvegarde cloud explicitement choisie par l’utilisateur.

La connexion à Google Drive doit demander uniquement les permissions nécessaires à la sauvegarde de PepperLab.

---

# 38. MVP

Le MVP PWA comprend :

* PWA responsive ;
* installation facultative ;
* fonctionnement sans compte ;
* fonctionnement hors ligne partiel ;
* catalogue complet ;
* cartes variétés ;
* fiches longues ;
* guide complet MVP ;
* recherche ;
* filtres ;
* comparaison ;
* favoris ;
* collection de graines ;
* setups ;
* recommandation setup ;
* recommandation variété ;
* plantes réelles ;
* journal ;
* diagnostic ;
* IndexedDB ;
* export/import de sauvegarde ;
* synchronisation facultative entre appareils ;
* hébergement Cloudflare Pages ;
* images R2.

---

# 39. Hors MVP

* photos personnelles ;
* diagnostic par image ;
* reconnaissance IA ;
* météo ;
* capteurs ;
* notifications intelligentes ;
* partage social ;
* marketplace ;
* compte PepperLab ;
* backend central ;
* synchro avec Roblox ;
* premium ;
* Stripe ;
* app native.

---

# 40. Coût d’infrastructure cible

Le MVP doit pouvoir tourner avec un coût proche de zéro.

Cibles :

* Cloudflare Pages : gratuit au lancement ;
* Cloudflare R2 : gratuit ou très faible ;
* IndexedDB : local ;
* sauvegarde : espace cloud utilisateur ;
* backend : aucun au départ ;
* principal coût fixe : nom de domaine.

---

# 41. Principe directeur

PepperLab PWA doit rester :

**rapide, visuelle, utilisable sans compte et utile dans le vrai monde.**

L’utilisateur doit pouvoir :

**ouvrir → chercher → comprendre → choisir → cultiver → suivre**

sans jamais être obligé de comprendre l’architecture technique sous-jacente.

Le principe fondamental est :

**local d’abord, cloud seulement lorsque cela apporte quelque chose.**
