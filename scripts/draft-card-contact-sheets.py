"""Crée des planches de contrôle visuel numérotées depuis un manifeste de fiches.

Usage :
  python scripts/draft-card-contact-sheets.py manifest.json dossier-sortie [--start 0] [--count 120]

Les planches sont des aides de revue dans tmp/ ; elles ne remplacent ni les images originales ni
les descriptions JSON. L'index associe chaque numéro visible au chemin et au SHA-256 d'origine.
"""

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


COLS = 4
ROWS = 3
THUMB_WIDTH = 420
THUMB_HEIGHT = 620
LABEL_HEIGHT = 92
MARGIN = 18


def fit_label(draw: ImageDraw.ImageDraw, text: str, width: int, font: ImageFont.ImageFont) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=font) <= width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines[:3]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--start", type=int, default=0)
    parser.add_argument("--count", type=int)
    args = parser.parse_args()

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    root = Path(manifest["root"])
    entries = manifest["entries"][args.start :]
    if args.count is not None:
        entries = entries[: args.count]
    args.output.mkdir(parents=True, exist_ok=True)

    font = ImageFont.load_default(size=20)
    sheet_width = MARGIN + COLS * (THUMB_WIDTH + MARGIN)
    sheet_height = MARGIN + ROWS * (THUMB_HEIGHT + LABEL_HEIGHT + MARGIN)
    sheet_size = COLS * ROWS
    index = []

    for sheet_number in range(math.ceil(len(entries) / sheet_size)):
        canvas = Image.new("RGB", (sheet_width, sheet_height), "#eee9df")
        draw = ImageDraw.Draw(canvas)
        subset = entries[sheet_number * sheet_size : (sheet_number + 1) * sheet_size]
        sheet_name = f"sheet-{args.start + sheet_number * sheet_size:04d}.jpg"
        mapped = []
        for offset, entry in enumerate(subset):
            absolute_index = args.start + sheet_number * sheet_size + offset
            col = offset % COLS
            row = offset // COLS
            x = MARGIN + col * (THUMB_WIDTH + MARGIN)
            y = MARGIN + row * (THUMB_HEIGHT + LABEL_HEIGHT + MARGIN)
            with Image.open(root / Path(entry["path"])) as source:
                thumb = ImageOps.contain(source.convert("RGB"), (THUMB_WIDTH, THUMB_HEIGHT))
            tx = x + (THUMB_WIDTH - thumb.width) // 2
            ty = y + (THUMB_HEIGHT - thumb.height) // 2
            canvas.paste(thumb, (tx, ty))
            draw.rectangle((x, y, x + THUMB_WIDTH, y + THUMB_HEIGHT), outline="#4b493f", width=2)
            label = f"{absolute_index:04d} · {entry['source_file']}"
            for line_index, line in enumerate(fit_label(draw, label, THUMB_WIDTH, font)):
                draw.text((x, y + THUMB_HEIGHT + 6 + line_index * 24), line, fill="#111111", font=font)
            mapped.append({"index": absolute_index, "path": entry["path"], "sha256": entry["sha256"]})
        canvas.save(args.output / sheet_name, quality=88, optimize=True)
        index.append({"sheet": sheet_name, "entries": mapped})
        print(sheet_name, flush=True)

    (args.output / "index.json").write_text(
        json.dumps({"manifest": str(args.manifest), "sheets": index}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
