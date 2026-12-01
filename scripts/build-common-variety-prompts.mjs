// Écrit dans TODO-IMAGES.md le lot « variétés courantes sans image » (décision du propriétaire du
// 2026-12-01) : une entrée par variété courante (au moins trois semenciers) qui n'a toujours ni photo
// libre ni image générée, dans l'ordre de priorité (semenciers, puis facilité, puis goût). Chaque
// prompt suit le style commun de la charte (§ 2) et décrit le fruit d'après la fiche.
// Usage : node scripts/build-common-variety-prompts.mjs
// Relancer après chaque livraison : les variétés qui ont reçu une image sortent de la liste.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
// Le texte visible seulement : les parenthèses de citation de vendeur (« (Vendeur : « … ») ») sont du
// bruit pour un générateur d'images, et un risque de texte dans l'image (REDACTION.md § 7.9).
const plain = (t) => t.replace(/\s*\([^()]*[«"“][^()]*\)/g, '').replace(/\s+([,.;])/g, (m, c) => (c === ';' ? ' ;' : c)).replace(/\s{2,}/g, ' ').trim();
const fr = (x) => plain(x?.fr ?? '');

// Le style commun de la charte (§ 2), recopié sans raccourci.
const STYLE = "Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant.";

const dir = join(root, 'packages/content/varieties');
const rows = [];
for (const f of readdirSync(dir)) {
  const v = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  if (v.kind !== 'variety' || v.market?.tier !== 'common' || v.images?.hero) continue;
  rows.push(v);
}
const score = (v, k) => v.scores?.[k]?.score ?? 0;
rows.sort((a, b) => (b.market?.suppliers?.length ?? 0) - (a.market?.suppliers?.length ?? 0)
  || score(b, 'ease') - score(a, 'ease') || score(b, 'taste') - score(a, 'taste') || fr(a.name).localeCompare(fr(b.name)));

const entries = rows.map((v, i) => {
  const species = v.chili?.species ? `Capsicum ${v.chili.species}` : 'Capsicum';
  const colour = fr(v.fruit?.color?.text);
  const shape = fr(v.fruit?.shape?.text);
  const size = fr(v.fruit?.sizeCm?.text);
  const habit = fr(v.plant?.habit?.text);
  const traits = [
    colour && `Couleur du fruit : ${colour}.`,
    shape && `Forme du fruit : ${shape}.`,
    size && `Taille du fruit : ${size}.`,
    habit && `Port de la plante : ${habit}.`,
  ].filter(Boolean).join(' ');
  const scale = size
    ? `Proportions réalistes : chaque fruit mesure bien ${size}, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature.`
    : "Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature.";
  return `### ${v.id}/hero.webp
- Statut : todo — priorité ${i + 1} sur ${rows.length} (${v.market?.suppliers?.length ?? 0} semenciers)
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Vérifier avant livraison : couleur, forme, taille et port conformes à la fiche (\`fruit\`, \`plant\`) ; refuser une image qui montre un autre piment
- Après livraison : \`images.hero\` = \`${v.id}/hero.webp\` dans la fiche, entrée \`"license": "generated"\` avec ce prompt au manifeste
- Prompt : ${STYLE} Sujet : des fruits du piment « ${fr(v.name)} » (${species}) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. ${traits} ${scale}
`;
});

const START = '<!-- prompts-courantes:debut -->';
const END = '<!-- prompts-courantes:fin -->';
const block = `${START}
## Variétés courantes sans image — décision du 2026-12-01

Décision du propriétaire : rattraper d'abord les variétés **courantes** (vendues par au moins trois
semenciers), les plus cherchées et les mieux documentées. Pour chacune, une vraie photo libre de
Wikimedia Commons a d'abord été cherchée (charte § 2) ; les entrées ci-dessous sont celles qui n'en ont
pas. Les spécialités rares gardent leur nom en grand (charte § 2 « Sans image ») tant que leur fiche
n'est pas assez précise pour une image fidèle. Liste régénérée par
\`node scripts/build-common-variety-prompts.mjs\` : ${rows.length} variétés restent à illustrer.

${entries.join('\n')}${END}`;

const todo = read('TODO-IMAGES.md');
const next = todo.includes(START)
  ? todo.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block)
  : `${todo.trimEnd()}\n\n${block}\n`;
writeFileSync(join(root, 'TODO-IMAGES.md'), next);
console.log(`${rows.length} variétés courantes sans image écrites dans TODO-IMAGES.md`);
