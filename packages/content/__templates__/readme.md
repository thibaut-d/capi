# Gabarits de contenu — un champ, une explication

Copie le gabarit, remplace **tout ce qui est entre chevrons** `<…>`, supprime ce que tu n'as pas.

> **Estime si tu peux, marque toujours, n'invente jamais un fait.** Toute valeur d'une fiche est
> **sourcée** (écrite nue, son chemin cité dans les `supports` d'une source), **estimée**
> (`estimated: true` + `basis` + `why`, affichée « ~ valeur » avec sa raison à côté) ou **absente**
> (le champ n'est pas écrit). Le schéma refuse `estimated: true` sans `basis` ni `why` : sans eux,
> un raisonnement s'afficherait comme un fait. Une fourchette large est une réponse honnête.
> (Décision du propriétaire, 2026-09-23 ; marche à suivre dans REDACTION.md § 3.4.)
Chaque gabarit est valide une fois rempli : la preuve est dans
[`docs/content/REDACTION.md`](../../../docs/content/REDACTION.md) § 2 (la boucle) et § 3 (une fiche
pas à pas).

Ce dossier n'est **pas** chargé par le site : les collections Astro
(`apps/web/src/content.config.ts`) et le chargeur Node (`packages/content/src/node.ts`) lisent
`crops/`, `varieties/`, `pages/`, `paths/`, `glossary/`, `setups/`, `things/`, `organisms/`, `doctor/`, `chapters/` et `images.json`, jamais
`__templates__/`. Un gabarit à moitié rempli ne casse donc rien tant qu'il reste ici.

| Gabarit | À copier vers | Rendu à l'écran |
| --- | --- | --- |
| `variety.json` | `packages/content/varieties/<id>.json` | `/fr/varietes/<id>/` + carte du catalogue |
| `page.json` | `packages/content/pages/<id>.json` | `/fr/guide/page/<id>/` |
| `path.json` | `packages/content/paths/<id>.json` | `/fr/guide/` et `/fr/guide/<id>/` |
| `glossary.json` | `packages/content/glossary/<id>.json` | `/fr/glossaire/#<id>` |
| `thing.json` | `packages/content/things/<id>.json` | fiche visuelle « pot et sol » |
| `organism.json` | `packages/content/organisms/<id>.json` | fiche visuelle « bêtes » |
| `chapter.json` | `packages/content/chapters/<id>.json` (seize ids figés) | `/fr/guide/chapitre/<id>/` et le lien d'Explorer |
| `doctor.json` | `packages/content/doctor/entry.json` (un seul fichier) | `/fr/guide/mon-plant-a-un-probleme/` « Qu'est-ce que tu vois ? » |
| `setup.json` | `packages/content/setups/<id>.json` | `/app/models.json` → « Partir d'un modèle » |

**Le nom du fichier sans `.json` doit être égal au champ `id`.** Sinon le chargement échoue.

---

## `variety.json` — une fiche de variété

**Commence par le brouillon mécanique** : `node scripts/variety-draft.mjs <slug> --out` écrit
`packages/content/varieties/<slug>.json` avec les six notes recopiées, `market.suppliers`, les SHU
par vendeur et la note de force ; complète le reste avec ce gabarit, puis supprime toutes les clés
qui commencent par `_` (`_a-relire`, `_mode-d-emploi`, `_recopie`, `_les-trois-etats`) : le
chargement les refuse. Les cas limites (forme ou fiche séparée, base des jours, SHU contradictoires,
espèce contestée, alias, fiche courte) sont tranchés dans
[REDACTION.md § 3.10](../../../docs/content/REDACTION.md) ; exemples réels : les six fiches pilotes
listées dans REDACTION § 1. Le gabarit n'a **pas** de bloc `images` : une fiche se publie sans photo.

| Champ | Obligatoire | D'où vient la valeur |
| --- | --- | --- |
| `id` | oui | le slug du dossier `sources/guide/varietes/<slug>/`, **et** le `cultivarId` des fichiers `refs/scores/*.json` |
| `crop` | oui | `"chili"` — seule culture existante |
| `kind` | non (`variety`) | `variety`, ou `infoOnly` pour une variété connue mais introuvable en graines (alors : pas de `scores`, pas de `tips`, pas de fournisseurs, mais un bloc `unavailable`) |
| `access` | non (`free`) | `free` ou `premium` |
| `level` | non | 1, 2 ou 3 ; sert au guide, pas affiché sur la fiche |
| `name` | oui | le nom canonique de `docs/content/variety-ids.json` |
| `subtitle`, `tagline` | non | une ligne chacun, écrites |
| `images.*` | non | sept emplacements, tous facultatifs : `hero`, `plant`, `fruit`, `fruitCut`, `flower`, `potScale`, `seedling`. Chemin relatif à `apps/web/public/images/varieties/`, avec son entrée dans `images.json` |
| `annotations` | non | `{ image, text }` ; `image` est un **nom d'emplacement** rempli (`"hero"`), pas un chemin |
| `highlights` | oui | **1 ou 2** : `icon` + `text` + `value` optionnel. `highlights[0]` est le badge du héros |
| `aliases` | non | les autres **noms du commerce** (lisibles, pas des slugs), relevés dans `docs/content/variety-ids.json` et `docs/content/seed-catalogues-lineages.json` |
| `related` | non | **0 à 4** ids de fiches à comparer ; jamais elle-même |
| `scores.<axe>` | non | **recopié au caractère près** de `packages/content/refs/scores/<axe>.json` (voir REDACTION.md § 3). `scores.heat` est la seule note **écrite** : son `score` et son `label` viennent de la table `heatScale` de `crops/chili.json` |
| `plant.heightCm.range` | non | hauteur **naturelle** en cm, `[min, max]` ; absent si inconnue |
| `plant.habit` | non | `upright`, `bushy`, `spreading`, `compact`, `trailing` ; absent si inconnu |
| `plant.widthCm`, `plant.decorative` | non | |
| `fruit.color` | non | `tags` ⊆ `red, orange, yellow, green, purple, chocolate, white, peach, black` ; `sequence` = les couleurs dans l'ordre (vert → rouge) |
| `fruit.sizeCm` | non | `text` affiché, `range` pour les filtres |
| `fruit.shape` | non | `tags` ⊆ `elongated, round, wrinkled, scorpionTail, lantern, cone, bell, cherry, pod` |
| `taste.aromas` | non | `tags` ⊆ la liste `aromaTag` de `crops/chili.json` |
| `taste.sensation`, `taste.uses` | non | `uses.tags` ⊆ `fresh, cooked, sauce, powder, flakes, oil, pickles, drying, ornamental` |
| `traits.maturationDays` | non | `range` en jours + `from` : `sowing` ou `transplant`. **Aucun trait n'est obligatoire** depuis le 2026-09-23 : une fiche peut se passer des jours à maturité |
| `traits.lightNeed` | non | `low`, `medium`, `high`, `veryHigh` (`veryHigh` n'existe que pour la lumière) |
| `traits.coldTolerance`, `heatTolerance`, `shortSeason`, `pruningTolerance` | non | `low`, `medium`, `high` |
| `traits.perennial` | non | `{ "value": true | false }` |
| `traits.frostTolerance` | non | `none`, `light`, `moderate`, `hardy` |
| `traits.potMinL`, `potRecommendedL`, `rootVolume`, `droughtTolerance`, `waterloggingTolerance`, `lowFertilityTolerance`, `saltTolerance`, `lateSeason`, `diseaseResistance`, `flowerDays` | non | |
| `estimated`, `basis`, `why` **sur une valeur** | obligatoires ensemble | sur n'importe quel trait, sur `plant.heightCm`, `plant.widthCm` et `fruit.sizeCm` : `estimated: true` exige `basis` (`vendor`, `derived`, `lineage` ; `species` seulement appuyé sur une source d'espèce citée — jamais pour remplir un trait, le moteur a son tableau par espèce) **et** `why` (la raison en clair, affichée à l'écran) |
| `chili.scovilleShu.why` | obligatoire si `basis: "estimated"` | la raison de l'estimation |
| `evidence` | non | produit par les scripts d'axes, jamais écrit à la main |
| `strengths`, `weaknesses` | non | **0, ou 3 à 5** `{ icon, text }` |
| `tips` | non | **3 à 5** quand la section existe |
| `identity.origin` | oui | le lieu d'origine, une ligne |
| `identity.originPoint`, `nameOrigin`, `breeder`, `breederYear`, `selectedAt` | non | `selectedAt.breederId` renvoie à `refs/breeders-geography.json` |
| `lineage` | non | `{ family, role: "parent" | "variant", differs }` ; exactement **un** `parent` par famille |
| `closing` | non | la phrase de fin |
| `sources` | oui | **au moins une** `{ title, url, supports[] }` ; `supports` nomme les champs que la source soutient |
| `market.stability` | oui sur `variety` | `stable`, `f1`, `selection` (alors `generation` obligatoire), `unstable`, `landrace`, `unknown` |
| `market.proprietary` | non | `true` exige `market.breeder` ; `false` seulement si documenté ; absent = non documenté |
| `market.suppliers` | **au moins un** sur `variety` | `id` ∈ `refs/suppliers.json` · `role` ∈ `breeder, producer, reseller` · `url` de la fiche produit · `seen` au format `AAAA-MM-JJ` |
| `market.tier` | oui quand `market` existe | `common`, `specialty` ou `rare` — **calculé** par le validateur, qui te dit la bonne valeur si tu te trompes |
| `forms` | non | formes mineures regroupées : `{ name, color, suppliers[], image? }` |
| `chili.species` | oui | `annuum, chinense, baccatum, frutescens, pubescens, flexuosum, eximium, cardenasii, chacoense, praetermissum, other` |
| `chili.scovilleShu` | non | `{ range: [min, max], basis }` ; `basis` ∈ `measured` (publication), `vendor` (chiffre de vendeur), `estimated` |
| `chili.bellPepper` | non (`false`) | `true` seulement pour un poivron |
| `chili.burn`, `chili.reproduction` | non | |

Pictogrammes disponibles (`icon`) : la liste `ICON_NAMES` de `packages/content/schemas/enums.ts`.
Un nom hors liste est refusé par `pnpm validate:content` depuis le 2026-11-28 (il s'affichait en
carré noir) ; un nouveau picto s'ajoute à la liste avec sa règle CSS et son SVG.

## `page.json` — une page de guide

| Champ | Obligatoire | Valeur |
| --- | --- | --- |
| `id` | oui | le slug du dossier `sources/guide/<domaine>/<page>/` |
| `domain` | oui | le nom du dossier de domaine (`"02-graines-et-germination"`) |
| `title`, `summary` | oui | le résumé s'affiche sous le titre, toujours, même quand la page n'est pas publiée |
| `level` | oui | 1, 2 ou 3 |
| `scope` | non (`universel`) | `universel` ou `piment` |
| `access` | non (`free`) | `free` ou `premium` |
| `status` | non (`planned`) | `planned`, `draft` ou `published` — **seul `published` affiche le corps** |
| `body` | vide autorisé sauf si `published` | la liste des blocs, voir REDACTION.md § 4 ; le bloc `lookalikes` (2 à 6 sosies : `organism` = id d'un fichier de `organisms/`, `verdict` = `watch`, `harmless` ou `useful`, `sign` = le repère) est dans le gabarit, à retirer si la page ne compare pas de bêtes |
| `related` | non | ids de pages, de fiches ou de termes ; rendus en « À lire aussi » |
| `tags` | non | chaînes libres, non affichées |

Une page n'a **pas** de champ `sources` : les sources d'une page vivent dans
`sources/guide/<domaine>/<page>/sources.md`.

## `path.json` — un parcours

`pages` liste des ids de pages **qui existent déjà** (une page manquante est une erreur).
`kind` vaut `curated` (parcours écrit) ou `contextual`. Une page ne devrait appartenir qu'à un seul
parcours : sinon elle n'a qu'un seul « précédent / suivant », et le validateur t'avertit.

## `glossary.json` — un terme

`related` accepte l'id d'une fiche, d'une page, d'un autre terme, d'une chose ou d'un organisme. Le terme s'affiche sur
`/fr/glossaire/` sous son ancre `#<id>`.

`definition` tient en une ou deux phrases simples, lisibles par l'enfant comme par l'expert.
`sources` (2026-11-29) liste les pages **ouvertes et lues** qui soutiennent la définition
(`{ "title", "url" }`) ; la page du glossaire les affiche sous la définition.

## `thing.json` et `organism.json` — les fiches du Guide visuel

Champs, valeurs autorisées et messages d'erreur : [REDACTION.md § 4 bis](../../../docs/content/REDACTION.md).
Les deux gabarits sont valides une fois les chevrons remplacés ; `status` reste `draft` tant que la
fiche n'a pas de source lue.

## `setup.json` — un modèle de lieu de culture

`blocks` suit le schéma du domaine (`packages/domain/src/setup/schema.ts`). Tout y est optionnel
sauf `schemaVersion: 1`. Valeurs connues :

- `location.kind` : `indoor outdoor livingRoom kitchen garage window terrace balcony garden frontYard greenhouse`
- `location.orientation` : `N NE E SE S SW W NW`
- `environment.kind` : `openRoom shelf tent greenhouse heatedGreenhouse miniGreenhouse coldFrame lowTunnel openAir shelter rooftop cellar cabinet growBox counterUnit wall`
- `light.sources[].kind` : `sun window led fluorescent hps` (+ `powerW`, `ppfd`, `distanceCm`, `photoperiodH`, `directSunHours`)
- `container.kind` : `pot fabricPot airPot selfWatering trough planter raisedBed ground strawBale soilBag reservoir dutchBucket tray bonsaiPot bottle` (+ `volumeL`, `heightCm`, `depthCm`, `count`) — pas de `volumeL` en pleine terre (`ground`)

## Une entrée d'image

`packages/content/images.json` est **un tableau**, pas un dossier : on y ajoute un objet.

```json
{
  "path": "<slug>/hero.webp",
  "alt": { "fr": "<Ce qu'on voit, une phrase>" },
  "license": "CC-BY-SA-4.0",
  "author": "<Auteur exact, comme sur Commons>",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:<Fichier>.jpg",
  "width": 1200,
  "height": 900
}
```

Licences acceptées : `CC0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC-BY-2.0`, `CC-BY-2.5`, `CC-BY-3.0`, `CC-BY-SA-3.0`, `CC-BY-SA-2.0`, `CC-BY-SA-3.0-DE`,
`public-domain`, `generated`. Une image `generated` porte `prompt` au lieu de `sourceUrl` ; toutes
les autres portent `sourceUrl`. Procédure complète : REDACTION.md § 5.
