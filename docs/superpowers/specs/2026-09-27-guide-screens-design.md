# Parcours du guide en écrans (« Commencer ») : design

Date : 2026-09-27. Statut : **design validé en conversation par le propriétaire, section par section, le
2026-09-27** ; spec écrite. Feature 11 de la [spec socle](2026-09-16-capi-foundation-design.md)
(guides : « mini-guides visuels », vision § 18). Travail réservé à Opus (demande du propriétaire :
« faisons-le correctement avec Opus »).

## 1. Le constat (captures à 390 px du 2026-09-27)

1. Les **consignes de rédaction internes** (« Message principal : … Forme attendue : … ») sont
   publiées comme texte de page : elles vivent dans `summary`, rendu en sous-titre.
2. **Quatre pages sur cinq** du parcours sont vides (« Bientôt » + consigne).
3. Le **sous-titre** est rendu en capitales étroites espacées, sur des lignes longues : illisible,
   surtout pour un lecteur dyslexique.
4. La seule page écrite (« Semer ») empile des cartes **sans titres**, identiques, sans image, sans
   repère de progression.
5. « Suivant » saute les pages vides ; « Semer » n'a pas de suite.

## 2. Décisions du propriétaire (2026-09-27)

1. **Des écrans, un par idée**, qu'on fait défiler — pas un article, pas une fiche unique.
2. **Les images sont faites par le générateur d'images de Codex**, jamais en SVG par Claude. Chaque
   écran porte un emplacement d'image décrit avec précision ; la page se publie avant l'image.
3. **Le parcours « Commencer » passe à 7 pages**, dans l'ordre de la saison : De la graine au fruit ·
   Choisir son premier piment · Semer · Les premières semaines · Dehors ou dedans ? · Chaque jour,
   chaque semaine · Récolter.
4. **Deux niveaux de détail pour l'expert** : « En savoir plus » replié sous chaque écran (chiffres,
   exceptions, source et grade), et « Pour aller plus loin » en fin de page (2-3 liens).

## 3. Ce que le lecteur voit

### 3.1 Une page du parcours

1. **En-tête** : « Étape 3 sur 7 » et sept points (les pages lues sont cochées) ; le titre ; **une
   phrase** « tu sauras… » (`summary`) en police de lecture, en casse normale. Les capitales Anton
   restent au seul titre.
2. **Les écrans**, empilés verticalement, chacun environ la hauteur d'un téléphone ; défilement normal,
   jamais de carrousel. Chaque écran :
   - **l'image** (illustration Codex), ou à défaut **un picto et le chiffre clé en grand**
     (« 1 cm », « 25 °C », « 8 jours ») — jamais d'image cassée ni de cadre vide ;
   - **un titre** de 3 à 5 mots (« Pose la graine à plat ») ;
   - **une ou deux phrases** courtes ;
   - au plus **un bloc** (liste à cocher, étapes numérotées, à faire / à éviter, encadré), 5 lignes au
     plus — les blocs existants de `pageBlockSchema` ;
   - **« En savoir plus »** replié : chiffres précis, exceptions, source et grade.
3. **Fin de page** : « ✓ Étape 3 terminée », un grand bouton **« Étape suivante : … ›»**, puis
   « Pour aller plus loin » (liens vers les pages approfondies publiées).

### 3.2 La page du parcours

Sept cartes dans l'ordre : vignette (image du premier écran, ou picto), titre, phrase « tu sauras… »,
durée de lecture (calculée : nombre de mots), coche si lue. En haut : **« Commencer »** ou
**« Reprendre à l'étape N »**. L'avancement est gardé sur l'appareil (`localStorage`, clé
`capi.pathProgress`, ids des pages lues ; une page est lue quand son dernier écran est atteint) ;
lecture et écriture protégées (`try/catch`), sans compte ni base.

### 3.3 Règles de lecture (lecteur dyslexique de 11 ans)

