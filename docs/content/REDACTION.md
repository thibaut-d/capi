# Le mode d'emploi du rédacteur

Tu ajoutes du contenu à Capi. Tu n'écris **aucun code**. Tout ce dont tu as besoin est ici : les
chemins, les commandes, les valeurs autorisées, les messages d'erreur et leur correction.

Lis ce document en entier une fois. Ensuite, reviens au paragraphe dont tu as besoin.

---

## 1. Ce que tu peux écrire

Un fichier JSON par chose écrite. **Le nom du fichier sans `.json` est l'`id` du fichier.**

| Ce que tu écris | Où (chemin exact) | Gabarit à copier | Où ça s'affiche |
| --- | --- | --- | --- |
| Une **fiche de variété** | `packages/content/varieties/<id>.json` | `packages/content/__templates__/variety.json` | `/fr/varietes/<id>/`, le catalogue, l'accueil |
| Une **page de guide** | `packages/content/pages/<id>.json` | `packages/content/__templates__/page.json` | `/fr/guide/page/<id>/` |
| Un **parcours** | `packages/content/paths/<id>.json` | `packages/content/__templates__/path.json` | `/fr/guide/` et `/fr/guide/<id>/` |
| Un **terme de glossaire** | `packages/content/glossary/<id>.json` | `packages/content/__templates__/glossary.json` | `/fr/glossaire/#<id>` |
| Une **chose** du pot et du sol (perlite, marc de café…) | `packages/content/things/<id>.json` | `packages/content/__templates__/thing.json` | fiche visuelle du Guide « pot et sol » (rendu : tâches suivantes) |
| Un **organisme** (bête du jardin) | `packages/content/organisms/<id>.json` | `packages/content/__templates__/organism.json` | fiche visuelle du Guide « bêtes » (rendu : tâches suivantes) |
| Un **chapitre** du guide (seize, ids figés) | `packages/content/chapters/<id>.json` | `packages/content/__templates__/chapter.json` | `/fr/guide/chapitre/<id>/`, lien d'Explorer |
| Un **modèle de setup** | `packages/content/setups/<id>.json` | `packages/content/__templates__/setup.json` | `/app/models.json`, écran « Partir d'un modèle » |
| Une **entrée d'image** | une ligne du tableau `packages/content/images.json` | `packages/content/__templates__/readme.md`, dernier § | la figure et sa pastille CC |

Le détail champ par champ est dans
[`packages/content/__templates__/readme.md`](../../packages/content/__templates__/readme.md).
Il n'est pas répété ici.

Un exemple complet et vivant de chaque type est déjà dans le dépôt :
`varieties/carolina-reaper.json` (fiche complète), `varieties/bishops-crown.json` (fiche courte,
deux photos), `varieties/pepper-x.json` (fiche `infoOnly`), les six fiches pilotes de l'usine
(`aji-charapita` : espèce contestée et force mesurée ; `black-pearl` + `psychedelic-black-pearl` :
lignée parent / variant ; `rocoto-turbo-pube` : valeurs de lignée ; `rawit` : chiffres vendeurs
contradictoires ; `barkers-hot` : fiche courte à un seul semencier),
`pages/semer-une-graine-de-piment.json` (page publiée), `paths/commencer.json`,
`glossary/scoville.json`, `setups/etagere-led-coco.json`.

---

## 2. La boucle de travail

Ouvre un terminal PowerShell **à la racine du dépôt** (`C:\code\capsicum`). Dans l'ordre :

```powershell
git status --short            # 1. avant d'écrire
pnpm validate:content         # 2. après avoir écrit
pnpm --filter web images      # 3. seulement si tu as ajouté une image
pnpm test                     # 4.
pnpm --filter web build       # 5.
pnpm --filter web dev         # 6. pour regarder, puis Ctrl+C
```

| # | Ce que la commande vérifie | Ce qu'un échec veut dire |
| --- | --- | --- |
| 1 | Qui d'autre travaille sur le dépôt en ce moment | Un fichier déjà modifié appartient à quelqu'un d'autre : ne le touche pas, ne le mets pas à l'index |
| 2 | **La porte du contenu** : JSON bien formé, schéma, notes identiques aux référentiels, images attribuées, liens internes, niveau de marché recalculé | Lis le message : il dit le fichier, le champ, la valeur reçue, la valeur attendue et l'action. Corrige, relance. Voir § 6 |
| 3 | Télécharge les images du manifeste et les convertit en WebP | Voir § 5 |
| 4 | Les tests du dépôt passent toujours avec ton contenu | Ce n'est pas à toi de modifier un test. Si un test casse à cause de ton contenu, **arrête-toi et signale-le** |
| 5 | Le site se construit ; chaque page se rend vraiment | Un `kind` de bloc inconnu, un champ hors schéma : le message nomme le fichier et la clé |
| 6 | Ouvre `http://localhost:4321/fr/` : regarde ta page | Rien à corriger en console : tu regardes le rendu, tu juges la longueur des phrases |

Relance `pnpm validate:content` **après** `pnpm --filter web images` : les dimensions du manifeste
ne sont comparées au fichier qu'une fois le fichier présent.

### Lire la sortie de `pnpm validate:content`

Elle finit toujours par trois lignes : `couverture i18n : … textes, … sans anglais`,
`provenance des valeurs : N sourcées, M estimées, K sans provenance`, puis
`N erreur(s), M avertissement(s)`. **Zéro erreur est obligatoire. Des avertissements sont
normaux** — lis-les, ils disent ce qui manquerait pour faire mieux. La ligne de provenance n'est
pas une note : elle dit où en est le catalogue (§ 3.4). Vise zéro « sans provenance » sur les
fiches que tu écris.

Trois choses à savoir avant de paniquer :

1. **PowerShell décore la première ligne d'avertissement** d'un pavé rouge `NativeCommandError`
   avec un chemin `pnpm.ps1`. Ce n'est pas une erreur : c'est PowerShell qui habille la sortie
   d'erreur standard. Descends jusqu'à la ligne `N erreur(s), M avertissement(s)`.
2. **Deux familles de messages, deux formes.** Les messages préfixés `erreur :` et
   `avertissement :` viennent du validateur ; ils sont complets et donnent l'action. Un message
   préfixé `Error:` avec une pile d'appels (`at loadDir …`) vient du **chargement** du fichier :
   JSON mal formé, champ hors schéma, nom de fichier ≠ `id`. Lis la première ligne, ignore la pile.
3. **Le chargement s'arrête au premier fichier cassé.** Si deux fichiers sont mal formés, tu ne
   verras que le premier. Corrige, relance, recommence. Les messages `erreur :` du validateur, eux,
   sortent tous d'un coup.

---

## 3. Une fiche de variété, pas à pas

### 3.1 Trouve le bon identifiant

L'`id` de la fiche est le **slug du dossier de sources** : `sources/guide/varietes/<slug>/`. C'est
aussi la clé `name` de `docs/content/variety-ids.json` et le **`cultivarId`** des fichiers de notes.
Les trois doivent coïncider. Si tu inventes un id, les six notes seront refusées.

### 3.2 Lis les sources

`sources/guide/varietes/<slug>/sources.md` : chaque entrée dit l'URL, les droits, et « ce qu'on y
prend ». **Tu n'écris que ce qui y figure.** Aucune valeur ne s'invente — ni une hauteur, ni un
nombre de jours, ni un SHU.

### 3.3 Copie le gabarit

```powershell
Copy-Item packages\content\__templates__\variety.json packages\content\varieties\<slug>.json
```

Remplace tout ce qui est entre chevrons. Supprime les blocs facultatifs que tu n'as pas.

**Plus sûr : pars du brouillon mécanique.** `node scripts/variety-draft.mjs <slug>` affiche la
partie de la fiche qui se recopie (les six notes au caractère près, `market.suppliers` dédoublonnés
avec rôle, date et rang de ventes, les SHU de chaque vendeur et la note de force, l'espèce annoncée,
les formes et noms candidats, les semenciers écartés). Avec `--out`, il l'écrit dans
`packages/content/varieties/<slug>.json` (jamais par-dessus une fiche existante). Relis la clé
`_a-relire`, applique le § 3.10, puis **supprime `_a-relire`** : tant qu'elle est là, le chargement
échoue — c'est voulu. Complète ensuite depuis le gabarit : plante, fruit, goût, traits, textes,
identité, sources.

