# Ressources de développement

Audit du 20 décembre 2026 sur le poste Windows. Le gate doit vérifier une version précise
du site sans monopoliser la machine, publier une préversion par erreur ou effacer une
sauvegarde. Aucune intervention sur les services du poste ni sur le VPS.

## Constats

- 16 processeurs logiques, 31,85 Gio de RAM. À 16 h 23, CPU à 100 %, environ 604 Mio
  disponibles, 5 665 Mio de compression mémoire et 40 processus Node pour 5 299 Mio
  résidents cumulés. C'est une photographie du poste, plusieurs projets compris.
  Lors du premier relevé, deux commandes Astro de construction simultanées dépassaient ensemble
  2 Gio résidents. Les lignes de commande relatives ne prouvent pas qu'elles lisaient
  les mêmes fichiers.
- Huit copies Git, dont six sous `tmp/`, à des commits différents. Les répertoires
  `.astro/` contiennent aussi des scripts d'audit d'agents. Un nom, l'âge, la présence
  dans `.gitignore` ou l'absence du fichier dans Git ne suffisent jamais à autoriser sa suppression.
- Inventaire de `tmp/` sans suivre les jonctions, pendant l'activité des sessions.
  1 090 454 fichiers, 47,01 Gio logiques dont 20,16 Gio avec plusieurs liens physiques.
  Ce dernier volume n'est pas forcément libérable. Pas de totalisation des lignes
  ci-dessous avec la taille de `tmp/` puisqu'elles en font partie.

| Ensemble | Volume logique |
| --- | ---: |
| Corpus de novembre, dont 16,83 Gio avec plusieurs liens | 19,34 Gio |
| Six répertoires contenant les worktrees de `tmp/` | 8,63 Gio |
| `chrome-profile` et les chemins commençant par `chrome-profile-` | 934 Mio |
| Un ancien dossier de build d'audit, ordre de grandeur observé | 300 Mio |

- Dans la copie principale, `dist` comptait 14 463 fichiers pour 387,5 Mio, dont les
  ressources publiques. Les 403 photos du paquet de contenu pesaient 50,2 Mio. Les
  trois routes les encodaient toutes en base64 avant de les décoder. Le plus grand
  module temporaire de rendu pesait à lui seul 66 037 510 octets.
- `apps/web/.lighthouseci/` contenait 420 fichiers pour 363,6 Mio. LHCI renouvelle
  les résultats bruts mais son export local horodaté s'accumulait. Les anciens
  dossiers Playwright de cette copie pesaient encore 18,9 Mio.
- Les conversions Sharp de chaque script étaient déjà séquentielles. Plusieurs
  sessions pouvaient néanmoins en lancer à la fois. Le téléchargement Commons
  conservait aussi tous les originaux du lot jusqu'à la fin du processus.

## Mesures

| Mesure locale | Avant | Après |
| --- | ---: | ---: |
| Pic mémoire du processus Astro | 1 251 Mio | 803 Mio (−36 %) |
| Temps CPU du processus Astro | 196,5 s | 134,3 s (−32 %) |
| Temps CPU d'Astro et du pilote de build, à froid | 196,5 s | 167,7 s (−15 %) |
| Modules temporaires de rendu Astro | 91 278 881 octets | 21 013 815 octets (−77 %) |
| Anciens rapports Lighthouse dans la copie principale | 420 fichiers, 363,60 Mio | 231 fichiers, 181,08 Mio |
| Commandes de build dans un gate production à entrées constantes | 2 | 1 à froid, 0 à chaud |
| Processus Playwright locaux par défaut | 4 | 2 |
| Originaux Commons conservés entre deux conversions | tous les téléchargements | 1 au maximum |

La copie de référence a été construite dans un répertoire neuf et retirée après
mesure (14 467 fichiers, 406 417 958 octets). Mesures par `process.resourceUsage()`
à la sortie de Node, hors processus enfants (notamment le binaire Pagefind).
Les deux builds de production ont rendu 4 932 pages. Le temps écoulé du processus
Astro est passé de 38 min 17 s à 23 min 04 s. La commande finale, empreintes comprises,
a pris 27 min 45 s hors file d'attente, avec 33,3 s de CPU et 71 Mio de pic mémoire
pour le pilote seul. Les pics des différents processus ne s'additionnent pas.
Les sessions ont ajouté des images pendant l'audit et la charge variait fortement.
Ces écarts observés ne mesurent donc pas à eux seuls l'effet des changements de code.

