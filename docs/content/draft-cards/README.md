# Descriptions des fiches brouillon

Un fichier JSON par fiche unique de `tmp/fiches chat gpt en vrac/` (733 au 2026-09-18, hors
`_doublons/`), produit par des sous-agents Claude (Sonnet) à partir de l'image. Ces descriptions
servent d'**inspiration structurée** pour rédiger les pages du guide dans notre design system :
elles disent ce que la fiche montre, comment elle est découpée, à quel point elle est peu textuelle,
et ce qu'il faut garder ou éviter. Elles ne sont pas du contenu final.

Nom du fichier : le nom de l'image sans préfixe de format ni extension, en slug
(`quel-paillage-pour-un-sol-vivant.json`). Index : [index.md](index.md), généré.

## Schéma (tous les champs obligatoires ; `[]` ou `""` si rien)

```jsonc
{
  "source_file": "Mobile Quel paillage pour un sol vivant _.png",
  "format": "Mobile",                       // "Mobile" (allongé) | "A4" | "paysage" | "carré"
  "title": "Quel paillage ? Protecteur ou nutritif ?",
  "subtitle": "Living soil — deux rôles complémentaires",
  "charter": "creme-pinceau",               // "creme-pinceau" (fond crème, bandeaux rouges/verts au pinceau — la charte du produit)
                                            // | "enfant-cadres" (cadres colorés, style enfant) | "autre"
  "family": "living-soil",                  // germination | jeunes-plants | racines | contenants | lumiere | climat | eau
                                            // | ph-ec | nutrition | terreau | coco | living-soil | hydroponie | pleine-terre
                                            // | environnements | taille-conduite | fleurs-pollinisation | fructification
                                            // | recolte-conservation | cuisine | securite | diagnostic | maladies-ravageurs
                                            // | materiel | reproduction | science-piquant | biologie | botanique | histoire
                                            // | variete | collection | autre
  "plan_page_guess": "Choisir son paillage", // titre de la page du plan (docs/content/guide-plan.md) que la fiche illustre, ou ""
  "summary": "Distingue paillage carboné (protéger) et nutritif (nourrir), recommande d'associer les deux.",
  "sections": [
    {
      "heading": "Paillages carbonés",
      "block_type": "keyPoints",            // definition | steps | stepGrid | stageTable | dosageTable | doDont | keyPoints
                                            // | materials | formula | examples | important | progression | scale | monthCalendar
                                            // | rankingTable | map | crossSection | comparison | story | hero | infoRows | ratingRows
                                            // | tintedPanel | tagline | autre
      "items": [
        { "icon": "feuille", "keyword": "Feuilles sèches", "value": "" },
        { "icon": "coche", "keyword": "Décomposition lente", "value": "" }
      ],
      "notes": "trois photos de matières à gauche, liste de coches à droite"
    }
  ],
  "images": [
    { "subject": "plant de piment paillé de feuilles mortes", "style": "photo réaliste", "placement": "héros en haut" },
    { "subject": "coupe du bac : matières vertes, paillage carboné, sol vivant, vers", "style": "schéma", "placement": "avant-dernière section" }
  ],
  "text_density": {
    "word_count_estimate": 140,
    "longest_text_block_words": 18,
    "verdict": "faible"                     // "très faible" | "faible" | "moyenne" | "élevée"
  },
  "key_messages": ["Carboné = protéger", "Nutritif = nourrir", "Associer brun + vert", "Sol toujours couvert"],
  "keep": ["l'opposition protéger / nourrir en deux bandeaux de couleur", "la coupe du bac en trois couches"],
  "avoid": ["l'encart 'idée reçue' est le seul paragraphe : à réduire en une ligne"],
  "issues": [],                             // texte illisible, caractères parasites, chiffres douteux, contradiction avec le plan
  "language": "fr"
}
```

### Champs de tri des nouveaux lots

Les 727 descriptions du corpus 2026-09-18 restent valides sans changement. Toute description d'un
lot ultérieur ajoute les trois champs suivants. Ils lient le fichier au manifeste d'entrée et
séparent le rangement documentaire des décisions sur le futur guide.

