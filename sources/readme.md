# Sources de travail

Matière première pour rédiger le contenu de Capi. Rien ici n'est du contenu final ; le contenu
final vit dans `src/content/` (JSON validé par Zod) et sa planification dans `docs/content/`.

- `guide/` — arborescence du [plan du guide](../docs/content/guide-plan.md) : un dossier par
  domaine, par page, par collection, par variété ; chaque dossier a un `readme.md` (ce que la page
  doit contenir, fiches brouillon présentes). Généré par `scripts/build-guide-tree.mjs` ; les fiches
  brouillon ChatGPT y ont été rangées par `scripts/sort-draft-cards.mjs`. Les images (1,5 Go) restent
  hors git, seuls les readmes et les descriptions JSON sont versionnés.
- `guide/**/sources.md` — sources web par domaine et par page (première campagne le 2026-09-18 :
  370 fichiers, 343 URL distinctes toutes ouvertes et lues, 28 PDF enregistrés hors git, droits
  notés pour chaque entrée). Domaines encore maigres faute de quota de recherche ce jour-là :
  cuisine, histoire, taille et conduite, fleurs et pollinisation, nutrition, terreau ; photos libres
  de carences et planches botaniques anciennes pas encore cherchées.

Voir aussi `ideas/` (boîte d'entrée du propriétaire) et
[docs/content/sources-catalogue.md](../docs/content/sources-catalogue.md) (catalogue des sites de référence).

## Format des fichiers `sources.md`

Un `sources.md` par domaine (`sources/guide/<NN-domaine>/sources.md`) et, quand une source est
précise, un `sources.md` dans le dossier de la page. Ne jamais modifier les `readme.md` (générés).

```markdown
# Sources — <domaine ou page>

## Guides et articles
- [Titre de la page](https://url) — site, langue, type (article / guide / fiche technique / vidéo / étude)
  · Droits : **inspiration seule** (© site) | **réutilisable** (CC BY 4.0, attribution « … ») | domaine public
  · Pages : « Titre de page du plan », « … »
  · Ce qu'on y prend : une ligne.

## Documents (PDF)
- [Titre](https://url) — éditeur, année, langue · Droits : … · Fichier : `nom.pdf` (dans ce dossier, hors git) · Pages : …

## Images
- [Description](https://commons.wikimedia.org/…) — auteur · **Licence : CC BY-SA 4.0** (réutilisable avec attribution) | CC0 | domaine public | © (inspiration seule)
  · Pages : … · Usage : illustration de … / référence de style pour Codex
```

Règles : chaque URL a été ouverte et lue (pas d'URL devinée) ; les droits sont ceux affichés par
la page ou la licence du site, sinon « inspiration seule » ; on privilégie les sources primaires
(universités, instituts, extension services, fabricants pour leurs produits, jardiniers reconnus
pour l'expérience) ; les images réutilisables viennent de Wikimedia Commons, Flickr CC, Unsplash,
USDA/NASA (domaine public) ; une source couvrant plusieurs pages est listée au niveau du domaine.
