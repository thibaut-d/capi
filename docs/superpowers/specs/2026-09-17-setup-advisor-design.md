# Assistant de setup (« Quel setup pour moi ? ») : design

Date : 2026-09-17. Statut : ordre validé le 19 décembre 2026, classement encore proposé. Complète la
[vision](../../product/vision.md), qui suppose que l'utilisateur *a* un setup, et le
[modèle des setups](2026-09-17-growing-setup-model-design.md), qui sait le décrire. Ici : l'aider
à **choisir** avant de l'avoir, en fonction de ses contraintes et de ses envies, en lui disant
franchement où ça coince.

## 1. Le problème

Le débutant copie ce qu'il a lu. Le propriétaire l'a vécu : une tente dans un dressing « parce
qu'il faut une tente », des petits pots textiles qui sèchent et perdent leur volume par les bords,
une table à marée copiée d'une technique coco mais avec de la terre, des pots plus grands mais
des engrais chers et un dosage chronophage — puis, enfin, un bac 80 × 80 × 40 en sol vivant dans
la tente 100 × 100 : temps divisé par dix, coûts aussi, plus d'engrais achetés. Et pour son fils,
l'inverse : 150 × 40 × 45 cm dans le salon, quatre piments taillés à 30 cm, donc coco et petits
pots, avec une alimentation par mèches pour ne pas dépendre de l'arrosage.

Chaque choix est un **compromis entre des envies qui se contredisent** (bio et peu d'entretien
*et* petit pot ; excellents piments *et* minimum de matériel *et* derrière une fenêtre). L'app doit
rendre ces compromis visibles, pas les cacher derrière un score.

## 2. Deux entrées, un moteur

