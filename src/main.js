import { tasks, bindTasks } from "./tasks";
import { daily } from "./daily";
import "./style.css";
import db from "./db.json";
import { match } from "./filter";
import {
  createIcons,
  Compass,
  LayoutDashboard,
  LibraryBig,
  Newspaper,
  GitFork,
  Network,
  Columns3,
  BookOpen,
  Search,
  Moon,
  Sun,
  ArrowUpRight,
  ArrowRight,
  Star,
  Tags,
  FileText,
  Boxes,
  Waypoints,
  Map,
  ScanEye,
  MessagesSquare,
  Layers,
  BrainCircuit,
  Orbit,
  Plus,
  Minus,
  Maximize,
  Bookmark,
  Download,
  Settings2,
  ChevronRight,
} from "lucide";
import { marked } from "marked";
import clean from "dompurify";
import katex from "katex";
import "katex/dist/katex.min.css";
import { draw } from "./graph";
const icons = {
  Compass,
  LayoutDashboard,
  LibraryBig,
  Newspaper,
  GitFork,
  Network,
  Columns3,
  BookOpen,
  Search,
  Moon,
  Sun,
  ArrowUpRight,
  ArrowRight,
  Star,
  Tags,
  FileText,
  Boxes,
  Waypoints,
  Map,
  ScanEye,
  MessagesSquare,
  Layers,
  BrainCircuit,
  Orbit,
  Plus,
  Minus,
  Maximize,
  Bookmark,
  Download,
  Settings2,
  ChevronRight,
};
const { items, tax, edges, routes, aliases } = db,
  all = items.filter((x) => x.type === "Paper"),
  concepts = items.filter((x) => !all.includes(x)),
  find = (id) => items.find((x) => x.id === id);
let $ = (s) => document.querySelector(s),
  e = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;"),
  icon = (n) => '<i data-lucide="' + n + '"></i>',
  join = (a, f) => a.map(f).join(""),
  ls = localStorage,
  read = (k) => JSON.parse(ls[k] || "[]"),
  save = (k, v) => (ls[k] = JSON.stringify(v));
let pages = [
    "知识总览",
    "论文库",
    "技术路线",
    "知识图谱",
    "论文对比",
    "概念 Wiki",
    "我的收藏",
    "数据维护",
    "科研日报",
    "智能体任务中心",
  ],
  names = [
    "LayoutDashboard",
    "LibraryBig",
    "GitFork",
    "Network",
    "Columns3",
    "BookOpen",
    "Star",
    "Settings2",
    "Newspaper",
    "BrainCircuit",
  ],
  colors = ["#168675", "#4879da", "#8861ce", "#db8832", "#cd6082", "#3999b6"],
  symbols = [
    "Map",
    "ScanEye",
    "MessagesSquare",
    "Layers",
    "BrainCircuit",
    "Orbit",
  ];
let p, page, tags, list, filtered, query, dispose;
const url = (i, opts = {}) => {
  let u = new URLSearchParams(p);
  if (i !== page) {
    u.delete("type");
    u.delete("layout");
    u.delete("depth");
  }
  u.delete("id");
  u.set("p", i);
  for (let [k, v] of Object.entries(opts)) v ? u.set(k, v) : u.delete(k);
  return "#" + u;
};
const link = (i, label, opts) =>
    '<a href="' + e(url(i, opts)) + '">' + label + "</a>",
  detail = (x) => link(x.type === "Paper" ? 1 : 5, e(x.id), { id: x.id }),
  btn = (action, label, val = "", cls = "") =>
    '<button class="' +
    cls +
    '" data-act="' +
    action +
    '" data-v="' +
    e(val) +
    '">' +
    label +
    "</button>";
const key = (k, v) => JSON.stringify([k, v]),
  pairs = Object.entries(tax).flatMap(([k, a]) => a.map((v) => key(k, v))),
  count = (s) => all.filter((x) => match(x, [s])).length,
  pop = pairs.filter(count).sort((a, b) => count(b) - count(a));