### 3.4 Champs obligatoires, champs qu'on laisse vides sans honte

> **Estime si tu peux, marque toujours, n'invente jamais un fait.**

Toute valeur que tu écris est dans **l'un de trois états**, jamais dans un quatrième (décision du
propriétaire, 2026-09-23).

**1. Sourcée.** Une source le dit. Tu l'écris telle quelle, et tu cites le champ dans les
`supports` de cette source (§ 3.9).

```json
"maturationDays": { "range": [90, 100], "from": "sowing" }
```
```json
{ "title": "Bishop's crown (Wikipédia, anglais)", "url": "https://en.wikipedia.org/wiki/Bishop%27s_crown",
  "supports": ["traits.maturationDays"] }
```

**2. Estimée.** Personne ne l'a mesurée sur cette variété, mais tu sais raisonner. Tu l'écris
**avec son marquage** : `estimated: true`, un `basis` et un `why` en clair. L'écran affichera
« ~ valeur » **et ta raison à côté** — le lecteur saura que c'est un raisonnement.

```json
"coldTolerance": {
  "level": "medium",
  "estimated": true,
  "basis": "species",
  "why": { "fr": "estimé d'après l'espèce baccatum : dégâts sous 10-12 °C, plus tolérante qu'un chinense (frost-tolerance-notes.md)" }
}
```

Les quatre `basis` — choisis celui qui dit vraiment ton raisonnement :

| `basis` | Quand |
| --- | --- |
| `species` | tu raisonnes depuis l'espèce **et une source d'espèce que tu cites** (« tout *baccatum* meurt dès 0 °C ») — jamais pour remplir un trait que seule l'espèce donnerait : le moteur a son propre tableau par espèce (§ 3.10, règle du 2026-09-27 ; Bishop's Crown et Carolina Reaper la précèdent) |
| `lineage` | tu raisonnes depuis une variété voisine de la même lignée |
| `derived` | tu raisonnes depuis une autre valeur de la fiche, ou depuis un chiffre que tu élargis (« ≈ 120 jours annoncés, fourchette élargie ») |
| `vendor` | tu reprends un chiffre annoncé par un vendeur, jamais mesuré |

Le schéma **refuse** `estimated: true` sans `basis` ou sans `why`. C'est voulu : sans eux, un
raisonnement s'afficherait comme un fait.

**Une fourchette large est une bonne réponse.** `[80, 200]` jours dit honnêtement « ça dépend
beaucoup » ; elle s'affiche entière. N'en fais jamais une moyenne pour faire propre.

**3. Absente.** Tu ne sais pas et tu ne peux pas raisonner : **n'écris pas le champ.** La ligne ne
s'affichera pas, la section disparaîtra si elle n'a plus rien, et c'est très bien. Une fiche courte
est assumée.

Ce qui est interdit, et rien d'autre : **une valeur qui se présente comme un fait alors qu'elle est
un raisonnement.**

---

**Obligatoires sur une fiche `kind: "variety"`** : `id`, `crop`, `name`,
`sources` (au moins une), `plant`, `fruit`, `taste`, `traits`, `market` (avec au
moins un fournisseur et son `tier`), `chili`. Les blocs `plant`, `fruit` et `taste` peuvent être
vides : hauteur, port, couleur, taille, forme, arômes, sensation et usages sont chacun facultatifs.
Une ligne inconnue ne s'affiche pas. **Aucun trait n'est obligatoire**, `maturationDays` compris :
une fiche peut se passer du nombre de jours à maturité si on ne le connaît pas.

**Qu'on laisse vides sans honte** : `images` (une fiche se publie sans photo), `subtitle`,
`tagline`, `related`, `aliases`, `highlights`, `strengths`, `weaknesses`, `tips`, `closing`, `forms`,
`evidence`, `lineage`, `identity.origin`, `identity.originPoint`, `identity.nameOrigin`,
`identity.breeder`, **n'importe quel trait**, n'importe quelle note, et `chili.scovilleShu`
lui-même. `highlights` et `identity.origin` sont facultatifs depuis la décision du propriétaire du
2026-11-22 : une rubrique sans information n'apparaît pas sur la fiche. On n'écrit jamais « origine
non dite » ni « obtenteur non dit » : une origine inconnue se laisse vide.

Attention aux bornes : `highlights` = 0 à 2 · `strengths` et `weaknesses` = 0, ou 3 à 5 · `tips` =
3 à 5 quand la section existe · `related` = 0 à 4.

Exemples réels, à ouvrir : `packages/content/varieties/bishops-crown.json` (jours à maturité
**sourcés**, six traits **estimés** avec leur raison, le reste **absent**) et
`carolina-reaper.json` (hauteur, taille du fruit et jours **estimés** à partir d'un chiffre de
vendeur élargi ; `potMinL` et `potRecommendedL` **retirés** faute de provenance).

### 3.5 Les six notes se recopient, elles ne se rédigent pas

Six axes sont notés par des scripts : **goût, précocité, facilité, productivité, petit pot, taillé
court**. Leur source est un fichier par axe :

| Axe (clé sur la fiche) | Fichier |
| --- | --- |
| `taste` | `packages/content/refs/scores/taste.json` |
| `earliness` | `packages/content/refs/scores/earliness.json` |
| `ease` | `packages/content/refs/scores/ease.json` |
| `productivity` | `packages/content/refs/scores/productivity.json` |
| `smallContainer` | `packages/content/refs/scores/small-container.json` |
| `pruning` | `packages/content/refs/scores/pruning.json` |

Dans chaque fichier, cherche la ligne dont `cultivarId` vaut l'`id` de ta fiche. Elle contient
beaucoup de clés (`signals`, `observations`, `descriptors`, `missing`, `independentPublishers`…) :
**tu n'en reprends que six** — `score`, `label`, `why`, `grade`, `caveat` et `estimated`. Recopie-les
**au caractère près** — guillemets français « », `≈`, `−` (le vrai signe moins), `~`, apostrophes
courbes comprises. Les textes deviennent des objets `{ "fr": "…" }` ; `score`, `grade` et
`estimated` restent tels quels ; un `caveat` à `null` reste `null`.

```json
"taste": {
  "score": 3,
  "label": { "fr": "Bon" },
  "why": { "fr": "3 — Bon · cultivateur (Hot-Pain.de (forum)) · semencier (Fatalii Seeds)" },
  "grade": "C",
  "caveat": { "fr": "une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation" },
  "estimated": false
}
```

Pas de ligne pour ta variété dans un fichier ? **Ne mets pas le bloc.** L'axe ne la note pas.

`scores.<axe>.estimated` est un booléen **recopié** du fichier de notes : il dit que l'axe a hérité
la note d'une autre variété. Quand il vaut `true`, le `why` du fichier commence par « estimé
d'après … » — recopie-le tel quel, le validateur refuse une note estimée dont le `why` se tait.

Ne le confonds pas avec le marquage que **tu** écris sur un trait (§ 3.4) : même mot, même idée,
mais l'un se recopie et l'autre se rédige. Il n'y a plus de liste `estimated: []` à la racine de la
fiche : elle a été retirée le 2026-09-23, chaque valeur porte son propre marquage.

### 3.6 La force (`scores.heat`) est la seule note que tu écris

Elle n'a pas de fichier de notes : c'est la **tranche de SHU** de `chili.scovilleShu`, lue sur la
**borne basse** dans la table `heatScale` de `packages/content/crops/chili.json` :

| SHU ≥ | `score` | `label` |
| --- | --- | --- |
| 0 | 1 | Doux |
| 1 000 | 1.5 | À peine piquant |
| 2 500 | 2 | Piquant léger |
| 10 000 | 2.5 | Piquant |
| 30 000 | 3 | Fort |
| 60 000 | 3.5 | Très fort |
| 100 000 | 4 | Brûlant |
| 350 000 | 4.5 | Extrême |
| 1 000 000 | 5 | Superhot |

