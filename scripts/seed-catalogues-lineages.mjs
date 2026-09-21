// Ramène les noms vendeurs de docs/content/seed-catalogues.json à des lignées (TODO chantier 2,
// étape 3) : nettoyage des suffixes commerciaux, détection des formes (couleur, taille), regroupement,
// comptage des semenciers par lignée, puis croisement avec variety-ids.json et l'annexe A du plan.
// Sortie : docs/content/seed-catalogues-lineages.json + résumé sur la console. Les règles sont
// grossières : relire la sortie avant de s'y fier (un nom mal coupé crée une fausse lignée).
//   node scripts/seed-catalogues-lineages.mjs [--min N]   (N = semenciers minimum listés, défaut 1)
import fs from 'node:fs';

const min = Number(process.argv[process.argv.indexOf('--min') + 1]) || 1;
const cat = JSON.parse(fs.readFileSync('docs/content/seed-catalogues.json', 'utf8'));
const ids = JSON.parse(fs.readFileSync('docs/content/variety-ids.json', 'utf8')).ids;
// produits relevés qui ne sont pas des graines de Capsicum (autre plante, sauce, matériel…) : liste
// curatée à la main, par nom vendeur exact (revue du 2026-09-21, 160 faux dossiers retirés)
const EXCLUDED = new Set(JSON.parse(fs.readFileSync('docs/content/seed-catalogues-exclusions.json', 'utf8')).names.map((n) => n.name));
const plan = fs.readFileSync('docs/content/guide-plan.md', 'utf8');
const annex = plan.slice(plan.indexOf('## Annexe A'));

