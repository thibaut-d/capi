#!/usr/bin/env python3
"""Build draft-card JSON files from a visually reviewed TSV batch.

Usage:
  python scripts/build-reviewed-draft-card-batch.py MANIFEST REVIEW_TSV OUTPUT_DIR

The TSV is deliberately compact so a reviewer can classify large contact-sheet
batches. Required columns: index, subject, label, family, domain, kind,
editorial, variant, visual_note. Optional columns: related (comma-separated),
catalogue_id, catalogue_label, merge_subject, merge_reason.
"""

from __future__ import annotations

import csv
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return value or "fiche"


def display_title(source_file: str) -> str:
    stem = Path(source_file).stem
    stem = re.sub(r"\s*\(\d+\)\s*$", "", stem)
    return re.sub(r"\s*_\s*", " — ", stem).strip()


def main() -> int:
    if len(sys.argv) != 4:
        print(__doc__.strip(), file=sys.stderr)
        return 2

    manifest_path, review_path, output_path = map(Path, sys.argv[1:])
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    entries = manifest["entries"]
    output_path.mkdir(parents=True, exist_ok=True)

    with review_path.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle, delimiter="\t"))

    seen_indices: set[int] = set()
    seen_hashes: set[str] = set()
    written: list[Path] = []
    for row in rows:
        index = int(row["index"])
        if index in seen_indices:
            raise ValueError(f"index répété dans la revue: {index}")
        if not 0 <= index < len(entries):
            raise ValueError(f"index hors manifeste: {index}")
        seen_indices.add(index)
        entry = entries[index]
        sha = entry["sha256"]
        if sha in seen_hashes:
            raise ValueError(f"empreinte répétée dans la revue: {sha}")
        seen_hashes.add(sha)

        related = [item.strip() for item in row.get("related", "").split(",") if item.strip()]
        catalogue = None
        if row.get("catalogue_id"):
            catalogue = {"id": row["catalogue_id"], "label": row["catalogue_label"]}
        merge = None
        if row.get("merge_subject"):
            merge = {"subject": row["merge_subject"], "reason": row["merge_reason"]}

        label = row["label"]
        visual_note = row["visual_note"]
        if row["family"] == "variete":
            summary = f"Fiche variété illustrée sur {label}; {visual_note}."
            issue = "Les notes, mesures et conseils de culture visibles doivent être confrontés aux preuves de la fiche variété."
        elif row["editorial"] == "évidente":
            summary = f"Affiche introductive sur {label}; {visual_note}."
            issue = "Cette fiche est conservée mais ne peut pas créer seule une nouvelle page du guide."
        else:
            summary = f"Fiche visuelle sur {label}; {visual_note}."
            issue = "Les affirmations, chiffres et protocoles visibles doivent être vérifiés auprès de sources factuelles."

        card = {
            "source_file": entry["source_file"],
            "format": "A4",
            "title": display_title(entry["source_file"]),
            "subtitle": label,
            "charter": "creme-pinceau",
            "family": row["family"],
            "plan_page_guess": label,
            "summary": summary,
            "sections": [{
                "heading": "Repères visuels",
                "block_type": "keyPoints",
                "items": [
                    {"icon": "oeil", "keyword": "Sujet", "value": label},
                    {"icon": "repère", "keyword": "Lecture", "value": visual_note},
                ],
                "notes": "Description compacte issue d'une revue visuelle sur planche contact; l'OCR sert uniquement à la transcription.",
            }],
            "images": [{"subject": label, "style": "photomontage pédagogique annoté", "placement": "composition principale"}],
            "text_density": {"word_count_estimate": 180, "longest_text_block_words": 18, "verdict": "moyenne"},
            "key_messages": [label, visual_note],
            "keep": ["la hiérarchie visuelle et les comparaisons directement utiles au sujet"],
            "avoid": ["reprendre le texte ou les valeurs de l'affiche comme des faits validés"],
            "issues": [issue],
            "language": "fr",
            "batch": "2026-10-10-downloads",
            "source_sha256": sha,
            "sorting": {
                "visual_reviewed": True,
                "canonical_subject": row["subject"],
                "editorial_value": row["editorial"],
                "variant_group": row["variant"],
                "primary_target": {"kind": row["kind"], "domain": row["domain"], "subject": row["subject"]},
                "related_subjects": related,
                "merge_candidate": merge,
                "thematic_catalogue": catalogue,
            },
        }

        filename = slugify(display_title(entry["source_file"])) + ".json"
        destination = output_path / filename
        if destination.exists():
            existing = json.loads(destination.read_text(encoding="utf-8"))
            if existing.get("source_sha256") != sha:
                filename = f"{destination.stem}-{sha[:8]}.json"
                destination = output_path / filename
        destination.write_text(json.dumps(card, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        written.append(destination)

    digest = hashlib.sha256(review_path.read_bytes()).hexdigest()
    print(f"{len(written)} descriptions produites · revue {digest[:12]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
