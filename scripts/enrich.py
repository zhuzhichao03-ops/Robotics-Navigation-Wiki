"""Generate reviewable annotations. No git writes or execution of model output."""
import concurrent.futures
import html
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
    result,usage=chat(provider,KEYS[provider],prompt,text,False,max_tokens=8192)
    print(provider,usage.get("total_tokens"),flush=True)
    start=result.find("[") if result.lstrip().startswith("[") else result.find("{")
    if start<0:
        raise ValueError("missing JSON")
    return json.JSONDecoder().raw_decode(result[start:])[0]


def invoke(provider, prompt, text, review=None, alternate=None):
    for attempt in range(2):
        try:
            obj = call(provider,prompt if not attempt else prompt+" 只返回简短JSON，禁止解释。",text)
            if review and isinstance(obj,list):
                obj={"accept":obj}
            if not isinstance(obj,dict) or ((review if review is not None else provider!="deepseek") and not isinstance(obj.get("accept"),list)):
                raise ValueError("invalid format")
            return (provider,obj) if alternate else obj
        except (OSError, ValueError, KeyError, IndexError, TypeError) as exc:
            if attempt or getattr(exc,"code",500) not in (408,429,500,502,503,504):
                raise
            if alternate:
                provider=alternate
            time.sleep(3)


def enrich(index,x):
    try:
        stage="来源"
        raw,scope=material(x)
        text=" ".join(raw.split())[:5250]
        provider=x.get("provider","deepseek")
        sentences=[t for t in re.split(r"(?<=[.!?])\s+",text) if len(t.split())>=5]
        numbered="\n".join(f"[{i}] {v}" for i,v in enumerate(sentences,1))
        stage="提取"
        allowed=x.get("missing",FIELDS)
        prompt=(x.get("instruction","")+"\n仅依据材料提取机器人研究事实。严格返回JSON对象，键仅为 "+",".join(allowed)+
                "。每项为[中文说明,支持整项的句子编号整数]，例如 {\"input\":[\"仅使用单目图像\",2]}。区别训练和部署。无依据的键省略，不能猜测。")
        draft=invoke(provider,prompt,numbered,False)
        verified={}
        evidence={}
        for key in allowed:
            pair=draft.get(key)
            if isinstance(pair,dict):
                pair=[pair.get("summary"),pair.get("evidence")]
            if not isinstance(pair,list) or len(pair)!=2:
                continue
            value,ref=pair
            if not isinstance(value,str) or not 5<=len(value.strip())<=220 or re.search(r"https?://|[<>]",value) or value.lower()=="unknown":
                continue
            if isinstance(ref,str) and re.fullmatch(r"\[?\d{1,3}\]?",ref):
                ref=int(ref.strip("[]"))
            if type(ref) is int and 1<=ref<=len(sentences):
                sentence=sentences[ref-1]
                quote=" ".join(sentence.split()[:10])
            elif isinstance(ref,str) and 3<=len(ref.split())<=10 and ref in text:
                quote=ref
                sentence=next((v for v in sentences if ref in v),ref)
            else:
                continue
            if len(quote)>220 or quote not in text:
                continue
            verified[key]=[value,quote]
            evidence[key]=[value,sentence[:650]]
        if not verified:
            raise ValueError("no evidence")
        stage="复核"
        reviewers=[p for p in ("qwen","minimax","deepseek") if p!=provider]
        reviewer=reviewers[index%2]
        reviewer,verdict=invoke(reviewer,"独立逐字段核对英文资料和候选。仅保留原文支持的整句，拒绝推测、错译、数值或实验协议不明、将相关工作误当本文、训练和部署混淆。只返回JSON对象，如 {\"accept\":[\"problem\",\"input\"]}，列出支持的键。",json.dumps(evidence,ensure_ascii=False)+"\n背景："+text,True,reviewers[1-index%2])
        if not isinstance(verdict.get("accept"), list):
            raise ValueError("invalid review")
        keep={k:v for k,v in verified.items() if k in verdict["accept"]}
        if "protocol" not in keep:
            keep.pop("results",None)
        if not keep:
            raise ValueError("review rejected")
        out=dict(id=x["id"],source=x["source"],scope=scope,reader=SERVICES[provider][2],
                 reviewer=SERVICES[reviewer][2],fields=keep,run=os.environ["GITHUB_RUN_ID"])
        if __package__:
            from .demos import discover
        else:
            from demos import discover
        if x.get("day"):
            video=discover(x)
            if video:
                out["demo"]=video
        (OUT/f"{index}.json").write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding="utf8")
        print(index,x["id"],len(keep),flush=True)
        return out
    except Exception as error:
        safe={"review rejected","no evidence","missing JSON","invalid format","missing choices","missing content","output limit","unfinished reasoning","empty response","unsupported source","no abstract"}
        reason=str(error) if str(error) in safe else type(error).__name__
        x["failure"]=f"{stage} · {reason} {getattr(error,'code','')}"
        print(index,x["id"],x["failure"],flush=True)


if __name__=="__main__":
    OUT.mkdir(parents=True,exist_ok=True)
    import steward
    db=json.loads(Path("src/db.json").read_text(encoding="utf8"))
    papers=[x for x in db["items"] if x["type"]=="Paper"]
    start=int(os.getenv("OFFSET","0"))
    limit=int(os.getenv("BATCH","5"))
    if not 1<=limit<=35 or start<0 or not all(KEYS.values()):
        raise SystemExit("Check batch range and three independent secrets")
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        queue=[dict(x,missing=steward.missing(db,x)) for x in papers[start:start+limit] if steward.missing(db,x)]
        edits=[dict(note=n) for n in pool.map(enrich,range(len(queue)),queue) if n]
        (OUT/"edits.json").write_text(json.dumps(edits),encoding="utf8")
        if queue and not edits:
            raise SystemExit("No verified changes")
