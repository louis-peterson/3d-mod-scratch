#!/usr/bin/env python3
"""Export a readable index of the project's hash-named assets."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PROJECT = ROOT / "assets" / "project.json"
DEFAULT_OUTPUT = ROOT / "app" / "src" / "data" / "assets.json"


def collect_assets(project: dict[str, Any]) -> list[dict[str, Any]]:
    assets: dict[tuple[str, str], dict[str, Any]] = {}
    for target in project.get("targets", []):
        target_name = target.get("name", "Unnamed target")
        for kind in ("costumes", "sounds"):
            for item in target.get(kind, []):
                asset_id = item.get("assetId")
                extension = item.get("dataFormat")
                if not asset_id or not extension:
                    continue
                key = (asset_id, extension)
                record = assets.setdefault(
                    key,
                    {
                        "assetId": asset_id,
                        "dataFormat": extension,
                        "file": f"assets/{asset_id}.{extension}",
                        "references": [],
                    },
                )
                reference = {
                    "target": target_name,
                    "kind": "costume" if kind == "costumes" else "sound",
                    "name": item.get("name", ""),
                }
                if kind == "costumes":
                    for dimension in ("bitmapResolution", "rotationCenterX", "rotationCenterY"):
                        if dimension in item:
                            reference[dimension] = item[dimension]
                if reference not in record["references"]:
                    record["references"].append(reference)
    return [assets[key] for key in sorted(assets)]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DEFAULT_PROJECT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    project = json.loads(args.input.read_text(encoding="utf-8"))
    result = {
        "source": "assets/project.json",
        "note": "Original hashed filenames are retained for runtime compatibility.",
        "assets": collect_assets(project),
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
