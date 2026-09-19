// Croise docs/content/seed-bestsellers.json avec le backlog des fiches variétés
// (annexe A de docs/content/guide-plan.md) : compte, par lignée, chez combien de
// semenciers-producteurs elle figure en tête de tri « popularité », et liste celles
// qui n'ont pas de fiche prévue. Usage : node scripts/seed-bestsellers-gap.mjs [--top N]
import fs from 'node:fs';

const top = Number(process.argv[process.argv.indexOf('--top') + 1]) || 24;
const data = JSON.parse(fs.readFileSync('docs/content/seed-bestsellers.json', 'utf8'));
const plan = fs.readFileSync('docs/content/guide-plan.md', 'utf8');
const annex = plan.slice(plan.indexOf('## Annexe A'));

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/chill?i seeds?|chili samen|seeds?$/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// nom vendeur (replié) → lignée canonique. Les couleurs et sélections d'une même lignée
// sont regroupées comme dans l'annexe A.
const ALIASES = [
  [/^(cc )?jalapen[o ]/, 'Jalapeño'], [/^(early|purple|brown|mammoth|tam|ghostly) jalapen/, 'Jalapeño'],
  [/^(mattapeno|jalapeno tiger|nadapeno)/, 'Jalapeño'],
  [/^carolina reaper|^california reaper|^godzilla reaper/, 'Carolina Reaper'],
  [/^(aji )?(lemon drop|limon|lemon aji|aji lemon)|^hot lemon$/, 'Aji Lemon Drop'],
  [/^(pimientos? de )?padron/, 'Padrón'],
  [/^(orange |red |chocolate |big sun |paper lantern |apricot |antillais caribbean |peruvian )?habanero( orange| red| chocolate| yellow| lemon| big sun| peruvian red| st martin| tabaquite| cotton candy| mustard)?$/, 'Habanero'],
  [/^habanero/, 'Habanero'], [/^cluster habanero|^hot paper lantern/, 'Habanero'],
  [/^scotch bonnet|^ugandan scotch bonnet|^jmoa/, 'Scotch Bonnet'],
  [/^(red |chocolate |yellow )?bhut jolokia|^ghost pepper|^bhut orange|^krishna jolokia|^jays? (peach|pink)( purple)? ghost/, 'Bhut Jolokia'],
  [/^trinidad (moruga )?scorpion|^btr scorpion|^trinidad scorpion moruga/, 'Trinidad Moruga Scorpion'],
  [/^7 ?pot|^7pot|^primotalii|^golden primotalii/, '7 Pot'],
  [/^(aji )?charapita/, 'Aji Charapita'],
  [/^sugar rush|^sugar drop/, 'Sugar Rush'], [/^peppapeach|^peppa peach|^peachadew/, 'Peppapeach'],
  [/^bangalore whippet/, 'Bangalore Whippet\'s Tail'],
  [/^(de |golden |early |purple |cc chonky |joe s long |buist s yellow )?cayenne|^joe s long$|^cayenne long slim|^cayennetta/, 'Cayenne'],
  [/^ring of fire/, 'Ring of Fire'], [/^kashmiri/, 'Kashmiri'],
  [/^(hidalgo |cc |purple )?serrano|^serrano/, 'Serrano'],
  [/^thai( hot| dragon| red| chili| culinary| super chili| green curry)?$|^hot thai|^thai$/, 'Thai Hot'],
  [/^(cc |moz )?piri ?piri|^bahian sauce/, 'Piri Piri'],
  [/^rawit/, 'Rawit'], [/^bird s? ?eye|^bird eye|^italico bird eye/, 'Bird\'s Eye'],
  [/^aji amarillo/, 'Aji Amarillo'], [/^aji pineapple/, 'Aji Pineapple'], [/^aji mango/, 'Aji Mango'],
  [/^aji crist|^aji crystal/, 'Aji Cristal'], [/^aji omnicolor/, 'Aji Omnicolor'], [/^aji golden/, 'Aji Golden'],
  [/^aji habanero/, 'Aji Habanero'], [/^aji jobit/, 'Aji Jobito'], [/^aji fantasy/, 'Aji Fantasy'],
  [/^aji margariten/, 'Aji Margariteño'], [/^aji melocoton/, 'Aji Melocotón'],
  [/^guajillo/, 'Guajillo'], [/^poblano|^mulato|^ancho/, 'Poblano'], [/^pasilla|^chilaca|^chile negro/, 'Chilaca'],
  [/^anaheim|^big jim/, 'Anaheim'], [/^hungarian hot wax|^hungarian long/, 'Hungarian Hot Wax'],
  [/^bulgarian carrot/, 'Bulgarian Carrot'], [/^sweet banana|^hot banana/, 'Sweet Banana'],
  [/^bolivian rainbow/, 'Bolivian Rainbow'], [/^numex twilight/, 'NuMex Twilight'],
  [/^numex suave/, 'NuMex Suave'], [/^shishito/, 'Shishito'], [/^fatali/, 'Fatalii'],
  [/^dorset naga|^the naga/, 'Dorset Naga'], [/^naga viper/, 'Naga Viper'], [/^dragon s breath/, 'Dragon\'s Breath'],
  [/^madame jeanette/, 'Madame Jeanette'], [/^buena mulata/, 'Buena Mulata'], [/^black pearl|^psychedelic black pearl/, 'Black Pearl'],
  [/^biquinho|^biquino/, 'Biquinho'], [/^habanada/, 'Habanada'], [/^tabasco/, 'Tabasco'],
  [/^bishop s (hat|crown)/, 'Bishop\'s Crown'], [/^peter pepper/, 'Peter Pepper'], [/^purple death/, 'Purple Death'],
  [/^big black mama|^big yellow mama|^big mustard mama|^big red mama/, 'Big Black Mama'],
  [/^rocoto|^locoto/, 'Rocoto'], [/^guindilla amarilla/, 'Guindilla Amarilla'], [/^cherry bomb|^big bomb/, 'Cherry Bomb'],
  [/^korean|^kimchi|^gochugaru/, 'Korean (Kimchi)'], [/^kung pao|^kung po/, 'Kung Pao'],
  [/^basket of fire/, 'Basket of Fire'], [/^fish pepper/, 'Fish Pepper'], [/^zebrange/, 'Zebrange'],
  [/^apricot$/, 'Apricot'], [/^apple crisp/, 'Apple Crisp'], [/^spaghetti/, 'Spaghetti'],
  [/^candy cane/, 'Candy Cane'], [/^hallows eve/, 'Hallows Eve'], [/^bahamian goat/, 'Bahamian Goat'],
  [/^trepadeira werner/, 'Trepadeira Werner'], [/^jimmy nardello/, 'Jimmy Nardello'],
  [/^black hungarian/, 'Black Hungarian'], [/^blue christmas/, 'Blue Christmas'], [/^purple pumpkin/, 'Purple Pumpkin'],
  [/^facing heaven/, 'Facing Heaven'], [/^fried chicken/, 'Fried Chicken'], [/^tangerine (dream|tiger)/, 'Tangerine Dream'],
  [/^jay s x pink|^jay s pink$/, 'Jay\'s Pink'], [/^ks lemon starrburst|^khang starr/, 'KS Lemon Starrburst'],
  [/^starfish/, 'Starfish'], [/^petit marseillais/, 'Petit Marseillais'], [/^devil s tongue/, 'Devil\'s Tongue'],
  [/^ohnivec/, 'Ohnivec'], [/^espelette|^gorria|^piment d espelette/, 'Espelette'], [/^trinidad perfume/, 'Trinidad Perfume'],
  [/^pepperoncini|^peperoncini/, 'Pepperoncini'], [/^thunder cacho/, 'Thunder Cacho'], [/^rocotillo/, 'Rocotillo'],
  [/^tepin|^chiltepin|^wild chiltepin/, 'Chiltepin'], [/^corno di toro/, 'Corno di Toro'], [/^malawi|^peppadew/, 'Malawi Peppadew'],
  [/cachucha/, 'Aji Cachucha'], [/^campanilla/, "Bishop's Crown"], [/^lesya/, 'Lesya'], [/^numex suave/, 'NuMex Suave'],
];
const canon = (name) => {
  const f = fold(name);
  for (const [re, c] of ALIASES) if (re.test(f)) return c;
  return name.replace(/ chilli seeds?| seeds?$/i, '');
};

