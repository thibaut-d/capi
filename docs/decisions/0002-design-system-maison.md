# 0002 — Design system maison plutôt que Material

Date : 2026-09-16. Statut : accepté ; rendu de référence précisé par l'[ADR 0009](0009-charte-premium-photorealiste.md).

**Contexte.** Le rendu de référence est celui des fiches fournies par le propriétaire
(`docs/design/reference/`) : papier crème, bandeaux au pinceau, titres condensés, annotations
manuscrites. Le public inclut un lecteur dyslexique sur petit écran : une colonne, textes
surdimensionnés, PICTO + MOT-CLÉ + VALEUR. Rien de cela n'est Material Design.

**Décision.** Un design system à nous : jetons dans `packages/tokens` (couleurs, typographie,
espacements, rayons, ombres), composants éditoriaux dans `apps/web/src/ui` (`InfoRow`, `RatingRow`,
`BrushBanner`, `PageHeader`, `TintedPanel`…), icônes SVG maison. Pas de React Native Paper, pas de
police d'icônes Material.

**Conséquences.** On possède chaque pixel et chaque règle de lisibilité ; on écrit les composants
soi-même, vérifiés par capture Playwright, axe et Lighthouse. Le mobile rendra les mêmes jetons en
`StyleSheet`.
