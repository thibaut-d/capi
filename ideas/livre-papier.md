# Livre papier — autoédition Amazon KDP (idée du 2026-09-18)

Quatrième format de sortie. Déclencheur : **après les retours utilisateurs** du premier format
numérique, si le contenu plaît et tient. Le livre est généré depuis la même base éditoriale, pas
réécrit.

## Ce que ce serait

- Un guide illustré de la culture des piments, une colonne, gros caractères, PICTO + MOT-CLÉ +
  VALEUR : la charte crème / pinceau se prête au papier mieux qu'à n'importe quel autre format.
- Plusieurs découpes possibles, du même contenu :
  - **le guide** (parcours « Commencer » + domaines de niveau 1-2, ≈ 150-250 pages) ;
  - **le catalogue de variétés** (fiches v2, une par page, classées par espèce et par usage) ;
  - **un cahier de culture pour enfant** (parcours niveau 1 + pages « ce que j'ai appris » à cocher +
    journal vierge) — la version que Tylian feuillette ;
  - un tome expert (nutrition, hydro, living soil, science du piquant) si la demande existe.
- Format : broché couleur (KDP imprime en couleur standard ou premium ; A5 ou 15,6 × 23,4 cm ; le
  A4 coûte plus cher et se vend moins). ISBN gratuit fourni par KDP. Impression à la demande :
  pas de stock, pas d'avance de trésorerie.

## Contraintes propres au papier

- **Pas de mise à jour** : on publie une édition ; les corrections passent par une nouvelle édition.
  Le contenu doit donc être stabilisé (statut `published`) et daté.
- **Droits des images** : uniquement nos illustrations (Codex, sur brief) ou des images
  **réutilisables commercialement** avec attribution (CC BY, CC BY-SA, CC0, domaine public). Les
  images « inspiration seule » et les licences NC de `sources/guide/**/sources.md` sont exclues, et
  les CC BY-SA imposent de partager la page à l'identique — à éviter dans un livre vendu ; préférer
  CC BY / CC0 / domaine public / nos propres images. Crédits en fin d'ouvrage.
- **Impression couleur** : le coût unitaire KDP pour un broché couleur de 200 pages est de l'ordre de
  8-12 € (à vérifier au moment venu sur le calculateur KDP), ce qui pousse le prix public vers
  20-30 € pour une marge correcte ; un tirage noir et blanc tombe à ≈ 3-4 € mais perd la charte.
- **Pas de moteur** : ni verdict ni calendrier calculés ; le livre remplace le moteur par des
  tableaux (variétés × emplacements types) et des collections imprimées.
- **Typographie enfant** : police lisible (dyslexie), interlignage large, une idée par page —
  déjà la règle du produit.

## Chaîne de production envisagée

1. `content/pages/*.json` + `content/varieties/*.json` → gabarits (HTML/CSS print ou Typst) →
   PDF au format KDP (fond perdu 3 mm, marges intérieures selon l'épaisseur).
2. Même design tokens que l'app (couleurs, pictos SVG, blocs typés) : un thème « print ».
3. Relecture, dépôt sur KDP, épreuve papier commandée, publication ; page auteur, prix par
   marché (fr, en, de, es, it — la même chaîne produit les cinq langues à partir de l'i18n du contenu).
4. Renvoi vers le format numérique (QR code) pour le moteur, le suivi et les mises à jour.

## Pourquoi c'est intéressant malgré tout

- Objet durable, offert à Noël, crédibilité pour le reste du produit, revenu sans serveur ni
  maintenance.
- Il force à finir le contenu : un livre ne se publie pas en `planned`.
- Il valorise le travail d'illustration déjà nécessaire pour l'app.

## Pourquoi pas en premier

- Sans retours utilisateurs on ne sait pas quelles pages comptent ; le livre fige des choix.
- Le coût d'une édition ratée (illustrations, mise en page, épreuves) est réel, celui d'une page
  web corrigée est nul.