Exemple : `"scovilleShu": { "range": [5000, 30000] }` → borne basse 5 000 → `score: 2`,
`label: "Piquant léger"`.

`why` et `caveat` de la force sont **écrits par toi**, avec les chiffres et leur source. Règle
ferme : si `chili.scovilleShu.basis` vaut `"vendor"` (un chiffre de vendeur, pas une mesure), le
`grade` de la force ne peut être que `"D"`.

Pas de SHU sourcé ? Écris la fiche **sans** `chili.scovilleShu` et **sans** `scores.heat`. C'est
permis ; le validateur ne dit rien.

### 3.7 Les semenciers

`market.suppliers[].id` doit exister dans `packages/content/refs/suppliers.json` (champ
`suppliers[].id`). La liste pratique par variété est dans
`docs/content/seed-catalogues-lineages.json` : cherche l'entrée dont `id` vaut ton slug, puis
recopie ses `items` (un par fournisseur : `supplier`, `url`).

`role` **n'est pas dans la liste de lignées** : prends le `type` du semencier dans
`refs/suppliers.json` (`producer` ou `reseller`) et écris-le tel quel. `breeder` est réservé à
l'obtenteur de la variété. Un même semencier vendant deux URL (deux formes, deux espèces
annoncées) ne prend **qu'une** entrée.

Deux pièges réels :

1. Les identifiants de `seed-catalogues-lineages.json` sont normalisés vers ceux de
   `refs/suppliers.json` (`diavolo` est devenu `diavolopiccante` le 2026-10-06). Si une nouvelle
   clé manque malgré tout, écarte-la et signale-la : ne crée jamais un fournisseur au jugé.
2. `seen` est la date où l'URL a été lue, au format `AAAA-MM-JJ`. Prends la date `updated` de
   `docs/content/seed-catalogues-lineages.json` si tu n'as pas mieux.

### 3.8 Ce que le validateur calcule tout seul

`market.tier` (`common` / `specialty` / `rare`). **Ne le devine pas.** Écris `"specialty"`, lance
`pnpm validate:content` : s'il se trompe, le message te donne la bonne valeur, que tu recopies.

```
erreur : variété bishops-crown : market.tier « specialty » alors que les fournisseurs donnent « common » — le niveau se calcule, ne l'écris pas au jugé
```

### 3.9 `sources` : ce que tu mets dans `supports`

Chaque source porte `supports`, la liste des **champs de la fiche** qu'elle soutient.

```json
{ "title": "Bishop's crown (Wikipédia, anglais)", "url": "https://en.wikipedia.org/wiki/Bishop%27s_crown",
  "supports": ["identity", "plant", "fruit", "traits.maturationDays", "chili.scovilleShu", "scores.heat"] }
```

Ce n'est pas décoratif : la fiche affiche chaque source **à côté du bloc qu'elle soutient**, selon
le préfixe.

| Préfixe dans `supports` | La source apparaît sous |
| --- | --- |
| `identity`, `aliases`, `market`, `chili`, `forms`, `lineage` | les détails du bloc « Identité » |
| `scores`, `chili.scovilleShu` | les détails « Pourquoi ces notes » |
| `traits`, `evidence` | les détails de « Culture » |
| n'importe quoi d'autre (`images`, `plant`, `fruit`, `taste`, `highlights`…) | rien de particulier |

**Toutes** les sources apparaissent de toute façon dans la liste « Sources » de fin de fiche. Un
préfixe suffit (`"market"` couvre `market.suppliers`), et une source peut en porter plusieurs.

### 3.10 Les cas limites, tranchés une fois

Tranchés sur les six fiches pilotes du 2026-09-27 ; le détail, les exemples et les questions
restantes sont dans [variety-factory-notes.md](variety-factory-notes.md). Si ton cas n'y est pas,
**ne tranche pas seul** : écris la fiche sans la valeur douteuse et signale le cas dans ton rapport.

**Ce qui est une source.**
- Les entrées à URL de ton `sources.md`, et celles des feuilles de pages de guide vers lesquelles il
  renvoie quand elles sont marquées « Relue : oui ».
- **Pas** le paragraphe « Ce qu'on sait » ni l'intro (un résumé : remonte à l'entrée qui le dit), **jamais**
  les fiches brouillon du `readme.md`.
- La page produit d'un semencier de la lignée (`seed-catalogues-lineages.json`) : tu peux l'ouvrir
  si elle apporte une valeur utile. Ce que tu en prends est `basis: "vendor"`, la page entre dans
  `sources`, et tu l'ajoutes au `sources.md` si personne d'autre ne l'a modifié (`git status`).

**Les valeurs.**
- Institution, étude, encyclopédie, cultivateur → **sourcée** (nue). Vendeur tel quel →
  **estimée `vendor`**. Vendeur élargi ou deux chiffres combinés → **estimée `derived`**. Autre fiche
  de la même lignée → **estimée `lineage`**.
- **Pas d'estimation tirée de la seule espèce sur un trait** (`coldTolerance`, `lightNeed`,
  `perennial`…) : le moteur a son propre tableau par espèce. Laisse le trait absent.
- Deux vendeurs se contredisent sur un niveau, rien d'indépendant → trait **absent**, la contradiction
  en faiblesse ou en conseil. Un trait à deux faces sourcées → une valeur **estimée `derived`** dont
  le `why` dit les deux.
- Une hauteur, un port, une couleur, une taille, une forme ou un élément de goût sans source reste
  absent. N'écris plus de valeur de remplissage ni de texte « non décrit » : le rendu omet la ligne.
- **Les textes descriptifs ne s'enjolivent pas** (`fruit.shape`, `plant.habit`, `taste.aromas`,
  `taste.sensation`, `highlights`, `strengths`, `weaknesses`, `tips` ; règle du 2026-11-19, après
  les contrôles des lots 6 et 7). **Chaque mot qui porte une information** se retrouve dans une
  source de la fiche : la source dit « conique », tu écris « conique », pas « cône dressé » ; elle
  dit « fruity with nutty undertones », tu n'ajoutes pas « herbacé ». Une description vraie à
  laquelle s'ajoute un mot plausible est un **fait non sourcé**. Rien sur le port ou la sensation →
  champ absent ; une plante haute qu'il faut tuteurer n'est pas pour autant « dressée ».
- **Un conseil ne tire pas de cause que la source ne donne pas.** « Les feuilles sombres captent la
  chaleur, variété pour endroit ensoleillé » ne devient pas « plein soleil : le feuillage noircit
  mieux ». Reprends la consigne et sa raison telles qu'écrites, ou ne garde que la consigne.
- **Vérification avant d'écrire la fiche :** pour chaque texte de la liste ci-dessus, garde la
  citation d'où il vient (dans le brouillon, pas dans le JSON). Un mot sans citation, tu l'enlèves.
- **Chaque chiffre de SHU d'une page lue compte** (règle du 2026-11-19, contrôle du lot 9). Un
  semencier de `market.suppliers` qui donne un chiffre a son entrée dans `vendorRanges`, bornes
  recopiées telles quelles ; une autre page lue qui en donne un est citée dans le `why` ou le
  `caveat`. La plage globale et la borne basse se calculent ensuite sur tous ces chiffres : un
  vendeur oublié change parfois la note de force.
- **Un chiffre ou un mot n'est attribué qu'aux pages qui le disent** (lots 10 et 11) : « A et B : X »
  exige d'avoir lu X chez B. Piège connu : les pages de Svenskafrön.se reprennent souvent le texte
  de Tummelsta Chili, mais pas toujours ses caractéristiques (hauteur, jours, difficulté) ;
  vérifie chaque page, ne recopie jamais l'une sur l'autre. L'inverse est aussi faux : le tableau de
  caractéristiques de Svenskafrön (« Mognadstid », « Höjd ») donne souvent jours et hauteur ; n'écris
  jamais « ne donne aucun nombre de jours » sans avoir lu ce tableau (lot 14 : quatre fiches).
