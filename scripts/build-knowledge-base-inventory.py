#!/usr/bin/env python3
"""Reconstruit l'inventaire documentaire depuis la racine du dépôt.

Usage : python scripts/build-knowledge-base-inventory.py [--check]
"""

import argparse
from collections import Counter, defaultdict
from dataclasses import dataclass
import json
from pathlib import Path
import re
import unicodedata


CONTENT = Path("docs/content")
GUIDE = Path("sources/guide")
NOVEMBER = Path("sources/inventaires/novembre-2026")
OUTPUT = CONTENT / "inventaire-base-connaissances.md"

# Ces regroupements organisent la lecture. Les chemins des sources restent des références.
CHAPTERS = (
    ("demarrer", "Démarrer et planifier", "01"),
    ("semer", "Semer et lancer les plants", "02 03"),
    ("installer", "Installer et équiper", "05 16 25"),
    ("climat", "Lumière, température et climat", "06 07"),
    ("arroser-nourrir", "Arroser et nourrir", "08 09 10"),
    ("milieux", "Racines, substrats et sols", "04 11 12 13 14 15"),
    ("conduire", "Conduire la plante et faire mûrir les fruits", "17 18 19"),
    ("diagnostiquer", "Diagnostiquer et protéger", "23 24"),
    ("cuisiner", "Récolter, conserver et cuisiner", "20 21 22 27 33"),
    ("sciences", "Comprendre et multiplier les plantes", "26 28 29 30"),
    ("autres-plantes", "Cultiver les autres plantes", ""),
    ("methode", "Méthode, sources et glossaire", "31 32"),
)
DOMAIN_CHAPTER = {
    number: chapter for chapter, _, numbers in CHAPTERS for number in numbers.split()
}
ANNEXES = {
    "varietes": "Variétés de piment",
    "collections": "Collections et comparatifs de variétés",
    "illustrations": "Planches d’illustrations",
    "_a-classer": "Documents historiques à part",
}
OTHER_PLANTS = {
    "culture-des-plantes-autres-que-le-piment", "cucurbitacees", "myrtilliers", "petits-fruits",
    "plantes-aromatiques-et-ornementales", "ronces-et-mures", "tomates-et-tomatillos", "vanille",
}

