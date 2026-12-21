# 21 décembre · Conserver une saisie dans Mon jardin

Sur téléphone, quelqu’un revient au formulaire après avoir cherché le volume
de son pot. Même si la connexion vient de revenir, il doit retrouver son texte.

    Mise à jour prête
    Enregistre tes changements avant de recharger.
    [Continuer ma saisie]
    [Recharger maintenant]

Utiliser le dialogue du navigateur avec les couleurs du jardin, la police
de lecture et deux actions superposées à 320 px. La première et la touche
Échap ferment le dialogue sans recharger. La nouvelle version est déjà
installée et sera utilisée à la prochaine ouverture. Laisser le rechargement
automatique quand personne n’a commencé de saisie.

    Guide · Titre de la prochaine étape
    Bientôt

Une page en préparation affiche son titre et son statut. Le résumé destiné
à la rédaction reste hors du parcours, du HTML visible et des métadonnées.
Les 704 pages déjà publiées lors de la revue précédente gardent leurs résumés.

Pour les autres plantes, compter séparément les notices et les sujets du
référentiel. Repérer les recoupements entre dossiers avant de proposer les
entrées du sélecteur. Aucun déplacement de source.

## Relecture des captures mobiles

Dans les références Windows à 390 × 844, la ville est le seul champ initial.
À Lyon les cinq critères et la première photo tiennent au-dessus de la barre
fixe. La suite de la première carte demande de défiler. Sur la fiche, le
calendrier extérieur et la hauteur insuffisante de l’étagère sont distincts.
Les captures ne permettent pas de comparer deux rangs. Le tri dans
`rank.ts` départage à effort égal par goût si le lecteur l’a choisi, sinon
par productivité. Conserver cette règle. Selon le § 5.1, une saison inconnue
empêche la meilleure appréciation mais peut laisser « Adaptée » si un autre
critère est favorable. Modifier ce plafond reste une décision produit.

Vérification sur l’index de production du 21 décembre. Sur 1 422 fiches
hors familles, 104 variétés et cinq fiches d’information n’ont pas de
besoin de saison calculé. Aucune de ces 109 entrées n’a de besoin de
chaleur renseigné. Les deux critères extérieurs restent donc inconnus
ensemble. Le cas redouté de verdict favorable fondé sur la chaleur seule
ne se présente pas dans ce catalogue.

## Indexation

Le catalogue et sa fiche doivent être explorables et atteindre 90 en SEO.
Exception documentée pour le jardin personnel, où l’indexation est interdite.
La navigation automatisée et le contrôle de publication exigent `noindex`.
Lighthouse bloque séparément sur les autres critères SEO du jardin, dont
les titres, les descriptions, les liens, le code HTTP et le fichier robots.
Les budgets de performance et d’accessibilité restent communs.

## Recherche dans le catalogue

    Sibirischer Hauspaprika
    Siberian Indoor Pepper · une seule fiche

Le nom allemand figure déjà dans la fiche et ses preuves. Rattacher les
graphies des catalogues à la fiche existante, conserver les observations
et distinguer le rapprochement des noms d’une identité génétique prouvée.

## Révision des climats

    Ville · Pays · Station · Zone · Saison · Hiver · Pluie connue ou inconnue

L’agent doit pouvoir vérifier le classement historique sur les normales
locales sans requête réseau. Une température mensuelle manquante empêche
le classement. Une pluie inconnue ne vaut jamais zéro. Réserver ces zones
au rapport de vérification, sans changer les verdicts du jardin.

## Contrôles reproductibles

- `pnpm --silent --filter @capi/refs climate:classify` donne un JSON par
  lot de cinq fichiers. Sur 1 148 entrées, 479 sont sans station exploitable.
  Parmi les 669 classées, 156 conservent une pluie inconnue.
- `node scripts/index-fiches-guide.mjs tmp/fiches.html` crée un sommaire
  local dans un nouveau fichier. Les cinq familles de lecture regroupent
  les seize chapitres, avec un renvoi commun pour les racines. Les annexes
  restent à part. Les 1 989 lignes de relecture et les 36 sujets des
  [autres cultures](../content/inventaire-autres-cultures.md) couvrent les
  2 025 sujets. Cinq anciens dossiers absents, représentant sept notices,
  renvoient à leurs fiches relues. Ce classement conserve les dossiers
  composites et les originaux. Il reste à identifier chaque planche de
  ces dossiers pour la mise en pages du grand PDF.
- `node scripts/complete-variety-sources.mjs` indique les dossiers anciens
  qui ont une fiche validée avec une espèce ou une origine. Le 21 décembre,
  ajout de huit lignes à chacun de 217 dossiers. Deuxième passe à zéro.
  Le décompte historique de 239 a évolué. Sur 242 sans la rubrique au
  départ, les 25 restants n’ont pas de fiche publiée.
- `node scripts/check-variety-ids.mjs` contrôle également les noms
  [ambigus](../content/varieties-excluded.json). Quatre noms partagés
  par dix fiches sortent des alias à destination unique. Aucun ne servait
  d’identifiant dans les preuves ou les notes. Ne pas les réintroduire
  par ordre de lecture des catalogues.

## Les 25 dossiers sans fiche parmi les anciens

Les [onze réserves des annexes](../content/annexes-catalogue.tsv) concernent
Ají Mono, Capsicum chinense, Corazón de Paloma Amarillo, Erjingtiao, F7
321290-5-2-2-1-4B, Maamouri, Pulaipila Putih, Rocoto Big Brown, Rocoto Brown,
Rocoto Peru et Roulette F1. Garder les motifs de chaque ligne.

Pour les quatorze autres, les dossiers d’origine et le
[journal de rédaction](../content/variety-factory-log.md) permettent ce tri.

- **Taxonomie** · Capsicum annuum var. minimum désigne un taxon.
- **Identité ou forme à distinguer** · Ata Small, Golden Limon, Jasmina White,
  Riot, Pequin de Ischia et X-Strain. Les observations derrière une vitre ne
  suffisent pas à identifier une lignée.
- **Sélections et accessions** · Rocoto CAP 1492, Rocoto M2, Rocoto Vasco
  Strain et Super Chinense Yellow. Conserver les codes et témoignages séparés.
- **Vérifier le produit exact** · Dedo de Mocha, Žitava Sweet Paprika et
  Super Chilli. Le relevé de Super Chilli contient des produits sans rapport
  avec une variété de ce nom. Ne pas déduire une absence du commerce.
