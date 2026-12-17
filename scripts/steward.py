"""Scan coverage, propose links and prepare bounded, evidence-backed PR input."""
import json
import os
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import re
import sys

if __package__:
    from . import enrich as reader, research as r
else:
    import enrich as reader, research as r

OUT = Path("research-out")
DAY = r.TODAY


def missing(db, x):
    notes = [db["annotations"].get(x["id"], {})] + db["supplements"].get(x["id"], [])
    return [k for k in reader.FIELDS if x.get(k) in (None, "", "unknown", "未知")
            and not any(k in note.get("fields", {}) for note in notes)]


def audit(db, papers):
    lines = [f"# 导航知识库巡检 · {DAY}", f"{len(papers)} 篇论文，{len(db['edges'])} 条关系。建议仅供核查。"]
    routes = db["routes"]
    concepts = set(sum(routes.values(), []))
    linked = {frozenset((e["source"], e["target"])) for e in db["edges"]}
    counts = Counter(x.get("route") for x in papers)
    gaps, edges, fields = [], [], []
    for topic in r.CFG["topics"]:
        if topic not in routes:
            gaps.append(f"- {topic} 有检索词，尚无对应路线")
    for route, nodes in routes.items():
        if not nodes or not counts[route]:
            gaps.append(f"- {route} 缺概念节点或论文")
    for x in papers:
        name = x["id"]
        unknown = missing(db,x)
        if unknown:
            fields.append(f"- {name} · {', '.join(unknown)}")
        tags = set(sum(x.get("tags",{}).values(),[]))
        matches = set(r.classify(x["title"]))
        if not x.get("route") or not tags or (matches and x.get("route") not in matches):
            gaps.append(f"- {name} · 当前 {x.get('route') or '未分类'} · 标题命中 {', '.join(sorted(matches)) or '无'} · {len(tags)} 个标签")
        for c in sorted(concepts):
            evidence = "已有标签" if c in tags else "标题" if r.norm(c) and " "+r.norm(c)+" " in " "+r.norm(x["title"])+" " else ""
            if evidence and frozenset((name,c)) not in linked:
                edges.append(f"- [{name}]({x['source']}) → {c} · {evidence}匹配，建议核查 related_to")
    for title, rows in [("技术路线缺口",gaps),("图谱关联建议",edges),("待补字段（可能不适用）",fields)]:
        lines += [f"## {title} · {len(rows)}",*(rows or ["未发现"])]
    return "\n".join(lines)+"\n"


def plan(db,papers,pending):
    pool = []
    for x in sorted(papers,key=lambda x:x["id"]):
        need = missing(db,x)
        if not need or x["id"] in pending:
            continue
        if not (r.ARXIV.fullmatch(x["source"].removeprefix("https://")) or x["source"] in reader.PROJECTS):
            continue
        if "protocol" not in need and "results" in need:
            need.remove("results")
        if need:
            pool.append(dict(x,missing=need))
    start = (DAY.toordinal()*3)%len(pool) if pool else 0
    queue = (pool[start:]+pool[:start])[:3]
    seen = set().union(*(r.keys(x) for x in papers))
    fresh = []
    for age in range(7):
        day = str(DAY-r.dt.timedelta(days=age))
        path = Path(f"data/daily/{day}.json")
        if not path.exists():
            continue
        for x in json.loads(path.read_text(encoding="utf8"))["items"]:
            if x["kind"]!="arXiv" or r.keys(x)&seen or not re.fullmatch(r"https://arxiv\.org/abs/\d{4}\.\d{4,5}",x["source"]):
                continue
            name = "arXiv-"+x["source"].split("/")[-1]
            route = next((t for t in x["topics"] if t in db["routes"]),None)
            if route and name not in pending:
                fresh.append(dict(x,id=name,route=route,day=day))
                seen.update(r.keys(x))
    return queue+fresh[:2]


def main(mode):
    OUT.mkdir(exist_ok=True)
    db = json.loads(Path("src/db.json").read_text(encoding="utf8"))
    papers = [x for x in db["items"] if x["type"]=="Paper"]
    summary = audit(db,papers)
    (OUT/"audit.md").write_text(summary,encoding="utf8")
    if mode=="audit":
        print(summary)
        return
    if mode!="daily" or not all(reader.KEYS.values()):
        raise SystemExit("Daily review needs three provider keys")
    pending = set()
    for body in json.loads((OUT/"pending.json").read_text(encoding="utf8")):
        for row in (body or "").splitlines():
            if row.startswith("review-id: "):
                pending.add(row[11:])
    queue = plan(db,papers,pending)
    reader.OUT.mkdir(exist_ok=True)
    edits = []
    with ThreadPoolExecutor(max_workers=3) as workers:
        for x,note in zip(queue,workers.map(reader.enrich,range(len(queue)),queue)):
            if not note:
                continue
            if "day" in x and "architecture" not in note["fields"]:
                continue
            edits.append(dict(note=note,day=x.get("day"),route=x.get("route")))
    (OUT/"edits.json").write_text(json.dumps(edits,ensure_ascii=False),encoding="utf8")
    print("Selected",len(queue),"Accepted",len(edits))
    if queue and not edits:
        print("::warning::No eligible evidence this run. Review logs for source or provider errors.")


if __name__=="__main__":
    main(sys.argv[1])