function chip(s, num = false) {
  let [k, v] = JSON.parse(s);
  return (
    '<span title="' +
    e(k + " · " + db.glossary[k][v]) +
    '">' +
    btn(
      "tag",
      e(v) +
        (num ? " <small>" + count(s) + "</small>" : "") +
        (tags.includes(s) ? " ×" : ""),
      s,
      "chip " + (tags.includes(s) ? "on" : ""),
    ) +
    "</span>"
  );
}
const chips = (x) =>
  join(Object.entries(x.tags || {}), ([k, a]) =>
    join(a, (v) => chip(key(k, v))),
  );
const state = (x) =>
  '<small class="' +
  (x.status === "unverified" ? "pending" : "verified") +
  '">' +
  ({ abstract: "摘要已核", verified: "已核实" }[x.status] || "待核实") +
  "</small>";
const tint = (i, n) =>
  '<b class="tile" style="--c:' + colors[i] + '">' + icon(n) + "</b>";
function head(i, n, label) {
  return (
    "<h3>" +
    icon(n) +
    label +
    "<em></em>" +
    link(i, "查看全部 " + icon("ArrowUpRight")) +
    "</h3>"
  );
}
function home() {
  return (
    '<div class="intro"><div class="kicker">ROBOTICS RESEARCH &nbsp; / &nbsp; OVERVIEW</div><h1>Robotics Navigation Wiki</h1><div class="sub">机器人自主导航、视觉语言导航与具身智能的交互式科研知识库</div></div><div class="stats">' +
    join([all.length, concepts.length, pairs.length, edges.length], (n, i) =>
      link(
        [1, 5, 1, 3][i],
        tint(i, ["FileText", "Boxes", "Tags", "Waypoints"][i]) +
          "<div>" +
          ["研究论文", "技术概念", "多维标签", "技术关系"][i] +
          "<strong>" +
          n +
          "</strong></div>" +
          icon("ArrowUpRight"),
        i === 2 ? { filters: 1 } : {},
      ),
    ) +
    '</div><div class="grid"><section>' +
    head(2, "GitFork", "技术路线探索") +
    '<div class="tabs">' +
    btn("preview", "发展树", "2", ls.preview != 3 ? "on" : "") +
    btn("preview", "知识图谱", "3", ls.preview == 3 ? "on" : "") +
    "</div>" +
    canvas() +
    "</section><section>" +
    head(1, "Compass", "研究方向") +
    join(
      Object.keys(routes),
      (r, i) =>
        '<div class="direction">' +
        link(
          1,
          tint(i, symbols[i]) +
            e(r) +
            "<em></em><small>" +
            all.filter((x) => x.route === r).length +
            "</small>" +
            icon("ChevronRight"),
          { r },
        ) +
        "</div>",
    ) +
    "</section><section>" +
    head(1, "FileText", "最近收录") +
    join(
      [...all]
        .sort(
          (a, b) =>
            (b.added || b.date || "").localeCompare(a.added || a.date || "") ||
            (b.date || "").localeCompare(a.date || "") ||
            a.id.localeCompare(b.id),
        )
        .slice(0, 6),
      (x) =>
        '<div class="recent">' +
        tint(0, "FileText") +
        "<div>" +
        detail(x) +
        '<div class="sub">' +
        e(x.title || x.route) +
        "</div></div>" +
        state(x) +
        "</div>",
    ) +
    "</section><section>" +
    head(1, "Tags", "热门标签") +
    '<div class="pad">' +
    join(pop.slice(0, 16), (s) => chip(s, true)) +
    "</div></section></div>"
  );
}
function canvas() {
  return (
    '<div class="canvas"><div id="cy"></div><div class="zoom">' +
    join(["Plus", "Minus", "Maximize"], (n) => btn("zoom", icon(n), n)) +
    "</div></div>"
  );
}
function select(k, a) {
  return (
    '<select aria-label="' +
    k +
    '" data-key="' +
    k +
    '">' +
    join(
      a,
      ([v, n]) =>
        '<option value="' +
        e(v) +
        '" ' +
        ((p.get(k) || "") === v ? "selected" : "") +
        ">" +
        e(n) +
        "</option>",
    ) +
    "</select>"
  );
}
function filters() {
  return (
    '<div class="bar">' +
    btn(
      "toggle",
      icon("Tags") + " 标签筛选 " + (tags.length || ""),
      "filters",
    ) +
    select("r", [["", "全部方向"], ...Object.keys(routes).map((r) => [r, r])]) +
    btn("toggle", "严格匹配", "strict", p.has("strict") ? "on" : "") +
    btn("store", icon("Bookmark") + " 保存组合") +
    link(page, "清空筛选", { tags: null, r: null, strict: null, q: null }) +
    "</div>" +
    join(tags, (s) => chip(s)) +
    (p.has("filters")
      ? '<section class="pad"><div class="bar"><b>多维标签 · 点击标签筛选</b><em></em>' +
        btn("toggle", p.has("compact") ? "显示释义" : "收起释义", "compact") +
        "</div>" +
        join(
          Object.entries(tax),
          ([k, a]) =>
            "<details " +
            (tags.some((s) => JSON.parse(s)[0] === k) ? "open" : "") +
            "><summary>" +
            e(k) +
            "</summary>" +
            join(a, (v) =>
              p.has("compact")
                ? chip(key(k, v), true)
                : '<div class="definition">' +
                  chip(key(k, v), true) +
                  "<span>" +
                  e(db.glossary[k][v]) +
                  "</span></div>",
            ) +
            "</details>",
        ) +
        "</section>"
      : "")
  );
}
function actions(x) {
  return (
    btn("fav", icon("Star"), x.id, read("fav").includes(x.id) ? "on" : "") +
    btn("compare", read("compare").includes(x.id) ? "✓ 已选" : "＋ 对比", x.id)
  );
}
let empty =
  '<section class="pad">没有匹配的记录。请调整检索词或筛选条件。</section>';
