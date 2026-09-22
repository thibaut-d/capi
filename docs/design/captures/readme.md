# Captures du site construit

Tour d'inspection mobile (390 px, pleine page) pris par Playwright sur `astro preview` :
`cd apps/web ; $env:CAPTURES_DIR = "../../docs/design/captures/<date>" ; pnpm exec playwright test captures`
(spec `apps/web/e2e/captures.spec.ts`). Un dossier par date ; les captures ne sont pas comparées,
elles servent à la relecture du propriétaire (police, espacement, ordre des sections).

| Dossier | Contenu |
| --- | --- |
| `2026-09-22-catalogue/` | Le catalogue et l'accueil en vitrine : accueil fr/en (héros, trois entrées en cartes, les variétés en cartes pleines, les parcours), `18-catalogue-fr` et `18b-catalogue-ordinateur` (grille de cartes pleines, cartes compactes des fiches « information seulement »), plus le reste du tour inchangé. |
| `2026-09-22/` | Socle livré : accueil fr/en, fiche Carolina Reaper fr/en, guide (index, parcours Commencer, page planifiée), recherche « Reaper », 404, application (liste vide, formulaire vide, erreurs, modèle « Étagère LED en coco », lieu enregistré, réglages fr/en, liste en anglais). |
