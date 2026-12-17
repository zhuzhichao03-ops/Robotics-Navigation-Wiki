"""Publish a small public snapshot. Exclude raw abstracts and private notes."""
import json
import re
import sys
from pathlib import Path
from datetime import date


def archive(folder, day, run):
    date.fromisoformat(day)
    assert re.fullmatch(r"\d+", run)
    read = lambda name: (folder/name).read_text(encoding="utf8")
    report = read("report.md").split("<!--")[0]
    status = report.partition("### 任务记录")[2].splitlines()
    logs = [s[2:] for s in status if s.startswith("- ")]
    data = dict(date=day,run=run,logs=logs,items=[])
    for row in json.loads(read("candidates.json")):
        x = {k:row[k] for k in ("title","kind","topics","source")}
        if row.get("brief"):
            x["brief"] = {k:row["brief"][k] for k in ("headline","gist","basis","method","focus") if row["brief"].get(k)}
        if not re.fullmatch(r"https://(?:arxiv\.org/abs/\d{4}\.\d{4,5}|github\.com/[\w.-]+/[\w.-]+|doi\.org/10\.\S+)",x["source"]):
            raise ValueError("unexpected source")
        aid = x["source"].split("/")[-1]
        if x["kind"]=="arXiv" and re.fullmatch(r"\d{4}\.\d{4,5}",aid) and (folder/(aid+".json")).exists():
            raw = json.loads(read(aid+".json"))
            if raw["source"]!=x["source"]:
                raise ValueError("source mismatch")
            x["ai"] = dict(scope=raw["scope"],fields=raw["fields"],review=raw.get("review"))
        data["items"].append(x)
    return data


if __name__=="__main__":
    folder = Path(sys.argv[1])
    day = sys.argv[2] if sys.argv[2]!="auto" else (folder/"day.txt").read_text().strip()
    data = archive(folder,day,sys.argv[3])
    dest = Path("data/daily")/(day+".json")
    dest.parent.mkdir(exist_ok=True)
    if dest.exists():
        raise SystemExit("archive already exists; refusing overwrite")
    dest.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