# Les expressions portent sur des noms relevés dans les fiches. Un rapprochement peut
# figurer dans plusieurs rubriques. Les rôles d'un organisme demandent une vérification.
EXAMPLE_CHAPTERS = {
    "Matières premières": "milieux",
    "Apports et produits de culture": "arroser-nourrir",
    "Organismes du jardin": "diagnostiquer",
    "Décomposeurs et faune de la litière": "milieux",
    "Matériel et installations": "installer",
    "Atlas Plant Doctor": "diagnostiquer",
    "Plantes du jardin": "autres-plantes",
    "Espèces de piments": "sciences",
    "Recettes et transformations": "cuisiner",
    "Climats et situations de culture": "climat",
}
CATALOGUES = (
    ("Matières premières", (
        ("Supports et aération", r"perlite|vermiculite|fibre de coco|coir|pouzzolane|akadama|pierre ponce|laine de roche|billes d argile|ecorces|schiste expanse|balles de riz|tourbe"),
        ("Matières minérales et correction du sol", r"gypse|dolomie|zeolithe|chabasite|bentonite|illite|glauconite|halloysite|kaolin|lithothamne|sepiolite|attapulgite|basalte"),
        ("Apports organiques", r"fientes|guano|fumier|farine (d|de) (os|aretes|poisson|kelp|plume|luzerne)|tourteau|vinasse|melasse|compost|bokashi|lombricompost|vermicompost"),
        ("Couvertures et matières carbonées", r"biochar|charbon vegetal|paillage|paillis|broyat|foin|paille|chenevotte|anas de lin|sciure|feuilles mortes"),
    )),
    ("Apports et produits de culture", (
        ("Engrais et mélanges commerciaux", r"engrais|npk|calmag|cal mag|biobizz|biobloom|plagron|canna|terra aquatica|fish mix|engrais ab|engrais a b"),
        ("Extraits et autres apports", r"fulvique|humique|silicium|extrait d algue|kelp|triacontanol|chitosane|enzymes|inoculant|biostimulant"),
        ("Aides au semis et régulateurs", r"gibberellin|gibberelline|ga3|kno3|hydropriming|priming|acide salicylique|scarification|eau oxygenee"),
    )),
    ("Organismes du jardin", (
        ("Ravageurs du feuillage et des fruits", r"thrips|puceron|aleurode|tetranyque|tetranychus|cochenille|altises|mineuse|chenille|punaises|limace"),
        ("Ravageurs ou dégâts associés au sol", r"sciaride|mouche du terreau|moucherons? du terreau|bradysia|meloidogyne|nematodes? a galles|courtiliere|taupin|hanneton|symphyle"),
        ("Auxiliaires et prédateurs", r"adalia|coccinelle|chrysope|aphidius|aphelinus|amblyseius|phytoseiulus|neoseiulus|stratiolaelaps|orius|nematode[s]? auxiliaire|steinernema|heterorhabditis|dalotia|encarsia|gaeolaelaps"),
        ("Décomposeurs et faune de la litière", r"collembole|cloporte|porcellio|eisenia|lumbricus|lombric|vers de terre|enchytr|diplopode|larve[s]? saprophage|decomposeur"),
        ("Symbioses et micro-organismes", r"mycorhize|rhizophagus|rhizobium|bacillus|trichoderma|pseudomonas|paenibacillus|protiste|azotobacter|arbusculaire"),
        ("Pollinisateurs et visiteurs des fleurs", r"pollinisateur|abeille|bourdon|papillons? de nuit|papillons? de jour|visiteurs? des fleurs|syrphe"),
        ("Agents associés à des maladies", r"botrytis|phytophthora|pythium|xanthomonas|ralstonia|fusarium|alternaria|tobamovirus|mosa[iq]que du tabac|anthracnose|oidium"),
    )),
    ("Matériel et installations", (
        ("Contenants et supports", r"pots? textile|pots? a reserve|godet|contenants?|bacs? textile|air pot|earthbox|autopot|tuteur"),
        ("Irrigation et pièces", r"ollas?|oyas?|blumat|blusoak|goutteurs?|electrovanne|meches?|raccord|pompe|minuteur|siphon"),
        ("Éclairage et climat intérieur", r"lampe horticole|lampes horticoles|rampe led|etageres? led|ventilateur|extracteur|brassage|tapis chauffant"),
        ("Mesure et entretien", r"ph metre|ec metre|hygrometre|thermometre|tensiometre|capteur par|balance|etalonnage|calibrer"),
        ("Modes et montages", r"serre|baie vitree|sous led|bac potager|hydroponie|nft|kratky|dwc|bioponie|aquaponie|aeroponie"),
    )),
    ("Atlas Plant Doctor", (
        ("Feuilles et tiges", r"chlorose|feuilles? jaun|feuilles? recroquevill|taches? foliaires|pointes brulees|tiges? fissur|tiges? molle"),
        ("Racines et plantules", r"fonte des semis|racines? molle|racines? brune|asphyxie racinaire|plantules? qui filent|pourriture racinaire"),
        ("Fleurs et fruits", r"chute des fleurs|cul noir|pourriture apicale|fruit[s]? fendu|fruits? deform|coup de soleil sur les fruits|maturation lente"),
        ("Causes à départager", r"carence ou|exces d eau|stress hydrique|carence en|blocage nutritif|surfertilisation|carence apparente|diagnostic differentiel"),
    )),
    ("Plantes du jardin", (
        ("Autres cultures potagères", r"tomates?|tomatillo|aubergine|haricot|courgette|courge|cucamelon|chayotte|gombo|carotte|betterave"),
        ("Petits fruits et fruitiers", r"myrtillier|ronce fruitiere|framboisier|groseillier|caseillier|airelle|camerisier|kiwai|argousier"),
        ("Aromatiques, épices et ornementales", r"jasmin|lavande|lavandin|vanille|safran|basilic|perilla|tilleul|hibiscus|rosier|gingembre|galanga"),
        ("Espèces de piments", r"capsicum annuum|capsicum baccatum|capsicum chinense|capsicum frutescens|capsicum pubescens|capsicum flexuosum|capsicum sauvages"),
    )),
    ("Recettes et transformations", (
        ("Plats, sauces et condiments", r"acili ezme|chicken vindaloo|doro wat|rougail|salsa|sambal|harissa|pepperpot|suya|arrabbiata|maafe|chili con carne|aji de gallina"),
        ("Conservation et formats", r"secher des piments|poudre de piment|flocons|chipotle|congeler|lactofermentation|piments au vinaigre|saumure"),
        ("Choix et dosage en cuisine", r"doser le piment|piquant en cuisine|doser le sel|piment et chocolat|accords culinaires|force et arome|piments a frire|piments a rotir"),
    )),
    ("Climats et situations de culture", (
        ("Climats et saisons", r"saison courte|climat tempere|climat tropical|climat mediterraneen|climat continental|climat oceanique|climat aride|hautes terres|altitude|gelees"),
        ("Microclimats et contraintes", r"microclimat|abriter du vent|vpd|canicule|gel|ecart jour nuit|fenetre peu|humidite|choc thermique"),
    )),
)