- **Une contradiction entre deux sources se dit dans la fiche** : origine, origine du nom, espèce,
  base des jours, force relative. « Mexique selon A, B et C ; Pérou selon D », jamais la seule
  version majoritaire. Une page que tu n'as pas pu ouvrir se dit telle ; vérifie-la avant d'écrire
  « illisible » : le contrôle en a rouvert plusieurs sans peine.

**Les jours à maturité.** « Après repiquage » → `transplant` ; « après semis » → `sowing`, jamais
converti à la main ; **base non dite** → `transplant`, estimé `vendor`, `why` « base non dite ; les
catalogues comptent d'ordinaire depuis le repiquage » ; vert puis mûr → le mûr ; une fourchette
large reste entière.

**Les SHU.** Une **mesure** sur la variété → `basis: "measured"`, grade B si une seule accession, A si
plusieurs concordent. Sinon : `range` = **union de tous les chiffres lus**, vendeurs compris
(décision du propriétaire du 2026-11-22, qui remplace « union des sources non vendeuses » ; une
source qui ne vend pas la graine est citée dans le `why`) ; **chaque vendeur** dans `vendorRanges` ; un « jusqu'à N » sans borne basse va
dans le `caveat`, pas dans `vendorRanges`. La force se lit sur la borne basse (§ 3.6).

**L'espèce.** La source de plus haut grade l'emporte sur le nombre de vendeurs (Charapita :
`frutescens`, pas `chinense`). Si les notes recopiées disent l'autre espèce, recopie-les quand
même et signale l'écart.

**Forme ou fiche séparée.** Couleur, taille, nom d'un autre vendeur → `forms[]`. Fiche séparée
seulement si la différence change la plante, sa culture ou son usage **et** qu'une source la dit ;
alors `lineage` : `parent` sur la fiche d'origine, `variant` + `differs` sur l'autre — et **la fiche
parente doit exister** (sinon pas de `lineage`). Une « forme » de la couleur du fruit de base est un
alias (« Rawit Red »). Un nom douteux du relevé (« Charapon Amarillo ») s'écarte. Une famille de type
(Rocoto, Habanero, 7 Pot) n'est pas une lignée : pas de `lineage`, `related` vers les fiches dont les
notes sont héritées.

**Les preuves.** `evidence.*` seulement si le fichier de preuves a une entrée pour **ton** id ; un
autre membre de la lignée prend le trait estimé `lineage`. Pas de `compactPruning` quand la hauteur
vient du pot (`heightLever: "pot"`) : mets-la dans `plant.heightCm.note`.

**Le marché.** Une entrée par semencier (URL de la forme de base) ; `bestsellerRank` = rang du nom de
la lignée dans `seed-bestsellers.json`, producteurs seulement ; `stability` seulement si une source la
dit (le `stabilityHint` du relevé n'est qu'un indice) ; `proprietary: true` seulement si une source
nomme l'obtenteur-semencier, `false` seulement si une source documente que la variété n'est pas
propre, champ absent sinon ; un obtenteur public va dans `identity.breeder`. F1 : fiche complète,
`stability: "f1"`. `selectedAt` : recopié de `refs/variety-selected-at.json` si `confidence` vaut
`breeder` ou `terroir`.

**Les textes.** `name` = le nom du commerce bien écrit (« Barker's Hot »), jamais le titre de dossier
de `variety-ids.json` ; `name.en` = le même nom. Alias = noms sous lesquels un semencier vend cette
lignée, jamais un nom qui a son propre dossier. Un préfixe trompeur (« NuMex ») reste en alias et
s'explique dans `identity.nameOrigin`. `highlights` (facultatif, 0 à 2 ; décision du propriétaire du 2026-11-22) = le fait sourcé le plus
distinctif (prix, patrimoine, usage), jamais la note ni la taille ; sans fait distinctif, on le laisse vide. `related` = 1 à 4 fiches que les sources relient,
sinon aucune. `plant.decorative` : 5 = prix d'ornement, 4 = trait ornemental décrit, sinon absent.
Les `aliases` et `forms` d'une fiche nourrissent la recherche : y mettre toutes les graphies vendeurs
rencontrées.
**Fiche courte** : l'écran calcule et affiche lui-même les raisons (« un seul semencier », « aucune
source indépendante », « sélection récente »). Ne les répète pas dans `closing` ; l'invitation à
écrire est déjà dans le pied de fiche.

### 3.11 Ce que le moteur lit d'une fiche

Le moteur de recommandation (« est-ce que ça pousse chez moi ? ») calcule les **besoins** de la
variété au build, par `deriveNeeds` ([spec moteur](../superpowers/specs/2026-09-27-recommendation-engine-design.md) § 3).
Il lit ces champs, et seulement eux :

| Champ | Besoin |
| --- | --- |
| `traits.maturationDays` (et son `from` : `sowing` est ramené au repiquage en retirant 8 semaines de plant) | saison |
| `traits.coldTolerance` (inversé) | exigence en chaleur |
| `traits.lateSeason` | mûrit au frais |
| `traits.perennial` | se garde l'hiver |
| `plant.heightCm` et `traits.pruningTolerance` | hauteur |
| `traits.potMinL`, `traits.potRecommendedL`, sinon la note « petit pot » | pot minimal |
| `traits.lightNeed` | lumière |
| `evidence.windowProduction` (événement `M`) | testée derrière une fenêtre |

Un champ absent n'est pas une faute : le moteur prend l'estimation de l'espèce (`crops/chili.json`,
bloc `engine.estimates`) et l'affiche « ~ estimé ». Un trait **estimé dans la fiche** porte
`estimated: true`, `basis` et `why` — sinon le moteur le montrera comme un fait sourcé au lecteur
(mode expert : « donnée de la fiche »).

---

## 4. Une page de guide, pas à pas

### 4.1 Trouve la page