function library() {
  let a = page === 6 ? list.filter((x) => read("fav").includes(x.id)) : list;
  return (
    (page === 6
      ? join(
          read("saved"),
          (s, i) =>
            link(1, "组合 " + (i + 1) + " · " + e(s.name), s.params) +
            btn("forget", "×", i),
        )
      : "") +
    filters() +
    '<div class="bar">' +
    a.length +
    " 篇论文<em></em>" +
    select("sort", [
      ["", "日期 ↓"],
      ["asc", "日期 ↑"],
      ["name", "名称"],
      ["org", "机构"],
    ]) +
    btn("toggle", p.has("table") ? "卡片视图" : "表格视图", "table") +
    link(4, "对比 (" + read("compare").length + ")") +
    "</div>" +
    (!a.length
      ? empty
      : p.has("table")
        ? "<section><table><tr><th>论文<th>首发<th>机构<th>标签<th>操作" +
          join(
            a,
            (x) =>
              "<tr><td>" +
              detail(x) +
              state(x) +
              "<td>" +
              e(x.date || "unknown") +
              "<td>" +
              e(x.org || "unknown") +
              "<td>" +
              chips(x) +
              "<td>" +
              actions(x),
          ) +
          "</table></section>"
        : '<div class="cards">' +
          join(
            a,
            (x) =>
              '<section class="pad"><div class="bar">' +
              state(x) +
              " " +
              e(x.date) +
              "<em></em>" +
              actions(x) +
              "</div><h2>" +
              detail(x) +
              "</h2>" +
              e(x.title || x.route) + demo(x) +
              "<p>" +
              (x.problem && x.problem !== "unknown" ? "<b>问题</b> " + e(x.problem) + "<br>" : "") +
              "<b>方法</b> " + e(x.innovation === "unknown" ? "待补充原始资料" : x.innovation) +
              "</p>" +
              chips(x) +
              "</section>",
          ) +
          "</div>")
  );
}
const fields = {
  title: "标题",
  authors: "作者",
  org: "机构",
  date: "首次公开",
  updated: "版本日期",
  venue: "会议 / 期刊",
  doi: "DOI",
  source: "原始来源",
  status: "核实状态",
  project: "项目",
  github: "GitHub",
  weights: "权重",
  dataset: "数据集",
  open: "开源程度",
  abstract: "摘要",
  background: "背景",
  problem: "核心问题",
  innovation: "创新",
  architecture: "架构",
  input: "模型输入",
  output: "输出",
  training: "训练方法",
  scale: "数据规模",
  origin: "训练来源",
  supervision: "监督",
  path: "路径生成",
  hardware: "硬件",
  parameters: "参数量",
  frequency: "推理频率",
  latency: "延迟",
  platform: "实验平台",
  protocol: "评价协议",
  results: "结果",
  limits: "局限",
  ideas: "启发",
  notes: "阅读笔记",
};
const show = (v) =>
  /^https?:\/\//.test(v)
    ? '<a href="' + e(v) + '" target="_blank" rel="noopener">' + e(v) + "</a>"
    : e(v || "unknown");
