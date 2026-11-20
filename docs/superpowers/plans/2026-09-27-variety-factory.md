# Plan — fabrication des fiches variété en série

> **Pour l'agent qui exécute (Sonnet)** : ce plan se suffit à lui-même. Lis-le en entier, puis
> [REDACTION.md](../../content/REDACTION.md) (la notice, § 3 surtout, et § 3.10 : les cas limites),
> puis ouvre deux fiches pilotes pour voir le résultat attendu :
> `packages/content/varieties/black-pearl.json` (riche) et `barkers-hot.json` (courte). Tu n'as
> **aucune décision de conception** à prendre : si un cas n'est pas tranché dans REDACTION § 3.10 ou
> dans [variety-factory-notes.md](../../content/variety-factory-notes.md), la valeur douteuse reste
> absente et le cas va dans le journal du lot.

**But.** Passer de 9 fiches à une fiche par dossier de `sources/guide/varietes/` (≈ 1 570), dans
l'ordre de priorité de `docs/content/variety-ids.json` (1 courante, 2 spécialité, 3 rare), chaque
fiche valide au premier passage du validateur et honnête : chaque valeur **sourcée**, **estimée**
(`estimated` + `basis` + `why`) ou **absente**.

**Ce qui n'est pas dans ce plan.** Les images (Codex), les fiches `infoOnly` (une variété du relevé a
toujours au moins un semencier ; si tu n'en trouves aucun de comptable, tu ne fais pas la fiche et tu
la notes au journal), les fiches de famille (chantier 6), toute modification de schéma, de
validateur, de test, de référentiel (`refs/`), de fichier de notes ou de preuves (`docs/content/*.json`).

---

## 0. Une fois, avant le premier lot

```powershell
git status --short          # note les fichiers déjà modifiés : ils ne sont pas à toi
git pull --rebase origin main
pnpm install
pnpm validate:content       # doit finir par « 0 erreur(s) »
node scripts/variety-batches.mjs --stats
```

Si `pnpm validate:content` a déjà des erreurs avant toi : arrête-toi et signale-le. Ce n'est pas à
toi de les corriger.

## 1. Un lot = 20 fiches

```powershell
node scripts/variety-batches.mjs 20
```

donne les 20 prochains identifiants (priorité, puis nombre de semenciers, puis ordre alphabétique ;
les fiches déjà écrites sont sautées). Le lot `n` commence par une ligne dans le journal
`docs/content/variety-factory-log.md` (crée-le au premier lot, § 5).

## 2. Une fiche, dans l'ordre

Pour chaque `<slug>` du lot :

1. **Lire** `sources/guide/varietes/<slug>/sources.md` en entier, et les feuilles de pages de guide
   vers lesquelles il renvoie (« fiches détaillées dans … ») : seules les entrées « Relue : oui »
   comptent. Ignorer le `readme.md` (fiches brouillon : jamais une source).
2. **Brouillon mécanique** :
   ```powershell
   node scripts/variety-draft.mjs <slug> --out
   ```
   Il écrit `packages/content/varieties/<slug>.json` avec les notes recopiées, `market`, les SHU par
   vendeur, la note de force, l'espèce annoncée, et une clé `_a-relire`.