Police de lecture (Luciole, décision du 2026-09-27), **19-20 px** sur mobile, interligne 1,5,
**≈ 45 caractères** par ligne au plus sur téléphone, texte aligné à gauche, aucune phrase en
capitales, tutoiement et verbes d'action (« Humidifie », « Pose »). **Aucun texte interne n'est
jamais affiché.**

## 4. Le modèle (schéma de page ; `REDACTION.md` change dans le même commit)

- **`brief`** (facultatif, localisé) : la consigne de rédaction interne. **Jamais rendue.** Les
  consignes actuellement dans `summary` y sont déplacées.
- **`summary`** : la phrase publique « tu sauras… », **une phrase, 20 mots au plus**. Le validateur
  refuse un `summary` qui contient « Forme attendue », « Message principal » ou « Explique ».
- **`screens[]`** (pages de parcours ; `body` reste pour les autres pages) :
  - `id` (slug, unique dans la page), `title` (≤ 6 mots), `text` (≤ 2 phrases, ≤ 45 mots) ;
  - `figure?` : `{ value, unit?, label }` — le chiffre clé ;
  - `image?` : identifiant d'image (`packages/content/images.json`), sinon picto + chiffre ;
  - `icon?` : picto de repli (jeu d'icônes existant) ;
  - `block?` : un bloc de `pageBlockSchema`, 5 lignes au plus ;
  - `details?` : `{ text, sources: [{ label, url?, grade }] }`.
- Une page `published` d'un parcours a **3 à 8 écrans** ; le validateur refuse au-delà, avec un
  message qui dit quoi raccourcir.

## 5. Les images

Chaque écran qui en veut une a une entrée dans [TODO-IMAGES.md](../../../TODO-IMAGES.md), pour
Codex : ce que l'image montre, **les mesures exactes à respecter** (« graine à 1 cm sous la surface,
godet de 7 cm »), le style commun du parcours (défini une fois en tête de section), format, taille,
chemin cible. Une image livrée entre dans `images.json` avec sa licence (validée en CI) ; la page
l'affiche sans autre changement.

## 6. La rédaction

Les sept pages sont écrites **par Opus**, depuis leurs dossiers `sources/guide/` (01-bases,
02-graines-et-germination, 03-jeunes-plants, 05-contenants-et-rempotage, 06-lumiere,
08-eau-et-arrosage, 15-pleine-terre-et-sol, 19-…, 20-recolte-et-conservation). Chaque chiffre
d'« En savoir plus » renvoie à une source déjà lue et gradée ; **un fait sans source ne s'écrit pas**.
La page « Semer » est refaite en écrans avec son contenu actuel. Le lien « Choisir son premier
piment » renvoie vers « Chez moi » et le catalogue.

## 7. Vérifications

- Schéma et validateur : `brief` jamais rendu (test de rendu : aucune chaîne du `brief` dans le HTML),
  bornes des écrans, `summary` refusé s'il ressemble à une consigne.
- Page : progression, étape suivante, rendu sans image (picto + chiffre), « En savoir plus » replié.
- Captures Playwright à 390 px de la page du parcours et de chaque page ; relecture du propriétaire
  sur brindilo.com (préversion) — une page n'est terminée qu'après.

## 8. Ordre de travail

1. Gabarit (modèle, rendu, page du parcours, progression) + **« Semer » refaite en pilote** →
   validation du propriétaire sur téléphone.
2. Les six autres pages, une par une, chacune avec ses entrées d'images.

## 9. Hors périmètre

Les autres parcours et les pages approfondies du guide (elles gardent `body`) ; les illustrations
elles-mêmes (Codex) ; l'audio ou la lecture à voix haute.

## 10. Comparer des signes en photos · 2026-12-06

L'écran de comparaison garde sa question et sa phrase d'orientation au-dessus de deux
ou trois photos légendées. Sur téléphone, deux photos tiennent côte à côte et une
troisième passe en dessous. Sur écran large, les trois tiennent sur une ligne.
Chaque légende nomme le détail visible et chaque photo garde son crédit et son texte
alternatif. Les indices et les limites du diagnostic restent dans le texte de l'écran.
Le comparatif tient la place de l'illustration simple de cet écran.
