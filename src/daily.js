import { existing, intake } from "./intake";
import "./daily.css";
const days = Object.values(
  import.meta.glob("../data/daily/*.json", { eager: true, import: "default" }),
).sort((a, b) => b.date.localeCompare(a.date));
const repo = "https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki";
const states = {
  pending: "待审核",
  approved: "已通过",
  later: "稍后看",
  rejected: "已略过",
  stored: "已入库",
};
const labels = {
  innovation: "方法摘要",
  input: "输入",
  output: "输出",
  limits: "局限",
};
function weekView(day, e, join) {
  const range = days.filter(
    (d) =>
      Date.parse(day.date) - Date.parse(d.date) >= 0 &&
      Date.parse(day.date) - Date.parse(d.date) < 7 * 86400000,
  );
  const groups = new Map(),
    seen = new Set();
  for (const d of range)
    d.items.forEach((x, i) => {
      if (seen.has(x.source)) return;
      seen.add(x.source);
      const topic = x.topics[0] || "其他";
      if (!groups.has(topic)) groups.set(topic, []);
      groups.get(topic).push({ ...x, date: d.date, i });
    });
  const previous = days.filter(d => {
    const age = (Date.parse(day.date)-Date.parse(d.date))/86400000;
    return age>=7 && age<14;
  });
  const prior = new Map();
  for (const d of previous) for (const x of d.items)
    prior.set(x.source,x.topics[0] || "其他");
  const counts = [...new Set([...groups.keys(),...prior.values()])].map(topic =>
    e(topic)+"　本期 "+(groups.get(topic)?.length || 0)+" / 上期 "+
    (previous.length ? [...prior.values()].filter(t=>t===topic).length : "暂无记录"));
  const io = r => ["input","output","limits"].map((k,i) => {
    const v = r.ai?.fields?.[k]?.summary;
    return v ? "<p><b>"+["输入","输出","局限"][i]+"</b>　"+e(v)+"</p>" : "";
  }).join("");
  return `<div class="weekly"><h2>近七天 · 按方向对读</h2><p>截至 ${day.date}，已有 ${range.length} 期日报，共 ${seen.size} 条。点击题目查看原始日报和审核信息。</p><details open><summary>主方向对照 · 上期有 ${previous.length} 天记录，缺失日期不计为零</summary><p>${counts.join("<br>")}</p><small>仅反映采集样本，不能据此推断领域增速或跨协议排名。</small></details>${join([...groups], ([topic, items]) => `<section><h3>${e(topic)} · ${items.length}</h3>${join(items, (r) => `<a href="#p=8&day=${r.date}&item=${r.i}"><div><small>${r.date} · ${e(r.kind)}</small><strong>${e(r.brief?.headline || r.title)}</strong></div><div>${e(r.brief?.gist || r.title)}<p>${e(r.brief?.method || "")}</p>${io(r)}</div><div><small>阅读关注点</small><br>${e(r.brief?.focus || "待核对原文")}</div></a>`)}</section>`)}</div>`;
}
const cache = (x) => "review:v1:" + x.source;
const read = (x) => JSON.parse(localStorage.getItem(cache(x)) || "{}");
const save = (x, record) =>
  localStorage.setItem(cache(x), JSON.stringify({ ...read(x), ...record }));
