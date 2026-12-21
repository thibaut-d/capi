// node scripts/complete-variety-sources.mjs [--apply]
// Ajoute un repère aux anciens dossiers d’axes. Source exclusive : les fiches validées.
// Ne remplace jamais le travail rédactionnel ni les preuves d’origine.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const read = file => readFileSync(file, 'utf8');
const suppliers = new Map(JSON.parse(read('docs/content/suppliers.json')).suppliers.map(s => [s.id, s.name]));
const root = 'sources/guide/varietes';
const busy = new Set(execFileSync('git', ['status', '--porcelain', '-z', '--', root], { encoding: 'utf8' }).split('\0').map(row => row.slice(3)));
const apply = process.argv.includes('--apply');
const edits = [];
for (const file of readdirSync('packages/content/varieties').filter(f => f.endsWith('.json'))) {
  const id = file.slice(0, -5);
  const path = root + '/' + id + '/sources.md';
  if (!existsSync(path) || busy.has(path)) continue;
  const text = read(path);
  const heading = text.match(/^\s*# Sources [^\n]+\r?\n/);
  if (/Ce qu['’]on sait/i.test(text) || !heading) continue;
  const card = JSON.parse(read('packages/content/varieties/' + file));
  if (card.id !== id) throw Error(path);
  const species = card.chili?.species;
  const facts = [];
  if (species && species !== 'other') facts.push('*Capsicum ' + species + '*');
  if (card.identity?.origin?.fr) facts.push(card.identity.origin.fr);
  if (!facts.length) continue;
  const sellers = (card.market?.suppliers || []).map(s => {
    if (!suppliers.has(s.id)) throw Error(s.id);
    return suppliers.get(s.id) + (s.seen ? ' (' + s.seen + ')' : '');
  });
  const lines = [
    '**Lignée relevée** · [' + card.name.fr + '](../../../../packages/content/varieties/' + file + ')',
    "**Ce qu'on sait** · " + facts.join(' · '),
    sellers.length ? '**Semenciers de la fiche** · ' + sellers.join(' · ') : '**Semenciers** · Aucun renseigné dans la fiche.',
    'Synthèse du 21 décembre 2026. Les relevés commerciaux (D, inspiration seule) sont datés dans la fiche et ne garantissent pas la disponibilité actuelle.',
  ];
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const at = heading[0].length;
  edits.push({ path, text, updated: text.slice(0, at) + eol + lines.join(eol + eol) + eol + text.slice(at) });
}
for (const { path, text, updated } of edits) {
  if (apply) {
    if (read(path) !== text) throw Error(path);
    writeFileSync(path, updated);
  }
  console.log(path);
}
console.error(edits.length, apply ? 'dossiers complétés' : 'dossiers à compléter');
