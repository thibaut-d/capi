"""Produit un OCR d'aide, reprenable et non autoritatif, pour un manifeste de fiches.

Usage :
  <python-avec-rapidocr> scripts/draft-card-ocr.py <manifest.json> <dossier-sortie> [--workers 4]

Chaque image produit un JSON nommé par son SHA-256. Une sortie existante et valide est conservée,
ce qui permet de reprendre un lot interrompu. L'OCR ne remplace jamais la lecture visuelle exigée
par le contrat des descriptions.
"""

from __future__ import annotations

import argparse
import json
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path


_engine = None


def ocr_one(payload: tuple[str, str, str, str]) -> tuple[str, bool, str]:
    global _engine
    relative, digest, image_path, output_path = payload
    output = Path(output_path)
    try:
        if output.exists():
            previous = json.loads(output.read_text(encoding="utf-8"))
            if previous.get("sha256") == digest and previous.get("status") == "ok":
                return relative, True, "cached"
        if _engine is None:
            from rapidocr_onnxruntime import RapidOCR

            _engine = RapidOCR()
        result, _ = _engine(image_path)
        lines = []
        for box, text, confidence in result or []:
            lines.append(
                {
                    "text": text,
                    "confidence": round(float(confidence), 4),
                    "box": [[round(float(x), 1), round(float(y), 1)] for x, y in box],
                }
            )
        value = {
            "path": relative,
            "sha256": digest,
            "status": "ok",
            "notice": "Aide à la transcription uniquement ; une lecture visuelle reste obligatoire.",
            "lines": lines,
        }
        output.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return relative, True, "written"
    except Exception as error:  # Le lot continue ; les erreurs sont réconciliées à la fin.
        value = {"path": relative, "sha256": digest, "status": "error", "error": str(error)}
        output.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return relative, False, str(error)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    root = Path(manifest["root"])
    args.output.mkdir(parents=True, exist_ok=True)
    payloads = [
        (
            entry["path"],
            entry["sha256"],
            str(root / Path(entry["path"])),
            str(args.output / f'{entry["sha256"]}.json'),
        )
        for entry in manifest["entries"]
    ]

    ok = 0
    errors = []
    with ProcessPoolExecutor(max_workers=args.workers) as executor:
        futures = [executor.submit(ocr_one, payload) for payload in payloads]
        for done, future in enumerate(as_completed(futures), start=1):
            relative, success, detail = future.result()
            if success:
                ok += 1
            else:
                errors.append({"path": relative, "error": detail})
            if done % 50 == 0 or done == len(futures):
                print(f"{done}/{len(futures)} · ok {ok} · erreurs {len(errors)}", flush=True)

    summary = {"total": len(payloads), "ok": ok, "errors": errors}
    (args.output / "_summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
