# Prompt de recherche — fiche variété, version 2 (modèle v4)

Remplace le [prompt v1](variety-research.md) (archivé, verbatim) depuis le 2026-09-20. Ce qui
change : l'agent ne **note plus** — les sept notes sont dérivées par des scripts à partir de
fichiers de preuves ([structure § 3.1](../variety-card-structure.md)). Le prompt produit donc
(1) une analyse sourcée, (2) des **observations** typées par axe, prêtes pour les fichiers de
preuves, (3) le JSON v4 des champs **saisis** (identité, plante, fruit, goût, traits, marché,
formes, alias, conseils, sources). Il ne produit jamais de score, de `why` ni de `caveat`.

Règles de méthode ([AGENTS.md](../../../AGENTS.md) § 3) : chaque URL est ouverte et lue avant
d'être citée ; un chiffre vendeur est un chiffre vendeur ; les contradictions sont gardées, jamais
moyennées ; on ne demande rien au propriétaire.

---

Effectue une recherche approfondie sur :

[VARIÉTÉ] — identifiant Capi : [slug] (référentiel `variety-ids.json` ; si le nom est un alias ou
une forme d'une lignée déjà fichée, dis-le et arrête-toi : pas de doublon).

Recoupe plusieurs sources fiables, par niveau : A études primaires · B instituts, universités,
cahiers des charges (AOP, DO), banques de gènes · C documentation spécialisée (Pepperfriends,
NMSU) · D obtenteur et semenciers-producteurs · E horticulture et communauté. Ne transforme jamais
une affirmation commerciale isolée en fait établi. Quand les sources divergent, garde chaque valeur
avec sa source ; ne retiens une fourchette que si elle est explicable.

Sépare clairement : documenté (avec source) · estimé (dis d'après quoi) · inconnu (dis-le).

## 1 — Analyse sourcée

**Identité** — espèce (et le doute s'il existe : Charapita *chinense* ou *frutescens*), origine et
point d'origine (lieu, coordonnées approximatives), obtenteur ou « type traditionnel », année,
histoire ou particularité notable, autres noms rencontrés (alias), lieu et environnement de
sélection si connus (`selectedAt`).

**Marché** — pour chaque semencier trouvé : rôle (obtenteur / producteur / revendeur), URL de la
fiche produit ouverte, pays, expédie vers l'UE / le Royaume-Uni, rang dans ses meilleures ventes
si visible, « plants seulement » le cas échéant. Stabilité **telle que les vendeurs l'annoncent** :
population fixée, hybride F1, sélection en cours (génération), instable, type traditionnel,
inconnue. Variété propre d'un semencier ? Formes vendues (couleurs, sélections) ; lignées
proches à comparer.

**Plante** — hauteur naturelle, largeur, port, pérennité, réponse à la taille.

**Fruit** — couleurs dans l'ordre de maturation, taille, forme, arômes (mots du vocabulaire
`aromaTag`), type de brûlure, usages.

**Traits universels** (jamais « adapté à ») — besoin de lumière (niveau, PPFD si publié),
tolérance aux nuits fraîches (température plancher), au gel, à la chaleur, saison courte, jours
jusqu'aux premières fleurs et aux premiers fruits mûrs (base semis ou plantation, vert ou mûr —
garde la base de chaque source), volume racinaire, pot minimum pour produire et pot recommandé
(dis si c'est publié ou estimé), tolérance à la sécheresse, au sol trempé, au sol pauvre, à l'eau
dure, maturation tardive en automne, résistances aux maladies publiées. Reproduction : autofertile,
allogamie possible, auto-incompatibilité.

**Scoville** — chaque chiffre avec sa base : mesuré (HPLC, publication — cite-la), annoncé par un
vendeur (lequel), estimé.

**Forces et faiblesses** (3 à 5 chacune), **conseils** (3 à 5) — en microphrases.

## 2 — Observations pour les fichiers de preuves

Pour chaque source lue qui dit quelque chose d'exploitable, une observation au format du fichier
de l'axe (une ligne par source, jamais de synthèse) :

| Axe | Fichier | Ce qu'on relève |
| --- | --- | --- |
| goût | `taste-reputation-evidence.json` | signal (O officiel · S sensoriel · P patrimonial · E éditorial · G cultivateur · V vendeur), polarité, citation courte, descripteurs `aromaTag`, forme goûtée (cru mûr, vert, séché, cuisiné), indépendance de la source |
| précocité | `earliness-evidence.json` | jours annoncés, base (semis / plantation, vert / mûr), source |
| petit pot | `small-container-evidence.json` | plus petit volume avec fruits mûrs observé, source |
| taillé court | `pruning-evidence.json` | hauteur tenue, levier (génétique / pot / taille), fruits sur la repousse, source |
| productivité | `productivity-evidence.json` | fruits par plant, contexte (plein champ, pot, serre), source |
| facilité | `ease-evidence.json` | témoignage indépendant favorable ou défavorable, prix (AGM, AAS), ce qui peut mal tourner |
| fenêtre sans LED, gel | `window-production-evidence.json`, `frost-tolerance-evidence.json` | seulement si la source décrit une observation directe |

Une observation cite sa source par identifiant (`sources[]` du § 3) ; jamais d'observation sans
URL ouverte. Les fiches brouillon ChatGPT (niveau D) ne donnent jamais d'observation.

## 3 — JSON v4, champs saisis seulement

Produis le JSON de `content/varieties/<id>.json` selon
[variety-card-structure.md § 4](../variety-card-structure.md) **sans** `scores` (dérivées), avec :
`id`, `crop`, `kind`, `name`, `subtitle`, `tagline`, `highlights` (1-2), `aliases`, `related`
(2-4 ids), `plant`, `fruit` (avec `color.sequence`), `taste` (`aromas.tags` ⊆ `aromaTag`),
`traits` (chaque trait avec `level` et/ou valeur), `strengths`, `weaknesses`, `tips`, `identity`
(+ `originPoint`, `selectedAt`), `lineage` si la fiche est un `variant`, `forms[]`, `closing`,
`market` (sans `tier`, calculé), `chili` (`species`, `scovilleShu` avec `basis` et `vendorRanges`,
`bellPepper`, `burn`, `reproduction`), `sources[]` (chaque source : titre, URL, ce qu'elle soutient
dans `supports`).

Champs que tu ne remplis pas : `scores` (recopiés par `node scripts/variety-draft.mjs <slug>`,
jamais rédigés), `evidence` (fichiers de preuves) ; `images` (TODO-IMAGES) ; `market.tier`
(calculé). **Les trois états** (révision du 2026-09-27 ; la liste `estimated[]` est retirée depuis
le 2026-09-23) : une valeur est **sourcée** (nue, citée par une source), **estimée** (sur la valeur
même : `estimated: true`, `basis` = `vendor` · `derived` · `lineage`, `why` en clair) ou **absente**.
Pas d'estimation tirée de la seule espèce sur un trait : le moteur a son tableau par espèce.

**Cas limites** (forme ou fiche séparée, base des jours à maturité, SHU contradictoires, espèce
contestée, alias, F1, fiche courte, `related`, `highlights`) : applique
[REDACTION.md § 3.10](../REDACTION.md) ; le détail et les exemples sont dans
[variety-factory-notes.md](../variety-factory-notes.md). Un cas absent de ces deux documents ne se
tranche pas seul : la valeur douteuse reste absente et le cas va dans le rapport.

## 4 — Ce que tu ne fais pas

Pas de note sur 5. Pas de « modes de culture » notés (le moteur juge par setup). Pas de
paragraphe dans les microphrases. Pas d'URL non ouverte. Pas d'image. Pas de demande au
propriétaire (« à vérifier à la main ») : ce que tu n'atteins pas est noté « inaccessible », avec
la raison.
