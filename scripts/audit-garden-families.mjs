// Usage depuis la racine : node scripts/audit-garden-families.mjs
// Pistes éditoriales seulement. Ni appartenance automatique ni écriture dans le catalogue.
import { readFileSync, readdirSync } from 'node:fs';

const dir = 'packages/content/varieties';
const varieties = readdirSync(dir).filter((file) => file.endsWith('.json')).sort()
  .map((file) => JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'))).filter((v) => v.kind === 'variety');
const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\b7pot\b/g, '7 pot').replace(/\bnu mex\b/g, 'numex');
const families = ['Rocoto', '7 Pot', 'NuMex', 'Ají Fantasy', 'Sugar Rush', 'Starfish', 'Scotch Bonnet',
  'Bhut Jolokia', 'Naga', 'Habanero', 'Jalapeño', 'Cayenne', 'Black'];
console.log('motif\tstatut\tnoms principaux\talias seuls\tidentifiants par nom\tidentifiants par alias seul');
for (const family of families) {
  const match = (text) => (` ${normalize(text)} `).includes(` ${normalize(family)} `);
  const direct = varieties.filter((v) => match(v.name.fr)).map((v) => v.id);
  const aliases = varieties.filter((v) => !match(v.name.fr) && v.aliases?.some(match)).map((v) => v.id);
  console.log([family, family === 'Black' ? 'témoin couleur' : 'à examiner', direct.length, aliases.length,
    direct.join(', '), aliases.join(', ') || '—'].join('\t'));
}