Les pages du guide sont planifiées : un dossier par page dans `sources/guide/<domaine>/<page>/`,
avec son `readme.md` (ce que la page doit dire) et son `sources.md` (ce sur quoi s'appuyer). Écris
la page **à l'id du dossier**, dans le domaine du dossier.

**Regarde d'abord dans `packages/content/pages/` : le fichier existe peut-être déjà**, en
`status: "planned"`, avec son `title`, son `summary` et son `brief` déjà écrits. C'est le cas le plus
fréquent. Alors tu n'en crées pas un nouveau : tu **ajoutes `body` (ou `screens`)** et tu passes
`status` à `"published"`. Le `summary` s'affiche déjà sous le titre — ne le répète pas dans le corps.

**`summary` et `brief` (règle du 2026-09-27).** `summary` est **public** : une seule phrase, 20 mots
au plus, qui dit ce que le lecteur saura faire (« Tu sauras semer une graine de piment pour qu'elle
lève vite et bien. »). `brief` est la **consigne de rédaction** (ce que la page doit dire, le message
principal, la forme attendue) : il n'est **jamais affiché**. Le validateur refuse un `summary` qui
ressemble à une consigne (« Explique… », « Message principal », « Forme attendue »).

### 4.1 bis Une page de parcours : des écrans

Les pages d'un parcours (« Commencer ») s'écrivent en **écrans** (`screens`), pas en `body` — un
écran par idée, pour un lecteur de 11 ans dyslexique ([spec](../superpowers/specs/2026-09-27-guide-screens-design.md)).
Une page de parcours publiée a **3 à 8 écrans**. Chaque écran :

| Champ | Règle |
| --- | --- |
| `id` | slug, unique dans la page (`le-materiel`, `au-chaud`) |
| `title` | 6 mots au plus, verbe d'action si possible (« Pose la graine à plat ») |
| `text` | 2 phrases au plus, 45 mots au plus ; tutoiement ; pas de parenthèses |
| `figure` | facultatif : le chiffre clé, `{ "value": "25", "unit": "°C", "label": { "fr": "dans le terreau" } }` — affiché en très grand quand l'image manque |
| `icon` | facultatif : le picto de repli, un nom de `ICON_NAMES` (`packages/content/schemas/enums.ts`) ; tout autre nom est refusé par `pnpm validate:content` |
| `image` | facultatif : un chemin du manifeste `images.json` ; l'illustration vient de Codex (entrée dans `TODO-IMAGES.md`) — ne l'écris que quand l'image existe |
| `comparison` | facultatif : 2 ou 3 objets `{ "image": "guide/…", "label": { "fr": "…" } }` à la place de `image`. La légende nomme le détail visible et chaque photo garde son crédit du manifeste. |
| `block` | facultatif : **un** des sept blocs ci-dessous, 5 lignes au plus (6 sosies pour `lookalikes`) |
| `details` | facultatif : « En savoir plus », replié — `text` (les chiffres précis, les exceptions) et `sources` : `[{ "label": "…", "url": "…", "grade": "B" }]`, chaque source déjà lue dans le `sources.md` de la page |

Un chiffre d'écran vient d'une source du `sources.md` ; **un fait sans source ne s'écrit pas**.

Une page n'a **pas** de champ `sources`. Les sources restent dans
`sources/guide/<domaine>/<page>/sources.md` : ajoute-les-y si tu en ouvres de nouvelles.

### 4.2 Les sept blocs de corps

`body` est une liste. Chaque bloc a un `kind` et **ce que ce `kind` réclame, rien d'autre** : une
clé en trop est refusée.

**`text`** — un paragraphe dans une carte.

```json
{ "kind": "text", "text": { "fr": "Une graine de piment germe lentement : compte huit jours à 25-30 °C, vingt-cinq jours à 15 °C." } }
```

**`callout`** — un encadré à fond teinté avec un picto 🌶️ : ce qu'on ne veut pas laisser passer.

```json
{ "kind": "callout", "text": { "fr": "La température qui compte est celle du substrat, pas celle de la pièce." } }
```

**`keyPoints`** — une liste à coches ✓ dans une carte. 1 à 5 lignes courtes.

```json
{ "kind": "keyPoints", "items": [{ "fr": "Un terreau fin, humide, jamais détrempé" }, { "fr": "Une graine par godet" }] }
```

**`infoRow`** — une liste à flèches → dans une carte. Pour des informations, pas pour des règles.

```json
{ "kind": "infoRow", "items": [{ "fr": "25 à 30 °C : huit jours" }, { "fr": "15 °C : vingt-cinq jours" }] }
```

**`stepFlow`** — des étapes **numérotées** (1, 2, 3…), dans l'ordre.

```json
{ "kind": "stepFlow", "items": [{ "fr": "Humidifie le terreau." }, { "fr": "Pose la graine à plat." }, { "fr": "Recouvre de 0,5 à 1 cm." }] }
```

**`doDont`** — deux panneaux de couleur opposée : `do` en vert « À faire » ✓, `dont` en rouge
« À éviter » ✗. Au moins l'un des deux est rempli ; les deux peuvent l'être.

```json
{
  "kind": "doDont",
  "do": [{ "fr": "Brumise en pluie fine." }],
  "dont": [{ "fr": "N'arrose pas à l'arrosoir : le jet déplace la graine." }]
}
```

Un interdit va toujours dans `dont`. Jamais dans `do`, jamais dans `keyPoints`.

**`lookalikes`** — de 2 à 6 sosies comparés **en photos**, côte à côte, à la même échelle. Chaque
item cite un organisme (le nom de son fichier dans `packages/content/organisms/`, sans `.json`),
son verdict dans la page (`watch` à surveiller, `harmless` sans danger, `useful` utile ; affiché
en couleur **et** en mot) et un repère court qui le distingue des autres. La photo, le titre, la
taille et le lien vers la fiche viennent de l'organisme : tu ne les recopies pas.

```json
{
  "kind": "lookalikes",
  "items": [
    { "organism": "sciaride", "verdict": "watch", "sign": { "fr": "Vole mal, reste près du terreau." } },
    { "organism": "drosophile", "verdict": "harmless", "sign": { "fr": "Yeux rouges, attirée par le fruit." } }
  ]
}
```

Un organisme qui n'existe pas est refusé avec le numéro de l'item
(`page P : body.0 lookalikes.1 : organism x introuvable`).

### 4.3 `status` : planned, draft, published

| Valeur | Ce qui s'affiche |
| --- | --- |
| `planned` (défaut) | le titre et le résumé, avec un badge « Bientôt ». Le corps n'est **pas** rendu. Hors recherche, hors moteurs, hors plan du site |
| `draft` | exactement comme `planned` : un brouillon ne se lit pas |
| `published` | le corps complet, indexé, au plan du site, cité par son parcours |

Passe à `published` **seulement** quand le corps est écrit. Une page `published` sans corps est une
erreur.

### 4.4 Rattacher la page à un parcours

Ouvre le parcours (`packages/content/paths/<id>.json`) et ajoute l'id de ta page dans `pages`, à sa
place dans l'ordre de lecture. La page gagne alors « Revenir au parcours », « ‹ Précédent » et
« Suivant › ».

Chaque article publié reste accessible par chapitre depuis Explorer. Un parcours
peut aussi être cité dans un chapitre et y rendre toutes ses étapes accessibles.

Un même article peut figurer dans plusieurs parcours. Son identifiant ne doit apparaître
qu’une fois par parcours. Renseigne `group` (start, place, medium, care, harvest ou learn),
`order` (ordre croissant dans la rubrique) et `image` (couverture active du manifeste).
Pour une page longue, ajoute dans `excerpts` une entrée dont la clé est l’identifiant de
la page et la valeur une liste de 3 à 8 identifiants d’écrans dans leur ordre d’origine.
Garde les précautions nécessaires. L’étape comporte alors un lien vers la page complète.
L’adresse de l’étape conserve le parcours et sa progression. Pour citer l’article libre,
utilise toujours le lien court `/fr/guide/page/<id>/`.

### 4.5 Les liens internes autorisés

Écris un lien dans un texte sous la forme d'un chemin, jamais d'une URL complète. Seules ces formes
existent :

```
/fr/                      /en/
/fr/varietes              /fr/varietes/<id d'une fiche>
/fr/guide                 /fr/guide/<id d'un parcours>
/fr/guide/page/<id d'une page>
/fr/guide/chapitre/<id d'un chapitre>
/fr/glossaire             /fr/recherche
```

Le validateur vérifie que la cible existe. Un lien cassé est une **erreur**.

Pour envoyer vers une autre page, une fiche ou un terme, préfère `related` : il rend un bloc
« À lire aussi » avec le bon picto et le bon libellé.

```json
"related": ["semer-une-graine-de-piment", "carolina-reaper", "scoville"]
```

---

## 4 bis. Une chose ou un organisme du Guide visuel

Deux types de fiche **visuelle** : une image, une microphrase, des pictos, le détail replié pour
l'expert. Une fiche se publie sans tout savoir : `status` vaut `draft` (défaut, rien n'est rendu)
ou `published` ; une fiche `published` porte au moins une source.

### 4 bis.1 Une chose — `packages/content/things/<id>.json`

Gabarit : `packages/content/__templates__/thing.json`. Le nom du fichier est l'`id`.

