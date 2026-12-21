# TODO — Travaux propres à ChatGPT Codex

Ce fichier est le point d'entrée des deux chantiers qui dépendent d'une capacité particulière de
Codex : **générer des images** et **lire Reddit** (Reddit bloque les robots d'Anthropic, pas ceux
d'OpenAI — vérifié par le propriétaire le 2026-09-19 ; reconfirmé le soir même avec le Chrome
installé piloté par CDP : « blocked by network security » sur www, connexion exigée sur old.reddit).

**Décision du propriétaire du 2026-10-02, reportée le 2026-10-03.** Les crédits Codex ne sont plus
rares et Codex peut aussi exécuter le **développement logiciel** prévu par [TODO.md](TODO.md), les
specs et les plans. Ce travail général n'est pas dupliqué ici. Le contenu éditorial, les données
validées et les schémas de contenu restent hors de ce périmètre jusqu'à décision explicite ; voir
[AGENTS.md](AGENTS.md) § 12.

Règles communes ([AGENTS.md](AGENTS.md)) : `git status` avant de commiter, `git add` explicite de ses
fichiers, jamais `git add -A` ; les décisions vont dans le document d'autorité concerné ; on ne
demande jamais au propriétaire de lire ou mesurer quelque chose à notre place.

---

## 1. Images à produire

Liste, format des entrées et pipeline : [TODO-IMAGES.md](TODO-IMAGES.md), la liste de travail.
Charte : [docs/design/charte-graphique.md](docs/design/charte-graphique.md), photoréaliste seulement depuis le 2026-11-05. Statut
`todo` → `done` dans ce fichier-là ; manifeste : `packages/content/images.json`.

**Lot des variétés courantes achevé le 2026-12-03.** Les 301 portraits qui manquaient après les
recherches de photos libres ont été livrés, dont 5 photos libres et 296 images photoréalistes
générées. La section « Variétés courantes sans image » de [TODO-IMAGES.md](TODO-IMAGES.md) donne
la liste à jour, régénérée par `node scripts/build-common-variety-prompts.mjs` après chaque livraison.

**Au 2026-11-06 : les 94 images du lot photoréaliste de [TODO-IMAGES.md](TODO-IMAGES.md) sont livrées.** Le pilote de six images
est complété par 31 images du guide et 57 portraits de variétés. Prompts, textes alternatifs et provenance sont enregistrés ;
les anciennes planches des 60 portraits sont remplacées et les 34 images du guide réactivées.

**État au 2026-10-02 (avant la nouvelle charte).** Les **62 entrées** de la liste sont terminées : 48 illustrations du parcours
« Commencer » et 14 images de variétés. Le manifeste contient 69 images au total. Il n'y a donc plus
d'image planifiée à produire ; les besoins apparaissant avec de nouvelles fiches seront ajoutés à
`TODO-IMAGES.md` avant génération.

Photos manquantes signalées par la campagne « réputation gustative » (2026-09-19, aucune image libre
sur Wikimedia Commons) : Jimmy Nardello (fruit sur pied), Aleppo et Urfa biber (fruit frais, pas les
flocons), Corno di Toro, Diavolicchio calabrese, Bahamian Goat, Cumari do Pará (jaune), Ají Limo,
Habanero Mellow, QuickFire, Pot-a-Peño. À ajouter à TODO-IMAGES.md au format prévu quand les fiches
seront rédigées.

### Pictogrammes des arômes (vocabulaire `aromaTag`, décision 2026-09-19)

**Terminé le 2026-10-02.** Vingt pictos pleins, un par tag, avec le mot d'enfant affiché à côté.
Chaque picto a un SVG monochrome et une variante colorée dans
`apps/web/src/assets/aromas/<tag>.svg` et `<tag>-color.svg`. Les variantes colorées remplacent
les emoji sur les cartes de variétés ; contrôle visuel effectué sur une page mobile à 28 px.
Le mot d'enfant est le libellé français, jamais le tag.

