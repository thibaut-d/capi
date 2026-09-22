# Audit des dossiers sources/guide/varietes/ restés au vieux format (sans « Ce qu'on sait ») :
# d'où ils viennent (campagne d'axe), combien de liens, quelle espèce, quels axes les citent, sont-ils
# vendus (présents dans seed-catalogues-lineages.json) ou hors relevé. Sert l'étape 8 du chantier 2.
#   python -X utf8 scripts/audit-variety-folders.py [> tmp/audit.txt]
import json, pathlib, re, collections
ROOT = pathlib.Path('.'); VAR = ROOT / 'sources/guide/varietes'
slugs = sorted(p.parent.name for p in VAR.glob('*/sources.md')
               if "Ce qu'on sait" not in p.read_text(encoding='utf-8'))
ids = json.loads((ROOT / 'docs/content/variety-ids.json').read_text(encoding='utf-8'))['ids']

# qui cite quoi
cited = collections.defaultdict(set)
for p in (ROOT / 'docs/content').glob('*evidence*.json'):
    txt = p.read_text(encoding='utf-8')
    for s in slugs:
        if f'"{s}"' in txt: cited[s].add(p.stem.replace('-evidence', ''))
for extra in ['variety-selected-at.json', 'guide-plan.md', 'seed-catalogues-lineages.json']:
    fp = ROOT / 'docs/content' / extra
    if fp.exists():
        txt = fp.read_text(encoding='utf-8')
        for s in slugs:
            if f'"{s}"' in txt or f'`{s}`' in txt: cited[s].add(extra.split('.')[0])

WILD = re.compile(r'\b(flexuosum|cardenasii|eximium|praetermissum|rabenii|chacoense|galapagoense|tovarii|lanceolatum|rhomboideum|caatingae|parvifolium|friburgense|eshbaughii|mirabile|schottianum|recurvatum|dimorphum|geminifolium|hookerianum|piuranum|longidentatum|villosum|campylopodium|coccineum|regale|benoistii|minutiflorum|buforum|cornutum|sauvage|wild)\b', re.I)
SPEC = re.compile(r'\*?C\.? ?(annuum|chinense|baccatum|frutescens|pubescens|praetermissum|chacoense|flexuosum|rabenii|galapagoense|eximium|cardenasii|tovarii|lanceolatum|rhomboideum|caatingae|parvifolium|friburgense|eshbaughii|mirabile|schottianum|recurvatum)\*?', re.I)
rows = []
for s in slugs:
    f = VAR / s / 'sources.md'
    t = f.read_text(encoding='utf-8')
    links = len(re.findall(r'https?://', t))
    heads = [h.strip('# ').strip() for h in re.findall(r'^## .*', t, re.M)]
    sp = collections.Counter(m.group(1).lower() for m in SPEC.finditer(t))
    wild = bool(WILD.search(t)) or bool(WILD.search(s))
    name = (ids.get(s) or {}).get('name', s)
    rows.append({'slug': s, 'name': name, 'links': links, 'heads': heads, 'species': sp.most_common(2), 'wild': wild,
                 'cited': sorted(cited.get(s, [])), 'prio': (ids.get(s) or {}).get('priority')})
thin = [r for r in rows if r['links'] < 2]
print('=== 239 dossiers hors relevé : origine (titres de sections) ===')
c = collections.Counter()
for r in rows:
    for h in r['heads']: c[re.sub(r'\(.*', '', h).strip()] += 1
for h, n in c.most_common(14): print(f'{n:4d}  {h}')
print()
print('=== cités par ===')
print(collections.Counter(tuple(r['cited']) for r in rows).most_common(10))
print()
print('=== espèces ===')
print(collections.Counter((r['species'][0][0] if r['species'] else 'aucune') for r in rows).most_common())
print('sauvages (mot ou espèce sauvage dans le texte) :', sum(1 for r in rows if r['wild']))
print()
print(f'=== les {len(thin)} à moins de 2 liens ===')
for r in sorted(thin, key=lambda r: (r['links'], r['slug'])):
    print(f"{r['links']}  {r['slug']:34s} {'SAUVAGE ' if r['wild'] else ''}{(r['species'][0][0] if r['species'] else '-'):12s} {','.join(r['cited']) or 'aucun axe'}")
lin = json.loads((ROOT / 'docs/content/seed-catalogues-lineages.json').read_text(encoding='utf-8'))['lineages']
sold = {l['id']: max(x['supplierCount'] for x in lin if x.get('id') == l['id']) for l in lin if l.get('id')}
print()
print('=== vendus / hors relevé ===')
print("vendus (id ou forme d'une lignée relevée) :", sum(1 for r in rows if r["slug"] in sold))
print('hors relevé :', ' '.join(r['slug'] for r in rows if r['slug'] not in sold))
json.dump(rows, open('tmp/orphans-audit.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