- **Le comparatif** (guide) : tout voir d'un coup — les archétypes de setups sur les mêmes
  critères (place, coût de départ, coût de fonctionnement, temps par semaine, compétence, bio
  possible, rendement, autonomie d'arrosage, dépend des saisons, adapté à un enfant). Pour ceux qui
  veulent comprendre avant de choisir.
- **L'assistant** (feature) : répondre à des questions simples, recevoir deux ou trois setups
  candidats **expliqués**, avec les concessions demandées, et pouvoir dire « non, je garde ça » pour
  voir ce que ça change. Pour ceux qui veulent qu'on les guide.

Les deux lisent les mêmes données : les **archétypes** de setup, qui sont du contenu.

## 3. Les archétypes (`content/setups/<id>.json`)

Les modèles de setup existent déjà (16 cas + ceux ajoutés depuis). Chacun gagne un **profil**
qui permet de le comparer et de le recommander :

```jsonc
{
  "id": "led-shelf-coco-wick",
  "name": { "fr": "Étagère LED, coco et mèches" },
  "story": "retour-etagere-salon",              // page « retour d'expérience » liée (optionnel)
  "blocks": { /* Setup pré-rempli */ },
  "profile": {
    "space":        { "footprintCm": [150, 40], "heightCm": 45, "kind": "indoorShelf" },
    "costStart":    2,                          // 0 gratuit · 1 < 50 € · 2 < 200 € · 3 < 500 € · 4 plus
    "costRun":      1,                          // par saison : électricité, engrais, substrat
    "timePerWeek":  2,                          // 0 rien · 1 < 15 min · 2 < 1 h · 3 plus
    "skill":        2,                          // 1 enfant guidé · 2 débutant attentif · 3 confirmé
    "organic":      "partial",                  // yes | partial | no  (coco + engrais minéral = partial)
    "yield":        2,                          // 1 quelques fruits · 2 correct · 3 abondant
    "waterAutonomyDays": 7,                     // sans intervention
    "seasonBound":  false,                      // dépend de la saison extérieure
    "kidFriendly":  true,
    "needs":        ["led", "power", "indoorSpace"],
    "givesUp":      ["bigPlants", "livingSoil"]
  },
  "tradeoffs": [
    { "fr": "Coco = arrosage régulier ou mèches ; sans mèches, quotidien en été" },
    { "fr": "Hauteur 45 cm = taille obligatoire, variétés compactes seulement" }
  ],
  "pitfalls": [
    { "fr": "Pots textiles : sèchent par les bords, volume perdu — préférer le plastique ici" },
    { "fr": "Sans runoff, la coco accumule les sels : rincer par le haut toutes les 2–3 semaines" }
  ]
}
```

Le profil est rempli par le rédacteur (sources : les [setups observés chez les passionnés](../../content/setups-from-the-field.md),
les retours d'expérience du propriétaire, le [catalogue de sources](../../content/sources-catalogue.md)) ;
les valeurs sont des niveaux, pas des mesures. Chaque archétype cite au moins un setup réel qui
le fait marcher.

## 4. Le moteur (`domain/advise/`)

**Entrées** — ce que l'utilisateur dit, en quelques questions, toutes optionnelles :

- *contraintes* : où (intérieur, fenêtre, balcon, jardin, serre), place disponible (petit / moyen /
  grand, ou dimensions), hauteur, accès à l'extérieur l'été (oui / non / parfois), électricité et
  LED acceptées (oui / non / si nécessaire), budget de départ, budget de fonctionnement, temps par
  semaine, absences (vacances), enfants ou animaux ;
- *envies* : bio, goût, peu d'entretien, pas cher, beaucoup de fruits, plantes compactes,
  spectaculaire, pour un enfant, expérimenter — avec une **priorité** (1 à 3) ;
- éventuellement les variétés qu'il a en tête ou en stock (Mes graines).

**Deux étages, comme le moteur de variétés** : *faisabilité* (l'archétype tient-il dans les
contraintes : place, hauteur, LED refusée, budget) puis *adéquation aux envies* (le profil sert
chaque envie pondérée par sa priorité). Un `no` de faisabilité écarte l'archétype — mais on le
garde dans une liste « si tu acceptais… ».

**Sortie** — deux ou trois candidats, chacun avec :

- un verdict expliqué (« Bac sol vivant en tente : ✅ bio · ✅ très peu d'entretien · ✅ pas cher
  à l'usage · ⚠️ 200–300 € au départ · ❌ prend 1 m² ») ;
- ses **concessions** (`givesUp`) et ses pièges ;
- et, quand une envie forte est contredite par une contrainte, une **question de négociation**
  plutôt qu'un silence :

  > « Tu veux du bio et peu d'entretien, mais un petit pot. Le sol vivant a besoin de volume.
  > Tu accepterais plus de place au sol ? »
  >
  > « Tu veux d'excellents piments avec un minimum de matériel derrière ta fenêtre. Tu peux les
  > sortir l'été ? Sinon, une LED ? Ou une variété faite pour ça, un peu moins bonne — Siberian
  > Indoor, par exemple ? »

  La question propose les issues : lever la contrainte, baisser l'envie, ou **changer de variété**
  (le moteur de variétés prend le relais avec le setup candidat).

**Règles** : le moteur ne déduit jamais une contrainte non dite ; « je ne sais pas » laisse
l'archétype possible ; les questions de négociation sont générées par des **règles de conflit**
écrites dans le contenu (`content/advice/conflicts.json` : condition sur envies + contraintes →
texte de question + options), pas codées en dur ; chaque candidat lie ses pages (comparatif,
retour d'expérience, parcours contextuel).

## 5. Ce que le guide apporte

Pages ajoutées au [plan](../../content/guide-plan.md) : *Quel setup pour moi ?* (le comparatif),
*Comparer les setups : place, coût, temps, bio, rendement* (la matrice), *Les erreurs classiques de
setup*, *Copier une technique d'un autre substrat : les pièges*, *Pots textiles : quand oui, quand
non*, *Table à marée : pour la coco, pas pour la terre*, *Concevoir une alimentation par mèches sous
une étagère basse*, et deux **retours d'expérience** : *De la tente dans le dressing au bac sol
vivant* et *Quatre piments sur l'étagère du salon*. Les retours d'expérience sont des pages de
type `story` : chronologie (ce que j'ai fait → ce qui s'est passé → ce que j'ai changé), à la
première personne, sans prétendre à la règle générale ; ils s'appellent depuis l'archétype qu'ils
illustrent.

## 6. Place dans le produit

Feature **15 — Assistant de setup**, après le socle, avant ou avec la feature 4 (setups) : c'est
son point d'entrée naturel (« je n'ai pas encore de setup → aide-moi à choisir → voici ton setup
pré-rempli »). Le socle prépare : le champ `profile` dans le schéma des modèles de setup, et le type
de page `story`.

## 7. Ordre validé le 19 décembre 2026

Décision du propriétaire — **lieu, place, contraintes**. Commencer par le lieu
pour écarter les questions inutiles. Ne demander une hauteur disponible que si
le plant rencontre une limite. Garder les réponses quand on revient en arrière.

Première application dans le formulaire de création, à la demande. Les trois
étapes préparent un formulaire modifiable. L’enregistrement reste explicite.
Distinguer ce parcours du classement des installations qui demande plusieurs
profils comparables.

    [Me guider en 3 étapes]
    1 sur 3 · Où veux-tu cultiver ?
    [Balcon en plein air] [Jardin en plein air] [Fenêtre] [Étagère] [Tente]
    Lieu                 Balcon
    Environnement        Plein air
    [Continuer]

    2 sur 3 · Quelle place as-tu ?
    Contenant            Pot
    Volume               [     ] L
    [Retour] [Continuer]

    3 sur 3 · Quelles contraintes veux-tu garder ?
    Lumière              Soleil
    [Sans lampe, au soleil] [Sans lampe, à la fenêtre]
    [Retour] [Revoir mes choix]

Le choix d’un raccourci de lieu ne tranche pas la question de la lumière.
Afficher la source et permettre de la remplacer à la troisième étape.
Laisser le formulaire direct accessible. Aucune suggestion de coût, de rendement
ou d’autonomie ne se déduit d’un seul modèle.

## 8. Non décidé

Les questions complémentaires, la pondération et la liste des règles de conflit (une dizaine
au départ, tirées des cas du propriétaire) ; l'écran.
