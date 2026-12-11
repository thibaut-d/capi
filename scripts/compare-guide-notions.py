#!/usr/bin/env python3
"""Propose des pages à relire pour chaque notion du référentiel.

Depuis la racine : python scripts/compare-guide-notions.py
Le TSV est écrit sous tmp/. Les propositions restent des indices de recherche.
Les décisions relues viennent du TSV éditorial, avec le dossier et le sujet comme clé.
"""

from collections import Counter, defaultdict
import csv
import json
import math
from pathlib import Path
import re
import unicodedata


CONTENT = Path('packages/content')
DOCS = Path('docs/content')
OUTPUT = Path('tmp/guide-notion-coverage.tsv')
DECISIONS = DOCS / 'relecture-corpus-2026-12-11.tsv'
STOP_WORDS = set(
    'de des le la les dans au aux a et ou du en un une est sur avec ses son sa '
    'pour par plus pas ce ces comment quelle quelles quel quels fiche guide bonnes bonne '
    'piment piments culture cultiver jardin plantes plant plante plants que tu qui sont '
    'vos ton ta tes je quand faire bien mini memo affiche illustration visuelle infographie'.split()
)


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def terms(text):
    folded = ''.join(
        char for char in unicodedata.normalize('NFKD', text.lower())
        if not unicodedata.combining(char)
    )
    words = re.findall(r'[a-z0-9]+', folded)
    return tuple(
        word[:-1] if len(word) > 4 and word.endswith('s') else word
        for word in words if len(word) > 1 and word not in STOP_WORDS
    )


def french_text(data):
    if isinstance(data, dict):
        if isinstance(data.get('fr'), str):
            yield data['fr']
        else:
            for field, value in data.items():
                if field not in {'brief', 'sources', 'image', 'comparison'}:
                    yield from french_text(value)
    elif isinstance(data, list):
        for value in data:
            yield from french_text(value)


def index_pages():
    postings = defaultdict(dict)
    same_slug = defaultdict(list)
    same_title = defaultdict(list)
    for collection in ('pages', 'things', 'organisms', 'glossary'):
        for file in sorted((CONTENT / collection).glob('*.json')):
            doc = read_json(file)
            if doc.get('status', 'published') != 'published':
                continue
            slug = doc['id']
            key = f'{collection}/{slug}'
            title = next(french_text(doc.get('title', doc.get('name', doc.get('term', {})))), slug)
            titles = [screen.get('title') for screen in doc.get('screens', [])]
            same_slug[slug].append(key)
            same_title[terms(title)].append(key)
            for value, weight in (
                (slug, 3), (title, 5), (' '.join(french_text(titles)), 3),
                (' '.join(french_text(doc)), 1),
            ):
                for word, count in Counter(terms(value)).items():
                    postings[word][key] = postings[word].get(key, 0) + weight * (1 + math.log(count))
    return postings, same_slug, same_title


def main():
    rows = read_json(DOCS / 'referentiel-notions.json')
    editorial = read_json(DOCS / 'draft-card-exploitation.json')['subjects']
    targets = {
        row['path']: (row.get('content_target') or {}).get('path', '')
        .removeprefix('packages/content/').removesuffix('.json')
        for row in editorial
    }
    chapter_members = defaultdict(set)
    for file in sorted((CONTENT / 'chapters').glob('*.json')):
        chapter = read_json(file)
        for section in chapter['sections']:
            for slug in section['items']:
                if isinstance(slug, str):
                    chapter_members[chapter['id']].add(slug)
    with DECISIONS.open(encoding='utf-8-sig', newline='') as file:
        decisions = {(r[0], r[1]): r[2:] for r in list(csv.reader(file, delimiter='\t'))[1:]}
    postings, same_slug, same_title = index_pages()
    available = {key for keys in same_slug.values() for key in keys}
    OUTPUT.parent.mkdir(exist_ok=True)
    with OUTPUT.open('w', encoding='utf-8-sig', newline='') as file:
        writer = csv.writer(file, delimiter='\t')
        writer.writerow(['Chapitre', 'Thème', 'Sujet', 'Dossier', 'Notices', 'Cibles directes',
                         'Pages candidates', 'État éditorial', 'Cibles relues', 'Motif'])
        for row in rows:
            group, topic, chapter = row['groupe'], row['sujet'], row['chapitre']
            slug = group.rsplit('/', 1)[-1]
            target = targets.get(group)
            topic_terms = terms(topic)
            direct = list(dict.fromkeys([
                *([target] if target in available else []), *same_slug[slug],
                *(same_title[topic_terms] if topic_terms else []),
            ]))
            scores = defaultdict(float)
            for word, count in Counter(topic_terms * 3 + terms(slug)).items():
                bucket = postings.get(word, {})
                specificity = math.log((len(available) + 1) / (len(bucket) + 1))
                for key, weight in bucket.items():
                    in_chapter = key.split('/', 1)[1] in chapter_members[chapter]
                    scores[key] += (1 + math.log(count)) * specificity * weight * (1.15 if in_chapter else 1)
            candidates = sorted((key for key in scores if key not in direct),
                                key=lambda key: (-scores[key], key))
            default = (['Chantier autres cultures', '', 'Sélecteur de cultures prévu au plan.']
                       if chapter == 'autres-plantes' else ['À relire', '', ''])
            writer.writerow([chapter, row['theme'], topic, group, row['notices'],
                             ' | '.join(direct), ' | '.join(candidates[:max(0, 5 - len(direct))]),
                             *decisions.get((group, topic), default)])
    print(f'{len(rows)} lignes, {sum(row["notices"] for row in rows)} notices. TSV : {OUTPUT}')


if __name__ == '__main__':
    main()