La commande de build répétée à chaud a consommé 25,5 s de CPU et 126 Mio de pic
mémoire, sans processus Astro. Sa vérification a pris 135,48 s hors file d'attente.
La même vérification avant Playwright a pris 7,47 s pour les 226 tests et 215,77 s
pour la relance ciblée des six tests de capture. Ces durées excluent les tests
eux-mêmes. Le gain de temps dépend du débit de lecture du poste.

Contrôle des fichiers sur la version isolée du dépôt
(`9400f777` et les modifications de cet audit). Les 3 022 fichiers publics et les
375 images complémentaires correspondent octet par octet aux originaux. Pour
28 chemins en double, Astro donne comme auparavant la priorité à `public/`.
L'extracteur Windows a mal décodé l'accent de `cycle-de-marée.webp` dans la copie
de test. Vérification complémentaire dans la copie principale, le nom et les octets
de cette image sont corrects dans `dist`. Pagefind annonce 2 208 pages dans chacune
des deux langues. Les balises de langue, les liens alternatifs, le plan du site et
les ressources du service worker ont été contrôlés sur la production générée.

Les neuf contrôles locaux ont réussi. Les 848 tests Vitest, les sept tests de
l'outillage et les 226 scénarios Playwright sont passés. Les six scénarios de
capture ont également réussi après isolation des sorties. Lighthouse a repris
la production après 36,02 s de vérification. Scores sur les trois passages par URL,
avec la configuration et les budgets existants.

| Écran | Performance | Accessibilité | SEO | Bonnes pratiques |
| --- | ---: | ---: | ---: | ---: |
| Catalogue FR | 96 à 98 | 100 | 100 | 100 |
| Fiche Carolina Reaper FR | 97 | 100 | 100 | 100 |
| Application | 100 | 100 | 63 | 100 |

L'application est volontairement en `noindex`. Son avertissement SEO reste visible.
Les assertions sur le titre, la langue, la description et la fenêtre d'affichage
restent bloquantes.

Sur le même ensemble de 3 025 fichiers publics (184 029 428 octets), la copie
native avec conservation des dates a pris 32,7 s et 5,7 s de CPU. Les octets et
les dates de modification ont été comparés sur tous les fichiers. La passe
supplémentaire de relecture d'Astro sur cette copie a pris 182,4 s et 11,6 s de
CPU. Ce coût dépend fortement de la charge du système de fichiers.
Le nouveau crochet de construction a pris 20,6 s sur la version isolée.

Sur les exports historiques, la simulation puis le nettoyage ont identifié les
mêmes 189 fichiers HTML, soit 191 388 835 octets (182,52 Mio). Tous les JSON
et le dernier audit ont été conservés. Le volume des sauvegardes et des liens
physiques de `tmp/` n'entre pas dans ce gain.

Lors d'une exécution simultanée, un seul des trois processus de commande
(build, Playwright, Lighthouse) détenait le verrou, les deux autres attendaient.
Une modification des sources pendant une autre construction a provoqué son rejet
sans remplacement du site précédent. La commande a nettoyé sa sortie intermédiaire.
Les tests de l'outillage vérifient en plus la copie entre deux répertoires à
entrées identiques, l'indépendance des écritures, l'invalidation et les refus de
nettoyage. Aucun des huit worktrees observés n'a été supprimé.

## Ce qui peut être partagé

Le gate commence par `pnpm --filter web build:production`. Garder le même `SITE`
pour `pnpm --filter web e2e` puis `pnpm --filter web lighthouse`.
`lighthouse` exige la production même après une préversion. Les tests, les trois URL,
les répétitions et les budgets Lighthouse restent exécutés à chaque invocation.
`pnpm --filter web build` sans `STAGE` produit toujours une préversion.

Les commandes prennent un verrou local dérivé du répertoire Git commun. Le système
le libère à la fin du processus. Un port déjà occupé impose l'attente, avec une erreur
après une heure. Cela coordonne les worktrees de ce dépôt, y compris pendant le test
qui écrit temporairement dans `sw.js`. Les clones indépendants, les anciennes versions
des scripts et les commandes directes échappent à ce verrou.

