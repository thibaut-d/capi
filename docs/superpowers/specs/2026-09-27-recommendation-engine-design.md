# Moteur de recommandation (« quoi, où, quand ») : design

Date : 2026-09-27. Statut : **design validé en conversation par le propriétaire, section par section, le
2026-09-27** ; spec écrite en attente de relecture. Feature 6 de la [spec socle](2026-09-16-capi-foundation-design.md)
(§ 11, contrat étendu ici). Clôt aussi les deux specs de setups du 2026-09-17 pour ce que le moteur
en consomme (§ 9). Sources : [vision](../../product/vision.md) § 12-15,
[variety-data-design.md](../../content/variety-data-design.md) § 4.2,
[short-season-notes.md](../../content/short-season-notes.md),
[small-container-notes.md](../../content/small-container-notes.md),
[window-production-notes.md](../../content/window-production-notes.md).

## 1. Ce que le moteur répond, et à qui

Deux portes en v1 (décision du propriétaire, 2026-09-27) :

- **Porte A — « Est-ce que ça pousse chez moi ? »** depuis une fiche variété : un verdict pour
  **dehors chez moi** (ville + moyens) et pour **chacun de mes setups**, intérieurs compris.
- **Porte B — « Quoi planter chez moi, et quand ? »** depuis la seule localisation : une liste
  classée selon le profil, avec l'effort et le calendrier de chaque variété.

La porte C (« quoi planter dans cet emplacement ? ») vient avec les emplacements (feature 5, P4)
et réutilise les mêmes fonctions.

Règles héritées, inchangées : **l'adaptation d'abord** — un bon goût ne compense jamais une
incompatibilité ; **un verdict expliqué, jamais un score seul** ; **survivre n'est pas produire** —
on juge la capacité à nouer et mûrir ; **deux stratégies de saison** — une variété lente qui tient
le frais est une vraie réponse à une saison courte.

Critère de réussite : l'enfant lit son verdict et ce qu'il doit faire en trois secondes (« ✅ sème en
mars, sors-la en mai ») ; l'expert ouvre le mode expert et voit chaque valeur comparée, sourcée ou
estimée avec sa raison.

## 2. Architecture : besoins au build, jugement sur l'appareil

Choix du 2026-09-27 (écartés : tout calculer sur l'appareil — estimations opaques et refaites à
chaque appel ; tout précalculer — ~170 000 cases, pas de dates par ville, impossible pour les
setups libres).

```
fiche JSON (traits estimables) ─┐
crops/chili.json (estimations,  ├─► tools/refs : build des besoins ─► needs dans l'index léger
  seuils, sources)              ┘                                     et dans la fiche (mode expert)

refs/climate/*.json (normales) ─┐
profil (ville, force, goût,     ├─► packages/domain/src/recommend : jugement, verdict,
  décoratif, moyens) ─ Dexie    │     calendrier, classement — hors ligne
setups ─ Dexie                  ┘
```

- **Au build de l'index léger** (`/varieties.index.json`) : un bloc `needs` par variété publiée, par
  la fonction pure `deriveNeeds` (`packages/domain/src/recommend/needs.ts`) ; le climat des villes
  par `tools/refs` (`refs/climate/engine.json`, 669 villes, sortie vérifiée par `--check` comme les
  autres références ; gel mesuré, estimé depuis les Tn — seuil calé le 2026-09-28 sur 438 villes —
  ou absent). *(Aligné sur le code le 2026-09-28.)*
- **Sur l'appareil** (`packages/domain/src/recommend`, fonctions pures, aucune dépendance au DOM ni
  à Dexie) : le jugement contre la ville, les moyens et les setups.
- Le moteur ne connaît pas le piment : tout ce qui est propre à la culture (seuils, estimations,
  échelles) est dans `crops/chili.json` et lui est passé en argument.

## 3. Les besoins d'une variété (`needs`, calculés au build)

Chaque besoin a la forme `{ value, basis: 'sourced' | 'estimated', reason, sources? }` — la même
règle d'honnêteté que les fiches : **sourcé, estimé avec sa raison, ou absent**. Un besoin absent
rend le critère `unknown` (§ 5), jamais une valeur devinée.

