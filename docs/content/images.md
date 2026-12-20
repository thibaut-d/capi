# Images de contenu : provenance, format, pipeline

**Lot photoréaliste achevé le 2026-11-06.** Les 88 images restantes (31 pour le guide, 57 portraits) complètent le pilote : 94 sur 94 livrées. Chaque sortie a été inspectée ; quatre ont été corrigées (échelle de la graine, godets sous couvercle, profondeur de plantation, relief du Death Spiral). Les WebP sont intégrés aux pages, avec prompt effectif, licence `generated` et texte alternatif dans le manifeste. Les 34 images du guide sont actives et les 60 anciennes planches de portraits sont remplacées. Les repères morphologiques complémentaires sont consignés dans les dossiers de sources ; aucun visuel tiers n'a été repris.

Le script `scripts/import-generated-images.mjs` importe des reçus JSON locaux d'images déjà relues ; il convertit les sorties en WebP, remplace le manifeste et le héros de fiche, retire l'ancien fichier devenu inutilisé et met à jour le lot de `TODO-IMAGES.md`.

Contrôles du lot complet : les neuf étapes du gate passent (558 tests unitaires, 109 scénarios navigateur) ; 88 fichiers servis et 13 pages mobiles vérifiées avec axe sans violation. Les attentes devenues obsolètes des tests du guide et des portraits ont été actualisées, ainsi que la capture du parcours relue visuellement. Build de production, sorties Playwright et audits isolés sous `tmp/` pour éviter les reconstructions concurrentes. Lighthouse, neuf passages : performance ≥ 95, accessibilité 100 et SEO 100 sur les pages publiques ; avertissement SEO 63 prévu pour `/app` non indexable. Validation du contenu : zéro erreur, 558 avertissements. Le contrôle supplémentaire des identifiants conserve les 17 dossiers de sources préexistants absents du référentiel ; aucun des 57 identifiants de ce lot n'est concerné. Les 88 WebP occupent 7,16 Mio.

**Pilote photoréaliste livré le 2026-11-06.** Six images générées avec l’outil intégré, relues contre la charte et les sources : matériel de semis, humidification du terreau, dépôt d’une graine ; héros rouges de 7 Pot Bubblegum, 7 Pot Chaguanas et 7 Pot Primo. WebP : guide 1 200 × 900, variétés 960 × 1 200. Les prompts réellement utilisés et les textes alternatifs français et anglais sont dans `packages/content/images.json`. Les trois images du guide sont réactivées ; les trois héros remplacent leurs anciennes planches peintes. Sur le lot initial de 94, **88 restent à produire** (31 guide, 57 variétés).

Contrôles du pilote : rendu mobile des quatre pages et axe sans violation ; lint, types, 553 tests unitaires, contenu, références, jetons et build validés. Les 105 scénarios navigateur présents dans le dépôt passent après relance du scénario 404, dont le premier échec venait du serveur temporaire. Les builds de vérification ont été isolés sous `tmp/` après collision avec une reconstruction concurrente de `dist/`. Lighthouse : performance ≥ 94, accessibilité 100 et SEO 100 sur les pages publiques auditées ; `/app` conserve son avertissement SEO prévu par la configuration. Le contrôle global des identifiants signale 17 dossiers de sources préexistants absents du référentiel ; aucun des trois identifiants du pilote n’est concerné.

Établi le 2026-09-17. **Style révisé le 2026-11-05** : photo réelle libre, sinon photoréaliste généré
([charte graphique](../design/charte-graphique.md) § 2). **Révisé le 2026-09-23** : dossier réel (§ 2), format réel du manifeste et
commande réelle (§ 3, § 3.1), pipeline Codex sans Expo (§ 4). Les fiches sont **très visuelles et
peu textuelles** ; les images en sont la moitié. Ce document dit d'où elles viennent, comment elles
sont nommées, validées et produites.

Pour **ajouter** une image en écrivant du contenu, la marche à suivre est dans
[REDACTION.md](REDACTION.md) § 5 ; ce document-ci est la référence.