3. **Relire `_a-relire`** et appliquer REDACTION § 3.10 :
   - `nomDuReferentiel` → écrire `name` avec la graphie du commerce (`name.en` = le même) ;
   - `nomsRencontres` → `aliases` (noms sous lesquels on vend **cette** lignée ; jamais un nom qui a
     son propre dossier : vérifier avec `Select-String -Path docs\content\variety-ids.json -Pattern '"<nom-en-slug>"'`) ;
   - `formesCandidates` → `forms[]` (couleur, taille) ; une « forme » de la couleur mûre de base est
     un alias ; un nom douteux s'écarte ;
   - `especesAnnonceesParVendeur` → `chili.species`, sauf si une source A-C du `sources.md` dit
     autre chose (elle l'emporte) ;
   - `semenciersEcartes` → à recopier dans le journal du lot.
   Puis **supprimer la clé `_a-relire`**.
4. **Compléter depuis le gabarit** (`packages/content/__templates__/variety.json`) avec ce que disent
   les sources : `subtitle`, `tagline`, `highlights` (1, le fait sourcé le plus distinctif),
   `plant` (`heightCm`, `habit`), `fruit` (couleur, taille, forme), `taste` (arômes,
   sensation, usages), `traits` (seulement sourcés ou estimés `vendor` / `derived` / `lineage` —
   **jamais une estimation d'espèce seule**), `strengths` / `weaknesses` / `tips` (0 ou 3 à 5,
   chacun tiré d'une source), `identity` (`origin` obligatoire ; `selectedAt` recopié de
   `packages/content/refs/variety-selected-at.json` si `confidence` vaut `breeder` ou `terroir`),
   `closing`, `sources` (chaque URL avec ses `supports`). Supprimer toutes les clés `_…` du gabarit.
   - Une valeur introuvable dans le `sources.md` (hauteur, taille du fruit, couleur, forme, goût)
     reste **absente** : le rendu omet sa ligne et une section vide disparaît. Une page produit d'un
     semencier de `market.suppliers` peut être ouverte si elle est utile ; sa valeur est alors
     marquée `basis: "vendor"` et la page ajoutée à `sources`. Aucun texte de remplissage.
   - **Fiche courte** : la section Sources calcule et affiche elle-même les raisons (un seul
     semencier compté, aucune source indépendante, sélection récente) et l'invitation à contribuer.
     Ne pas les recopier dans `closing`.
   - **Variante** d'une lignée (`lineage.role: "variant"`) : seulement si la fiche parente existe
     déjà dans `packages/content/varieties/`. Sinon, pas de `lineage` et une ligne « à relier » au
     journal (§ 5) ; la passe de liaison se fait à la fin (§ 7).
5. **Valider la fiche** :
   ```powershell
   pnpm validate:content
   ```
   Lire les messages de **ta** fiche. `market.tier` : recopier la valeur que donne le message. Toute
   autre erreur : corriger la fiche (le message dit quoi). Avertissements attendus et normaux : pas
   de photo, `name`/textes sans anglais, `related` sans fiche. Avertissement à **ne jamais laisser** :
   « valeur sans provenance » (source-la ou marque-la estimée) et « aucune source commerciale ».
6. Passer à la fiche suivante. Ne jamais toucher une fiche déjà commitée par un autre lot, sauf
   dans la passe de liaison (§ 7).

## 3. Fin de lot : gate, contrôle, commit

### 3.1 Gate

Depuis la racine, **chaque commande séparément, chaque code de sortie lu** :

```powershell
pnpm validate:content      # 0 erreur, 0 « sans provenance » sur les fiches du lot
pnpm lint
pnpm typecheck
pnpm test
pnpm --filter web build
```

Tous les cinq lots (100 fiches) et au dernier lot, en plus : `pnpm --filter web e2e`. Un test qui
casse à cause d'une fiche : corrige la fiche ; s'il casse pour une autre raison, **arrête-toi et
signale-le** — tu ne modifies jamais un test.

### 3.2 Contrôle par échantillon (un second agent)

Deux fiches du lot sur vingt — la **5ᵉ** et la **15ᵉ** de la liste du lot — sont relues contre leurs
sources par un **second agent** (sous-agent neuf, sans le contexte de la rédaction), avec cette
consigne mot pour mot :

> Relis `packages/content/varieties/<slug>.json` contre `sources/guide/varietes/<slug>/sources.md`,
> les URL de son champ `sources` (ouvre-les avec WebFetch si le `sources.md` ne dit pas ce qu'on y
> prend) et `docs/content/REDACTION.md` § 3.10. Pour **chaque** valeur de la liste ci-dessous, réponds
> « sourcée ✓ », « estimée ✓ », ou « FAIT NON SOURCÉ » (une valeur écrite nue, sans marquage, qu'aucune
> source de la fiche ne dit), ou « ERREUR » (la source dit autre chose), avec la citation. Ne corrige
> rien.
> 1. `chili.species` ; 2. `chili.scovilleShu` (range, basis, chaque `vendorRanges`) et `scores.heat`
> (score, label = borne basse, grade D si vendor) ; 3. `plant.heightCm`, `plant.habit` ; 4. `fruit.sizeCm`,
> `fruit.color`, `fruit.shape` ; 5. `taste.aromas`, `taste.sensation`, `taste.uses` ; 6. chaque entrée de `traits`
> (valeur, `from` des jours, `basis` et `why` si estimée ; **aucune estimation d'espèce seule**) ;
> 7. `market.stability`, `market.proprietary`, `market.breeder` ; 8. `aliases` et `forms` (aucun nom
> qui a son propre dossier dans `docs/content/variety-ids.json`) ; 9. `lineage` (la fiche parente
> existe) ; 10. `highlights`, chaque `strengths`, `weaknesses`, `tips` (tiré d'une source ; aucun nom
> de mois) ; 11. `identity.origin`, `nameOrigin`, `breeder`, `selectedAt` ; 12. chaque `sources[].url`
> figure dans le `sources.md`, dans une feuille « Relue : oui » qu'il cite, ou est une page produit de
> `market.suppliers` ; 13. les six notes sont identiques à `packages/content/refs/scores/*.json`
> (le validateur le vérifie aussi). Pour les textes (points 3 à 5 et 10), **chaque mot qui porte une
> information** doit se lire dans une source : une description vraie à laquelle s'ajoute un mot
> plausible (« dressé », « herbacé ») est un FAIT NON SOURCÉ, comme un conseil qui tire une cause
> que la source ne donne pas (REDACTION § 3.10). Signale aussi toute autre valeur de la fiche, hors
> de cette liste, qu'aucune source ne dit. Termine par : nombre de FAIT NON SOURCÉ, nombre d'ERREUR.

*(Liste étendue le 2026-11-19 à `plant.habit`, `taste.sensation` et au mot à mot des textes, après
les contrôles des lots 6 et 7.)*

**Depuis le lot 7 (2026-11-19) : contrôle de toutes les fiches du lot, pas de deux.** Le contrôle
complet du lot 7 a trouvé 46 faits non sourcés sur 18 fiches que l'échantillon n'avait pas vues.
Quatre contrôleurs neufs se partagent les vingt fiches avec la consigne ci-dessus ; leurs rapports
donnent pour chaque faute le champ, la citation et la correction, qu'un correcteur applique telle
quelle. On reviendra à l'échantillon quand deux lots de suite sortiront avec au plus deux fiches
fautives sur vingt.

**Rédaction (leçon des lots 14 et 15, 2026-11-20) : un seul rédacteur, qui relit chaque fiche contre
ses pages avant le gate.** Le lot 14, réparti entre quatre sous-rédacteurs non relus, a eu 21 faits
non sourcés et 10 erreurs ; le lot 15, écrit et relu par un seul rédacteur, 6 et 4.

Le rédacteur corrige toute ERREUR et tout FAIT NON SOURCÉ signalés **avant** le commit.

### 3.3 Critère d'arrêt

Un lot **s'arrête** — pas de commit des fiches fautives, pas de lot suivant — si l'une de ces
conditions est vraie :

- plus de **2 fiches sur 20** portent une valeur non sourcée présentée comme un fait (constaté par le
  contrôle, par le validateur « sans provenance », ou par le rédacteur lui-même) ;
- les **deux** fiches de l'échantillon ont au moins un FAIT NON SOURCÉ ou une ERREUR ;
- un même cas non tranché revient sur **3 fiches** ou plus du lot.

Alors : écrire dans le journal ce qui s'est passé (fiches, champs, citation), et **s'arrêter en
rendant compte** (« la notice ne suffit pas sur le cas X ») : c'est la notice qu'il faut corriger,
par une session qui a le droit de trancher, pas les fiches une à une. Les fiches saines du lot peuvent
être commitées ; les fautives restent hors index (`git restore` n'est pas nécessaire : ne les ajoute
simplement pas).

### 3.4 Commit et push

```powershell
git status --short
git add packages/content/varieties/<slug1>.json packages/content/varieties/<slug2>.json <…> docs/content/variety-factory-log.md
git commit -m "<message>"
git pull --rebase origin main
git push origin main
```

Jamais `git add -A`, `git add .`, ni `git commit -am` : d'autres sessions travaillent sur `main`.
Tu n'ajoutes que tes fiches et le journal. Pas de `--no-verify`.

Message (en français, une ligne de titre, un corps, la ligne de signature de l'outil à la fin) :

```
Fiches variété, lot <n> (priorité <p>) : <slug1>, <slug2>, … (<N> fiches)

<N> fiches écrites depuis leurs sources.md ; gate vert ; contrôle par échantillon : <slug5>,
<slug15> — <k> correction(s). Semenciers écartés : <liste ou « aucun »>. À relier : <liste ou
« aucune »>. Cas signalés : <nombre> (journal docs/content/variety-factory-log.md).
```

## 4. Règles qui ne se discutent pas

- Les **six notes** se recopient (le brouillon le fait) ; tu n'en écris jamais une. La **force** est la
  tranche de SHU (le brouillon la calcule ; si tu changes `scovilleShu`, recalcule-la avec la table
  REDACTION § 3.6).
- Jamais une URL que ni le `sources.md` ni toi n'avez ouverte. Jamais une valeur tirée d'une fiche
  brouillon, de ta mémoire ou d'une autre fiche sans `basis: "lineage"`.
- Jamais un nom de mois ; jamais « adapté à … » ; microphrases (quatre à huit mots).
- `market.tier` : celui du validateur. `evidence.*` : seulement si le fichier de preuves a une entrée
  pour **ce** slug (REDACTION § 3.10).
- Tu ne modifies ni `sources/` (sauf l'ajout d'une page produit ouverte, § 2, et seulement si
  `git status` montre ce `sources.md` non modifié par quelqu'un d'autre), ni les schémas, ni le
  validateur, ni les tests, ni `refs/`, ni `docs/content/*.json`, ni les fiches pilotes.

## 5. Le journal `docs/content/variety-factory-log.md`

Créé au premier lot avec ce titre et cette phrase :

```markdown
# Journal de l'usine à fiches

Un bloc par lot (plan docs/superpowers/plans/2026-09-27-variety-factory.md). Rien ici n'est une
décision : les cas signalés attendent une session qui tranche (REDACTION § 3.10).
```

Puis, par lot :

```markdown
## Lot <n> — <date> — priorité <p>

- Fiches : <slug>, <slug>, …
- Contrôle : <slug5> (<k> FAIT NON SOURCÉ, <k> ERREUR, corrigés), <slug15> (…)
- Semenciers écartés : <id> (<slug>), …
- À relier (variante sans fiche parente) : <slug> → parent <slug>
- Pages produit ouvertes : <URL> (<slug>) — ajoutée au sources.md : oui / non (fichier tenu par une autre session)
- Cas non tranchés : <slug> — <champ> — <ce que disent les sources>
- Arrêt : non / oui (<raison>)
```

## 6. Ordre et volumes

| Tranche | Fiches (au 2026-09-27) | Lots de 20 |
| --- | --- | --- |
| Priorité 1 — courantes | 376 restantes sur 382 | ≈ 19 |
| Priorité 2 — spécialités | 295 sur 296 | ≈ 15 |
| Priorité 3 — rares | 863 sur 864 | ≈ 44 |
| Sans priorité | 38 sur 39 | 2 |

`node scripts/variety-batches.mjs --stats` donne l'avancement réel. On ne passe à la priorité 2
qu'une fois la priorité 1 finie (le script le garantit).

## 7. Passe de liaison (à la fin de chaque priorité)

Pour chaque ligne « À relier » du journal dont la fiche parente existe maintenant : ajouter
`"lineage": { "family": "<slug du parent>", "role": "variant", "differs": { "fr": "<ce qui change, sourcé>" } }`
à la variante **et** `"lineage": { "family": "<slug du parent>", "role": "parent" }` au parent s'il ne
l'a pas. `pnpm validate:content` (un seul `parent` par famille), gate, commit
« Fiches variété : liaison des lignées de priorité <p> (<N> variantes) ».

## 8. Fin

Quand `node scripts/variety-batches.mjs 1` ne renvoie plus rien : gate complet d'AGENTS.md § 9
(les neuf commandes), puis une revue de l'ensemble par un modèle avancé
(`superpowers:requesting-code-review`) sur un échantillon de 30 fiches tirées dans les trois
priorités, avec la liste de contrôle du § 3.2. Cocher « fabrication des fiches en série » dans
`TODO.md`.