// une lignée est « prévue » si l'annexe A la nomme (recherche tolérante aux accents)
const annexFold = fold(annex);
const BACKLOG_ALIASES = { 'Aji Lemon Drop': 'aji lemon horn|lemon drop', 'Padrón': 'padron', 'Thai Hot': 'thai hot',
  'Poblano': 'poblano', 'Chilaca': 'chilaca', 'Rocoto': 'rocoto', 'Black Pearl': 'black pearl', 'NuMex Suave': 'numex suave',
  'Korean (Kimchi)': 'korean|gochu', 'Sugar Rush': 'sugar rush', '7 Pot': '7 pot', 'Habanero': 'habanero orange', 'Cayenne': 'cayenne',
  'Jalapeño': 'jalapeno', 'Bird\'s Eye': 'bird s eye|birdseye|piri piri', 'Piri Piri': 'piri piri', 'Anaheim': 'anaheim',
  'Bishop\'s Crown': 'bishop', 'Aji Fantasy': 'aji fantasy', 'Peppapeach': 'peppapeach|peppa peach', 'Starfish': 'starfish' };
const planned = (c) => {
  const pat = BACKLOG_ALIASES[c] || fold(c);
  return pat.split('|').some((p) => annexFold.includes(p));
};

const tally = new Map();
for (const s of data.suppliers) {
  if (!s.sort) continue;
  const seen = new Set();
  s.products.slice(0, top).forEach((p, i) => {
    const c = canon(p);
    if (seen.has(c)) return; seen.add(c);
    const t = tally.get(c) || { count: 0, best: 99, where: [] };
    t.count++; t.best = Math.min(t.best, i + 1); t.where.push(`${s.id}#${i + 1}`);
    tally.set(c, t);
  });
}
const rows = [...tally.entries()].map(([c, t]) => ({ c, ...t, planned: planned(c) }))
  .sort((a, b) => b.count - a.count || a.best - b.best);
console.log(`lignées en tête de tri (top ${top}) chez ${data.suppliers.filter((s) => s.sort).length} semenciers : ${rows.length}`);
console.log('\n== ≥ 2 semenciers ==');
for (const r of rows.filter((r) => r.count >= 2)) console.log(`${r.planned ? '  ' : '✗ '}${r.count}× ${r.c} (meilleur rang ${r.best}) ${r.where.join(' ')}`);
console.log('\n== 1 semencier, sans fiche prévue ==');
console.log(rows.filter((r) => r.count === 1 && !r.planned).map((r) => `${r.c} [${r.where[0]}]`).join(' · '));
