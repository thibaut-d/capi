"""Fige un lot d'images de fiches brouillon dans un manifeste JSON reprenable.

Usage :
  python scripts/draft-card-manifest.py <dossier-images> <sortie.json> --batch <identifiant>

Le script ne modifie aucune image. Il refuse les doublons bit à bit dans l'entrée et consigne les
fichiers illisibles séparément afin que les totaux restent réconciliables.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from datetime import date
from pathlib import Path

from PIL import Image, UnidentifiedImageError


IMAGE_SUFFIXES = {
    ".avif",
    ".bmp",
    ".gif",
    ".heic",
    ".jpeg",
    ".jpg",
    ".png",
    ".tif",
    ".tiff",
    ".webp",
}


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def card_format(width: int, height: int) -> str:
    ratio = height / width
    if ratio >= 1.7:
        return "Mobile"
    if ratio >= 1.15:
        return "A4"
    if ratio > 0.85:
        return "carré"
    return "paysage"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--batch", required=True)
    args = parser.parse_args()

    root = args.input.resolve(strict=True)
    if not root.is_dir():
        raise SystemExit(f"Le dossier d'entrée est invalide : {root}")

    paths = sorted(
        (path for path in root.rglob("*") if path.is_file() and path.suffix.casefold() in IMAGE_SUFFIXES),
        key=lambda path: path.relative_to(root).as_posix().casefold(),
    )
    entries = []
    unreadable = []
    by_digest: dict[str, list[str]] = {}

    for path in paths:
        relative = path.relative_to(root).as_posix()
        digest = sha256(path)
        by_digest.setdefault(digest, []).append(relative)
        try:
            with Image.open(path) as image:
                width, height = image.size
                detected = image.format
        except (OSError, UnidentifiedImageError) as error:
            unreadable.append({"path": relative, "sha256": digest, "error": str(error)})
            continue
        entries.append(
            {
                "path": relative,
                "source_file": path.name,
                "sha256": digest,
                "bytes": path.stat().st_size,
                "width": width,
                "height": height,
                "detected_format": detected,
                "card_format": card_format(width, height),
                "status": "pending",
            }
        )

    duplicates = [files for files in by_digest.values() if len(files) > 1]
    manifest = {
        "batch": args.batch,
        "created": date.today().isoformat(),
        "root": str(root),
        "counts": {
            "files": len(paths),
            "readable": len(entries),
            "unreadable": len(unreadable),
            "duplicate_groups": len(duplicates),
        },
        "unreadable": unreadable,
        "duplicates": duplicates,
        "entries": entries,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest["counts"], ensure_ascii=False))
    if duplicates:
        print("Erreur : le lot contient encore des doublons exacts.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
