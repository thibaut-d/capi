#!/usr/bin/env python3
"""Compte, dans PubMed, les auteurs et les affiliations les plus fréquents sur Capsicum.

Second regard, indépendant d'OpenAlex (scripts/openalex-capsicum-landscape.mjs) : PubMed couvre
surtout la génétique, la pathologie, la physiologie moléculaire et l'alimentaire (Frontiers,
Plants, Sci. Rep., IJMS, Foods, Theor. Appl. Genet., Phytopathology…), pas les revues purement
horticoles (Scientia Horticulturae, HortScience). Les affiliations sont complètes pour tous les
auteurs depuis 2014 seulement : les comptes d'institutions sous-estiment les décennies précédentes.

Corpus : Capsicum en titre/résumé ou en descripteur MeSH, ou un nom usuel du piment, ou capsaicinoïde.
Télécharge les notices par lots (E-utilities, sans clé, 3 requêtes/s), met le XML en cache dans
tmp/research/pubmed-cache/, puis écrit docs/content/capsicum-research-pubmed.json.

Usage : python scripts/pubmed-capsicum-authors.py
"""
import json, os, re, sys, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict

EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/'
TERM = ('(Capsicum[tiab] OR Capsicum[MeSH] OR "chili pepper"[tiab] OR "chile pepper"[tiab] OR "chilli pepper"[tiab] '
        'OR "hot pepper"[tiab] OR "bell pepper"[tiab] OR "sweet pepper"[tiab] OR capsaicinoid*[tiab])')
CACHE = 'tmp/research/pubmed-cache'
OUT = 'docs/content/capsicum-research-pubmed.json'
BATCH = 500
os.makedirs(CACHE, exist_ok=True)

def get(url, cache_name):
    path = os.path.join(CACHE, cache_name)
    if os.path.exists(path):
        return open(path, 'rb').read()
    for attempt in range(6):
        try:
            with urllib.request.urlopen(url, timeout=120) as r:
                data = r.read()
            open(path, 'wb').write(data)
            time.sleep(0.4)
            return data
        except Exception as e:  # 429, coupure réseau
            print(f'  {e}, nouvel essai', file=sys.stderr)
            time.sleep(3 * 2 ** attempt)
    raise SystemExit(f'abandon {url}')

# --- Recherche : identifiants via l'historique du serveur ---------------------------------------
q = urllib.parse.urlencode({'db': 'pubmed', 'term': TERM, 'usehistory': 'y', 'retmax': 0})
root = ET.fromstring(get(EUTILS + 'esearch.fcgi?' + q, 'esearch.xml'))
count = int(root.findtext('Count')); webenv = root.findtext('WebEnv'); qk = root.findtext('QueryKey')
print(f'{count} notices PubMed', file=sys.stderr)

# --- Notices ------------------------------------------------------------------------------------
authors = Counter(); authors_recent = Counter(); author_affil = defaultdict(Counter); author_years = defaultdict(list)
affils = Counter(); affils_recent = Counter(); journals = Counter(); years = Counter(); countries = Counter()
author_best = {}  # auteur -> (pmid, titre, année, revue) de la notice la plus récente à titre d'exemple

def norm_affil(a):
    """Ramène une affiliation au nom d'institution : premier segment reconnaissable, sans service ni adresse."""
    a = re.sub(r'\s*Electronic address:.*$', '', a, flags=re.I).strip().rstrip('.')
    parts = [p.strip() for p in a.split(',')]
    keys = ('universi', 'institut', 'academy', 'college', 'center', 'centre', 'research', 'inra', 'cnrs', 'csic',
            'embrapa', 'usda', 'cinvestav', 'volcani', 'agricultural', 'school', 'laborator')
    for p in parts:
        if any(k in p.lower() for k in keys) and not re.search(r'^(department|dept|laboratory|lab|division|faculty|school|college) of', p, re.I):
            return p
    for p in parts:
        if any(k in p.lower() for k in keys):
            return p
    return parts[0] if parts else a

COUNTRY_RE = re.compile(r'(?:,|\s)\s*([A-Za-z .\'-]+?)\s*\.?$')

for start in range(0, count, BATCH):
    q = urllib.parse.urlencode({'db': 'pubmed', 'query_key': qk, 'WebEnv': webenv, 'retstart': start, 'retmax': BATCH, 'retmode': 'xml'})
    xml = get(EUTILS + 'efetch.fcgi?' + q, f'efetch-{start:05d}.xml')
    print(f'  lot {start}', file=sys.stderr)
    for art in ET.fromstring(xml).iter('PubmedArticle'):
        pmid = art.findtext('.//PMID'); title = art.findtext('.//ArticleTitle') or ''
        year = art.findtext('.//JournalIssue/PubDate/Year') or art.findtext('.//JournalIssue/PubDate/MedlineDate') or ''
        year = int(year[:4]) if year[:4].isdigit() else None
        journal = art.findtext('.//Journal/ISOAbbreviation') or art.findtext('.//Journal/Title') or ''
        journals[journal] += 1
        if year: years[year] += 1
        recent = bool(year and year >= 2016)
        seen_aff = set()
        for au in art.findall('.//AuthorList/Author'):
            last = au.findtext('LastName'); init = au.findtext('Initials') or ''
            if not last: continue
            name = f'{last} {init}'.strip()
            authors[name] += 1
            if recent: authors_recent[name] += 1
            if year: author_years[name].append(year)
            if name not in author_best or (year or 0) >= (author_best[name][2] or 0):
                author_best[name] = (pmid, title, year, journal)
            for aff in au.findall('.//AffiliationInfo/Affiliation'):
                inst = norm_affil(aff.text or '')
                if not inst: continue
                author_affil[name][inst] += 1
                if inst not in seen_aff:  # une institution compte une fois par notice
                    seen_aff.add(inst); affils[inst] += 1
                    if recent: affils_recent[inst] += 1

def author_row(name, n):
    ys = sorted(author_years[name])
    pm = author_best[name]
    return {'name': name, 'works': n, 'worksSince2016': authors_recent[name],
            'firstYear': ys[0] if ys else None, 'lastYear': ys[-1] if ys else None,
            'affiliations': [a for a, _ in author_affil[name].most_common(3)],
            'latestWork': {'pmid': pm[0], 'title': pm[1], 'year': pm[2], 'journal': pm[3]},
            'pubmedSearch': f'https://pubmed.ncbi.nlm.nih.gov/?term={urllib.parse.quote(name + "[au] AND " + TERM)}'}

json.dump({
    'generatedAt': time.strftime('%Y-%m-%d'), 'term': TERM, 'totalRecords': count,
    'byYear': dict(sorted(years.items())),
    'journals': [{'name': j, 'count': n} for j, n in journals.most_common(40)],
    'affiliations': [{'name': a, 'count': n, 'countSince2016': affils_recent[a]} for a, n in affils.most_common(120)],
    'authors': [author_row(a, n) for a, n in authors.most_common(150)],
    'authorsSince2016': [author_row(a, n) for a, n in authors_recent.most_common(100)],
}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'écrit {OUT}', file=sys.stderr)
