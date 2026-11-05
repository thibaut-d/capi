// Écrit dans TODO-IMAGES.md les prompts photoréalistes des images encore hors charte (charte graphique § 2).
// Chaque prompt vient des données de la fiche : couleur, forme, taille du fruit, port et hauteur de la plante.
// Usage : node scripts/build-photoreal-prompts.mjs [fichier.json des images réglées autrement, tableau de { kind, id }]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const covered = process.argv[2] && existsSync(process.argv[2]) ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : [];
const isCovered = (kind, id) => covered.some((c) => c.kind === kind && c.id === id && (c.slot ?? 'hero') === 'hero');

const STYLE = "Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas d'aquarelle, pas de rendu 3D, pas d'aspect plastique, pas d'enfant.";
const SCALE_GUIDE = "Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature.";

const images = JSON.parse(read('packages/content/images.json'));
const manifest = new Map(images.map((i) => [i.path, i]));
const photoreal = (entry) => entry && (entry.license !== 'generated' || (entry.prompt ?? '').toLowerCase().startsWith('use case: photorealistic'));

// ---- Variétés : celles dont le héros n'est ni une photo libre ni du photoréaliste.
const tracked = execFileSync('git', ['ls-files', 'packages/content/varieties'], { cwd: root, encoding: 'utf8' }).split('\n').filter((f) => f.endsWith('.json'));
const fr = (x) => x?.fr ?? '';
const varietyEntries = [];
const undocumented = [];
for (const file of tracked) {
  const v = JSON.parse(read(file));
  if (v.kind !== 'variety' || isCovered('variety', v.id) || photoreal(manifest.get(v.images?.hero))) continue;
  const species = v.chili?.species ? `Capsicum ${v.chili.species}` : 'Capsicum';
  const colour = fr(v.fruit?.color?.text);
  const shape = fr(v.fruit?.shape?.text);
  const size = fr(v.fruit?.sizeCm?.text);
  const habit = fr(v.plant?.habit?.text);
  const height = v.plant?.heightCm?.range ? `${v.plant.heightCm.range[0]} à ${v.plant.heightCm.range[1]} cm` : '';
  const missing = [!colour && 'couleur', !shape && 'forme', !size && 'taille'].filter(Boolean);
  if (missing.length) undocumented.push(`${v.id} (${missing.join(', ')})`);
  const traits = [
    colour && `Couleur du fruit : ${colour}.`,
    shape && `Forme du fruit : ${shape}.`,
    size && `Taille du fruit : ${size}.`,
    habit && `Port de la plante : ${habit}.`,
    height && `Hauteur de la plante : ${height}.`,
  ].filter(Boolean).join(' ');
  const scale = size
    ? `Proportions réalistes : chaque fruit mesure bien ${size}, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature.`
    : "Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature.";
  varietyEntries.push(`### ${v.id}/hero.webp
- Statut : todo
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre \`images.hero\` à \`${v.id}/hero.webp\` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : ${STYLE} Sujet : des fruits du piment « ${fr(v.name)} » (${species}) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. ${traits} ${scale}
`);
}

// ---- Guide : le sujet écrit à la main pour le dessin s'il existe, sinon la description de l'image.
const todo = read('TODO-IMAGES.md');
const subjects = new Map();
for (const m of todo.matchAll(/^### (guide\/\S+\.webp)\n(?:(?!^### )[\s\S])*?^- Prompt : \[style commun\] (.+)$/gm)) subjects.set(m[1], m[2]);
const adultHands = (t) => t
  .replace(/[Dd]eux mains d'enfant/g, "Deux mains d'adulte")
  .replace(/[Uu]ne main d'enfant/g, "Une main d'adulte")
  .replace(/mains? d'enfant/g, (m) => (m.startsWith('mains') ? "mains d'adulte" : "main d'adulte"))
  .replace(/doigts d'enfant/g, "doigts d'adulte")
  .replace(/, comme une vue en tranche/g, ", en coupe réaliste comme une photo de pot scié");
const guideEntries = [];
for (const entry of images) {
  if (!entry.path.startsWith('guide/') || photoreal(entry) || isCovered('guide', entry.path)) continue;
  const subject = adultHands(subjects.get(entry.path) ?? entry.alt.fr);
  guideEntries.push(`### ${entry.path}
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé \`retired\` si elle est présente
- Prompt : ${STYLE} Sujet : ${subject} ${SCALE_GUIDE}
`);
}

const START = '<!-- prompts-photoreal:debut -->';
const END = '<!-- prompts-photoreal:fin -->';
const block = `${START}
## Lot photoréaliste du 2026-11-05 (généré par \`scripts/build-photoreal-prompts.mjs\`)

**${guideEntries.length + varietyEntries.length} images à produire : ${guideEntries.length} pour le guide, ${varietyEntries.length} fiches de variétés.** Une vraie photo libre a déjà été cherchée sur Wikimedia Commons, sans résultat retenu. Toutes les images sont **photoréalistes, avec des proportions réalistes** : on les relit à l'œil avant livraison et on refuse un fruit géant, une main déformée, un piment qui ne ressemble pas à sa fiche, ou le moindre texte.

${undocumented.length ? `Fiches sans donnée complète sur le fruit, où l'image ne pourra pas être vérifiée : relire avec prudence. ${undocumented.join(' ; ')}.\n\n` : ''}Dépôt : variétés dans \`apps/web/public/images/varieties/<chemin>\`, guide dans \`packages/content/images/<chemin>\`. Manifeste : \`"license": "generated"\` avec le prompt réellement utilisé. Puis \`pnpm validate:content\` et \`pnpm --filter web build\`.

### Commencer par ce pilote

Livrer d'abord les trois premières images de chaque liste, les comparer à \`docs/design/reference/charte-2026-11/\`, et régler le prompt avant de lancer le reste.

## Guide : ${guideEntries.length} images

${guideEntries.join('\n')}
## Fiches de variétés : ${varietyEntries.length} images

${varietyEntries.join('\n')}${END}`;

const anchor = "## Format d'une entrée";
let next;
if (todo.includes(START)) next = todo.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block);
else {
  const at = todo.indexOf(anchor);
  // Le lot vient après le format d'une entrée, avant l'historique.
  const after = todo.indexOf('\n## ', at + anchor.length);
  next = `${todo.slice(0, after + 1)}${block}\n\n${todo.slice(after + 1)}`;
}
writeFileSync(join(root, 'TODO-IMAGES.md'), next);
console.log(`guide ${guideEntries.length}, variétés ${varietyEntries.length}, données incomplètes ${undocumented.length}`);