# Cas relus où le nom ou le titre extrait signale une autre notion que le dossier d'archive.
CORRECTIONS = (
    (r"^guide de melange a eau b$", "arroser-nourrir", "10-nutrition", "diluer-separement-les-engrais-a-et-b"),
    (r"fiche 08 a plat butte bac|a plat en butte ou en bac", "milieux", "15-pleine-terre-et-sol", "choisir-entre-pleine-terre-butte-et-bac"),
    (r"la cec sans numerotation|le sol reservoir nutritif", "milieux", "15-pleine-terre-et-sol", "cec-sol"),
    (r"extrait algues liquide a4 modele biochar", "arroser-nourrir", "10-nutrition", "extraits-d-algues"),
    (r"relation entre ph et ec|guide des 4 situations ph ec", "arroser-nourrir", "09-ph-et-ec", "lire-ph-et-ec-ensemble"),
)


@dataclass(frozen=True)
class Card:
    title: str
    text: str
    domain: str
    subject: str
    reference: Path
    origin: str


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def plain(text):
    folded = unicodedata.normalize("NFKD", text.casefold().replace("ı", "i").replace("œ", "oe"))
    folded = "".join(c for c in folded if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", " ", folded).strip()


def collect():
    legacy = CONTENT / "draft-cards"
    copies = defaultdict(list)
    for path in sorted(GUIDE.rglob("*.json")):
        if (legacy / path.name).is_file():
            copies[path.name].append(path)
    cards = []
    seen = set()
    for path in sorted(legacy.glob("*.json")):
        record = load(path)
        if record.get("source_sha256"):
            assert record["source_sha256"] not in seen, path
            seen.add(record["source_sha256"])
        targets = copies[path.name]
        assert len(targets) == 1, (path, targets)
        relative = targets[0].relative_to(GUIDE).parts
        if len(relative) == 2:
            domain, subject = relative[0], "_sans-page"
        else:
            domain, subject = relative[:2]
        text = " ".join([
            record["title"], record.get("subtitle", ""), record.get("summary", ""),
            *(section.get("heading", "") for section in record.get("sections", [])),
            *record.get("key_messages", []),
        ])
        cards.append(Card(record["title"], plain(text), domain, subject, targets[0], "Descriptions"))

    for path in sorted(NOVEMBER.glob("*.json")):
        for record in load(path)["fichiers"]:
            assert record["sha256"] not in seen, record["fichier"]
            seen.add(record["sha256"])
            title = record["titre"]
            text = plain(" ".join([title, record.get("description", ""), record["sujet"]]))
            cards.append(Card(title, text, path.stem, record["sujet"], path, "Novembre"))
    return cards


def proposal(card):
    for target, chapter, domain, subject in CORRECTIONS:
        if re.search(target, plain(card.title)):
            return chapter, domain, subject
    if card.subject in OTHER_PLANTS:
        return "autres-plantes", card.domain, card.subject
    if card.domain == "collections" and re.search(r"lampe|eclairage", card.subject):
        return "installer", card.domain, card.subject
    if card.domain == "collections" and card.subject == "catalogue-biochar":
        return "milieux", card.domain, card.subject
    if card.domain == "22-securite" and re.search(r"electri|engrais|chiens|chats|culture", card.subject):
        return "installer", card.domain, card.subject
    if card.domain in ANNEXES:
        return card.domain, card.domain, card.subject
    return DOMAIN_CHAPTER[card.domain.split("-", 1)[0]], card.domain, card.subject


def display(text, limit=132):
    text = " ".join(text.split()).replace("|", " / ").replace("<", "&lt;").replace(">", "&gt;")
    if len(text) > limit:
        text = text[:limit - 1].rstrip() + "…"
    return text.replace("[", r"\[").replace("]", r"\]")


def label_count(count):
    return f"{count:,}".replace(",", " ")


def link(path, label):
    relative = path.relative_to(CONTENT) if path.is_relative_to(CONTENT) else Path("../..") / path
    return f"[{label}](<{relative.as_posix()}>)"


def representative(cards, pattern=None, chapter=None):
    def rank(card):
        title = plain(card.title)
        useful = bool(re.search(r"[a-z]", title)) and not re.match(
            r"(a detailed|image gen|chart|chatgpt|apercu|a professional)\b", title
        )
        direct = pattern is None or bool(pattern.search(title))
        outside_chapter = chapter is not None and proposal(card)[0] != chapter
        return not useful, not direct, outside_chapter, card.origin != "Descriptions", len(title), title
    return min(cards, key=rank)


def render(cards):
    topics = defaultdict(list)
    origin = Counter()
    for card in cards:
        origin[card.origin] += 1
        topics[proposal(card)].append(card)
    pages = {(page["domain"], page["slug"]): page for page in load(CONTENT / "guide-plan-pages.json")}
    published = {p.stem for p in Path("packages/content/pages").glob("*.json") if load(p).get("status") == "published"}
    chapter_ids = {id_ for id_, _, _ in CHAPTERS}
    guides = {key: items for key, items in topics.items() if key[0] in chapter_ids}
    available = {key[2] for key in guides if key[2] in published}
    planned = {(domain, subject) for _, domain, subject in guides if (domain, subject) in pages}
    assert sum(map(len, topics.values())) == len(cards)
    sections = [(id_, label) for id_, label, _ in CHAPTERS] + list(ANNEXES.items())
    stats = {"fiches": len(cards), "sujets_guide": len(guides), "fiches_guide": sum(map(len, guides.values())),
             "pages_publiees_correspondance": len(available), "pages_plan_correspondance": len(planned)}
    lines = [
        "# Inventaire des sujets des fiches visuelles", "",
        "Inventaire généré par `scripts/build-knowledge-base-inventory.py`. "
        "La [proposition pour le Guide visuel](proposition-guide-visuel.md) en donne la lecture éditoriale.", "",
        f"**{label_count(len(cards))} notices de sources** ont été parcourues. "
        f"Le fonds comprend {label_count(origin['Descriptions'])} descriptions sous `docs/content/draft-cards/` "
        f"et {label_count(origin['Novembre'])} entrées de l’inventaire de novembre.", "",
        f"Les chapitres proposés réunissent **{label_count(stats['fiches_guide'])} notices** dans "
        f"**{label_count(len(guides))} groupes documentaires**. {len(planned)} groupes ont le même dossier de sujet "
        f"qu’une page du plan. {len(available)} identifiants de pages publiées sont retrouvés par leur nom dans ces groupes.",
        "Les groupes rapprochent des variantes. Les titres, les sections décrites et le texte de repérage de novembre "
        "permettent de localiser les notions. La granularité et les synonymes restent à harmoniser lors de la relecture éditoriale.",
        "", "| Chapitre proposé | Groupes de sujets | Notices |", "| --- | ---: | ---: |",
    ]
    for id_, label in sections:
        members = [items for key, items in topics.items() if key[0] == id_]
        lines.append(f"| [{label}](#{id_}) | {label_count(len(members))} | {label_count(sum(map(len, members)))} |")

    lines.extend(["", "## Repères pour les catalogues", "",
                  "Les familles ci-dessous sont repérées dans les titres, le texte de description et les sections. "
                  "Un document peut illustrer plusieurs familles. Les nombres indiquent le volume à examiner.", ""])
    guide_cards = [card for items in guides.values() for card in items]
    for label, groups in CATALOGUES:
        lines.extend([f"### {label}", "", "| Famille | Notices repérées | Un exemple du fonds |", "| --- | ---: | --- |"])
        for topic, expression in groups:
            pattern = re.compile(r"\b(?:" + expression + r")")
            matches = [card for card in guide_cards if pattern.search(card.text)]
            assert matches, topic
            chapter = EXAMPLE_CHAPTERS.get(topic, EXAMPLE_CHAPTERS[label])
            example = representative(matches, pattern, chapter)
            lines.append(f"| {topic} | {label_count(len(matches))} | {link(example.reference, display(example.title) or 'Notice de source')} |")
        lines.append("")

    for id_, label in sections:
        per_chapter = {key: items for key, items in topics.items() if key[0] == id_}
        lines.extend([f'<a id="{id_}"></a>', "", f"## {label}", "",
                      "| Sujet de repérage | Notices | Exemple et source |",
                      "| --- | ---: | --- |"])
        for (_, domain, subject), items in sorted(per_chapter.items()):
            example = representative(items)
            title = pages.get((domain, subject), {}).get("title", f"`{subject}`")
            example_title = display(example.title) or "Notice de source"
            lines.append(f"| {display(title)} · {domain} | {len(items)} | {link(example.reference, example_title)} |")
        lines.append("")
    return "\n".join(lines), stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare avec l’inventaire versionné")
    options = parser.parse_args()
    rendered, stats = render(collect())
    if options.check:
        if OUTPUT.read_text(encoding="utf-8") != rendered:
            parser.exit(1, "Inventaire périmé. Relancer le générateur.\n")
    else:
        OUTPUT.write_text(rendered, encoding="utf-8", newline="\n")
    print(json.dumps(stats))


if __name__ == "__main__":
    main()