| Tag | Mot d'enfant | Picto (idée) |
| --- | --- | --- |
| `fruity` | fruité | une grappe / un fruit générique |
| `citrus` | citron | quartier de citron |
| `tropical` | mangue-ananas | tranche d'ananas |
| `floral` | fleur | fleur simple |
| `sweet` | sucré | morceau de sucre ou goutte de miel |
| `smoky` | fumé | volute de fumée |
| `earthy` | terre | motte de terre |
| `vegetal` | herbe fraîche / poivron | brin d'herbe |
| `herbal` | herbes (origan) | branche d'origan |
| `chocolate` | chocolat | carré de chocolat |
| `nutty` | noisette | noisette |
| `berry` | fruits rouges | baie |
| `apple` | pomme | pomme |
| `melon` | melon | tranche de melon |
| `cucumber` | concombre | rondelle de concombre |
| `raisin` | raisin sec | raisin sec |
| `tomato` | tomate | tomate |
| `cumin` | cumin | graine de cumin |
| `hay` | foin coupé | botte de foin |
| `cinnamon` | cannelle | bâton de cannelle |

---

## 2. Reddit : témoignages de goût pour l'axe `TASTE_REPUTATION`

### Pourquoi

La note de goût d'une fiche n'est plus écrite à la main : elle est **calculée** à partir de sources
lues, une observation par source, dans
[docs/content/taste-reputation-evidence.json](docs/content/taste-reputation-evidence.json) ; règles
et vocabulaire dans [docs/content/taste-reputation-notes.md](docs/content/taste-reputation-notes.md) ;
score dérivé par `node scripts/build-taste-scores.mjs`. Ce qui manque le plus : des **cultivateurs
identifiés qui décrivent ce qu'ils ont goûté** (signal **G**). Reddit (r/HotPeppers, r/spicy,
r/gardening, r/Chilli) en est plein ; Claude Code ne peut pas y aller.

### Ce que Codex fait