```jsonc
{
  "batch": "2026-10-10-downloads",
  "source_sha256": "<64 caractères hexadécimaux minuscules>",
  "sorting": {
    "visual_reviewed": true,                // l'image a réellement été ouverte ; le nom seul ne suffit pas
    "canonical_subject": "equilibre-air-eau-substrat",
    "editorial_value": "utile",            // utile | évidente | hors sujet
    "variant_group": "equilibre-air-eau-substrat",
    "primary_target": {
      "kind": "existing-page",             // existing-page | new-subject | variety | computed-collection | unclassified
      "domain": "11-terreau",               // dossier de domaine, varietes, collections ou _a-classer
      "subject": "equilibre-air-eau-substrat"
    },
    "related_subjects": ["porosite-du-substrat"],
    "merge_candidate": {
      "subject": "structure-et-porosite-du-substrat",
      "reason": "Ces deux sous-sujets pourraient former un seul écran dans l'application."
    },
    "thematic_catalogue": null              // ou { "id": "matieres-premieres-substrat", "label": "Matières premières du substrat" }
  }
}
```

`canonical_subject`, `variant_group`, `primary_target.subject`, les sujets liés et les identifiants
de catalogue sont des slugs stables. Une fiche `évidente` est conservée dans son sujet, mais ne peut
pas créer seule une page du plan. `new-subject` crée un dossier documentaire hors plan ; ce n'est
pas encore une décision de modifier `guide-plan.md`. Une fiche composite a un seul
`primary_target` et cite ses autres sujets dans `related_subjects`, sans copie de l'image.

## Règles pour l'agent qui décrit

- Décrire ce qui est **vu**, pas ce qu'on sait du sujet. Ne pas inventer de sections.
- Ouvrir chaque image : `sorting.visual_reviewed` ne vaut `true` qu'après lecture visuelle, jamais
  après une classification fondée uniquement sur le nom du fichier ou un OCR.
- Les `items` reprennent le texte de la fiche en mots-clés courts, dans l'ordre d'affichage ;
  `icon` décrit le picto en un mot.
- `block_type` : choisir le type le plus proche dans la liste ; `autre` si rien ne colle, avec
  le format décrit dans `notes`.
- `text_density` : estimation honnête ; `élevée` dès qu'il y a des paragraphes de 3 lignes ou plus.
- `keep` / `avoid` : au regard de la charte (une colonne, PICTO + MOT-CLÉ + VALEUR, 3 à 5 informations
  par section, jamais de bloc de 3 lignes, jamais infantilisant).
- `issues` : signaler les caractères parasites de génération, les textes tronqués, les valeurs
  manifestement fausses.
- Un JSON valide par fiche, rien d'autre dans le fichier.

Pour les gros lots déjà figés par manifeste, `scripts/build-reviewed-draft-card-batch.py` transforme
un registre TSV de revue visuelle en descriptions compactes. Le registre porte les décisions
humaines de sujet, famille, destination, valeur éditoriale et groupe de variantes ; le script ne
les infère pas de l'OCR. Il résout les collisions de noms par un suffixe d'empreinte et le contrôle
`scripts/check-draft-cards.mjs` reste obligatoire après chaque lot.

## Simuler puis verser un lot

Le trieur consomme le manifeste figé et la table de routage auditée. Sans `--apply`, il vérifie
toutes les empreintes, descriptions, routes et destinations sans déplacer de fichier. Le rapport
JSON contient les totaux par domaine et par sujet ainsi que chaque opération prévue.

```powershell
node scripts/sort-draft-cards.mjs `
  --manifest tmp/draft-cards-2026-10-10-manifest.json `
  --routing docs/content/draft-card-routing.json `
  --target sources/guide `
  --report tmp/draft-card-sort-plan.json
```

Le mode `--descriptions <dossier> --source <dossier>` accepte aussi un répertoire qui ne contient
qu'un lot moderne (`batch`, `source_sha256`, `sorting`). Le script refuse une route ambiguë, une
empreinte différente, une description ou image absente, deux destinations identiques et tout
écrasement. `--apply` copie d'abord toutes les images et descriptions sans écraser, vérifie les
copies, puis retire les images du dossier source.