| Champ | Obligatoire | Ce que tu écris |
| --- | --- | --- |
| `title`, `synonyms` | `title` oui | le nom courant ; les autres noms (liste, vide par défaut) |
| `status` | non (`draft`) | `draft` ou `published` |
| `image` | oui | un chemin du manifeste `images.json` (photo libre, sinon photoréaliste signalé ; § 5) |
| `lead` | oui | **la microphrase d'usage** : ce que ça fait dans le pot, en une phrase courante |
| `uses` | oui, 1 au moins | `aerate` (aérer), `retain` (retenir l'eau), `feed` (nourrir), `topdress` (nourrir en surface), `correctPh` (corriger le pH), `protect` (protéger) |
| `media` | non (vide = tous) | `pottingMix` (terreau), `coco`, `livingSoil` (sol vivant), `hydro`, `ground` (pleine terre) |
| `limit` | oui | la limite à connaître, en une phrase |
| `safety` | non | la précaution, quand elle existe |
| `measures` | non | des mesures sourcées : `label`, `value` (texte), `unit`, `conditions`, `source` (`label`, `url` lue, `grade` A à E) ; un chiffre vendeur est grade D |
| `details` | non | le détail pour l'expert, replié |
| `compareWith` | non | ids d'**autres choses** à comparer |
| `organisms` | non | ids d'**organismes** liés (une chose qui les combat ou les nourrit) |
| `sources` | oui si `published` | `label`, `url` (facultative : livre), `grade` A à E |

### 4 bis.2 Un organisme — `packages/content/organisms/<id>.json`

Gabarit : `packages/content/__templates__/organism.json`.

| Champ | Obligatoire | Ce que tu écris |
| --- | --- | --- |
| `title`, `latinName`, `synonyms` | `title`, `latinName` oui | nom courant, nom latin, autres noms |
| `status`, `image`, `sources` | comme une chose | l'image doit **aider à reconnaître la bête** |
| `sizeMm` | oui | `[min, max]` en millimètres, `min` ≤ `max` |
| `roles` | oui, 1 au moins | `{ "verdict", "when" }` ; `verdict` vaut `watch` (à surveiller), `harmless` (sans danger) ou `useful` (utile) ; `when` dit dans quel cas |
| `recognize` | oui, 1 à 3 | des repères visibles, un par ligne |
| `where` | oui | où la chercher |
| `action` | oui | que faire |
| `lookalikes`, `related` | non | ids d'**autres organismes** (sosies ; à lire ensuite) |
| `products` | non | ids de **choses qui agissent sur cet organisme** (un produit, un auxiliaire) : jamais ce que l'organisme « contient ». La fiche affiche « Produits contre cette bête ». Le sens inverse se lit sur la chose : `organisms` de la chose = les bêtes sur lesquelles elle agit (« Agit sur ») |
| `details`, `limits` | non | le détail pour l'expert ; ce que les sources ne disent pas |

Règles communes : jamais un nom de mois, jamais « adapté à <région> » (§ 7) ; les ids de verdict,
d'usage et de milieu ne se traduisent pas. `related` d'une page ou d'un terme de glossaire accepte
aussi l'id d'une chose ou d'un organisme.

---

## 4 ter. L'écran d'entrée de Plant Doctor — `packages/content/doctor/entry.json`

« Mon plant a un problème » ouvre `/fr/guide/mon-plant-a-un-probleme/`, titre « Qu'est-ce que tu
vois ? » : une grande carte par partie du plant, et sous chacune les symptômes courants. **Un seul
fichier**, `entry.json`, d'`id` « entry ». Gabarit : `packages/content/__templates__/doctor.json`.

| Champ | Obligatoire | Ce que tu écris |
| --- | --- | --- |
| `groups` | oui, 1 au moins | les cartes, **dans l'ordre d'affichage** : Feuilles, Tiges, Fleurs et fruits, Racines et terreau, Petites bêtes |
| `groups[].id`, `title` | oui | un slug unique ; le nom de la partie du plant |
| `groups[].image` | non | un chemin du manifeste `images.json` (photo libre qui montre vraiment la partie ; sans image, la carte n'a que son titre) |
| `groups[].symptoms` | oui, 1 au moins | les symptômes de ce groupe |
| `symptoms[].id`, `label` | oui | un slug unique **dans tout le fichier** ; ce que le lecteur voit, **avec ses mots** (« Feuilles jaunes », « Fruit noir au bout »), jamais le terme savant |
| `symptoms[].target` | non | l'id d'un **parcours** (`paths/`) ou d'une **page** (`pages/`) qui répond à ce symptôme. Sans `target`, l'écran affiche « En préparation » (ni lien, ni promesse) |
| `symptoms[].image` | non | un chemin du manifeste. Pour un symptôme publié, choisis une image de sa fiche ou de son parcours qui montre le signe dans la vignette |

Règles : 3 à 6 symptômes par groupe ; les titres du plan (§ 2.23) et le référentiel de notions
(thème `symptomes`) donnent les symptômes à écrire ; un symptôme reçoit son `target` le jour où sa
page existe, dans le même commit. Jamais un nom de mois (§ 7).

---

## 4 quater. Un chapitre du guide — `packages/content/chapters/<id>.json`

Explorer range le guide en seize chapitres (guide-plan.md § 1 bis). **Un fichier par chapitre**, dont
le nom est l'id du domaine (`demarrer`, `semer`, `installer`, `climat`, `arroser`, `nourrir`,
`terreau-coco`, `sol-vivant-pleine-terre`, `hydro-aquaponie`, `conduire`, `probleme`, `betes`,
`vie-invisible`, `recolter-cuisiner`, `comprendre-piment`, `graines`) : un test compare les deux
listes. Gabarit : `packages/content/__templates__/chapter.json`. Rendu : `/fr/guide/chapitre/<id>/`.

| Champ | Obligatoire | Ce que tu écris |
| --- | --- | --- |
| `id`, `title` | oui | l'id du chapitre ; son titre (le même que celui d'Explorer, `en` conseillé) |
| `question` | oui | la question d'entrée du lecteur (« Comment réussir le départ ? ») |
| `image` | non | un chemin du manifeste `images.json` |
| `sections` | non (vide = chapitre « En préparation ») | des sections dans l'ordre de lecture, calées sur les thèmes de `docs/content/referentiel-tri.md` ; **une section vide ne s'écrit pas** |
| `sections[].id`, `title` | oui | un slug unique dans le chapitre ; le titre de la section |
| `sections[].items` | oui, 1 au moins | des **ids** : une page (`pages/`), un parcours (`paths/`), une chose (`things/`), un organisme (`organisms/`) ou une clé de catalogue (`pot-et-sol`, `betes`, `plant-doctor`) |

Règles : chaque chapitre se lit seul, donc une page peut figurer dans **plusieurs** chapitres (les
fiches sur les racines ouvrent les trois chapitres de culture). Seuls les éléments **publiés** sont
rendus ; un chapitre sans élément publié n'est pas routé et Explorer dit « En préparation ». Un
identifiant ne doit désigner qu'une seule chose (page, parcours, chose, organisme ou clé). Citer un
parcours place toutes ses pages. Le validateur refuse un id introuvable ou ambigu (erreur) et
avertit d'une page publiée qui ne figure dans aucun chapitre.

---

## 5. Les images

### 5.1 Le manifeste

`packages/content/images.json` est **un tableau d'objets**. Une image = une entrée, avec son
attribution. Format réel, à copier :

```json
{
  "path": "bishops-crown/hero.webp",
  "alt": { "fr": "Fruit de Bishop's Crown sur le plant, trois ailes plates, fond noir" },
  "license": "CC-BY-SA-4.0",
  "author": "Rouibi Dhia Eddine Nadjm",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bishop's_crown_fruit_on_plant.jpg",
  "width": 1096,
  "height": 1200
}
```

- `path` : `<slug de la fiche>/<nom>.webp`. C'est exactement la valeur que tu mets dans
  `images.hero`, `images.fruit`… de la fiche. Le nom de fichier est libre ; la convention du dépôt
  reprend l'emplacement en minuscules-tirets : `hero.webp`, `plant.webp`, `fruit.webp`,
  `fruit-cut.webp`, `flower.webp`, `pot-scale.webp`, `seedling.webp`.
- `alt` : `fr` obligatoire, `en` facultatif — et **rien d'autre** (pas de `de`, `es`, `it` ici).
- `license` : une de `CC0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC-BY-2.0`, `CC-BY-2.5`, `CC-BY-3.0`, `CC-BY-SA-3.0`, `CC-BY-SA-2.0`, `CC-BY-SA-3.0-DE`,
  `public-domain`, `generated`. **Jamais NC, jamais ND, jamais « tous droits réservés ».**
