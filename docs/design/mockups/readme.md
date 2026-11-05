# Maquettes — fiche variété (étape 4 du chantier 1)

**Depuis le 2026-11-05, la maquette de référence du rendu est `charte-premium-fiche.html`** (données réelles de
Quickfire, [charte graphique](../charte-graphique.md)). Les maquettes ci-dessous valent pour l'ordre et la densité
des sections, plus pour leur style « crème-pinceau ».

Maquettes HTML statiques, mobile 390 px, rendues en PNG par `node scripts/render-mockups.mjs`
(Playwright installé dans `tmp/pw`, hors git). Elles mettent en forme
[variety-data-design.md](../../content/variety-data-design.md) avec la charte « crème-pinceau »
des fiches de référence ; les photos sont des aplats de couleur (droits), les pictos des emoji.

| Fichier | Niveau | Ce qu'on vérifie |
| --- | --- | --- |
| `variete-cartes.html` → `.png` | 1 · carte | carte pleine (Reaper, Rawit), cartes compactes, badge F1, spécialité, pastille « dehors chez toi », fiche « introuvable », réponse « pas dans le catalogue » |
| `variete-fiche-longue.html` → `.png` | 2 · fiche longue | les 17 sections dans l'ordre décidé, un « Détails ˅ » ouvert sous La culture, « Chez toi » avec un setup, semenciers classés pour la France |
| `variete-fiche-minimale.html` → `.png` | fiche « information seulement » | Pepper X : identité, pourquoi pas de graines, ce qu'on sait, pas de notes |

Les mêmes pages rendues à 1 280 px (`*-desktop.png`, `capi-mockup-desktop.css`) montrent la
version ordinateur : colonne de lecture inchangée, sommaire collant à gauche, carte résumé collante
à droite, grille de cartes pour les listes ([design § 4.3](../../content/variety-data-design.md)).

Les PNG datent du 2026-09-20 : le HTML a reçu depuis la décision du 2026-09-22 (palier 5 de
l'échelle de force = « Superhot », « Extrême » restant le palier 4,5), que les images ne montrent
pas encore. Le rendu réel de la fiche est dans `docs/design/captures/`.

Ce ne sont pas des écrans finaux : pas de police dyslexie, pas d'interaction, pas de vraies images.
Elles servent à juger l'ordre, la densité et la lisibilité sur téléphone.
