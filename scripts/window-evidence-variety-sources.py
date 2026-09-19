"""Écrit, dans sources/guide/varietes/<slug>/sources.md, la section « Production derrière une fenêtre
sans LED » de chaque variété qui a des observations dans docs/content/window-production-evidence.json.

Idempotent : la section est délimitée par des balises et remplacée à chaque exécution. Crée le
dossier, un readme.md minimal (même format que scripts/build-guide-tree.mjs) et un sources.md pour
chaque variété de la shortlist, chaque candidat secondaire et chaque case study (champ `slugs` du
JSON), même sans observation : la fin du guide liste toutes les variétés disponibles.

Usage : python scripts/window-evidence-variety-sources.py
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EVIDENCE = os.path.join(ROOT, 'docs', 'content', 'window-production-evidence.json')
VARIETES = os.path.join(ROOT, 'sources', 'guide', 'varietes')
START, END = '<!-- window-production:start -->', '<!-- window-production:end -->'

# cultivarId du JSON → slug du dossier quand ils diffèrent
SLUGS = {
    'aji-limon': 'lemon-drop-aji-limon',
    'orange-habanero': 'habanero-orange',
    'chocolate-habanero': 'habanero-chocolate',
}
SPECIES = {'annuum': 'Capsicum annuum', 'chinense': 'Capsicum chinense', 'baccatum': 'Capsicum baccatum',
           'frutescens': 'Capsicum frutescens', 'pubescens': 'Capsicum pubescens'}
EVENTS = {'F': 'floraison', 'N': 'nouaison', 'G': 'grossissement', 'M': 'maturité'}
GLAZING = {'window': 'fenêtre', 'porch': 'porche vitré (hors scénario)', 'glazedBalcony': 'balcon vitré (hors scénario)',
           'storeroomWindow': 'cellier à fenêtre', 'greenhouse': 'serre (hors scénario)', 'unknown': 'lieu non précisé'}
LED = {'no': 'sans lumière artificielle', 'yes': 'avec lumière artificielle (hors scénario)', 'unknown': 'éclairage non précisé'}
ORIENT = {'N': 'nord', 'NE': 'nord-est', 'E': 'est', 'SE': 'sud-est', 'S': 'sud', 'SW': 'sud-ouest', 'W': 'ouest', 'NW': 'nord-ouest', 'unknown': 'orientation non dite'}
WINTER = {'none': 'rien en période sombre', 'flowering': 'floraison en période sombre', 'newFruitSet': 'nouaison en période sombre',
          'fruitGrowth': 'fruits qui grossissent en période sombre', 'fruitMaturation': 'fruits mûrs en période sombre', 'fullCycle': 'cycle complet en période sombre'}

d = json.load(open(EVIDENCE, encoding='utf-8'))
sources = {s['id']: s for s in d['sources']}
obs_by_id = {o['id']: o for o in d['observations']}


def chain(o):
    e = o['events']
    got = [EVENTS[k] for k in 'FNGM' if e.get(k) is True]
    failed = [EVENTS[k] for k in 'FNGM' if e.get(k) is False]
    s = ' → '.join(got) if got else 'aucun événement daté'
    if failed:
        s += ' ; échec : ' + ', '.join(failed)
    return s


def context(o):
    parts = [GLAZING.get(o['glazing'], o['glazing']), ORIENT.get(o['orientation'], o['orientation']), LED.get(o['led'], o['led'])]
    if o.get('directSunHours'):
        parts.append(f"≈ {o['directSunHours']} h de soleil direct")
    if o.get('potL'):
        parts.append(f"pot {o['potL']} L")
    if o.get('plantOrigin') == 'overwintered':
        parts.append('plante hivernée')
    elif o.get('plantOrigin') == 'cutting':
        parts.append('bouture')
    if o.get('months'):
        parts.append('mois ' + ', '.join(str(m) for m in o['months']))
    if o.get('fruitCount'):
        parts.append(f"{o['fruitCount']} fruits")
    if o.get('harvestWeightG'):
        parts.append(f"{o['harvestWeightG']} g")
    return ' · '.join(parts)


def where(o):
    bits = [b for b in [o.get('grower'), o.get('city') or o.get('region'), o.get('country')] if b]
    return ', '.join(bits)


def section(entry, obs, kind):
    lines = [START, '', '## Production derrière une fenêtre sans LED ⌂', '']
    if kind == 'shortlist':
        lines.append(f"Variété de la **shortlist documentaire** (groupe `{entry['group']}`) de l'axe "
                     f"`WINDOW_NATURAL_LIGHT_PRODUCTION` — [window-production-notes.md](../../../../docs/content/window-production-notes.md) § 6, "
                     f"données dans [window-production-evidence.json](../../../../docs/content/window-production-evidence.json). "
                     f"État de la documentation : **{entry['documentationState']}** (A preuve directe forte · B preuve directe limitée · "
                     f"C recommandation · D plausibilité · E preuve indirecte) — **pas une note**. Meilleure chaîne démontrée : "
                     f"{' → '.join(EVENTS[k] for k in entry['bestChain']) if entry['bestChain'] else 'aucune'} ; "
                     f"hiver : {WINTER[entry['winterEvidence']]}.")
        lines += ['', f"**Réserve à recopier avec le grade :** {entry['caveat']}", '']
    
    elif kind == 'caseStudy':
        lines.append(f"**Case study / preuve propre à un génotype** de l'axe `WINDOW_NATURAL_LIGHT_PRODUCTION` ([window-production-notes.md](../../../../docs/content/window-production-notes.md) § 8) — "
                     f"exclu de la shortlist : {entry['note']}")
        lines.append('')
    else:
        lines.append(f"Candidat **secondaire** de l'axe `WINDOW_NATURAL_LIGHT_PRODUCTION` ([window-production-notes.md](../../../../docs/content/window-production-notes.md) § 7) — "
                     f"état de la documentation : **{entry['documentationState']}**, pas une note." + (f" {entry['note']}." if entry.get('note') else ''))
        lines.append('')
    ids = entry.get('observationIds') or []
    if not ids:
        lines.append(f"Aucune observation derrière une fenêtre dans le corpus : la variété est ici comme **candidate** (grade "
                     f"{entry.get('documentationState', 'D')} : {'recommandation de producteur ou de cultivateur expérimenté' if entry.get('documentationState') == 'C' else 'plausibilité horticole — compacte, précoce, petits fruits'}), "
                     f"pas comme variété documentée. Pas de bloc `evidence.windowProduction` tant qu'aucune observation A-C n'existe ; "
                     f"le moteur dérive la plausibilité des traits et l'écran affiche « estimé ».")
        lines += ['', END]
        return '\n'.join(lines)
    lines.append("Bloc `evidence.windowProduction` de la fiche ([structure v2 § 4.5](../../../../docs/content/variety-card-structure.md)) : "
                 f"`grade` = {entry.get('documentationState', 'B')}, `observations` = {', '.join('`' + i + '`' for i in ids)}.")
    lines += ['', '### Observations', '']
    for o in obs:
        neg = ' — **contre-exemple**' if o.get('negative') else ''
        hors = '' if o['glazing'] in ('window', 'storeroomWindow', 'unknown') and o['led'] != 'yes' else ' — *hors scénario, contexte seulement*'
        ver = '' if o.get('verified') else ' — *non vérifié, d\'après le brief*'
        lines.append(f"- `{o['id']}` — {where(o)} · grade {o['grade']}{neg}{hors}{ver}")
        lines.append(f"  · Chaîne : {chain(o)} ; {WINTER[o['winterEvidence']]}")
        lines.append(f"  · Conditions : {context(o)}")
        if o.get('quote'):
            lines.append(f"  · Citation : « {o['quote']} »")
        lines.append(f"  · Limites : {o['limits']}")
        for sid in o['sourceIds']:
            s = sources[sid]
            title = s.get('grower') or s['type']
            lines.append(f"  · Source : [{title} — {s['type']}{', ' + str(s['year']) if s.get('year') else ''}]({s['url']}) · Droits : **inspiration seule** · relue : {'oui' if s.get('read') else 'non'}")
        lines.append('')
    lines.append("Règles : jamais « produit en hiver » à partir d'une recommandation de vendeur ; « fruits mûrs en décembre » ≠ nouaison "
                 "hivernale ; une fenêtre est un budget lumineux (orientation, heures de soleil direct, latitude, saison) — le verdict est "
                 "celui du moteur pour le setup de l'utilisateur, la preuve ci-dessus est ce qu'il a le droit d'afficher comme « observé ».")
    lines += ['', END]
    return '\n'.join(lines)


def upsert(slug, text, create_ok, title):
    folder = os.path.join(VARIETES, slug)
    path = os.path.join(folder, 'sources.md')
    if not os.path.isdir(folder):
        if not create_ok:
            return 'skip (pas de dossier)'
        os.makedirs(folder)
        with open(os.path.join(folder, 'readme.md'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(f"# {slug}\n\n0 fiche(s) brouillon. Contenu attendu de la fiche variété finale : voir docs/content/variety-card-structure.md.\n\n*Aucune fiche brouillon pour cette page.*\n")
    if os.path.exists(path):
        s = open(path, encoding='utf-8').read()
    else:
        s = f"# Sources — {title}\n\nDossier ouvert le {d['updated']} par l'axe « fenêtre sans LED » ; les autres angles (identité, goût, culture générale) restent à documenter.\n"
    if START in s and END in s:
        s = re.sub(re.escape(START) + r'.*?' + re.escape(END), lambda m: text, s, flags=re.S)
        status = 'section remplacée'
    else:
        s = s.rstrip('\n') + '\n\n' + text + '\n'
        status = 'section ajoutée'
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)
    return status


def run(entries, kind):
    for entry in entries:
        ids = entry.get('observationIds') or []
        obs = [obs_by_id[i] for i in ids]
        for slug in entry['slugs']:
            print(slug, '->', upsert(slug, section(entry, obs, kind), True, entry['cultivar']))


run(d['shortlist'], 'shortlist')
run(d['secondaryCandidates'], 'secondary')
run(d['caseStudies'], 'caseStudy')
