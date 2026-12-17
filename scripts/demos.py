"""Find author-embedded videos on known project pages without downloading media."""
import json
import re
import time
import urllib.request as http
from urllib.parse import urljoin,urlsplit,parse_qs
from html.parser import HTMLParser
from pathlib import Path


PAGES = {
    "Diffusion-Policy":"https://diffusion-policy.cs.columbia.edu/",
    "ViNT":"https://general-navigation-models.github.io/vint/",
    "NoMaD":"https://general-navigation-models.github.io/nomad/",
    "GNM":"https://general-navigation-models.github.io/gnm/",
    "OpenVLA":"https://openvla.github.io/",
    "VoxPoser":"https://voxposer.github.io/",
    "ConceptGraphs":"https://concept-graphs.github.io/",
    "NaVILA":"https://navila-bot.github.io/",
    "NeRF":"https://www.matthewtancik.com/nerf",
    "LM-Nav":"https://sites.google.com/view/lmnav",
    "Code-as-Policies":"https://code-as-policies.github.io/",
    "VLMaps":"https://vlmaps.github.io/",
    "VLFM":"https://naoki.io/portfolio/vlfm/",
    "NaVid":"https://pku-epic.github.io/NaVid/",
    "StreamVLN":"https://streamvln.github.io/",
    "ViPlanner":"https://leggedrobotics.github.io/viplanner/",
    "iPlanner":"https://iplanner.github.io/",
    "UniSim":"https://universal-simulator.github.io/unisim/",
}
SITE = r"https://[A-Za-z0-9-]+\.github\.io/[\w./-]*"


class NoRedirect(http.HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None


class Videos(HTMLParser):
    def __init__(self,page):
        super().__init__()
        self.page=page
        self.urls=[]

    def handle_starttag(self,tag,attrs):
        if tag not in ("video","source","iframe","a"):
            return
        a=dict(attrs)
        u=urljoin(self.page,a.get("src") or a.get("href") or "")
        p=urlsplit(u)
        if p.scheme!="https" or p.username or p.password:
            return
        if p.hostname in ("www.youtube.com","youtube.com","www.youtube-nocookie.com","youtu.be"):
            vid=(parse_qs(p.query).get("v") or [p.path.strip("/").split("/")[-1]])[0]
            if re.fullmatch(r"[\w-]{11}",vid):
                self.urls.append("https://www.youtube.com/watch?v="+vid)
        elif p.hostname=="player.vimeo.com" and re.fullmatch(r"/video/\d+",p.path):
            self.urls.append("https://vimeo.com/"+p.path.split("/")[-1])
        elif p.netloc==urlsplit(self.page).netloc and p.path.lower().endswith((".mp4",".webm",".mov")):
            self.urls.append(u)


def discover(x):
    page=x.get("project") or PAGES.get(x["id"]) or x.get("candidate_page")
    if not page and re.fullmatch(r"https://arxiv.org/abs/\d{4}\.\d{4,5}",x.get("source","")):
        try:
            time.sleep(3.2)
            with http.build_opener(NoRedirect).open(x["source"],timeout=10) as response:
                raw=response.read(500000).decode("utf8","replace")
            matches=re.findall(SITE,raw)
            if matches:
                page=x["candidate_page"]=matches[0].rstrip(".")
        except OSError:
            return
    if not page or (page not in PAGES.values() and not re.fullmatch(SITE,page)):
        return
    try:
        with http.build_opener(NoRedirect).open(page,timeout=12) as resp:
            html=resp.read(1500000).decode("utf8","replace")
        v=Videos(page)
        v.feed(html)
        if page==x.get("candidate_page") and x["source"].split("/")[-1] not in html:
            return
        urls=[u for u in v.urls if not re.search("logo|background|hero-loop|icon",u,re.I)]
        if urls:
            return dict(page=page,video=urls[0])
    except (ValueError,OSError) as exc:
        print(x["id"],type(exc).__name__,flush=True)


if __name__=="__main__":
    db=json.loads(Path("src/db.json").read_text(encoding="utf8"))
    out=Path("data/demos.json")
    results=json.loads(out.read_text(encoding="utf8"))
    papers=[x for x in db["items"] if x["type"]=="Paper" and x["id"] not in results]
    papers.sort(key=lambda x:x.get("added",""),reverse=True)
    import datetime
    start=(datetime.date.today().toordinal()*4)%max(1,len(papers))
    for x in papers[:2]+papers[start:start+4]:
        if x["id"] not in results:
            video=discover(x)
            if video:
                results[x["id"]]=video
    out.write_text(json.dumps(results,indent=2,sort_keys=True)+"\n",encoding="utf8")