export function daily({ db, p, e, detail, icon, join }) {
  if (!days.length) return '<section class="pad">还没有发布的日报</section>';
  const index = Math.max(
      0,
      days.findIndex((x) => x.date === p.get("day")),
    ),
    day = days[index],
    filter = p.get("queue") || "all";
  const rows = day.items
    .map((x, i) => ({ ...x, i, paper: existing(x, db.items) }))
    .sort((a, b) => Number(!!b.ai) - Number(!!a.ai));
  const state = (x) => (x.paper ? "stored" : read(x).state || "pending");
  const subset = (k) =>
    rows.filter((x) => k === "all" || (k === "ai" ? x.ai : state(x) === k));
  const shown = subset(filter),
    x = shown.find((x) => String(x.i) === p.get("item")) || shown[0];
  const href = (date, queue = "all", i = "") =>
    "#p=8&day=" + date + "&queue=" + encodeURIComponent(queue) + "&item=" + i;
  const nav = (i, t) =>
    days[i]
      ? '<a href="' + href(days[i].date) + '">' + t + "</a>"
      : "<span>" + t + "</span>";
  const header = `<div class="bulletin"><div class="bar"><div><div class="kicker">NAVIGATION RESEARCH · DAILY</div><h1>科研日报</h1></div><em></em><div class="dates">${nav(index + 1, "‹ 上一期")}<select aria-label="日报日期" id="issueDay">${join(days, (d) => "<option " + (d === day ? "selected" : "") + ">" + e(d.date) + "</option>")}</select>${nav(index - 1, "下一期 ›")}</div></div>
<div class="dailyStats"><span>${rows.filter((x) => x.kind !== "GitHub").length} 篇论文</span><span>${rows.filter((x) => x.kind === "GitHub").length} 个项目</span><span>${subset("ai").length} 篇 AI 解读</span><em></em><a target="_blank" rel="noopener" href="${repo}/actions/runs/${day.run}">运行记录 ${icon("ArrowUpRight")}</a></div>
<div class="queues">${join(Object.entries({ all: "全部", ai: "AI 解读", ...states }), ([k, v]) => '<a class="' + (filter === k ? "on" : "") + '" href="' + href(day.date, k) + '">' + v + " " + subset(k).length + "</a>")}</div>`;
  const footer = `<details class="dailyLog"><summary>数据源与模型用量 · ${day.logs.reduce((n, s) => n + Number(s.match(/(\d+) tokens/)?.[1] || 0), 0).toLocaleString()} tokens</summary>${join(day.logs, (s) => "<div>" + e(s) + "</div>")}</details></div>`;
  const switcher = `<div class="bar"><a class="chip ${p.has("week") ? "" : "on"}" href="#p=8&day=${day.date}">当日速读</a><a class="chip ${p.has("week") ? "on" : ""}" href="#p=8&day=${day.date}&week=1">近七天对读</a></div>`;
  if (p.has("week"))
    return (
      header
        .split('<div class="dailyStats">')[0]
        .replaceAll("&queue=all&item=", "&week=1") +
      switcher +
      weekView(day, e, join) +
      "</div>"
    );
  if (!x)
    return (
      header +
      switcher +
      '<section class="pad">当前筛选下没有候选。<a href="' +
      href(day.date) +
      '">显示全部</a></section>' +
      footer
    );
  const list = join(
    shown,
    (r) =>
      `<a href="${href(day.date, filter, r.i)}" title="${e(r.title)}" class="candidate ${x === r ? "chosen" : ""}"><div><b>${e(r.kind)}</b>${r.ai ? " · AI 解读" : ""}<em></em>${states[state(r)]}</div><strong>${e(r.brief?.headline || r.title)}</strong><span class="gist">${e(r.brief?.gist || "")}</span></a>`,
  );
  const draft = read(x).edit || {},
    fields = x.ai?.fields || {},
    route = draft.route || x.topics.find((t) => Object.hasOwn(db.routes, t));
  const editBox = `<details id="entry" ${state(x) === "approved" ? "open" : ""}><summary>核对并编辑入库信息</summary>
<div class="entryFields"><label>论文简称<input name="id" value="${e(draft.id ?? (x.title.match(/^([A-Za-z0-9_.-]+):/)?.[1] || ""))}" placeholder="唯一英文 ID"></label>
<label>研究方向<select name="route"><option value="">请选择</option>${join(Object.keys(db.routes), (r) => "<option " + (r === route ? "selected" : "") + ">" + e(r) + "</option>")}</select></label></div>
${join(Object.entries(labels), ([k, v]) => "<label>" + v + '<textarea name="' + k + '">' + e(draft[k] ?? fields[k === "innovation" ? "method" : k]?.summary ?? "") + "</textarea></label>")}
<details><summary>选择技术标签</summary>${join(
    Object.entries(db.tax),
    ([k, tags]) =>
      "<details><summary>" +
      e(k) +
      "</summary>" +
      join(tags, (t) => {
        let val = JSON.stringify([k, t]);
        return (
          '<label class="tick"><input type="checkbox" value="' +
          e(val) +
          '" ' +
          (draft.tags?.some((a) => JSON.stringify(a) === val)
            ? "checked"
            : "") +
          ">" +
          e(t) +
          "</label>"
        );
      }) +
      "</details>",
  )}</details>
<p>草稿自动保存在本机。提交前请逐项核对原文，删除无依据的推断。正式条目默认保留待核实标记。</p></details>`;
  const ops = x.paper
    ? "已入库 · " + detail(x.paper)
    : `<div class="reviewActions">${join(
        Object.entries(states).filter(([k]) => k !== "stored"),
        ([k, v]) =>
          '<button data-decision="' +
          k +
          '" class="' +
          (state(x) === k ? "on" : "") +
          '">' +
          {
            approved: "通过",
            rejected: "略过",
            later: "稍后看",
            pending: "待审核",
          }[k] +
          "</button>",
      )}</div>
<small>审核状态仅存于本机。项目可标记审核结果，仅论文支持入库。</small>
${x.kind === "GitHub" ? "" : editBox + (state(x) === "approved" ? `<p>向 GitHub 提交公开入库申请。仓库所有者确认创建 Issue 后，工作流会生成审核分支。合并并发布后才显示已入库。</p><button id="submitPaper" class="primary">提交入库申请 ↗</button><button id="downloadPaper">下载 Markdown</button><p id="entryError" role="alert"></p>` : "")}`;
  const content =
    header +
    switcher +
    `<div class="dailyGrid"><section class="candidateList">${list}</section><section class="paperReview"><div class="bar"><b>${e(x.kind)}</b><em></em><a target="_blank" rel="noopener" href="${e(x.source)}">查看原始来源 ↗</a></div>
${x.brief ? `<h2>${e(x.brief.headline || x.title)}</h2><div class="takeaway"><small>一句话看懂 · ${e(x.brief.basis)} · 待核实</small><div>${e(x.brief.gist)}</div>${x.brief.method ? "<p><b>怎么做　</b>" + e(x.brief.method) + "</p>" : ""}${x.brief.focus ? "<p><b>看点　</b>" + e(x.brief.focus) + "</p>" : ""}</div>${x.brief.headline ? "<p>" + e(x.title) + "</p>" : ""}` : "<h2>" + e(x.title) + "</h2>"}${join(x.topics, (t) => '<span class="topic">' + e(t) + "</span>")}
${
  x.ai
    ? `<div class="aiTitle">${icon("BrainCircuit")} AI 解读 <small>${e(x.ai.scope)} · 待人工核实</small></div>
${join(Object.entries(fields), ([k, v]) => '<div class="finding"><b>' + e({ method: "方法", input: "输入", output: "输出", limits: "局限", method_excerpt: "摘译" }[k] || k) + "</b><div>" + e(v.summary) + "<details><summary>原文线索</summary>" + e(v.evidence) + "</details></div></div>")}
<details class="reviewNote"><summary>模型复核意见</summary><div>${e(x.ai.review || "无复核记录")}</div></details>`
    : '<p class="reviewNote">本条未做正文抽样复核，请查看原始来源。</p>'
}
<h2>候选审核</h2>${ops}</section></div>` +
    footer;
  queueMicrotask(() => {
    const root = document.querySelector(".bulletin");
    if (!root) return;
    root.oninput = (ev) => {
      if (ev.target.closest("#entry")) save(x, { edit: getEdit() });
    };
    function getEdit() {
      const edit = {
        tags: Array.from(root.querySelectorAll("#entry input:checked"), (el) =>
          JSON.parse(el.value),
        ),
      };
      root
        .querySelectorAll("#entry [name]")
        .forEach((el) => (edit[el.name] = el.value));
      return edit;
    }
    root.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      ev.stopPropagation();
      if (b.dataset.decision) {
        save(x, { state: b.dataset.decision });
        const next = filter === "all" || filter === "ai" ? filter : "all";
        const focusReview = () =>
          requestAnimationFrame(() =>
            document
              .querySelector(".reviewActions")
              ?.scrollIntoView({ block: "center" }),
          );
        if (location.hash === href(day.date, next, x.i)) {
          window.onhashchange();
          focusReview();
        } else {
          window.addEventListener("hashchange", focusReview, { once: true });
          location.hash = href(day.date, next, x.i);
        }
        return;
      }
      try {
        const edit = getEdit(),
          md = intake(day.date, x, edit, db);
        if (b.id === "downloadPaper") {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(
            new Blob([md], { type: "text/markdown" }),
          );
          a.download = edit.id.trim() + ".md";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        } else {
          const body =
            "```json\n" +
            JSON.stringify({ day: day.date, source: x.source, edit }) +
            "\n```";
          const target =
            repo +
            "/issues/new?" +
            new URLSearchParams({
              title: "[Wiki intake] " + edit.id.trim(),
              body,
            });
          if (target.length > 7000)
            throw Error("申请过长，请精简内容或下载 Markdown 本地导入。");
          window.open(target, "_blank", "noopener");
        }
      } catch (err) {
        root.querySelector("#entryError").textContent = err.message;
      }
    };
    const selected = root.querySelector(".chosen"),
      panel = root.querySelector(".candidateList");
    if (selected) {
      panel.scrollTop = selected.offsetTop;
      panel.scrollLeft =
        selected.getBoundingClientRect().left -
        panel.getBoundingClientRect().left;
    }
  });
  return content;
}