| Besoin | Tiré des traits de la fiche v4 | Estimé à défaut, depuis |
| --- | --- | --- |
| `season` — jours de repiquage dehors au premier fruit mûr (fourchette) | `traits.maturationDays` (ramené au repiquage si `from: sowing`, en retirant l'âge standard du plant, § 4.4) | espèce × classe de taille du fruit |
| `heat` — exigence en chaleur : `high` / `medium` / `low` | `traits.coldTolerance` (inversé) | espèce (*chinense* `high`, *pubescens* `low`) |
| `lateSeason` — continue de mûrir au frais | `traits.lateSeason` | espèce (*pubescens* oui) |
| `overwinter` — se garde d'une année à l'autre | `traits.perennial`, `traits.frostTolerance` | espèce (*pubescens*, *baccatum*, *frutescens* oui ; gros poivrons *annuum* non) |
| `height` — naturelle, et tenue par la taille | `plant.heightCm`, `traits.pruningTolerance` | espèce × port |
| `pot` — volume minimal pour produire | `traits.potMinL`, sinon la note « petit pot » (≤ 2 / 5 / 10 / 20 L) | espèce × hauteur |
| `light` — niveau minimal pour fructifier | `traits.lightNeed` | espèce |

**Le tableau d'estimation** vit dans `crops/chili.json` (`needEstimates`) : une ligne par espèce et,
quand c'est utile, par classe de fruit ou de port, avec sa `reason` et ses `sources`. Aucun chiffre
en dur dans le code. Un test d'ancrage fige quelques lignes (comme les ancres des notes) : une
modification doit être délibérée. Espèce inconnue et trait absent ⇒ besoin absent.

**Hors v1** : substrat et sol (`waterloggingTolerance` n'est renseigné nulle part ; la règle
d'engorgement de short-season-notes § 2 servira au guide et au Plant doctor), maladies, vent.

## 4. Le profil

### 4.1 Contenu

Un seul profil par appareil, dans Dexie (table `profile`, une ligne), inclus dans la sauvegarde
(feature 9), jamais envoyé. Rempli **au moment où il sert**, jamais à l'ouverture.

1. **Où** — la localisation de [variety-data-design § 4.2](../../content/variety-data-design.md)
   (auto, ville proche, code postal ; altitude demandée seulement en relief). Le moteur utilise la
   **ville de référence** la plus proche (`refs/climate/cities.json` et normales nationales ou
   GHCN) et **la nomme** (« d'après Lyon »).
2. **Axes de préférence**, indépendants, chacun **« peu importe » par défaut** ou une **plage** :

| Axe | Crans | Correspondance |
| --- | --- | --- |
| 🌶 Force | Doux · Moyen · Fort · Superhot, avec l'usage écrit sous chaque cran : « à croquer, en salade » · « en cuisine » · « relevé, séché, en sauce » · « sauces, défis » | paliers `heatScale` 1-1,5 (< 2 500 SHU) · 2-2,5 (2 500-30 000) · 3-4 (30 000-350 000) · 4,5-5 (≥ 350 000) |
| ❤️ Goût | 1 Pour le piquant · 2 Correct · 3 Bon · 4 Très bon · 5 Exceptionnel | `scores.taste` (libellés du chantier 3) |
| 🌸 Décoratif | peu importe / je cherche des piments décoratifs | `plant.decorative.score` ≥ 4 |

3. **Mes moyens** — trois cases, décochées par défaut ; le semis à la maison au printemps (rebord
   de fenêtre) est supposé acquis :
   - `earlyStart` — ☐ je peux semer tôt sous lampe ;
   - `shelter` — ☐ j'ai une serre, un tunnel ou un abri ;
   - `overwinter` — ☐ j'ai de la place pour rentrer un ou deux pots l'hiver. **Jamais supposé** :
     tout le monde n'a pas la place ni l'envie d'avoir des pots au salon.

Exemples du propriétaire, tous exprimables : doux → moyen + goût 4-5 ; superhot + goût 3-4 ;
moyen → fort + goût 4-5 ; décoratif + goût peu importe + moyen → fort.

Goût : **jamais réglé** (`taste` absent) et **« peu importe » choisi** (`taste: null`) se
distinguent — le premier classe par goût puis productivité, le second par productivité d'abord
(§ 6.3). À l'écran, un cran de goût choisi vaut « à partir de » : « Très bon » = 4-5.
*(Aligné sur le code le 2026-09-28.)*

### 4.2 Sans profil

Le moteur fonctionne : toutes les forces, tout goût, aucun moyen. En tête de la liste B, une ligne
« Dis-nous ce que tu aimes ›». Sans localisation, la porte B demande la ville (seule donnée
obligatoire) ; la porte A n'affiche que les setups intérieurs.

## 5. Le jugement

### 5.1 Contrat (extension de la spec socle § 11)

```ts
type CheckStatus = 'ok' | 'warn' | 'no' | 'unknown';          // 'unknown' ajouté le 2026-09-27
type Check = {
  criterion: 'season' | 'heat' | 'height' | 'rootVolume' | 'light';
  status: CheckStatus;
  reason: string;                    // clé i18n, microphrase
  basis?: 'sourced' | 'estimated';   // du besoin utilisé ; « ~ » affiché si estimated
  strong?: boolean;                  // `ok` avec une marge confortable
  expert?: Record<string, number | string>;  // valeurs comparées
};
type Verdict = 'great' | 'good' | 'limited' | 'no' | 'unknown';   // ✅✅ · ✅ · ⚠️ · ❌ · ❔
```

- `great` (✅✅) exige **tous** les critères `ok` et `strong` : un critère `unknown` ne plafonne pas
  à ⚠️, mais il empêche d'affirmer la marge (✅ au mieux). *(Aligné sur le code le 2026-09-28.)*

- Une fonction pure par critère. Chacune a au moins un test qui la fait refuser et un test
  `unknown`.
- **Composition** : le pire statut connu plafonne le verdict (`no` ⇒ `no` ; `warn` ⇒ au mieux
  `limited`). `unknown` **ne plafonne pas** mais s'affiche (« ❔ saison : on ne sait pas ») ; si tous
  les critères sont `unknown`, le verdict est « on ne sait pas », pas un ✅. Un verdict qui repose
  sur au moins un besoin estimé porte le **~**.
- `checkHeight` existant : son cas « hauteur inconnue » passe de `warn` à `unknown`.

### 5.2 Dehors : ville + moyens

**Saison disponible** (depuis les normales de la ville de référence) :
- **repiquage sûr** = le plus tardif de : dernière gelée de printemps + marge, et la date où la
  moyenne des minimales (Tn) interpolée passe durablement **10 °C** — sous 10 °C, le pollen des
  boutons se forme mal (Mercado 1997, Pressman 1998 ; [short-season-notes](../../content/short-season-notes.md) § 1) ;
- **fin** = première gelée d'automne ;
- **chaleur disponible** = somme des degrés-jours base 10 °C entre les deux, calculée depuis les
  moyennes mensuelles (les villes GHCN synoptiques et quotidiennes suivent la même règle).

**`checkSeason`** compare la chaleur disponible à la chaleur nécessaire : `season` (jours) ×
degrés-jours par jour de référence. **Ancre sourcée** : un poivron standard mûrit après **930-1 110
°C·jour** base 11 °C après plantation (OSU EM 9305, converti des °F-jours) ; les jours des
catalogues sont mesurés en été chaud, d'où le passage jours → degrés-jours, estimé et calé sur
cette ancre. Une case été E3 donne du vert, E2 mûrit (climate-zones § 7) : le calcul doit
retrouver ces deux constats sur les villes de référence (test).
Statuts : `ok` si la chaleur disponible couvre le haut de la fourchette avec marge ; `warn` si elle
couvre le bas seulement (« récolte courte, fin de saison ») ; `no` en dessous. **Marges dans
`crops/chili.json`**, estimées avec leur raison.

**Les moyens modifient le calcul**, chacun avec sa valeur dans `crops/chili.json` :
- `earlyStart` : un plant plus âgé au repiquage — la chaleur nécessaire après repiquage diminue
  [estimé ; à sourcer à l'exécution, raison affichée] ;
- `shelter` : la saison s'allonge à chaque bout (serre froide : environ trois semaines de chaque
  côté, spec saisie et dérivation § 3.5 [estimé]) et les nuits gagnent quelques degrés ;
- `lateSeason: high` : la variété continue de mûrir au frais — les degrés-jours comptent sur une
  base plus basse, et la saison tient jusqu'à la gelée (de Swart 2007 : *C. pubescens* perd 20 % de
  croissance au frais contre 46 % pour les poivrons commerciaux) [base estimée] ;
- `overwinter` (et `needs.overwinter`) : **2ᵉ année** — la plante est faite au repiquage ; la chaleur
  nécessaire se réduit à la phase nouaison → mûr (**64 à 88 jours** selon la moyenne de 24 à 18 °C,
  Wubs 2010). Le verdict le dit : « récolte surtout la 2ᵉ année — garde tes meilleurs pieds ».

**`checkHeat`** : nuits du mois le plus chaud (Tn) contre `needs.heat`. À **15 °C la nuit, on noue,
mais des fruits petits et sans graines** (Rylski & Spigelman 1982) : variété `high` et Tn < 15 °C ⇒
`warn` (« nouera mal sans abri ») ; Tn < 10 °C ⇒ `no` pour `high`, `warn` pour `medium`. L'abri
remonte les nuits de sa valeur estimée.

**La combinaison la plus simple** : le moteur essaie d'abord sans moyen, puis chaque moyen coché
seul, puis leurs combinaisons ; il retient la première qui donne le meilleur verdict et l'annonce
(« ⚠️ possible si tu sèmes tôt »). Il calcule aussi ce qu'**un moyen non coché** changerait, pour la
section « Avec un moyen de plus » (§ 7.1).

### 5.3 Intérieur : un setup

- **`checkHeight`** (existant) : hauteur utile contre hauteur naturelle ; tenue seulement taillée ⇒
  `warn` « taille régulière » ; trop haute même taillée ⇒ `no`.
- **`checkRootVolume`** : `container.volumeL` (par plant si `count`) contre `needs.pot` : ≥ volume
  conseillé ⇒ `ok` ; ≥ minimum ⇒ `warn` ; en dessous ⇒ `no` ; pleine terre ⇒ `ok`.
- **`checkLight`** : niveau de lumière du setup contre `needs.light`. Le setup donne un niveau
  grossier — `window` (avec orientation), petite lampe, lampe de culture, tente — traduit en quatre
  niveaux `low` / `medium` / `high` / `veryHigh`, les mêmes que `lightLevel`. **Aucun seuil de DLI
  sourcé n'existe pour la nouaison** (window-production-notes : relation linéaire, pas de seuil) : la
  table niveau du setup → niveau de lumière est donc **estimée**, affichée comme telle, et une
  fenêtre donne au mieux `warn` sauf si la variété a une observation « Testé en vrai » derrière une
  fenêtre (axe fenêtre sans LED).
- Un setup sans le bloc nécessaire ⇒ `unknown` pour ce critère, avec ce qui l'affinerait
  (« indique la hauteur de ton étagère »).

## 6. Le classement (porte B)

1. **Filtres** : chaque axe réglé du profil écarte ce qui est hors plage ; les `no` sont écartés.
   Rien n'est retiré en silence : une ligne repliée « N autres hors de ta force / de ton goût ›».
2. **Donnée absente ≠ mauvaise** : un axe réglé et une variété sans la donnée (goût non noté, SHU
   absent, décoratif non noté) ⇒ section repliée « pas encore connu », jamais la liste principale.
3. **Ordre**, dans ce qui reste : d'abord **le moins d'effort** parmi les moyens de l'utilisateur
   (sans moyen < un moyen < deux moyens), puis la **note de goût**, puis la **productivité**. Goût
   réglé sur « peu importe » : effort puis productivité. À égalité, une variété dont la saison est
   sourcée passe devant une estimée.

Justification (propriétaire, 2026-09-27) : beaucoup de piments faciles ne sont pas les meilleurs ;
on ne recommande pas un Apache, un Black Pearl ou un Siberian à l'amateur de goût parce qu'ils sont
plus faciles. L'effort accepté est dans le profil ; dans cette limite, le goût décide.

## 7. Ce que l'utilisateur voit

### 7.1 Porte B — écran « Chez moi » (`/app/chez-moi`)

- **En-tête** (ergonomie mobile du 2026-12-17, également sur `/app` sans plant actif).
  Sous « D'après Lyon », chaque réglage occupe une ligne avec sa valeur. « Force » et « Goût »
  ouvrent chacun une fenêtre centrée dans l'écran, quelle que soit la position de la page.
  Les quatre niveaux de force gardent leurs exemples et les six choix de goût incluent « Peu importe ».
  En paysage ou en gros caractères, seule la liste défile et « Fermer » reste visible.
  Le décoratif et les moyens se cochent directement. Chaque choix actualise aussitôt les résultats.
- **« Possible chez toi »** : les cartes de variété existantes (`packages/domain/src/card`) + une
  ligne verdict et effort (« ✅ sème en mars, dehors en mai »). Une ligne ⚠️ dit d'abord la raison
  du critère qui la retient (« ⚠️ possible avec réserves ~ — saison juste : récolte courte ; sème
  début mars, dehors début mai »). *(Ajouté à l'exécution le 2026-09-28, à confirmer sur capture.)*
  Le 2026-12-18, le propriétaire demande de retrouver les portraits du catalogue dans cette liste.
  Le fruit permet de reconnaître la variété avant de lire les notes. Même présentation dans les
  listes repliées. Maquette mobile à 360 px pour Espelette Gorria, avec les valeurs de la capture.

      ┌───────────┐  ESPELETTE GORRIA
      │  portrait │  Goût    ♥ ♥ ♥ ♥ ♥  5/5
      │    crédit │  Force   ● ○ ○ ○ ○  1/5
      └───────────┘
      Possible avec réserves (estimé)
      Saison juste · récolte courte

  La vignette porte sa provenance en bas à droite. Le verdict et les dates occupent toute la largeur.
  Sans portrait ou si le fichier est indisponible hors ligne, le nom et les notes reprennent la place.
- **« Avec un moyen de plus »** : « Avec une serre : +14 variétés ›», une ligne par moyen non coché
  qui ouvre quelque chose.
- **Replié en bas** : « pas encore connu (N) », « hors de ta force ou de ton goût (N) ».

### 7.2 Porte A — sur la fiche variété (sections de la maquette validée)

- § 7 Culture : « 🏡 Dehors chez toi (Lyon) : ⚠️ possible si tu sèmes tôt — ~ estimé ».
- § 8 Calendrier : la frise générique devient des dates dès que la localisation est connue.
- § 14 Chez toi : une carte par setup (verdict, microphrase, confiance) ; sans setup, un lien.
- Mode expert : les besoins (base, raison, sources) et les valeurs comparées de chaque critère.

### 7.3 Le calendrier (« quand »)

Calculé pour la ville de référence, hémisphère sud compris, donné **en quinzaines** (« début mars »,
« mi-mai », « fin août »), jamais au jour près : semis = repiquage − âge du plant (plus tôt avec
`earlyStart`) ; sortie = repiquage sûr (§ 5.2) ; premiers fruits = date où la chaleur nécessaire est
atteinte ; hivernage : « rentre-la avant » la première gelée. **~** si le besoin saison est estimé.
Le texte éditorial du guide garde sa règle (pas de nom de mois dans le contenu) : les dates sont une
sortie du moteur pour une ville, pas du contenu.

## 8. Tests

- Domaine (Vitest pur) : une suite par critère (refus, `unknown`, estimé) ; composition du verdict
  (plafond, `unknown` non plafonnant, tout `unknown`) ; recherche de la combinaison de moyens ;
  classement (filtres, sections repliées, ordre goût vs productivité) ; calendrier dans les deux
  hémisphères.
- Calage sur des villes réelles : un poivron standard mûrit en case E2 et reste vert en E3 ; un
  rocoto passe de `no` à `warn` ou mieux avec `overwinter` au nord de la Loire ; un *chinense*
  exigeant a `warn` chaleur à Brest.
- Build des besoins : `--check` ; test d'ancrage du tableau d'estimation ; aucune variété n'a de
  besoin sans `basis` ni `reason`.
- Écrans : captures Playwright de « Chez moi » (profil vide, profil réglé) et des lignes de fiche.

## 9. Clôture des specs de setups (2026-09-17)

Les deux specs ([modèle](2026-09-17-growing-setup-model-design.md),
[saisie et dérivation](2026-09-17-setup-input-and-derivation-design.md)) sont **validées comme
cible**, avec ces précisions pour le moteur v1 :

- **Ce que le moteur v1 lit d'un setup** : `environment` (kind, hauteurs), `container` (kind,
  volume, count), `light.sources` (kind, niveau ou PPFD, orientation de la fenêtre),
  `management.pruningAccepted`. Le reste des blocs est stocké et affiché, pas encore jugé.
- `pruningAccepted` reste **booléen** en v1 (code actuel) ; les trois crans none / light / strong
  viendront quand `checkPruning` aura une donnée sourcée pour les distinguer.
- La **localisation** vient du profil ; un setup peut la surcharger (bloc `climate`). Un setup
  extérieur hérite des moyens du profil, sauf son propre `environment.kind` (une serre est un abri).
- **Remplacé** : le « moteur minimal v1 » de variety-data-design § 4.2 (« sous LED, tout peut
  marcher, verdict ✅ par défaut ») — le propriétaire a choisi le 2026-09-27 de juger l'intérieur dès
  la v1 (hauteur, pot, lumière).
- Les formes alternatives de saisie (`container.size`, `light.sources[].output`…) et les
  référentiels `lamps.json`, `media.json`, `dli.json` restent la cible de la feature 4 ; le moteur v1
  se contente des champs existants et de niveaux grossiers.

## 10. Hors périmètre

Porte C et emplacements (P4) ; comparatif et classements du catalogue (P3) ; substrat, sol,
engorgement, maladies, vent ; filtre par arôme et par usage (quand les fiches porteront ces données
sourcées) ; préférences productivité et précocité ; la couverture du catalogue — le moteur juge les
fiches JSON publiées, leur nombre dépend de l'usine à fiches (P2).
