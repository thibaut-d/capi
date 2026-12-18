// Usage depuis la racine : node scripts/build-family-candidates.mjs > docs/content/variety-families.json
// Inventaire éditorial, jamais lu par le site. Les formes commerciales ne créent pas de fiches.
import { readFileSync, readdirSync } from 'node:fs';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const { ids } = read('docs/content/variety-ids.json');
const { lineages, updated } = read('docs/content/seed-catalogues-lineages.json');
const dir = 'packages/content/varieties';
const cards = new Map(readdirSync(dir).filter((file) => file.endsWith('.json')).sort()
  .map((file) => read(`${dir}/${file}`)).filter((v) => v.kind === 'variety').map((v) => [v.id, v]));
const aliases = new Map(Object.entries(ids).flatMap(([id, entry]) => entry.aliases.map((name) => [name, id])));
const canonical = (id) => Object.hasOwn(ids, id) ? id : aliases.get(id);
const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\b7\s*po[dt]\b/g, '7 pot').replace(/\bnu mex\b/g, 'numex');
const names = Object.entries(ids).map(([id, item]) => {
  const card = cards.get(id);
  const primary = [id, item.name, card?.name.fr].filter(Boolean).map(normalize);
  const secondary = [...item.aliases, ...card?.aliases ?? []].map(normalize);
  return { id, primary, secondary };
});
const distinct = (list) => [...new Set(list)].sort();
const types = ['Rocoto', 'Habanero', 'Scotch Bonnet', 'Jalapeño', 'Cayenne', 'Pasilla', 'Piquillo', 'Friggitello', 'Bode', 'Cheiro', 'Starfish'];
const series = ['NuMex', 'Sugar Rush', 'Fadda', 'Khang Starr', 'Ají Fantasy', 'Testanera', 'MAMP', 'Drax'];
const crosses = ['7 Pot', 'Bhut Jolokia', 'Naga', 'Scorpion', 'Reaper', 'Bhutlah', 'BBG'];
const controls = ['Black', 'Red', 'Ají', 'Trinidad'];
function count(label, hypothesis) {
  const token = ' ' + normalize(label) + ' ';
  const match = (text) => (' ' + text + ' ').includes(token);
  const candidates = names.filter((entry) => entry.primary.some(match) || entry.secondary.some(match));
  const candidateIds = new Set(candidates.map((entry) => entry.id));
  const records = lineages.filter((row) => candidateIds.has(canonical(row.id)));
  const forms = distinct(records.flatMap((row) => row.forms.map((form) => canonical(row.id) + '/' + form)));
  const suppliers = distinct(records.flatMap((row) => row.suppliers));
  const listed = distinct(records.map((row) => canonical(row.id)));
  const published = candidates.filter(({ id }) => cards.has(id));
  return {
    ...(label === 'Rocoto' ? {
      speciesCheck: {
        pubescensOnly: distinct([...cards.values()].filter((card) =>
          card.chili?.species === 'pubescens' && !candidateIds.has(card.id)).map((card) => card.id)),
        nameWithoutPubescens: distinct(published.filter(({ id }) => cards.get(id).chili?.species !== 'pubescens').map(({ id }) => id)),
      },
    } : {}),
    label, hypothesis, identifiers: candidates.length, published: published.length,
    listed: listed.length, forms: forms.length, suppliers: suppliers.length,
    ...(hypothesis === 'témoin' ? {} : {
      main: distinct(published.filter((entry) => entry.primary.some(match)).map(({ id }) => id)),
      aliasOnly: distinct(published.filter((entry) => !entry.primary.some(match)).map(({ id }) => id)),
      unpublished: distinct(candidates.filter(({ id }) => !cards.has(id)).map(({ id }) => id)),
    }),
  };
}
const groups = [[types, 'type à vérifier'], [series, 'série à vérifier'], [crosses, 'base à vérifier'], [controls, 'témoin']];
console.log(JSON.stringify({
  catalogues: updated,
  method: 'Pistes du chantier 6. Identifiants, noms et alias par mots entiers. Fiches publiées hors notices. Relevé commercial par identifiant canonique, formes distinctes par fiche, semenciers distincts par groupe. Les résultats se chevauchent et ne prouvent aucune parenté.',
  candidates: groups.flatMap(([labels, hypothesis]) => labels.map((label) => count(label, hypothesis))),
}, null, 2));
