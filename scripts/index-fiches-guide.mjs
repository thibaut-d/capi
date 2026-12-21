// node scripts/index-fiches-guide.mjs tmp/mon-lot/fiches.html
// Index local en lecture seule. Les dossiers découpés restent des groupes de provenance.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';

const output = resolve(process.argv[2] ?? '');
if (!output.startsWith(resolve('tmp') + sep) || !output.endsWith('.html')) throw Error('Destination attendue dans tmp/ au format HTML');
const read = file => readFileSync(file, 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function link(file, label) {
  const url = relative(dirname(output), file).split(sep).map(encodeURIComponent).join('/');
  return '<a href="' + url + '">' + escape(label) + '</a>';
}
const groups = {
  'Bien démarrer': ['demarrer', 'semer', 'installer'],
  'Faire pousser': ['climat', 'arroser', 'nourrir', 'milieux-communs', 'terreau-coco', 'sol-vivant-pleine-terre', 'hydro-aquaponie', 'conduire'],
  Soigner: ['probleme', 'betes'],
  Récolter: ['recolter-cuisiner'],
  Comprendre: ['comprendre-piment', 'vie-invisible', 'graines'],
  Annexes: ['autres-plantes', 'methode', 'hors-guide'],
};
const labels = {
  'milieux-communs': 'Racines · commun aux trois milieux',
  'autres-plantes': 'Autres cultures', methode: 'Méthode, sources et glossaire', 'hors-guide': 'Hors guide',
};
const rows = JSON.parse(read('docs/content/referentiel-notions.json'));
const reviews = new Map(read('docs/content/relecture-corpus-2026-12-11.tsv').trim().split(/\r?\n/).slice(1).map(line => {
  const [folder, topic, status, pages] = line.split('\t');
  return [folder + '\t' + topic, { status, pages }];
}));
const total = list => list.reduce((sum, item) => sum + item.notices, 0);
const contents = [], sections = [];
let count = 0, missing = 0;
for (const [family, chapters] of Object.entries(groups)) {
  contents.push('<h2>' + family + '</h2>');
  for (const chapter of chapters) {
    const title = labels[chapter] ?? JSON.parse(read('packages/content/chapters/' + chapter + '.json')).title.fr;
    const items = rows.filter(r => r.chapitre === chapter).sort((a, b) => a.theme.localeCompare(b.theme, 'fr') || a.sujet.localeCompare(b.sujet, 'fr'));
    if (!items.length) throw Error(chapter);
    contents.push('<a href="#' + chapter + '">' + escape(title) + ' · ' + total(items) + '</a> ');
    sections.push('<section id="' + chapter + '"><a href="#sommaire">Sommaire</a><h2>' + escape(title) + '</h2>');
    let theme;
    for (const item of items) {
      count++;
      if (theme !== item.theme) {
        theme = item.theme;
        sections.push('<h3>' + escape(theme.replaceAll('-', ' ')) + '</h3>');
      }
      const review = reviews.get(item.groupe + '\t' + item.sujet);
      if (!review && chapter !== 'autres-plantes') throw Error(item.sujet);
      const path = 'sources/guide/' + item.groupe;
      const present = existsSync(path);
      if (!present) missing++;
      const refs = (review?.pages || '').split(/, */).filter(Boolean).map(ref => {
        const id = ref.split('#')[0];
        const target = ['pages', 'organisms', 'glossary', 'things', 'varieties'].map(kind => 'packages/content/' + kind + '/' + id + '.json').find(file => existsSync(file));
        return target ? link(target, ref) : escape(ref);
      });
      if (!present && !refs.some(ref => ref.startsWith('<a '))) throw Error(path);
      sections.push('<article><b>' + escape(item.sujet) + ' · ' + item.notices + '</b><br>' +
        (present ? link(path + '/', item.groupe) : 'Ancien dossier · ' + escape(item.groupe)) +
        '<br>' + [escape(review?.status ?? 'En attente du sélecteur'), ...refs].join(' · ') + '</article>');
    }
    sections.push('</section>');
  }
}
if (count !== rows.length || new Set(Object.values(groups).flat()).size !== Object.values(groups).flat().length) throw Error('Classement incomplet ou doublon');
const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brindilo · Classement des fiches</title>
<style>body{margin:2rem auto;padding:0 1rem;max-width:52rem;background:#faf6ed;color:#191510;font:1rem/1.6 system-ui;overflow-wrap:anywhere}a{color:#962023}nav a{display:inline-block;margin:0 1rem .5rem 0}article{padding:1rem 0;border-bottom:1px solid #d6cebe}section{margin-top:3rem}h3:first-letter{text-transform:uppercase}</style>
<h1 id="sommaire">Classement des fiches</h1>
<p>${total(rows)} notices · ${count} sujets. Les liens ouvrent les dossiers de travail et les données relues. Un dossier peut couvrir plusieurs sujets. Les références après # indiquent les sections à retrouver dans le fichier.</p>
<nav>${contents.join('\n')}</nav>${sections.join('\n')}</html>`;
writeFileSync(output, html, { flag: 'wx' });
console.log({ count, notices: total(rows), missing, output });