const fold = (s) => s.replace(/&apos;|&#039;/g, "'").replace(/[‘’´`]/g, "'").normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/æ/g, 'ae')
  .replace(/'s\b/g, 's').replace(/\bd'/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\b([a-z]{3,}) s (?=[a-z])/g, '$1s ').trim();   // Bishop's → bishops, Devils/Devil's → devils, d'Espelette → espelette, « Lucifer S Dream » → lucifers dream

// produits qui ne sont pas un sachet de graines d'une variété
const NON_SEED = /\b(kit|pack|collection|mix|mixed|blandning|blanding|sauce|salsa|powder|pulver|flakes|dried|torkad|torret|fresh|frisch|farsk|frisk|plant[es]?|plante|planta|pflanze|gaveaeske|gift|godning|dunger|fertili|jord|soil|substrat|bok|book|gavekort|voucher|100g|200g|250g|500g|1kg|glas|jar|olie|oil|krydder|spice|chutney|ketchup|sirup|honning|honey|chokolade|chocolate bar|cadeau|coffret|kasse|box|t shirt|hoodie|mug|kopp|frobank|fropose|seed vault|chili vault|bolche|bok|bokpaket|fropaket|jelly|marmelade|poudre|germination|gram|grams|friske|frugter|chilimix|chili mix|chilli mix|hot spots|trail|signerad|starter|beginner|beginners|pack of|lot de|coffret|mix de|kit de|semences melangees|bundle|sampler|variety pack|selection|tasting|gavesaet|gavesæt|julekalender|advent|calendar|kalender|tshirt|cap|sticker|poster|card|magazine|ebook|guide)\b/;
// suffixes commerciaux à retirer (plusieurs langues)
const SUFFIX = /\b(achat de|acheter|achat|graines de|semi di|semi|semillas de|nasiona|saatgut|iso|isolated|isoliert|friske frugter|frisk|fresh|chilli seeds?|chili seeds?|chilisamen|chili samen|samen|seeds?|semillas?|semi|semente|graines?|zaden|zaad|fro|froer|frön|fron|siemenet|nasiona|seminka|chilli pepper|chili pepper|hot pepper|sweet pepper|pepper|piment|peper|paprika|chili|chilli|oko|eko|bio|organic|okologisk|ekologisk|heirloom|c annuum|c chinense|c baccatum|c frutescens|c pubescens|capsicum annuum|capsicum chinense|capsicum baccatum|capsicum frutescens|capsicum pubescens|capsicum|annuum|chinense|baccatum|frutescens|pubescens|x)\b/g;
// formes : couleur ou variante mineure en fin de nom
const FORM = /\b(red|rouge|rood|rod|rot|rosso|rojo|roja|yellow|jaune|geel|gul|gelb|giallo|amarillo|amarilla|orange|oranje|naranja|arancio|chocolate|chocolat|choklad|schoko|brown|brun|braun|marron|marrone|white|blanc|wit|vit|weiss|bianco|blanco|peach|peche|persika|pfirsich|purple|violet|lila|paars|purpur|mustard|moutarde|senf|black|noir|svart|sort|schwarz|nero|negro|pink|rosa|rose|green|vert|groen|gron|grun|verde|caramel|cream|creme|gold|golden|large|xl|giant|mini|small|dwarf|compact|long|short|early|late|striped|stripey|variegated|f1|f2|f3|f4|f5|f6)\b/g;

// graphies vendeurs ramenées à une clé (relecture du 2026-09-20)
const MERGE = { 'chiluacle': 'chilhuacle', 'bengle naga': 'bengal naga', 'de onza': 'onza', 'flor morado': 'aji flor morado', 'pimientos de padron': 'padron', 'brain strain': '7 pot brain strain', '7 pot brainstrain': '7 pot brain strain', 'trinidad scorpion moruga': 'trinidad moruga scorpion', 'moruga scorpion': 'trinidad moruga scorpion', 'scorpion moruga': 'trinidad moruga scorpion', 'bih jolokia': 'bhut jolokia', 'naga jolokia': 'bhut jolokia', 'peach ghost jami': 'jays peach ghost scorpion', 'chocolate ghost jami': 'jays chocolate ghost scorpion', 'apocalypse': 'apocalypse scorpion', 'jimmy nardellos': 'jimmy nardello', 'joes': 'joes long cayenne', 'fatali': 'fatalii', 'biquino': 'biquinho', 'bismark': 'bismarck', 'borg9': 'borg 9', 'cayenetta': 'cayennetta', 'monkeyface': 'monkey face', 'peruviano': 'peruvian', 'charapon': 'charapita', 'baumchili': 'baumchili rocoto', 'starfire': 'starfire purple', 'thai': 'thai hot', 'thai culinary': 'thai hot', 'naga': 'naga morich', 'moruga': 'trinidad moruga scorpion', 'reaper': 'carolina reaper', 'scorpion': 'trinidad scorpion', 'ghost': 'bhut jolokia', 'bird eye': 'birds eye', 'bird s eye': 'birds eye', 'rocoto': 'rocoto', 'sugar rush': 'sugar rush', 'aji fantasy': 'aji fantasy', 'thunder cacho': 'thunder mountain longhorn', 'bonda ma jaques': 'bonda ma jacques' };
// mots seuls trop génériques pour être une lignée (couleur, espèce, pays, type) : ignorés
const GENERIC = new Set(['purple', 'royal', 'peruvian', 'jamaican', 'hungarian', 'smooth', 'curry', 'mushroom', 'tricolor', 'elephant', 'diamond', 'demon', 'loco', 'tapas', 'zing', 'skunk', 'sangria', 'spangles', 'evergreen', 'gusto', 'faddas', 'cabaca', 'hot', 'sweet', 'mild', 'super', 'mini', 'giant', 'wild', 'baby', 'black', 'white', 'orange', 'yellow', 'red', 'chocolate', 'ecuadorian', 'brazilian', 'indian', 'mexican', 'italian', 'spanish', 'chinese', 'korean', 'japanese', 'turkish', 'bolivian', 'african', 'caribbean', 'trinidad', 'jamaica', 'aji', 'pimenta', 'chili', 'pepper', 'paprika', 'peperoncino', 'peperone', 'big', 'pot', 'gros', 'milk', 'jam', 'hair', 'head', 'ice', 'snow', 'xmas', 'mayo', 'wolf', 'padi', 'rouge', 'extreme', 'rare', 'new', 'novinka', 'nyhet', 'nyhed', 'special', 'limited', 'edition', 'plante', 'plant', 'plants', 'plantes', 'sazenice', 'planta', 'pflanze', 'jungpflanze', 'stiklinger', 'stekling', 'chilli', 'chilis', 'chilies', 'chillies', 'peppers', 'piments', 'pepers', 'paprikas', 'pimento', 'kitchen', 'snack', 'aroma', 'rosemary', 'poinsettia', 'sport', 'pretty', 'balicek', 'balloon', 'bunch', 'selvatico', 'vietato', 'avenir', 'ascent', 'bionova', 'brazil', 'ethiopian', 'assam', 'afghan', 'arizona', 'havana', 'palermo', 'sakura', 'sunset', 'medusa', 'matador', 'eureka', 'bingo', 'rodeo', 'rhino', 'thanos', 'ragnarok', 'adrenaline', 'amanda', 'athena', 'calcutta', 'burkina', 'zambia', 'peppa', 'oiseau']);
// identifiants déjà connus, forme brute (pour autoriser un nom court existant)
const idKeysRaw = new Set(Object.keys(ids).map((k) => k.replace(/-/g, ' ')));
const nonSeed = []; const groups = new Map();
for (const [sid, sup] of Object.entries(cat.suppliers)) {
  for (const it of sup.items) {
    let f = fold(it.name);
    if (EXCLUDED.has(it.name) || NON_SEED.test(f)) { nonSeed.push(it.name); continue; }
    f = f.replace(SUFFIX, ' ').replace(/\s+/g, ' ').trim();
    if (f.length < 3 || GENERIC.has(f)) continue;
    if (f.split(' ').length > 6) continue;   // une description, pas un nom
    // formes : on retire les mots de forme en fin de nom, tant qu'il reste une base
    const forms = [];
    let base = f;
    for (let guard = 0; guard < 4; guard++) {
      const m = base.match(/\s(\S+)$/);
      if (!m) break;
      const w = m[1];
      if (!new RegExp(`^(${FORM.source.slice(3, -3)})$`).test(w)) break;
      const rest = base.slice(0, m.index).trim();
      if (rest.length < 3 || /^(aji|ají|pimenta|chile|capsicum)$/.test(rest)) break;   // « Aji Amarillo », « Pimenta Rosa » : le mot de couleur est le nom
      forms.unshift(w); base = rest;
    }
    base = base.replace(/^(aji|ají) /, 'aji ').replace(/^chile /, '').trim();
    base = MERGE[base] || base;
    if (GENERIC.has(base)) continue;
    if (!base.includes(' ') && base.length < 4 && !idKeysRaw.has(base)) continue;   // « big », « pot », « ice » : pas une lignée
    const g = groups.get(base) || { key: base, suppliers: new Set(), names: new Set(), forms: new Set(), species: {}, shu: new Set(), urls: [], items: [] };
    g.suppliers.add(sid); g.names.add(it.name);
    g.items.push({ supplier: sid, name: it.name, url: it.url, price: it.price, species: it.species, shuText: it.shuText, stabilityHint: it.stabilityHint, generation: it.generation, form: forms.join(' ') || null });
    if (forms.length) g.forms.add(forms.join(' '));
    if (it.species) g.species[it.species] = (g.species[it.species] || 0) + 1;
    if (it.shuText) g.shu.add(it.shuText);
    if (g.urls.length < 3) g.urls.push(it.url);
    groups.set(base, g);
  }
}

// connu ? — par identifiant/alias de variety-ids.json, puis par l'annexe A
const idKeys = new Map();
for (const [id, v] of Object.entries(ids)) {
  for (const k of [id, ...(v.aliases || []), v.name || '']) if (k) idKeys.set(fold(k).replace(SUFFIX, ' ').replace(/\s+/g, ' ').trim(), id);
}
const annexFold = fold(annex);
// known : 'id' = même nom qu'un identifiant ou alias ; 'form' = tous les mots d'un identifiant sont
// dans le nom (« de cayenne », « tam jalapeno », « brazilian starfish » → forme d'une lignée fichée) ;
// 'annex' = cité dans l'annexe A ; 'none' = inconnu.
const idTokens = [...idKeys].map(([k, id]) => [k.split(' ').filter((w) => w.length > 1), id, k]).filter(([t]) => t.length && t.join(' ').length > 4);
const known = (key) => {
  if (idKeys.has(key)) return { known: 'id', id: idKeys.get(key) };
  const words = new Set(key.split(' '));
  let best = null;
  for (const [t, id, k] of idTokens) if (t.every((w) => words.has(w)) && (!best || k.length > best[1].length)) best = [id, k];
  if (best) return { known: 'form', id: best[0] };
  // règle inverse : la clé est une forme courte d'un identifiant (« padron » ⊂ « pimiento de padron »)
  const kw = [...words].filter((w) => w.length > 1);
  if (kw.length && key.length > 3) for (const [t, id] of idTokens) if (kw.every((w) => t.includes(w)) && t.length <= kw.length + 2) return { known: 'form', id };
  if (key.length > 4 && annexFold.includes(key)) return { known: 'annex', id: null };
  return { known: 'none', id: null };
};

const rows = [...groups.values()].map((g) => {
  const sp = Object.entries(g.species).sort((a, b) => b[1] - a[1])[0];
  // priority : ordre de rédaction (décision du 2026-09-20) — 1 courante (≥ 3 producteurs), 2 spécialité (2), 3 rare (1)
  return { key: g.key, suppliers: [...g.suppliers].sort(), supplierCount: g.suppliers.size, priority: g.suppliers.size >= 3 ? 1 : g.suppliers.size === 2 ? 2 : 3, names: [...g.names].slice(0, 6), forms: [...g.forms].sort(), species: sp ? sp[0] : null, shuSamples: [...g.shu].slice(0, 3), urls: g.urls, ...known(g.key), items: g.items };
}).sort((a, b) => b.supplierCount - a.supplierCount || a.key.localeCompare(b.key));

fs.writeFileSync('docs/content/seed-catalogues-lineages.json', JSON.stringify({ $schema: 'seed-catalogues-lineages/v1', updated: cat.updated, method: 'Regroupement par règles (suffixes commerciaux retirés, formes couleur/taille détachées) ; known = id (variety-ids.json) | annex (annexe A du plan) | none. Relire avant usage.', nonSeedSkipped: nonSeed.length, lineages: rows }, null, 1));

const by = (f) => rows.filter(f).length;
console.log(`${rows.length} lignées (${nonSeed.length} produits hors graines ignorés) · connues par id : ${by((r) => r.known === 'id')} · formes d'un id : ${by((r) => r.known === 'form')} · par l'annexe A : ${by((r) => r.known === 'annex')} · inconnues : ${by((r) => r.known === 'none')}`);
for (const n of [5, 4, 3, 2, 1]) console.log(`  inconnues chez ${n === 5 ? '≥ 5' : n} semenciers : ${by((r) => r.known === 'none' && (n === 5 ? r.supplierCount >= 5 : r.supplierCount === n))}`);
console.log('\n== inconnues chez ≥ ' + Math.max(min, 2) + ' semenciers ==');
for (const r of rows.filter((r) => r.known === 'none' && r.supplierCount >= Math.max(min, 2))) console.log(`${r.supplierCount}× ${r.key}${r.species ? ' (' + r.species + ')' : ''}${r.forms.length ? ' [' + r.forms.join(', ') + ']' : ''} — ${r.suppliers.join(' ')}`);
