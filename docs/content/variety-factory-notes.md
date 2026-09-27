# L'usine à fiches — cas limites tranchés

Journal des cinq fiches pilotes (P2 de [TODO.md](../../TODO.md), 2026-09-27) : chaque cas rencontré,
la règle qui le tranche, l'exemple réel. Ces règles sont reprises dans la notice
[REDACTION.md](REDACTION.md) § 3.10 (ce qui fait foi pour le rédacteur) et dans le prompt
[variety-research-v2.md](prompts/variety-research-v2.md). Le plan de fabrication en série est
[2026-09-27-variety-factory.md](../superpowers/plans/2026-09-27-variety-factory.md).

Fiches pilotes : `aji-charapita`, `rocoto-turbo-pube`, `black-pearl`, `psychedelic-black-pearl`,
`rawit`, `barkers-hot` (la rare à un seul semencier). Les six passent `pnpm validate:content` sans
erreur : 27 valeurs sourcées, 38 estimées, 0 sans provenance.

Outil : `node scripts/variety-draft.mjs <slug>` sort la partie **mécanique** d'une fiche (six notes
recopiées au caractère près, fournisseurs dédoublonnés avec leur rôle et leur rang de ventes, SHU
par vendeur et note de force, formes et noms candidats, semenciers écartés). Tout le reste se lit
dans les sources.

---

## 1. Ce qui compte comme source

| Cas | Règle | Exemple |
| --- | --- | --- |
| Le `sources.md` renvoie à la feuille d'une page de guide (« fiches détaillées dans … ») | Les entrées de cette feuille marquées « Relue : oui » sont des sources de la fiche, avec leur URL telle quelle. « Relue : non » ne se cite pas | Black Pearl : USNA, Stommel 2005, Niu 2006, Gajanayake 2011, MOBOT, Central Texas viennent de `01-bases/les-piments-increvables-…/sources.md` ; La Boîte à Graines (« Relue : non ») n'est cité que comme fournisseur |
| Le paragraphe « Ce qu'on sait » ou l'intro d'un `sources.md` | C'est un résumé d'agent, pas une source. Chaque valeur qu'on en garde doit remonter à une entrée à URL du même fichier ; sinon elle ne s'écrit pas | Rawit : « le nom couvre plusieurs petits piments » n'a pas d'URL → pas écrit comme fait (la phrase de fin a été retirée) |
| Les fiches brouillon (images ChatGPT du `readme.md`) | Jamais une source, jamais une valeur, même pas une estimation | Charapita « 30 000-60 000 SHU », « goût 5/5 » : ignorés |
| La page produit d'un semencier listé dans `seed-catalogues-lineages.json` | Source D ouvrable : l'ouvrir (WebFetch) est permis **seulement** si une valeur **obligatoire** manque (hauteur, taille du fruit, couleur, forme, goût) ou si la fiche séparée repose sur un trait non sourcé. Ce qu'on en prend est marqué `basis: "vendor"` et la page entre dans `sources[]` | Psychedelic Black Pearl (panachure, obtenteur) et Rocoto Turbo Pube (hauteur) : Tummelsta ouvert le 2026-09-27 |
| Une page ouverte au moment de la fiche contredit le relevé automatique | La lecture de l'agent l'emporte sur `shuText` du relevé | Tummelsta Turbo Pube : le relevé donne « 85,000 », la page dit « 50,000-120,000, average 85,000 » → `[50000, 120000]` |
| Une URL ouverte par l'agent n'est pas encore dans le `sources.md` | L'ajouter au `sources.md` du dossier dans le même commit **si** `git status` montre ce fichier non modifié par une autre session ; sinon la noter dans le rapport de lot | Pilotes : `sources/` était tenu par une autre session → les deux lectures Tummelsta sont consignées ici (§ 9) |

## 2. Les trois états, appliqués

