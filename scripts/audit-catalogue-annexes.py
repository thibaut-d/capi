"""Depuis la racine : python scripts/audit-catalogue-annexes.py [--check].
Rapproche les annexes de l'inventaire et les identifiants. Aucun rapprochement flou.
"""
import csv
import io
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "docs/content"
CONTENT = ROOT / "packages/content"
GUIDE = ROOT / "sources/guide/varietes"


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def report(name, rows):
    output = io.StringIO()
    csv.writer(output, delimiter="\t", lineterminator="\n").writerows(rows)
    path = DOC / name
    if "--check" in sys.argv:
        if path.read_text(encoding="utf-8") != output.getvalue():
            raise SystemExit(f"Registre à actualiser : {path}")
    else:
        path.write_bytes(output.getvalue().encode())


# Décisions documentaires du bilan des 13 et 14 décembre, à revoir avec chaque dossier.
REVIEW = {
    "aji-mono": "Homonymie possible entre baccatum et frutescens",
    "capsicum-chinense": "Espèce, accession non établie",
    "corazon-de-paloma-amarillo": "Accession 9ica, offre de graines non confirmée",
    "erjingtiao": "Lot de vente distinct de la référence PI 640613 à vérifier",
    "f7-321290-5-2-2-1-4b": "Génotype expérimental, code complet à respecter",
    "maamouri": "Population du Cap Bon, lot non identifié",
    "pulaipila-putih": "Lien avec G20 à confirmer",
    "rocoto-big-brown": "Offre de graines non confirmée",
    "rocoto-brown": "Identité avec Manzano Brown non établie",
    "rocoto-peru": "Identifier la lignée au-delà du lieu",
    "roulette-f1": "Espèce du lot commercial en désaccord avec le lauréat",
}


def action(key, status, card):
    if card:
        return "Comparer aux sources de la fiche"
    if status != "sans fiche":
        return {"comparateur": "Vérifier le parcours de comparaison", "gabarit": "Exclure",
                "tri individuel": "Voir tri-collections.tsv"}.get(status, "Vérifier les critères de sélection")
    if key in REVIEW:
        return REVIEW[key]
    folder = GUIDE / key
    evidence = folder / "sources.md"
    if not evidence.is_file():
        return "Brouillons sans sources.md"
    if "Identification des fiches de novembre" in evidence.read_text(encoding="utf-8"):
        return "Identification de novembre, vérifier les traits"
    return "Relire le dossier"


ids = load(DOC / "variety-ids.json")["ids"]
aliases = {alias: key for key, info in ids.items() for alias in info.get("aliases", [])}
cards = {path.stem: load(path) for path in sorted((CONTENT / "varieties").glob("*.json"))}
inventory = (DOC / "inventaire-base-connaissances.md").read_text(encoding="utf-8")
rows = [("Annexe", "Groupe", "Notices", "Identifiant", "Destination", "Sources citées", "Portrait", "Exemple de l’inventaire", "Relecture")]
for title, domain in [("Variétés de piment", "varietes"), ("Collections et comparatifs de variétés", "collections")]:
    section = inventory.split("## " + title + "\n", 1)[1].split("\n## ", 1)[0]
    groups = re.findall(r"^\| `([^`]+)` · " + domain + r" \| (\d+) \| .*?\(<\.\./\.\./(.*?)>\) \|", section, re.M)
    totals = re.search(r"\[" + title + r"\]\(#[^)]+\) \| (\d+) \| (\d+) \|", inventory)
    assert totals and (len(groups), sum(int(g[1]) for g in groups)) == tuple(map(int, totals.groups()))
    for subject, count, source in groups:
        assert (ROOT / source).is_file(), source
        key = aliases.get(subject, subject) if domain == "varietes" else ""
        card = cards.get(key)
        if domain == "collections":
            status = "comparateur" if subject == "comparer-varietes" else "tri individuel" if subject == "_sans-page" else "sélection à examiner"
        elif subject == "_gabarit-vide":
            status = "gabarit"
        elif card:
            status = "alias" if key != subject else "fiche"
        else:
            status = "sans fiche" if key in ids else "à identifier"
        rows.append((domain, subject, count, key if key in ids else "", status,
                     len(card.get("sources", [])) if card else "",
                     ("oui" if card.get("images", {}).get("hero") else "non") if card else "", source, action(key, status, card)))
# Les groupes déjà constitués restent ensemble. Les notices sans groupe sont triées une à une.
collection = {r[1]: int(r[2]) for r in rows if r[0] == "collections"}
loose = sorted((GUIDE.parent / "collections").glob("*.json"))
assert len(loose) == collection.pop("_sans-page")
collection.update({path.relative_to(ROOT).as_posix(): 1 for path in loose})
with (DOC / "tri-collections.tsv").open(encoding="utf-8") as file:
    tri = list(csv.reader(file, delimiter="\t"))[1:]
assert len(tri) == len(collection)
assert {item: int(n) for _, n, item, _ in tri} == collection
report("annexes-catalogue.tsv", rows)
print(Counter(row[4] for row in rows[1:]))
print("Dossiers sans fiche", sum((GUIDE / k).is_dir() for k in ids.keys() - cards.keys()))
print("Identifiants sans dossier ni fiche", sorted(k for k in ids.keys() - cards.keys() if not (GUIDE / k).is_dir()))
missing = [k for k, card in cards.items() if not card.get("images", {}).get("hero")]
print("Sans portrait", len(missing), Counter((ids[k].get("priority"), cards[k]["kind"]) for k in missing))
for priority in (1, 2, 3, None):
    print("Premiers dossiers", priority, [k for k in missing if ids[k].get("priority") == priority][:5])