1. Pour chaque variété de la liste ci-dessous, chercher sur Reddit des fils où des gens **l'ont
   cultivée et goûtée** (pas « je viens d'acheter des graines », pas des questions). Requêtes utiles :
   `"<nom>" taste`, `"<nom>" flavor`, `"<nom>" review`, `best tasting pepper`, `most flavorful`,
   `overrated pepper`, `disappointing flavor`.
2. Pour chaque avis retenu, ajouter **une source** (le fil) dans `sources[]` et **une observation**
   (l'avis) dans `observations[]` du JSON, au format ci-dessous. Un fil peut porter plusieurs
   observations (un pseudo = une observation). **Les avis négatifs comptent autant que les positifs**
   : c'est ce qui tient la distribution — les chercher activement.
3. Compléter le `sources/guide/varietes/<slug>/sources.md` de la variété : une entrée par fil, dans
   la section `## Axe « réputation gustative »` (créer la section si elle manque ; ne jamais toucher
   les `readme.md`, ils sont générés).
4. Lancer `node scripts/build-taste-scores.mjs` : il valide (pas d'URL, pas de citation, source
   inconnue, vendeur marqué indépendant → refus ; l'imprécision n'est jamais refusée), régénère
   `docs/content/taste-scores.json` et le tableau de `taste-reputation-notes.md`. **S'il échoue sur
   une ancre** (« ancre X : attendu N, dérivé M »), ne pas modifier l'ancre : noter le cas dans le
   commit et laisser le propriétaire décider.
5. Commit : `git add` des fichiers touchés seulement ; message qui liste les variétés et le nombre
   d'observations ; `git push -u origin main`.

### Format d'une source (fil Reddit)

```json
{ "id": "reddit-hotpeppers-<mot-clé>-<année>", "url": "https://www.reddit.com/r/HotPeppers/comments/…",
  "type": "forum", "publisher": "Reddit r/HotPeppers", "rights": "inspiration seule", "sellsSeeds": false }
```

### Format d'une observation (un avis)

```json
{ "id": "obs-taste-<slug>-reddit-<pseudo>", "cultivarId": "<slug>", "sourceId": "reddit-hotpeppers-<…>",
  "signal": "G", "polarity": "+", "independent": true,
  "form": "fresh", "variant": "jaune",
  "descriptors": ["fruity", "citrus"],
  "quote": "citation exacte, ≤ 400 caractères, dans la langue d'origine",
  "freeDescriptors": ["buttery"],
  "limits": "ce qui relativise : forme cultivée, conditions, si le pseudo vend des graines (→ independent false, signal V)",
  "verified": true, "reviewedOn": "AAAA-MM-JJ" }
```

- `form` (si on le sait, sinon omettre) : ce que la personne a goûté — `fresh` (cru, mûr), `green` (cueilli vert),
  `dried` (séché, poudre, flocons), `cooked` (sauce, rôti, frit), `unspecified` si le post ne le dit
  pas. `variant` (facultatif) : la forme cultivée si elle est dite (« yellow », « chocolate », « the
  long pheno »).
- `polarity` : `+` le goût est un motif de culture · `0` description sans jugement · `−` « bland »,
  « just heat », « not worth the space », « grown for looks ».
- `descriptors` : uniquement les tags de la table § 3 de `taste-reputation-notes.md`
  (`fruity`, `citrus`, `tropical`, `floral`, `sweet`, `smoky`, `earthy`, `vegetal`, `herbal`,
  `chocolate`, `nutty`, `berry`, `apple`, `melon`, `cucumber`, `raisin`, `tomato`, `cumin`, `hay`,
  `cinnamon`). Un mot qui ne rentre dans aucune ligne → le mettre dans `freeDescriptors` (gardé,
  non compté). **Un avis vague (« so good », « great flavor ») entre quand même**, avec
  `descriptors: []` : il compte pour la présence, pas pour l'excellence.
- `cultivarId` = l'identifiant de [docs/content/variety-ids.json](docs/content/variety-ids.json) (= le slug
  du dossier `sources/guide/varietes/<slug>/`). Si la variété n'y est pas, créer le dossier avec un
  `sources.md` (pas de `readme.md`) puis `node scripts/check-variety-ids.mjs --sync`.
- Une observation par **pseudo** ; un pseudo qui vend des graines ou une sauce = `signal: "V"`,
  `independent: false`.
- Ne jamais compter un post qui rapporte l'avis de quelqu'un d'autre (« my friend says ») —
  le signaler dans `limits` ou l'ignorer.

### Liste de travail (état au 2026-12-21)

**Non notés ou vendeurs seuls** (grades E/D) : `aji-largo` · `canoncito-new-mexico` ·
`habanero-mellow`.

**Une seule source indépendante ou un seul éditeur positif** (grade C ; priorité aux fiches
commerciales peu documentées) : `7-pot-bubblegum` · `aji-ayuyo` ·
`aji-fantasy-stripey` · `aji-finlandia` · `aji-minas-gerais` ·
`aji-rico-f1` · `apache-f1` · `black-pearl` (ancre 2) ·
`cascabel` · `pasilla-bajio` (Chilaca) · `cumari-do-para` · `dedo-de-mocha` ·
`friggitello` ·
`jalapeno-pot-a-peno` · `malagueta` · `mulato` · `numex-twilight` (ancre 1) ·
`peperone-di-senise` · `prairie-fire` · `quickfire` · `rocoto-mini-red`.

Cette liste reprend les grades du fichier généré `docs/content/taste-scores.json`. Les fiches
déjà passées à B n'y figurent plus. Pour `black-pearl` et `numex-twilight`, conserver les ancres
validées et consigner les témoignages contradictoires sans forcer leur note.

**Fils généraux à dépouiller** (chaque avis va sur la variété qu'il concerne) : « best tasting
pepper you've grown », « most flavorful chinense / baccatum », « overrated peppers », « peppers
not worth growing again », « superhots that actually taste good ».

### Passe du 2026-10-07

Trepadeira Werner : deux cultivateurs Reddit indépendants ajoutés, l'un dans r/HotPeppers pour les fruits de son plant au goût singulier, l'autre dans r/Bonchi pour des fruits fermentés placés parmi ses favoris. Grade C → B, score 2 → 3 ; l'avis négatif de Hot-Pain reste visible. Les recherches croisées sur Friggitello, Cayennetta, Quickfire Thai, Pot-a-Peño, Aji Finlandia et Rocoto Mini Red n'ont pas fourni de dégustation Reddit attribuable avec certitude à un cultivar cultivé par l'auteur. Le fil « rocoto Aji Largo » reste exclu de l'Ají Largo *baccatum* du catalogue.

### Passe du 2026-12-21

Ají Rico reçoit un deuxième avis favorable de cultivateur. Les deux fils
viennent de r/HotPeppers. Le calcul conserve un seul éditeur, le grade C
et 3/5. Le croisement accidentel avec Buena Mulata reste séparé.
Ají Fantasy Stripey avait déjà l’avis de DaKoko. Les recherches sur Ají
Largo, Cañoncito et Habanero Mellow n’ont fourni aucun nouveau témoignage
attribuable. La sauce Mellow Habanero ne renseigne pas ce cultivar.
Ají White Fantasy est déjà au grade B.

### Passe du 2026-10-04

Cumari do Pará : un cultivateur de r/spicy préfère le goût de Capezzoli di Scimmia après avoir cultivé les deux, et ne reconduit que cette dernière. Cet avis comparatif défavorable est conservé avec l'avis favorable de r/HotPeppers ; le score dérivé passe de 3 à 2, grade C inchangé. Attention à `aji-largo` : le témoignage Reddit « rocoto aji Largo » désigne un rocoto, alors que la fiche `aji-largo` actuelle est le *C. baccatum* de l'INIA ; ne pas les fusionner.

Deux dégustations d'Aji White Fantasy dans r/Peppers sont maintenant consignées : fruit à pointe encore verte jugé peu goûteux par un cultivateur, et fruits de même maturité jugés moins sucrés par un autre. Les deux restent neutres car la maturité est incertaine. Le score calculé reste 2, grade C. Deux fils r/PepperLovers repérés par la recherche étaient bloqués à la lecture et n'ont pas été intégrés. Les autres résultats examinés (Friggitello, Peperone di Senise, Cascabel, Cayennetta, Chilaca et Dedo de Moça) ne réunissaient pas une identification sûre de la variété et une dégustation attribuable à son cultivateur.

Un témoignage de cultivateur ajouté pour Aji Omnicolor dans un fil Reddit sur les ajis : grade C → B, score 3 inchangé. L'avis reste vague sur la saveur propre à cette variété ; la comparaison avec le serrano n'est pas codée comme arôme. Les autres mentions examinées dans cette passe ne réunissaient pas à la fois une culture personnelle, une dégustation attribuable à la bonne variété et un auteur indépendant identifiable.

Un témoignage direct supplémentaire trouvé pour Gernika : semis, récolte et dégustation par le même auteur ; grade C → B, score 3 inchangé. Les mentions de Cumari do Pará déjà présentes et les identifications incertaines de Cascabel, Chilaca, Prairie Fire et Dedo de Moça n'ajoutent pas de preuve indépendante exploitable.

### Passe du 2026-10-02

Trois fils Reddit retenus et cinq observations ajoutées : Prairie Fire (premier avis positif,
grade E → C, score 3), NuMex Twilight (description neutre, score 1 inchangé), Cayenne (grade C → B,
score 3), Bulgarian Carrot (grade C → B, score 3) et Bishop's Crown (avis fruité supplémentaire,
score 2 inchangé). Sources consignées dans les `sources.md`, scores et références régénérés.

Black Pearl : le fil [My black pearls](https://www.reddit.com/r/HotPeppers/comments/1ml4vgd/) contient
un avis positif et un avis négatif de cultivateurs. Leur ajout ferait dériver le score de 2 à 1,
contre l'ancre confirmée par le propriétaire ; les avis sont consignés dans son `sources.md` mais
restent hors du JSON de preuves jusqu'à décision. Habanero Mellow, Quickfire et Pot-a-Peño : aucune
dégustation vérifiable trouvée dans cette passe.

Passe suivante du même jour : Urfa biber frais (grade C → B, score 3 → 4), Carolina Reaper (un avis
positif et un négatif, grade C → B, score 3 inchangé), Sugar Rush Stripey (grade C → B, score 3
inchangé). Quatre observations de plus, trois fils ouverts et lus. Le fil sur Peperone di Senise
parle de culture et de préparations prévues, sans dégustation achevée : aucune observation ajoutée.

Troisième passe : Biquinho Yellow, trois cultivateurs dans deux fils Reddit. Un avis fruité positif,
un avis négatif sur un lot jaune possiblement atypique et un descriptif floral neutre ; grade C → B,
score 3 inchangé. Le goût de savon rapporté par un tiers n'est pas compté. Les fiches Quickfire,
Pot-a-Peño et Malagueta n'ont pas livré de dégustation personnelle assez précise dans cette passe.

Quatrième passe : Hungarian Hot Wax, deux descriptions après culture dans un même fil Reddit.
Le goût devient sucré à maturité selon un auteur ; un autre le décrit sucré et savoureux.
L'identité des graines du premier reste incertaine. Grade C → B, score 3 inchangé ; fiche publiée
et références recalculées.

Cinquième passe : Aji Cristal, trois dégustateurs Reddit dans trois fils ouverts et lus. Fruits
décrits comme fruités, sucrés ou citronnés ; le stade jaune à demi mûr est préféré par un auteur.
Grade C → B, score 2 inchangé car l'avis négatif indépendant de Hot-Pain.de demeure. Les trois
fils Reddit comptent pour un seul éditeur dans le calcul ; références recalculées.

Sixième passe : Lesya, un cultivateur juge le goût exceptionnel pour un piment doux, sans arôme
nommé ; grade C → B, score 3 inchangé. Cherry Bomb, deux cultivateurs aux avis divergents
(première bouchée sucrée contre saveur médiocre et beaucoup de graines) ; grade C → B, score
3 → 2 selon la règle des avis négatifs. Trois fils Reddit ouverts et lus, sans extrapoler le
faible rendement du plant de Lesya à la variété entière.

Septième passe : Aji Jobito goûté cru par un cultivateur et Aji Rico F1 dégusté après une récolte
personnelle. Deux fils Reddit ouverts et lus ; les deux grades passent de C à B, notes 3 inchangées.
La description « charnue » de l'Aji Rico par le cultivateur diffère de « paroi fine » chez AAS ;
la divergence reste visible dans le `sources.md`.

Huitième passe : 7 Pot Yellow, note citronnée décrite par un cultivateur avec une réserve sur la
maturité ; Naga Morich, appréciation favorable d'un cultivateur sans arôme nommé. Deux fils Reddit
ouverts et lus ; les deux grades passent de C à B, notes 3 inchangées. La liste de travail ci-dessus
a été alignée sur les grades recalculés.

Neuvième passe : cinq fiches traitées ensemble, Dorset Naga, Trinidad Moruga Scorpion,
Santa Fe Grande, Madame Jeanette et Guajillo. Cinq fils Reddit ouverts et lus, six observations de
cultivateurs ajoutées. Les cinq grades passent de C à B ; Madame Jeanette et Moruga passent de
3 à 4, ainsi que Guajillo ; Dorset Naga et Santa Fe Grande restent à 3. Un témoignage de consommateur sur Malagueta est documenté
dans son `sources.md`, mais exclu du signal G faute de culture personnelle. Les avis sur des
« Trinidad Scorpion » sans mention Moruga et le vendeur de plants d'Aji Omnicolor sont aussi exclus.

Dixième passe : Starfish, Aji Dulce, Aji Delight, Criolla Sella, Aji Golden et Aji Norteño.
Six fils Reddit ouverts et lus, six observations de dégustation ajoutées. Les six grades
passent de C à B. Aji Dulce passe de 3 à 4 ; les cinq autres scores restent à 3, sauf
Aji Delight à 2, dont l’avis négatif antérieur demeure. Les réserves sur la préparation
(jerky, fruit sauté), la chair et les avis vagues sont conservées dans les preuves.

Onzième passe : Anaheim, Sweet Banana, Piri Piri et Aji White Fantasy. Six fils
Reddit ouverts et lus pour cinq observations supplémentaires. Anaheim, Sweet Banana et
Piri Piri passent de C à B, score 3 inchangé ; Anaheim garde un avis négatif contradictoire.
Aji White Fantasy reste C, score 2 : le nouvel avis favorable vient encore du même
éditeur Reddit que les avis précédents, et l’avis négatif demeure. La provenance des
Sweet Banana étiquetés jalapeño est signalée comme incertaine.

Douzième passe : Aji Fantasy Stripey et 7 Pot Bubblegum, deux dégustations après culture
dans deux fils Reddit ouverts et lus. La forme rayée d’Aji Fantasy passe de C à B, score 2
inchangé ; les avis sur les formes blanche et crème restent distingués. 7 Pot Bubblegum
reste C mais passe de 1 à 2 : un avis favorable sur des fruits cultivés contredit l’avis
négatif antérieur sur les « Bubblegumsorten ». Les autres recherches de cette passe
n’ont pas donné de témoignage de culture et dégustation suffisamment attribuable à une lignée.

Treizième passe : deux cultivateurs supplémentaires décrivent l’Apache (proche du goût d’un
piment thaï, ou sucré), sans certitude sur la mention F1 des graines. Un cultivateur de 7 Pot
Bubblegum le juge délicieux, malgré sa force. Trois fils Reddit ouverts et lus, trois
observations ajoutées ; Apache reste C 3 et 7 Pot Bubblegum C 2, car les avis positifs
proviennent toujours du seul éditeur Reddit. Les fils à identification incertaine et les
recommandations sans dégustation personnelle restent hors du calcul.

Quatorzième passe : un cultivateur de piparra d’Ibarra juge cette guindilla excellente en
pickles au vinaigre et précise la provenance de ses graines. Un fil Reddit ouvert et lu,
une observation ajoutée ; Guindilla de Ibarra passe de C à B, score 3 inchangé. Le
témoignage ne décrit pas le goût du fruit cru. Les autres recherches n’ont pas livré
de couple culture et dégustation assez sûr pour entrer au calcul.

Quinzième passe : un nouveau cultivateur de 7 Pot Bubblegum apprécie ses fruits rouges et
chocolat ainsi que leur arrière-goût. Le fil Reddit a été ouvert et lu ; une observation
ajoutée. Le score reste 2 C : le moteur regroupe les témoignages du même forum sous un
seul éditeur indépendant. Les recherches dans d’autres communautés n’ont pas produit de
dégustation attribuable avec certitude à cette lignée ; une identification contestée et
un hybride ont été écartés.

Seizième passe : deux fils Reddit ouverts et lus, deux observations ajoutées. Cayennetta F1
reçoit l'avis favorable d'un cultivateur et passe de C à B, score 3 inchangé. Prairie Fire
reçoit un avis comparatif défavorable après culture : son score passe de 3 à 2, grade C.
La double appellation « Prairie Fire / Christmas Light » limite la précision de ce dernier
témoignage. Les autres résultats parcourus ne reliaient pas assez sûrement culture,
dégustation et identité de la lignée.

### Ce qu'on ne fait pas

- Pas de note écrite à la main, nulle part : la note sort du script.
- Pas de citation de plus de 400 caractères, pas de reformulation présentée comme citation.
- Pas de « verified: true » sans avoir ouvert le fil.
- Pas de modification des `anchors`, des `rules`, du vocabulaire `aromaTag` ni du script sans
  décision datée du propriétaire.