| Cas | Règle | Exemple |
| --- | --- | --- |
| Chiffre d'institution, d'étude, d'encyclopédie ou de cultivateur (A, B, C, E) | **Sourcé** : valeur nue + chemin dans `supports` | Black Pearl hauteur `[30, 90]` (USNA, Pan American, Stommel) ; Charapita taille `[0.6, 1.7]` (Iglesias, INIA) |
| Chiffre de vendeur repris tel quel | **Estimé**, `basis: "vendor"`, `why` qui cite le vendeur entre guillemets | Psychedelic Black Pearl `heightCm [40, 60]` « annoncé par Tummelsta » |
| Chiffre de vendeur élargi, ou deux chiffres combinés | **Estimé**, `basis: "derived"`, `why` qui dit ce qui a été élargi | Rawit `heightCm [80, 100]` depuis « ≈ 1 m » ; Turbo Pube `maturationDays [100, 230]` (vendeur 100-120, référence de lignée 230) |
| Valeur empruntée à une autre fiche de la même lignée ou du même type | **Estimé**, `basis: "lineage"`, `why` qui nomme la fiche ou le dossier | Turbo Pube `frostTolerance light` (dossier gel de la lignée rocoto) ; Psychedelic `coldTolerance low` (d'après Black Pearl) |
| Valeur qu'on ne tirerait **que** de l'espèce | **Ne pas l'écrire** sur un trait. Le moteur a son propre tableau d'estimation par espèce (`crops/chili.json`, `needEstimates`, spec du moteur § 3) : deux tableaux d'espèce, c'est deux vérités qui divergent. `basis: "species"` reste réservé à un raisonnement précis appuyé sur une source d'espèce citée (Gao 2022 sur *pubescens*…) | Charapita : ni `coldTolerance`, ni `lightNeed`, ni `perennial` ; Bishop's Crown et Carolina Reaper, écrites avant cette règle, en portent encore (question § 10) |
| Un trait à deux faces, sources contradictoires | Une seule valeur **estimée** `derived`, le `why` dit les deux faces | Black Pearl `heatTolerance medium` : feuillage tient la chaleur (USNA, MOBOT, C), nouaison la plus sensible de douze cultivars (Gajanayake 2011, A) |
| Deux vendeurs se contredisent sur un niveau, aucune source indépendante | Le trait reste **absent** ; la contradiction va en faiblesse ou en conseil | Rawit : « tolère coups de frais et de chaud » (Fatalii) contre « sensible aux à-coups » (Sow Diverse) → pas de `coldTolerance`, faiblesse « Sensible aux à-coups de température » |
| Un champ **obligatoire** (sans enveloppe d'estimation) sans aucune source | On écrit l'aveu dans le texte et des `tags` vides quand le schéma le permet ; sinon la valeur la moins engageante, signalée dans le rapport | Barker's Hot : `taste.aromas` = « Arômes non décrits par les sources », `tags: []` ; Rawit `habit` = « Port standard » (Peperhof) avec `tag: "bushy"` imposé par l'énumération (question § 10) |

## 3. Jours à maturité

| Cas | Règle | Exemple |
| --- | --- | --- |
| La source dit « après repiquage » | `from: "transplant"`, valeur nue si la source n'est pas un vendeur | Charapita `[60, 120]` (Ark of Taste : « 60-120 days after transplanting ») |
| La source dit « après semis » | `from: "sowing"` ; jamais de conversion à la main (le moteur retire l'âge du plant, spec § 3) | Bishop's Crown `[90, 100]` |
| Base non dite (« days to maturity ») | `from: "transplant"`, **estimé** `basis: "vendor"`, `why` : « base non dite ; les catalogues comptent d'ordinaire depuis le repiquage » — la même lecture que les fichiers de précocité | Rawit `[70, 80]` ; Psychedelic `[90, 120]` |
| « Fruits verts à N j, mûrs à M j » | On garde **le mûr** | Black Pearl : noirs à 60 j, rouges à 80 j → `[80, 100]` avec Pepper Geek (100 j) |
| Fourchette très large | On la garde entière, jamais une moyenne | Charapita `[60, 120]` ; Turbo Pube `[100, 230]` |
| La note de précocité (recopiée) ne tombe pas sur la même valeur que `maturationDays` | Normal : la note est une médiane de l'axe, le trait est ce que disent les sources de la fiche. On ne retouche ni l'un ni l'autre | Charapita : note « ≈ 90 j », trait `[60, 120]` |

## 4. Force et SHU

| Cas | Règle | Exemple |
| --- | --- | --- |
| Chiffres de vendeurs seuls, divergents | `range` = **union** des fourchettes, `basis: "vendor"`, chaque vendeur dans `vendorRanges` ; note de force sur la borne basse, `grade: "D"`, `caveat` « ils divergent » | Turbo Pube `[30000, 120000]` → 3 « Fort » |
| Des sources qui ne vendent pas la graine donnent un chiffre (non mesuré) | `range` = union des sources **non vendeuses** (et des vendeurs qui concordent) ; le vendeur isolé reste dans `vendorRanges` et le `caveat` le nomme | Black Pearl `[10000, 30000]` (Wikipédia, PepperScale, Pepper Geek, Tummelsta) ; ChiliLovers 50-80 k gardé dans `vendorRanges` |
| Une **mesure** publiée sur la variété (HPLC, étude) | `basis: "measured"`, `range` = la mesure ; les vendeurs restent dans `vendorRanges` ; grade A si plusieurs mesures concordent, **B si une seule accession** ; le `caveat` cite l'écart avec les vendeurs | Charapita `[5100, 22700]` (INIA 2016, frais et sec) → 2 « Piquant léger », grade B, vendeurs 30-100 k dans la réserve |
| « jusqu'à N SHU » sans borne basse | Pas dans `vendorRanges` (une fourchette inventée serait un fait) ; cité dans le `caveat` | Rawit : « Sow Diverse annonce jusqu'à 400 000 » |
| Chiffre d'une **forme** (couleur, taille) | Pas dans la fiche, sauf si la « forme » est en fait le même piment (§ 6) | Charapita Peach Long 70-100 k : non repris |

## 5. Espèce

| Cas | Règle | Exemple |
| --- | --- | --- |
| Les vendeurs disent une espèce, une étude ou une institution en dit une autre | `chili.species` = la source de plus haut grade (A > B > … > D), quel que soit le nombre de vendeurs ; la source porte `supports: ["chili.species"]` | Charapita : 24 fiches vendeur *chinense*, mais Iglesias 2020 (reclassement de M. Nee, Field Museum) et INIA 2016 → `frutescens` |
| Les fichiers de notes ont été calculés avec l'autre espèce | On recopie les notes quand même (elles ne se rédigent pas) et on signale l'écart au propriétaire | Charapita : `pruning` et `smallContainer` disent « chinense » (question § 10) |
| Toutes les sources ne sont que des vendeurs, et ils concordent | L'espèce des vendeurs | Rawit, Barker's Hot : `annuum` |

## 6. Formes, fiches séparées, lignée, famille

**Règle générale (application de la structure § 0.3 et de la décision du chantier 1).** Une forme
qui ne change que la **couleur du fruit**, sa **taille** ou le **nom commercial** va dans `forms[]`.
Une **fiche séparée** quand la différence change **la plante, sa culture ou son usage** (feuillage,
port, précocité, espèce, goût propre documenté) **et** que la différence est **sourcée**. Deux fiches
séparées d'une même lignée se relient par `lineage` (une `parent`, les autres `variant` avec
`differs`). Une **famille de type** (Rocoto, Habanero, 7 Pot) n'est **pas** une lignée : elle attend
le chantier 6 ; on ne l'écrit pas dans `lineage`.

| Cas | Règle | Exemple |
| --- | --- | --- |
| Forme panachée, trait sourcé | Fiche séparée, `lineage: { family: <slug du parent>, role: "variant", differs }` ; le parent porte `role: "parent"` | Psychedelic Black Pearl (Tummelsta : « variegated mutation of the classic Black Pearl ») ; Black Pearl `parent` |
| La variante n'a pas encore sa fiche parente | **Ne pas écrire `lineage`** : le validateur exige exactement un `parent` par famille. Fabriquer le parent d'abord (le plan ordonne les lots en conséquence) | — |
| Couleurs d'une même lignée | `forms[]`, un nom par couleur, `suppliers` = les semenciers du référentiel qui la vendent | Charapita Red, Peach |
| « Forme » dont la couleur est celle du fruit mûr de base | Ce n'est pas une forme : c'est un **alias** | « Rawit Red » (le Rawit est rouge mûr) ; « Aji Charapita Yellow » |
| Forme de taille ou de provenance sans couleur | `forms[]` sans `color` | Charapita XL, Charapita Iquitos |
| Deux formes presque homonymes (« Rouge » et « Red ») | Fusionnées sous le nom anglais du relevé, semenciers réunis | Charapita Red ← Rouge (CoqHot) |
| Nom douteux regroupé par le relevé | Écarté (ni forme ni alias) et signalé ; le relevé dit lui-même « relire avant usage » | « Charapon Amarillo » (Red Dragon, Gorol) : écarté |
| Membre d'une famille de type dont les notes sont héritées | Pas de `lineage` ; `related` nomme les fiches dont les notes sont héritées | Turbo Pube → `related: ["rocoto-canario", "rocoto-manzano"]` |
| Preuve (gel, fenêtre) portée par la fiche de référence de la lignée | `evidence.*` **seulement** sur la fiche dont le `cultivarId` porte l'entrée dans le fichier de preuves ; les autres membres ont le trait **estimé** `lineage` | Gel des rocotos : `evidence.frostSurvival` sur `rocoto-canario` seulement ; Turbo Pube `frostTolerance light` estimé |
| Observation de taille compacte obtenue **par le pot** (`heightLever: "pot"`) | Pas de bloc `evidence.compactPruning` (l'écran afficherait « taillé court »), la hauteur en pot va dans `plant.heightCm.note` | Charapita : « ≈ 50 cm en seau de 5 L » |

## 7. Marché

| Cas | Règle | Exemple |
| --- | --- | --- |
| F1 | Fiche complète, `stability: "f1"` ; la carte affiche « F1 ». Aucun pilote n'était F1 : règle de la structure § 4.6, rappelée | — |
| Semencier du relevé absent de `refs/suppliers.json` | Écarté, signalé (REDACTION § 3.7) ; `scripts/variety-draft.mjs` le liste | `diavolo` sur Charapita, Rawit, Black Pearl |
| Un semencier vend plusieurs URL (base + formes) | Une entrée, l'URL de la forme de base | Charapita CoqHot : `/aji-charapita/` |
| Rang de meilleures ventes | `bestsellerRank` = position (1 = premier) du nom de la lignée dans la liste triée du semencier (`seed-bestsellers.json`), producteurs seulement ; le rang d'une forme ne compte pas | Charapita : Fatalii 1, Chilibaron 2, Red Dragon 8, Peperhof 16 |
| `stability` | Seulement ce qu'une source dit : `stable` (« true-breeding », « F8 »), `landrace` (population, « heirloom » local, écotype variable), `selection` + `generation`, sinon `unknown`. Le `stabilityHint` du relevé n'est qu'un indice | Black Pearl `stable` (Stommel : F8) ; Charapita `landrace` (Iglesias : écotype variable) ; Turbo Pube `unknown` (rien sur la page) |
| `proprietary` | `true` seulement si une source nomme l'obtenteur-semencier ; alors `market.breeder.name` (et `supplierId` s'il est au référentiel) | Psychedelic : Semi Strani (Italie) — **pas Tummelsta**, contrairement à l'exemple de `variety-data-design.md` § 6.3 |
| Obtenteur public (université, USDA) | `proprietary: false`, obtenteur dans `identity.breeder` et `breederYear` | Black Pearl : Stommel et Griesbach, 2005 |
| `selectedAt` | Recopié de `refs/variety-selected-at.json` quand `confidence` vaut `breeder` ou `terroir` ; `environment` seulement s'il est sourcé ; `unknown` → pas de bloc | Black Pearl (`usda-ars-beltsville`, champ) ; Charapita (Iquitos, zone 11) |
| `market.tier` | Écrire `"specialty"`, lancer le validateur, recopier sa valeur. `variety-draft.mjs` met `specialty` | Les six pilotes : le validateur a confirmé du premier coup après calcul |

## 8. Textes

| Cas | Règle | Exemple |
| --- | --- | --- |
| Nom | Le nom du commerce avec sa graphie juste (apostrophe, accents) ; jamais le titre de dossier de `variety-ids.json` (« Black Pearl (*Capsicum annuum*, USDA-ARS …) ») ; `name.en` = le même nom propre | « Barker's Hot » (id `barkers-hot`) |
| Alias | Les noms sous lesquels un semencier vend **cette** lignée, et le nom de la variété dans sa langue ; pas les noms génériques d'un autre pays ni un nom qui a son propre dossier | Rawit : « Cabe rawit », « Rawit Red », « Rawit bird eye » ; **pas** « cili padi » ni « siling labuyo » (qui a sa fiche) |
| Préfixe commercial trompeur | Gardé en alias (la recherche doit le trouver), expliqué dans `identity.nameOrigin` | « NuMex Barker's Hot » : absent de la liste NMSU (Circular 706) |
| Champ localisé | `fr` obligatoire ; `en` pour `name` seulement (nom propre recopié) ; les autres textes en français seul, l'avertissement de couverture est accepté | Les six pilotes |
| `highlights` quand rien ne distingue la variété | Le fait le plus distinctif **sourcé** (prix, patrimoine, usage emblématique), sans `value` si rien ne se chiffre ; jamais la note ni la taille (déjà affichées) | Rawit « Le piment du sambal » ; Barker's Hot « Le plus fort des piments type Anaheim » |
| `related` | 2 à 4 fiches que les sources comparent ou relient (pedigree, lignée, notes héritées) ; une seule comparaison sourcée → aucune (le schéma refuse 1) ; un id sans fiche est accepté (avertissement) | Barker's Hot → Anaheim, NuMex Big Jim ; Rawit → aucune (seul Siling Labuyo est relié) |
| `strengths`, `weaknesses`, `tips` | 3 à 5, chacun traçable à une source de la fiche (cité par `supports`) ; jamais un mois ; « Aucune source indépendante » est une faiblesse honnête | Barker's Hot, Psychedelic |
| Fiche courte (rare, un semencier, peu de sources) | `closing` dit **pourquoi** elle est courte (nombre de semenciers, absence de source indépendante) et invite à écrire | Barker's Hot : « Fiche courte : un seul semencier, aucune source indépendante sur sa culture. Tu le cultives ? Dis-nous ce que tu as vu. » |
| `plant.decorative` | 5 = prix d'ornement (AAS, AGM, Plant of Merit) ; 4 = trait ornemental précis décrit par une source ; sinon absent | Black Pearl 5 (AAS 2006, Plant of Merit) ; Psychedelic 4 |
| Images | Aucune n'est obligatoire ; les pilotes n'en ont pas (cinq avertissements par fiche, normaux). Une image s'ajoute par la procédure REDACTION § 5, hors usine | — |

## 9. Lectures faites pour les pilotes, hors `sources.md`

`sources/` était en cours d'édition par une autre session : ces deux lectures ne sont pas encore
reportées dans les `sources.md` des dossiers. À y ajouter à la prochaine session qui tient `sources/`.

- `psychedelic-black-pearl` — [Tummelsta](https://tummelstachili.com/capsicum-annuum/psychedelic-black-pearl/),
  lu le 2026-09-27 · droits : inspiration seule · ce qu'on y prend : « developed by Semi Strani (Weird
  Seeds), an Italian breeder » ; « a variegated mutation of the classic Black Pearl – a spontaneous
  genetic deviation » ; feuilles « completely white to green-white and deep purple » ; 40-60 cm,
  compact ; fruits 1-2 cm, violet-noir → orange → rouge ; 90-120 j ; 30 000-50 000 SHU ; notes
  d'agrume ; facile ; les parties blanches brûlent au soleil de midi ; germination 27-30 °C, semis 8-10
  semaines avant la plantation.
- `rocoto-turbo-pube` — [Tummelsta](https://tummelstachili.com/capsicum-pubescens/rocoto-turbo-pube/),
  lu le 2026-09-27 · droits : inspiration seule · ce qu'on y prend : Équateur et Pérou ; 80-100 cm ;
  fruits gros, ronds à cordiformes, chair de 5-7 mm, vert foncé → orange ; 100-120 j ; 50 000-120 000
  SHU (moyenne 85 000) ; fruité, pomme et poire, brûlure qui monte en 30-60 s ; graines noires ;
  nouaison jusqu'à 10 °C la nuit ; germination lente 14-21 j ; vivace, hivernable.

## 10. Questions pour le propriétaire

1. **Espèce contestée** : Charapita est écrit `frutescens` (études péruviennes) alors que les notes
   recopiées (`pruning`, `smallContainer`) ont été calculées avec `chinense` (`pruning-evidence.json`).
   Faut-il corriger l'espèce dans les fichiers d'axes, et prévoir un champ « espèce contestée »
   (`chili.speciesNote`) pour afficher le désaccord vendeurs / études ?
2. **Estimations d'espèce sur les traits** : la règle du § 2 les retire des fiches (le tableau
   `needEstimates` du moteur les porte). Bishop's Crown et Carolina Reaper en portent encore
   (`lightNeed`, `coldTolerance`, `perennial` « estimé d'après l'espèce ») : les retirer, ou garder
   les deux ?
3. **Champs obligatoires sans état « inconnu »** : `plant.habit.tag`, `fruit.color`, `fruit.shape`,
   `taste.*` et `plant.heightCm` sont exigés sur toute fiche `variety` ; pour une variété que seul un
   vendeur muet décrit, il faut écrire une valeur imposée (Rawit « bushy »). Rendre ces champs
   facultatifs, ou accepter un `tag` « unknown » ?
4. **`proprietary: false` s'affiche « Non »** alors qu'il veut souvent dire « non documenté »
   (Rawit, Turbo Pube). Passer ce champ en trois états (`true` / `false` / absent) ?
5. **« Pourquoi cette fiche est courte »** : la structure § 4.1 veut que la section Sources le dise
   d'elle-même (niveau, nombre de sources) ; la page ne le calcule pas encore. En attendant, les
   fiches pauvres le disent dans `closing`. Faut-il le calculer à l'écran ?
6. **`diavolo` / `diavolopiccante`** : la clé du relevé ne correspond pas au référentiel, et le
   semencier est écarté de toutes les fiches (Charapita, Rawit, Black Pearl…). Corriger la clé dans
   `seed-catalogues-lineages.json` (script du chantier 2) ?
7. **`related` à un seul élément** : une seule comparaison sourcée (Rawit ↔ Siling Labuyo) ne peut
   pas s'écrire (0 ou 2 à 4). Accepter 1 ?
8. **Exemple de `variety-data-design.md` § 6.3** : Psychedelic Black Pearl y est « sélection
   Tummelsta » ; la page Tummelsta dit Semi Strani (Italie). À corriger dans le document (c'est un
   exemple validé, on ne le réécrit pas sans vous).