- `author` : exactement le nom affiché par la source. La pastille CC l'affiche.
- `sourceUrl` : obligatoire sauf pour `generated`, qui porte un `prompt` à la place.
- `indicative: true` : réservé aux dessins de dernier recours sur les fiches variétés, selon la [charte graphique](../design/charte-graphique.md#2-images). Consigner les recherches et les limites dans le dossier de sources. Active le cartouche « Dessin indicatif · généré ».
- `width` / `height` : les dimensions du **WebP produit**, pas celles de l'original.

### 5.2 Où trouver une image, et la commande

**En pratique, seul Wikimedia Commons fonctionne.** La commande interroge l'API de Commons pour
vérifier licence et auteur : une URL d'Unsplash ou de Pexels échoue, même si sa licence est bonne.
Le `sources.md` de la variété liste souvent les fichiers Commons déjà repérés, avec leur licence.

```powershell
pnpm --filter web images          # télécharge ce qui manque
pnpm --filter web images --force  # retélécharge tout
```

Elle télécharge l'original, vérifie que la licence et l'auteur de Commons correspondent au
manifeste, réduit le côté le plus long à 1 200 px, convertit en WebP qualité 80 et écrit dans
`apps/web/public/images/varieties/<chemin du manifeste>`. **Tu ne déposes aucun fichier à la
main.**

Elle affiche les dimensions produites :

```
↓ https://commons.wikimedia.org/wiki/File:Bishop's_crown_fruit_on_plant.jpg — Rouibi Dhia Eddine Nadjm · CC-BY-SA-4.0
✓ bishops-crown/hero.webp 1096×1200 54 Ko
```

Tu dois écrire `width` et `height` **avant** de lancer la commande, donc tu ne peux pas les
connaître : mets `1200` et `1200`, lance la commande, **recopie les vraies dimensions** affichées,
relance `pnpm validate:content`. Un manifeste faux n'est qu'un avertissement, mais il fait sauter
la page au chargement : corrige-le.

### 5.3 Quand tu n'as aucune image

**C'est permis.** Une fiche se publie sans photo : le héros retombe sur un aplat de couleur, la
carte du catalogue sur une vignette vide. Tu laisses `images` absent, ou chaque emplacement à
`null`. Le validateur émet cinq avertissements « pas de photo « hero » — la fiche est publiable,
mais pauvre » : c'est normal, tu n'as rien à faire.

Une même photo peut occuper deux emplacements. La fiche ne l'affichera **qu'une fois** (le
validateur t'avertit). Autant n'en déclarer qu'un.

---

## 6. Les règles qui font échouer

### 6.1 Erreurs — `pnpm validate:content` sort en échec, rien n'est publiable

| Message (extrait) | Ce que tu fais |
| --- | --- |
| `pages/x.json : JSON mal formé — …` | Une virgule en trop, un guillemet manquant. Le message donne la position |
| `varieties/x.json : sources — Invalid input: expected array, received undefined` | Un champ obligatoire manque. Le début du message dit lequel |
| `varieties/x.json : le nom de fichier « x » diffère de l'id « y »` | Renomme le fichier, ou corrige `id` |
| `… — identifiant en kebab-case` | Minuscules, chiffres et tirets seulement : `bishops-crown`, jamais `Bishops_Crown` |
| `… — texte vide : un texte qui ne rend rien ne se publie pas` | Un `{ "fr": "" }` : remplis-le ou supprime le champ |
| `… — Unrecognized key(s) in object: "items"` | Une clé qui n'appartient pas à ce `kind` de bloc (un `callout` veut `text`, pas `items`) |
| `variété V : image hero X sans entrée de manifeste — ajoute { … } à packages/content/images.json` | Copie l'objet donné dans le message, remplis-le |
| `variété V : image X sans fichier — lance « pnpm --filter web images »` | Lance la commande |
| `images.json : entrée 3 (chemin) — license : Invalid option: expected one of "CC0"|…` | Licence hors liste : § 5.1 |
| `images.json : X sans auteur` | La pastille CC affiche l'auteur, elle ne peut pas être vide |
| `images.json : chemin X en double` | Une image, une entrée |
| `variété V : scores.taste : aucune ligne « V » dans refs/scores/taste.json — vérifie d'abord que l'id de la fiche est bien le cultivarId…` | **Ton `id` est faux**, neuf fois sur dix. Corrige-le. S'il est juste, retire le bloc de note |
| `variété V : scores.taste diffère de refs/scores/taste.json : caveat « … » ≠ « … » — recopie la ligne au caractère près` | Recopie-colle depuis le fichier de notes. Ne retape jamais à la main |
| `variété V : scores.taste : refs/scores/taste.json ne note pas V (« non noté ») — retire le bloc scores.taste` | Supprime le bloc |
| `variété V : scores.heat « 3 Fort » alors que 5000 SHU donne « 2 Piquant léger »` | Reprends la table du § 3.6 |
| `variété V : scores.heat grade A alors que chili.scovilleShu.basis vaut « vendor »` | Mets `"grade": "D"` |
| `variété V : scores.heat sans chili.scovilleShu` | La force est une tranche de SHU : ajoute les SHU, ou retire la note |
| `traits.lightNeed.basis — valeur estimée : « basis » est obligatoire…` (et la même pour `why`) | Tu as écrit `estimated: true` sans dire sur quoi tu t'appuies. Ajoute `basis` et `why` (§ 3.4), ou retire `estimated` |
| `why — scovilleShu estimé : « why » est obligatoire` | `basis: "estimated"` sur les SHU : dis sur quoi l'estimation s'appuie |
| `variété V : scores.taste est estimée mais son « why » ne dit pas d'où vient l'estimation` | Recopie le `why` du fichier de notes : il commence par « estimé d'après … » |
| `variété V : scores.X — libellé « … » hors de la liste fermée de l'axe (…)` | Le libellé doit être celui du fichier de notes, ornements `~` ou « (annoncé) » compris |
| `variété V : fournisseur X absent de refs/suppliers.json` | § 3.7, piège n° 1 |
| `variété V : market.tier « … » alors que les fournisseurs donnent « … »` | Recopie la valeur donnée |
| `variété V : highlights = 0 à 2 (3)` | Coupe |
| `variété V : strengths = 3 à 5 quand la section existe (2)` | Complète ou supprime la section |
| `variété V : related — tableau trop grand` | Garde au plus quatre comparaisons ; une seule est acceptée |
| `variété V : une fiche variety porte market` | Un des cinq blocs obligatoires manque : `plant`, `fruit`, `taste`, `traits`, `market` |
| `variété V : une fiche variety publiée cite au moins un fournisseur daté` | `market.suppliers` ne peut pas être vide |
| `variété V : fiche infoOnly avec des notes` (ou des conseils, ou des fournisseurs) | Une fiche `infoOnly` ne dit que ce qu'on sait : retire |
| `lignée F : 2 fiche(s) « parent » (il en faut exactement une)` | Une seule fiche `role: "parent"` par `lineage.family` |
| `parcours P : page X introuvable — attendu le nom d'un fichier de packages/content/pages/` | Écris la page d'abord, ou corrige l'id |
| `page P : publiée avec un corps vide` | Écris le corps, ou repasse `status` à `"planned"` |
| `page P : body.2 de type « doDont » ne rend rien` | Un bloc vide : remplis-le ou supprime-le |
| `page P : related X introuvable — attendu l'id d'une page de guide, d'une fiche de variété, d'un terme de glossaire, d'une chose (…) ou d'un organisme (…)` | Corrige l'id |
| `chose T : compareWith X introuvable — attendu le nom d'un fichier de packages/content/things/` | Corrige l'id, ou écris d'abord la chose citée (même règle pour `organisms`, vers `organisms/`) |
| `organisme O : lookalikes X introuvable — attendu le nom d'un fichier de packages/content/organisms/` | Corrige l'id, ou écris l'organisme cité (même règle pour `related` ; `products` vise `things/`) |
| `chose T : publiée sans source` (ou `organisme O`) | Ajoute une source lue à `sources`, ou repasse `status` à `"draft"` |
| `doctor entry, symptôme S : target X introuvable — attendu le nom d'un fichier de packages/content/paths/ ou de packages/content/pages/` | Corrige l'id, écris d'abord le parcours ou la page, ou retire `target` (« En préparation ») |
| `chapitre C, section S : « X » introuvable — attendu l'id d'une page …` | Corrige l'id, ou écris d'abord la page, le parcours, la chose ou l'organisme cité |
| `chapitre C, section S : « X » est à la fois page et chose …` | Un id désigne deux fiches : renomme l'une |
| `doctor entry, groupe G : image X absente du manifeste` | Ajoute l'entrée à `images.json` (§ 5), ou retire `image` |
| `chose T : image X absente du manifeste` (ou `sans licence`) | Ajoute l'entrée à `packages/content/images.json` (§ 5), licence comprise |
| `… : lien interne cassé « /fr/guide/page/xxx » dans closing` | § 4.5 |

### 6.2 Avertissements — ça passe, tu les lis quand même

| Message (extrait) | Ce que ça veut dire |
| --- | --- |
| `variété V : traits.lightNeed — valeur sans provenance : source-la … ou marque-la estimée` | La valeur s'affiche comme un fait sans que rien ne la soutienne. Trois issues (§ 3.4) : cite le champ dans les `supports` d'une source, marque-la estimée, ou retire-la |
| `page P : publiée mais dans aucun chapitre …` | Ajoute l'id de la page à une section de `packages/content/chapters/` |
| `variété V : pas de photo « hero » — la fiche est publiable, mais pauvre` | Normal quand tu n'as pas d'image (§ 5.3) |
| `variété V : emplacements hero, fruit — même fichier source (…)` | La fiche ne l'affichera qu'une fois |
| `images.json : X déclare 1200 × 1200 alors que le fichier fait 1096 × 1200` | Recopie les vraies dimensions (§ 5.2) |
| `variété V : scores.taste manque alors que refs/scores/taste.json le donne (3 « Bon »)` | Tu as oublié une note qui existe : ajoute-la |
| `variété V : scores.heat manque alors que 5000 SHU donne « 2 Piquant léger »` | Tu peux ajouter la note de force |
| `variété V : related X sans fiche` | La fiche citée n'existe pas encore : accepté, elle s'affiche grisée |
| `variété V : aucune source commerciale ouverte (aucun semencier comptable)` | **Ne publie pas la fiche telle quelle** |
| `variété V : selectedAt.breederId X absent de refs/breeders-geography.json` | Retire le `breederId` ou corrige-le |
| `… : « février » dans closing — le contenu ne nomme jamais un mois` | § 7 : dis l'étape ou la température |
| `… : title sans anglais — la page anglaise servira le français` | Normal tant que tu n'écris qu'en français |

---

## 7. Les règles d'écriture

1. **Jamais un nom de mois.** « En février » n'a pas le même sens à Lille et à Séville. Dis
   l'étape (« huit semaines avant la plantation »), la température (« quand le sol tient 15 °C ») ou
   la durée (« trois semaines après la levée »).
2. **Jamais « adapté à 30 cm », « adapté à l'Auvergne ».** Tu écris le trait universel (la hauteur,
   la tolérance à la taille) ; le moteur juge pour chaque lecteur.
3. **`fr` est obligatoire. `en` si tu peux.** Les autres langues (`de`, `es`, `it`) sont acceptées.
   Sans anglais, la page anglaise sert le français — c'est un avertissement, pas une faute.
4. **Estime si tu peux, marque toujours, n'invente jamais un fait.** Une valeur sourcée s'écrit
   nue et se cite dans `supports` ; une valeur que tu raisonnes s'écrit avec `estimated`, `basis`
   et `why` ; une valeur que tu ne sais ni lire ni raisonner ne s'écrit pas (§ 3.4). Une fourchette
   large est une réponse honnête, pas un aveu de faiblesse. Un chiffre de vendeur reste un chiffre
   de vendeur : `basis: "vendor"` (et, sur la force, grade `D`). Chaque URL citée a été ouverte et
   lue, et ce qu'on y prend est noté dans le `sources.md` du dossier.
5. **Textes courts.** PICTO + MOT-CLÉ + VALEUR. Un point fort tient en quatre mots
   (« Ailes sucrées, goût de pomme »). Une étape tient en une phrase.
6. **Jamais deux fois la même information.** Si le fruit fait 4 cm dans `fruit.sizeCm`, ne le
   réécris ni dans `highlights`, ni dans `strengths`, ni dans `closing`.
7. **Deux lecteurs à la fois** : un enfant dyslexique de 11 ans et un adulte expert. Phrases
   courtes, jamais infantilisantes, détail en `related` et dans les notes.
8. Identifiants, clés et énumérations ne se traduisent jamais.
9. **Un texte visible dit l'idée en français ; la citation reste dans « Sources ».** Décision du
   propriétaire du 2026-11-28 (audit de rendu : citations danoises, allemandes, anglaises recopiées
   dans les cartes et les fiches). Les champs lus par l'enfant — `subtitle`, `tagline`, `highlights`,
   `strengths`, `weaknesses`, `tips`, `identity.origin`, `identity.nameOrigin`, `identity.breeder`,
   `fruit.*.text`, `taste.*.text`, `plant.habit.text`, `lineage.differs`, `closing` — portent une
   phrase française courte, sans citation en langue étrangère et sans nom de vendeur en appui
   (« Mûrit bordeaux », pas « Bordeaux (Bjarne's : « modnes til en flot bordeaux farve ») »). La
   citation exacte et son auteur, si tu veux les garder, s'écrivent **en fin de texte, entre
   parenthèses, sous la forme `(Vendeur : « citation »)`** : le site les retire du texte affiché et
   les montre, mot pour mot, dans « Ce que disent les vendeurs », sous « Sources ». Une citation prise
   au milieu de la phrase (« Rendement « velice pěkný » au texte ») reste affichée : c'est une faute.
   Les champs `why` et `caveat` (les détails repliés) peuvent nommer le vendeur et le citer.
10. **`closing` : une phrase à la main, 12 mots au plus.** Décision du propriétaire du 2026-11-29.
   Une idée sur le piment (« Un piment de cuisine, parfumé, qui sèche bien. »), jamais sur les
   sources. Ce que tu veux dire des sources (« la page de Bjarne's est la seule qui décrit la
   plante ») va dans `sourcesNote`, affiché en tête de « Sources ». Rien à dire sur le piment : pas
   de `closing`.
11. **Une ligne visible courte ; le détail vendeur par vendeur dans `fieldDetails`.** Décision du
   propriétaire du 2026-11-29. Quand les sources se contredisent ou que le texte s'allonge, le champ
   visible donne la réponse d'abord, sans nom de vendeur, et signale le désaccord en deux ou trois mots
   (« Brésil ou Pérou — les sources divergent »). Le texte complet, avec les vendeurs et leurs
   citations, s'écrit dans `fieldDetails` (`{ "field": "identity.origin", "text": {…} }`), affiché dans
   « Détails » de la section. Longueurs : `subtitle`, `strengths`, `weaknesses`, `tips` 8 mots,
   `highlights` 12, les autres champs 14.

---

## 8. Ce que tu ne touches pas

- `packages/content/schemas/**` — les schémas.
- `packages/content/refs/**` — les référentiels **générés** (notes, semenciers, obtenteurs,
  climats). `pnpm build:refs` échoue si tu les modifies à la main.
- `packages/content/crops/**` — la définition de la culture (axes, paliers de force, règles).
- `tools/**`, `apps/web/**`, `packages/domain/**`, `packages/tokens/**` — le code et les tests.
- `docs/content/*.json` — produits par les scripts (`*-scores.json`, `*-evidence.json`,
  `seed-catalogues*.json`, `variety-ids.json`). Tu les **lis**, tu ne les corriges pas.
- Les fichiers que `git status --short` montrait déjà modifiés avant toi.

Si une porte te demande de modifier un de ces fichiers pour passer : **arrête-toi et signale-le.**
C'est un défaut du dépôt, pas une tâche de rédaction.