Depuis le 2026-09-22, les photos d'une fiche sont **facultatives** : une fiche sans photo se publie
(le validateur avertit, il n'échoue pas), et une même photo peut occuper deux emplacements — la
fiche ne l'affiche alors qu'une fois.

## 1. Sources autorisées

| Source | Quand | Obligations |
| --- | --- | --- |
| **Libre de droits** : Wikimedia Commons, Creative Commons (CC0, CC BY, CC BY-SA), domaine public, banques libres (Unsplash, Pexels…) | photos réelles de variétés, de symptômes, de matériel | licence compatible avec une app distribuée ; auteur, URL et licence enregistrés ; attribution affichée **sur l'image même**, par la pastille CC cliquable de la fiche (il n'y a pas d'écran « Crédits ») ; **pas de NC ni de ND** |
| **Générée photoréaliste** à partir d'un prompt écrit par un agent | ce que les sources libres n'ont pas : héros de fiche, gestes du guide ; toujours après avoir cherché une vraie photo | prompt conservé dans le manifeste pour pouvoir régénérer ; style conforme à la [charte](prompts/visual-charter.md) |
| **Dessin indicatif généré** | portrait de variété en dernier recours, après recherche d’une photo libre et plusieurs tentatives lorsque les sources permettent une reconstitution | prompt, licence `generated`, `indicative: true` et texte alternatif dans le manifeste ; limites consignées dans le dossier de sources ; [charte graphique](../design/charte-graphique.md#2-images) |

Jamais : image sous copyright sans licence, capture d'un site marchand, logo de marque (Plagron,
Root Riot…) autrement que par une photo libre ou une illustration générique « flacon A / flacon B ».

## 2. Où et comment

- Dossier réel (corrigé le 2026-09-23) : `apps/web/public/images/varieties/<id>/<nom>.webp`, servi
  en `/images/varieties/…`. Les autres collections (`guides`, `doctor`, `setups`, `ui`) n'existent
  pas encore ; elles suivront le même chemin, `apps/web/public/images/<collection>/`.
- Format : **WebP**, qualité 80, côté le plus long ramené à 1 200 px par le script (§ 3.1). Pas de
  texte incrusté dans l'image : le texte est rendu par l'app, localisé, en grand.
- Nommage : minuscules, tirets, sens avant style : `hero`, `fruit`, `fruit-cut`, `flower`, `plant`,
  `step-1`, `symptom-lower-leaves`, `leaf-good`, `leaf-bad`.

## 3. Le manifeste

**Réécrit le 2026-09-23** : le format décrit auparavant (objet indexé par chemin, clés `kind`,
`generator`, `generatedAt`, `modified`) n'a jamais existé dans le code. Le format réel est celui du
schéma `packages/content/schemas/images.ts`.

Le manifeste est `packages/content/images.json`. C'est un **tableau d'objets**, un par image.
Exemple copié du fichier :

```json
[
  {
    "path": "bishops-crown/hero.webp",
    "alt": { "fr": "Fruit de Bishop's Crown sur le plant : une couronne à trois ailes plates, sur fond noir" },
    "license": "CC-BY-SA-4.0",
    "author": "Rouibi Dhia Eddine Nadjm",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bishop's_crown_fruit_on_plant.jpg",
    "width": 1096,
    "height": 1200
  }
]
```

| Clé | Obligatoire | Valeur |
| --- | --- | --- |
| `path` | oui | chemin relatif à `apps/web/public/images/varieties/` ; c'est la valeur écrite dans `images.hero`, `images.fruit`… d'une fiche. Unique dans le manifeste |
| `alt` | oui | `{ fr, en? }` — ce qu'on voit, une phrase |
| `license` | oui | **exactement** une de `CC0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC-BY-2.0`, `CC-BY-2.5`, `CC-BY-3.0`, `CC-BY-SA-3.0`, `CC-BY-SA-2.0`, `CC-BY-SA-3.0-DE`, `public-domain`, `generated` (autorisées par le propriétaire le 2026-11-06 pour CC BY 2.0 et 2.5 ; pas « CC BY-SA 4.0 » avec des espaces) |
| `author` | oui | le nom affiché par la source, non vide : c'est ce que montre la pastille CC |
| `sourceUrl` | oui sauf `generated` | l'URL de la page du fichier (pas celle du binaire) |
| `prompt` | oui si `generated` | le prompt réellement utilisé |
| `retired` | non | `true` : image hors charte en attente de remplacement, gardée au manifeste mais jamais affichée par le guide ; on retire la clé quand l'image photoréaliste arrive |
| `width`, `height` | oui | les dimensions du **WebP produit**, pas celles de l'original |

`pnpm validate:content` (jamais `npm run`) vérifie : chaque image citée par une fiche a son entrée
et son fichier sur le disque ; un `path` en double est refusé ; un `author` vide est refusé ; une
licence hors liste est refusée ; une entrée `generated` sans `prompt` et une entrée libre sans
`sourceUrl` sont refusées. Les dimensions sont comparées au fichier réel : un écart est un
**avertissement** (on doit écrire l'entrée avant que le script télécharge l'image), à corriger avec
les valeurs affichées par `pnpm --filter web images`.

Une image du disque sans entrée de manifeste n'est pas détectée aujourd'hui ; le contrôle porte sur
l'autre sens (une fiche qui cite une image sans entrée).

### 3.1 La commande

```powershell
pnpm --filter web images          # télécharge et convertit ce qui manque
pnpm --filter web images --force  # retélécharge tout
```

`apps/web/scripts/build-images.mjs` lit le manifeste, interroge l'**API de Wikimedia Commons**,
vérifie que licence et auteur correspondent à l'entrée, télécharge l'original, réduit le côté le
plus long à 1 200 px, convertit en WebP qualité 80 et écrit dans
`apps/web/public/images/varieties/<path>`. Rien ne se dépose à la main.

**Limite connue** : le script ne sait interroger que Commons. Une URL d'Unsplash ou de Pexels —
pourtant autorisée au § 1 — part quand même vers l'API Commons et échoue. En pratique, on prend
aujourd'hui des fichiers Commons.

## 4. Le pipeline Codex

ChatGPT Codex est le second agent du projet, en charge des illustrations (et, à l'occasion, de code
sur la partie illustration de l'app). Il lit [AGENTS.md](../../AGENTS.md) comme tout agent, puis
[TODO-IMAGES.md](../../TODO-IMAGES.md), la liste des images à produire.

Le cycle :

1. Un agent (Claude Code, en écrivant une fiche) ajoute à `TODO-IMAGES.md` une entrée par image
   manquante : chemin cible, taille, prompt complet, référence de style, statut `todo`.
2. Codex génère l'image, la place au chemin cible au bon format, ajoute au manifeste
   `packages/content/images.json` une entrée `"license": "generated"` **avec son `prompt`**, passe
   le statut à `done`, lance `pnpm validate:content` puis `pnpm --filter web build`, commit.
3. Le rendu se regarde sur le site construit (`pnpm --filter web dev`, `http://localhost:4321/fr/`).
   Une image qui ne convient pas repasse à `todo` avec le motif, et le prompt est corrigé.

Un prompt d'image commence par le style commun de la
[charte graphique](../design/charte-graphique.md) § 2, puis dit le sujet précis, les traits exacts tirés de
la fiche, la lumière et le fond, **« sans texte »**, et le format (vertical / carré / bandeau). Il ne demande jamais une fiche entière.

## 5. Les pictogrammes

Les pictogrammes (cœur, piment, éclair, pousse, panier, soleil, fenêtre, ciseaux, lampe, pot,
flamme, goutte, coche, croix…) ne sont **pas** des images de contenu : ils n'ont donc pas d'entrée
au manifeste. État réel au 2026-09-23 : ce sont des **emoji rendus en CSS**, une règle
`.icon[data-icon='<nom>']::before` par picto dans `apps/web/src/styles/global.css` ; le contenu ne
porte que le **nom** du picto (`"icon": "flame"`), jamais le glyphe. Un nom hors de cette liste
passe la validation et rend une puce vide : la liste est reprise dans
[REDACTION.md](REDACTION.md) et dans `packages/content/__templates__/readme.md`.

Cible (non réalisée) : des SVG pleins et colorés du design system, nets à toute taille et
recolorables par l'accent de la fiche, dessinés ou générés une fois puis versionnés comme du code.

## 6. Audit des nouveaux guides du 4 décembre 2026

L’[audit des guides publiés](../../TODO-IMAGES.md#audit-des-guides-publiés--2026-12-04)
recense **38 images sur 36 pages du guide**. Il couvre les nouveaux gestes de culture, les
diagnostics de Plant Doctor et quatre repères ajoutés à la relecture.

Les images aident à voir un geste, un symptôme ou une différence entre deux états. Les écrans
centrés sur un seuil ou une explication gardent leur chiffre ou leur pictogramme quand il indique
plus directement ce qu’il faut retenir.

Le chapitre Sol vivant et pleine terre montre la texture de la terre, le pied dégagé autour du
paillage et l’espacement des plants.

| Page | Écran | Image |
| --- | --- | --- |
| Qu’est-ce que le living soil ? | Une terre nourrie | [Terre et ver](../../packages/content/images/guide/qu-est-ce-que-le-living-soil/une-terre-nourrie.webp) |
| Pourquoi pailler ? | Un couvercle | [Paillage autour d’un piment](../../packages/content/images/guide/pourquoi-pailler/un-couvercle.webp) |
| Cultiver en pleine terre | Espace tes plants | [Rangée de piments espacés](../../packages/content/images/guide/cultiver-en-pleine-terre/espace-tes-plants.webp) |

Le [manifeste](../../packages/content/images.json) indique pour chaque image son texte alternatif,
ses dimensions et, selon sa provenance, son crédit ou le prompt utilisé.
