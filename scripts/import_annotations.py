"""Merge explicitly selected review files into the provisional annotations."""
import json
from pathlib import Path
import sys


def merge(paths):
    dest = Path("data/annotations.json")
    records = json.loads(dest.read_text(encoding="utf8"))
    sources = {x["id"]: x["source"] for x in
               json.loads(Path("src/db.json").read_text(encoding="utf8"))["items"]
               if x["type"] == "Paper"}
    for path in paths:
        item = json.loads(Path(path).read_text(encoding="utf8"))
        key = item["id"]
        if key in records or sources[key] != item["source"] or not item["fields"]:
            raise ValueError("Existing record, source mismatch or no fields: " + key)
        records[key] = item
    dest.write_text(json.dumps(records, ensure_ascii=False, indent=2)+"\n", encoding="utf8")


if __name__ == "__main__":
    if not sys.argv[1:]:
        raise SystemExit("Pass reviewed JSON file paths")
    merge(sys.argv[1:])
