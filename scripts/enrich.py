"""Generate reviewable annotations. No git writes or execution of model output."""
import concurrent.futures
import json
import os
from pathlib import Path
import re
import threading
import time
if __package__:
    from .model_client import SERVICES, chat
    from .research import Paragraphs, request, paper_text
else:
    from model_client import SERVICES, chat
    from research import Paragraphs, request, paper_text

FIELDS = ("problem","architecture","input","output","training","path","protocol","results","limits")
OUT = Path("research-out/enrichment")
KEYS = {p:os.environ.get(name) for p,(name,_,_) in SERVICES.items()}
LOCK = threading.Lock()
last = 0
PROJECTS = {"https://github.com/wuyi2121/OpenXNav":"https://raw.githubusercontent.com/wuyi2121/OpenXNav/main/README.md",
            "https://huggingface.co/LightOriginsHQ/LightNav-0.5":"https://huggingface.co/LightOriginsHQ/LightNav-0.5/raw/main/README.md"}


def throttle():
    global last
    with LOCK:
        time.sleep(max(0,3.2-(time.monotonic()-last)))
        last=time.monotonic()


def material(x):
    src=x["source"]
    if src in PROJECTS:
        return request(PROJECTS[src],raw=True).decode()[:4800],"项目说明"
    if not re.fullmatch(r"https://arxiv.org/abs/\d{4}\.\d{4,5}",src):
        raise ValueError("unsupported source")
    throttle()
    parser=Paragraphs()
    page=request(src,raw=True).decode("utf8","replace")
    parser.feed(page)
    abstract=next((t for t in parser.blocks if t.startswith("Abstract")),None)
    if not abstract:
        import html
        block=re.search(r'<blockquote[^>]*class="abstract[^"]*"[^>]*>(.*?)</blockquote>',page,re.S)
        if not block:
            raise ValueError("no abstract")
        abstract=html.unescape(re.sub(r"<[^>]+>"," ",block[1]))
    try:
        throttle()
        body=paper_text(src.split("/")[-1])
        return abstract+"\n"+"\n".join(body.splitlines()[::3]),"摘要与正文抽样"
    except Exception:
        return abstract,"摘要"


def call(provider, prompt, text):
    result,usage=chat(provider,KEYS[provider],prompt,text,False)
    print(provider,usage.get("total_tokens"),flush=True)
    return json.loads(result.removeprefix("```json").removeprefix("```").removesuffix("```").strip())


def invoke(provider, prompt, text, review=None):
    for attempt in range(2):
        try:
            obj = call(provider,prompt,text)
            if not isinstance(obj,dict) or ((review if review is not None else provider!="deepseek") and not isinstance(obj.get("accept"),list)):
                raise ValueError("invalid format")
            return obj
        except (OSError, ValueError) as exc:
            if attempt or getattr(exc,"code",500) not in (408,429,500,502,503,504):
                raise
            time.sleep(3)


def enrich(index,x):
    try:
        raw,scope=material(x)
        text=" ".join(raw.split())[:5250]
        provider=x.get("provider","deepseek")
        draft=invoke(provider,x.get("instruction","")+"\n提取机器人研究要点，严格输出JSON对象。键仅为 "+",".join(x.get("missing",FIELDS))+"，每项值为[中文说明,英文原文证据]。说明40至85字，具体描述技术细节，证据逐字复制连续5至10词。区分训练与部署。只记录作者明确报告的局限。结果仅在明确评测任务、数据和指标时填写。无依据的键省略。",text,False)
        verified={}
        for key in x.get("missing",FIELDS):
            v=draft.get(key)
            if (isinstance(v,list) and len(v)==2 and all(isinstance(t,str) for t in v)
                    and 5<=len(v[0])<=220 and 3<=len(v[1].split())<=10 and v[1] in text
                    and not re.search(r"https?://|[<>]",v[0])):
                verified[key]=v
        if not verified:
            raise ValueError("no evidence")
        reviewer=[p for p in ("qwen","minimax","deepseek") if p!=provider][index%2]
        verdict=invoke(reviewer,"独立逐字段核对英文资料和候选。仅保留原文支持的整句，拒绝推测、错译、数值或实验协议不明、将相关工作误当本文、训练和部署混淆。只返回JSON对象，如 {\"accept\":[\"problem\",\"input\"]}，列出支持的键。",text+"\n候选："+json.dumps(verified,ensure_ascii=False),True)
        if not isinstance(verdict.get("accept"), list):
            raise ValueError("invalid review")
        keep={k:v for k,v in verified.items() if k in verdict["accept"]}
        if "protocol" not in keep:
            keep.pop("results",None)
        if not keep:
            raise ValueError("review rejected")
        out=dict(id=x["id"],source=x["source"],scope=scope,reader=SERVICES[provider][2],
                 reviewer=SERVICES[reviewer][2],fields=keep,run=os.environ["GITHUB_RUN_ID"])
        (OUT/f"{index}.json").write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding="utf8")
        print(index,x["id"],len(keep),flush=True)
        return out
    except Exception as error:
        print(index,x["id"],type(error).__name__,getattr(error,"code",""),flush=True)


if __name__=="__main__":
    OUT.mkdir(parents=True,exist_ok=True)
    papers=[x for x in json.loads(Path("src/db.json").read_text(encoding="utf8"))["items"] if x["type"]=="Paper"]
    start=int(os.getenv("OFFSET","0"))
    limit=int(os.getenv("BATCH","5"))
    if not 1<=limit<=35 or start<0 or not all(KEYS.values()):
        raise SystemExit("Check batch range and three independent secrets")
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(lambda pair:enrich(*pair),list(enumerate(papers))[start:start+limit]))
    if not list(OUT.glob("*.json")):
        raise SystemExit("No accepted records")