function related(id) {
  return join(
    edges.filter((a) => [a.source, a.target].includes(id)),
    (a) =>
      "<p>" +
      detail(find(a.source)) +
      " → " +
      detail(find(a.target)) +
      " · " +
      e(a.relation) +
      " " +
      e(a.verification_status) +
      "<br>" +
      e(a.description) +
      " " +
      show(a.reference) +
      "</p>",
  );
}
const repository = "https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki";
function annotation(a) {
  if (!a) return "";
  return '<section class="annotation"><h2>AI 研读 · 待人工核实</h2><p>' +
    e(a.scope) + " · " + e(a.reader) + " 提取 · " + e(a.reviewer) +
    ' 复核 · <a href="' + repository + '/actions/runs/' + e(a.run) + '">运行记录 ↗</a></p>' +
    join(Object.entries(a.fields), ([key, [summary, quote]]) =>
      "<p><b>" + fields[key] + "</b>　" + e(summary) +
      "</p><details><summary>原文片段</summary><blockquote>" + e(quote) +
      "</blockquote></details>") + "</section>";
}
function maintenance() {
  return '<section class="pad"><h2>全站维护</h2><p>' + all.length + " 篇论文 · " +
    new Set([...Object.keys(db.annotations), ...Object.keys(db.supplements)]).size + " 篇附 AI 复核记录 · " + db.edges.length +
    ' 条关系</p><p>仓库所有者可在 GitHub 选择 Run workflow。指定文件和修改要求，检查分支差异后再合并。</p><div class="bar">' +
    join([["steward","每日补全与每周巡检"],["site-agent","委派站点修改"],["enrich","批量研读"],["research","科研报告"],["pages","重新部署"]],
      ([name,label]) => '<a href="' + repository + '/actions/workflows/' + name + '.yml">' + label + ' ↗</a>') +
    '<a href="' + repository + '/pulls">审核变更 ↗</a><a href="' + repository + '/blob/main/docs/research.md">操作指南 ↗</a></div></section>';
}
function demo(x, full=false) {
  const d=db.demos[x.id];
  if (!d) return "";
  return '<p><a class="chip on" target="_blank" rel="noopener noreferrer" href="'+e(d.video)+'">▶ 演示视频 ↗</a>'+
    (full?'　<a target="_blank" rel="noopener noreferrer" href="'+e(d.page)+'">项目主页 ↗</a>':"")+"</p>";
}
function valueWithEvidence(x,k) {
  if (x[k] && !["unknown","未知"].includes(x[k])) return x[k];
  const note=[db.annotations[x.id],...(db.supplements[x.id] || [])].find(a=>a?.fields[k]);
  return note ? "AI 复核 · "+note.fields[k][0] : "unknown";
}
function record(x) {
  if (!x) return empty;
  return (
    '<div class="bar">' +
    link(page, "← 返回列表") +
    state(x) +
    (x.type === "Paper" ? actions(x) : "") +
    link(3, "在图谱中查看", { focus: x.id, tags: null, q: null, r: null }) +
    link(2, "技术路线", { focus: x.id, tags: null, q: null, r: null }) +
    '</div><div class="record"><section class="pad"><h1>' +
    e(x.id) +
    " " +
    e(x.zh) +
    "</h1>" +
    chips(x) +
    (x.type === "Paper"
      ? '<div class="reading"><h2>' +
        e(x.title) +
        "</h2>" +
        show(x.source) +
        (/^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}$/.test(x.source)
          ? ' · <a target="_blank" rel="noopener" href="' +
            x.source.replace("arxiv.org", "www.alphaxiv.org") +
            '">alphaXiv ↗</a>'
          : "") +
        demo(x,true) +
        (x.notes ? "<h3>阅读评注</h3>" + e(x.notes) : "") +
        (x.ideas ? "<h3>建议实验 · 尚未验证</h3>" + e(x.ideas) : "") +
        "</div>"
      : "") +
    annotation(db.annotations[x.id]) + join(db.supplements[x.id] || [], annotation) +
    "<article>" +
    clean.sanitize(
      marked.parse(
        (x.body || "")
          .replace(/\[\[([^\]]+)\]\]/g, (_, id) => detail(find(id)))
          .replace(/\$([^$\n]+)\$/g, (_, m) =>
            katex.renderToString(m, { throwOnError: false }),
          ),
      ),
    ) +
    "</article><table>" +
    join(
      Object.entries(fields).filter(([k]) =>
        x.type === "Paper"
          ? x[k] && x[k] !== "unknown" && !["notes", "ideas", "title", "source"].includes(k)
          : x[k],
      ),
      ([k, n]) => "<tr><th>" + n + "<td>" + show(x[k]),
    ) +
    '</table></section><section class="pad"><h2>关联知识</h2>' +
    (related(x.id) || "待补充") +
    '<h2>个人笔记 · 仅本机</h2><textarea id="note">' +
    e(ls["note:" + x.id]) +
    "</textarea></section></div>"
  );
}
let rows;
function comparison() {
  let a = read("compare").map(find).filter(Boolean);
  rows = [
    ["维度", ...a.map((x) => x.id)],
    ...[...Object.keys(tax), ...Object.keys(fields)].map((k) => [
      fields[k] || k,
      ...a.map(
        (x) => x.tags?.[k]?.slice().sort().join(", ") || valueWithEvidence(x,k),
      ),
    ]),
  ];
  return (
    "<p>选择 2–6 篇论文。绿色表示相同，橙色表示有差异。请按各自评价协议解读结果。</p>" +
    join(all, (x) => btn("compare", e(x.id), x.id, a.includes(x) ? "on" : "")) +
    (a.length < 2
      ? ""
      : '<div class="bar">' +
        join(["Markdown", "CSV", "JSON"], (k) => btn("export", k, k)) +
        "</div><section><table>" +
        join(
          rows,
          (r, i) =>
            '<tr class="' +
            (!i || r.includes("unknown")
              ? ""
              : new Set(r.slice(1)).size === 1
                ? "same"
                : "diff") +
            '">' +
            join(r, (v) => "<td>" + show(v) + "</td>") +
            "</tr>",
        ) +
        "</table></section>")
  );
}
function graph() {
  return (
    filters() +
    '<div class="bar">' +
    (page === 2
      ? select("layout", [
          ["", "方向树"],
          ["time", "发表时间轴"],
          ["dag", "DAG"],
        ])
      : select("type", [
          ["", "所有类型"],
          ...[...new Set([...items.map((x) => x.type), "Tag"])].map((v) => [
            v,
            v,
          ]),
        ])) +
    '<input id="lookup" placeholder="搜索节点，按 Enter">' +
    (page === 3
      ? btn("toggle", p.has("force") ? "返回焦点图" : "力导向全图", "force")
      : "") +
    (page === 3 || p.get("layout") === "dag"
      ? select("depth", [
          ["", "默认 · 一阶"],
          ["1", "一阶邻居"],
          ["2", "二阶邻居"],
        ])
      : "") +
    btn("resetGraph", "重置视图") +
    '</div><div class="graphLegend">● 论文　<span>● 概念</span>　<b>● 标签</b>　·　滚轮缩放，拖动平移</div><div class="record explorer"><section>' +
    canvas() +
    '</section><section class="pad" id="info">点击节点查看详情。点击方向可折叠分支。滚轮缩放，拖动空白处平移。<p>方向表示主题归类，箭头表示技术关系。</p></section></div>'
  );
}
function render() {
  dispose?.();
  p = new URLSearchParams(location.hash.slice(1));
  page = Number(p.get("p")) || 0;
  tags = JSON.parse(p.get("tags") || "[]").filter((t) => pairs.includes(t));
  query = p.get("q") || "";
  let hit = (x) =>
    (
      JSON.stringify(x) +
      Object.values(x.tags || {})
        .flat()
        .map((v) => aliases[v])
        .join(" ") +
      edges
        .filter((a) => a.source === x.id)
        .map((a) => a.target + " " + find(a.target)?.zh)
        .join(" ")
    )
      .toLowerCase()
      .includes(query.toLowerCase());
  filtered = tags.length || query || p.get("r");
  list = all
    .filter(
      (x) =>
        hit(x) &&
        match(x, tags, p.has("strict")) &&
        (!p.get("r") || x.route === p.get("r")),
    )
    .sort(
      (a, b) =>
        ({
          name: a.id.localeCompare(b.id),
          org: (a.org || "").localeCompare(b.org || ""),
          asc: (a.date || "9999").localeCompare(b.date || "9999"),
        })[p.get("sort")] ?? (b.date || "").localeCompare(a.date || ""),
    );
  document.body.className = ls.dark === "1" ? "dark" : "";
  let content = p.has("id")
    ? record(find(p.get("id")))
    : [
        home,
        library,
        graph,
        graph,
        comparison,
        () =>
          '<div class="cards">' +
          (join(
            concepts.filter(hit),
            (x) =>
              '<section class="pad"><h2>' +
              detail(x) +
              "</h2>" +
              e(x.zh) +
              "<p>" +
              e(x.body.slice(0, 120)) +
              "</p></section>",
          ) || empty) +
          "</div>",
        library,
        () => maintenance() +
          '<section class="pad"><h2>本地内容管理</h2><p>修改 content 下的 Markdown 和 data 下的 YAML，运行 npm run check 校验。批量导入请运行 node scripts/build.js 文件路径 …</p><p>浏览器笔记、收藏与对比保存在当前设备，网页不会写入仓库。</p>' +
          btn("db", icon("Download") + " 导出完整 JSON") +
          "</section>",
        () => daily({ db, p, e, detail, icon, join }),
        () => tasks(db,e),
      ][page]();
  $("main").innerHTML =
    '<aside><a class="brand" href="#p=0">' +
    icon("Compass") +
    "<div>Navigation <b>Wiki</b><small>ROBOTICS LAB</small></div></a>" +
    join(
      [0, 8, 1, 2, 3, 4, 5, 6, 7, 9],
      (i) =>
        (i === 0
          ? "<label>工作空间</label>"
          : i === 6
            ? "<label>个人空间</label>"
            : "") +
        '<a class="nav ' +
        (i === page ? "active" : "") +
        '" href="' +
        (i === 0 ? "#p=0" : i === 9 ? "#p=9" : i === 8 ? "#p=8" : e(url(i, { focus: null }))) +
        '">' +
        icon(names[i]) +
        pages[i] +
        (i === 1 || i === 4
          ? "<small>" +
            (i === 1 ? all.length : read("compare").length) +
            "</small>"
          : "") +
        "</a>",
    ) +
    '<footer>● &nbsp; 本地数据 &nbsp; · &nbsp; v1.0</footer></aside><div class="right"><header>' +
    icon(names[page]) +
    pages[page] +
    "<em></em><form>" +
    icon("Search") +
    '<input placeholder="搜索论文、概念、标签…" value="' +
    e(query) +
    '"><kbd>/</kbd></form>' +
    btn("dark", icon(ls.dark === "1" ? "Sun" : "Moon")) +
    '</header><div class="wrap">' +
    (query && page === 1
      ? join(concepts.filter(hit), (x) => detail(x) + " &nbsp; ")
      : "") +
    content +
    "</div></div>";
  if (page === 9) bindTasks(db);
  createIcons({ icons });
  if ($("#cy"))
    dispose = draw({
      db,
      mode: page || Number(ls.preview || 2),
      preview: !page,
      p,
      list: page ? list : all,
      filtered: page && filtered,
      colors,
      detail,
      related,
      e,
      chip,
      key,
      url,
    });
  if ($("code.language-mermaid"))
    import("mermaid").then(({ default: m }) => {
      m.initialize({ startOnLoad: false, securityLevel: "strict" });
      m.run({ querySelector: "code.language-mermaid" });
    });
}
const go = (opts, i = page) => (location.hash = url(i, opts));
function download(s, n) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([s]));
  a.download = n;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.onclick = (ev) => {
  let b = ev.target.closest("button");
  if (!b || b.closest(".taskPanel")) return;
  let { act: k, v } = b.dataset,
    flip = (a) => (a.includes(v) ? a.filter((t) => t !== v) : [...a, v]);
  if (k === "zoom") return;
  if (k === "resetGraph") {
    if (location.hash === "#p=" + page) render();
    else location.hash = "p=" + page;
    return;
  }
  if (k === "tag")
    return go(
      { type: null, focus: null, tags: JSON.stringify(flip(tags)) },
      [2, 3, 6].includes(page) ? page : 1,
    );
  if (k === "toggle") return go({ [v]: p.has(v) ? null : 1 });
  if (k === "dark") ls.dark = ls.dark === "1" ? 0 : 1;
  if (k === "preview") ls.preview = v;
  if (["compare", "fav"].includes(k)) {
    let a = flip(read(k));
    if (k === "compare" && a.length > 6) return alert("最多六篇");
    save(k, a);
  }
  if (k === "store") {
    let name = prompt("组合名称");
    if (name)
      save("saved", [
        ...read("saved"),
        {
          name,
          params: Object.fromEntries(
            ["tags", "strict", "q", "r"].map((k) => [k, p.get(k)]),
          ),
        },
      ]);
  }
  if (k === "forget")
    save(
      "saved",
      read("saved").filter((_, i) => i != v),
    );
  if (k === "db") return download(JSON.stringify(db, null, 2), "wiki.json");
  if (k === "export") {
    let md = v === "Markdown",
      r = rows.map((a) =>
        a
          .map((c) =>
            md
              ? String(c).replaceAll("|", "&#124;").replaceAll("\n", " ")
              : '"' + String(c).replaceAll('"', '""') + '"',
          )
          .join(md ? " | " : ","),
      );
    if (md) r.splice(1, 0, rows[0].map(() => "---").join(" | "));
    return download(
      v === "JSON" ? JSON.stringify(rows) : "\ufeff" + r.join("\n"),
      "comparison." + (md ? "md" : v.toLowerCase()),
    );
  }
  render();
};
document.oninput = (ev) => {
  if (ev.target.id === "note") ls["note:" + p.get("id")] = ev.target.value;
};
document.onchange = (ev) => {
  if (ev.target.id === "issueDay") {
    location.hash =
      "p=8&day=" + ev.target.value + (p.has("week") ? "&week=1" : "");
    return;
  }
  let k = ev.target.dataset.key;
  if (k) go({ [k]: ev.target.value, ...(k === "type" ? { focus: null } : {}) });
};
document.onsubmit = (ev) => {
  ev.preventDefault();
  go({ q: $("form input").value.trim(), tags: null, r: null }, 1);
};
document.onkeydown = (ev) => {
  if (ev.key === "/" && !ev.target.matches("input,textarea")) {
    ev.preventDefault();
    $("form input").focus();
  }
};
window.onhashchange = () => {
  render();
  scrollTo(0, 0);
};
window.onerror = (m) => {
  $("main").textContent = "加载失败，请刷新或检查数据。" + m;
};
render();