Chaque copie conserve un petit reçu dans `apps/web/.capi-dev/build.json`.
La clé SHA-256 couvre les chemins et les octets de `src`, `public`, `packages`
(jetons générés compris), les scripts et configurations de construction, les fichiers
`.env*` du site, les manifestes et verrous pnpm, le mode, le site, les variables
d'environnement de compilation, Node, la plateforme, la locale et l'année UTC utilisée
sur les fiches. Aucun secret en clair dans le reçu. Les dépendances sont supposées
installées depuis le verrou pnpm. Après une modification manuelle de `node_modules`,
réinstaller et utiliser `pnpm --filter web build:production --force`.
Étendre la liste des entrées dans `scripts/lib/dev-build.mjs` en même temps que
toute nouvelle lecture de fichier ou de variable d'environnement pendant la construction.

Après attente, la commande cherche une sortie intacte dans la copie courante puis
dans les worktrees enregistrés. Une copie entre worktrees a ses propres fichiers
pour isoler les modifications. Aucune archive du site en plus. La publication passe
par un répertoire neuf et une seconde lecture des entrées. Une erreur de compilation
ou des entrées qui changent empêchent la publication. Le dossier précédent sans
preuve d'intégrité est déplacé sous `preserved-*` et exclu du nettoyage. Le cache
interne d'Astro, les originaux et les vignettes versionnées restent en place.
Les caches du service worker, les canoniques, les langues et les règles d'indexation
sont indépendants de ce mécanisme.

La lecture complète des octets a un coût, surtout à froid. Sur deux lectures
successives de 200 fragments Pagefind, 11,74 s puis 0,17 s. Le calcul des
empreintes lit au plus quatre fichiers en parallèle, sans retenir toutes les
données en mémoire ni faire dépendre la clé de l'ordre d'arrivée.

## Concurrence et fin de tâche

- Deux workers Playwright avec un serveur dédié sur port libre. Deux workers Vitest
  et deux paquets à la fois pour le contrôle des types. Deux processus OCR par défaut.
- Un seul lot Sharp à la fois avec les commandes du dépôt, deux threads par image,
  cache natif de 16 Mio et au plus un original Commons conservé entre deux entrées.
  Les photos des routes statiques sont lues une à une.
- Les profils de collecte Chrome sont alloués dans un dossier unique et retirés
  après fermeture. Les fichiers collectés restent à leur destination. Les rapports
  Playwright et Lighthouse de succès sont retirés en fin de commande. Pour les examiner,
  définir `CAPI_KEEP_REPORTS=1`. Les rapports d'échec restent disponibles.
- Les captures de revue suivent le rapport Playwright. Pour demander un export
  durable, définir `CAPTURES_DIR` sur un dossier dédié et lancer
  `pnpm --filter web e2e captures`. Les références de comparaison restent versionnées.
- Un arrêt brutal peut laisser des fichiers sans reçu. Ils sont conservés par prudence.
  Le script de déploiement garde sa copie pour la reprise avec `SKIP_BUILD`.

## Nettoyage

```
pnpm dev:clean --dry-run
pnpm dev:clean --dry-run --include-build
pnpm dev:clean --dry-run --legacy-html
```

Sans option, simulation. `--apply` remplace `--dry-run` après examen. Les nombres
correspondent aux tailles logiques des fichiers, sans arrondi par bloc de disque.
Seuls les rapports gérés de la copie courante et, sur option, son `dist` peuvent être
retirés si leur empreinte est intacte. Toute modification, jonction, lien physique,
dépôt imbriqué ou présence de fichiers suivis empêche le nettoyage du lot.
Ne pas inclure le build si un serveur ou un déploiement l'utilise.

L'option `--legacy-html` examine aussi les anciens exports HTML locaux des trois
URL auditées. Elle exige le JSON correspondant, régénère le HTML avec LHCI et
le compare octet par octet. Le dernier audit, tous les JSON et les HTML annotés
restent intacts. Aucun balayage de `tmp/`, de profils personnels ou de worktrees
pour suppression. Ne jamais utiliser un nettoyage Git global dans ce dépôt.
