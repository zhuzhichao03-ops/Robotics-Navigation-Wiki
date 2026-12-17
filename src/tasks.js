import "./tasks.css";
const repo = "zhuzhichao03-ops/Robotics-Navigation-Wiki";
const home = "https://github.com/" + repo;
const roles = {
  "paper-reader": [
    "论文研读",
    "补全缺失字段，交叉复核通过后自动入库",
    "逐篇补全 unknown，优先核对输入、架构和训练方式。区分模型输入和传感器配置。",
  ],
  "paper-scout": [
    "论文发现",
    "检索近期候选，输出带来源的筛选报告",
    "找出近期涉及四足机器人可通行性估计的候选，按相关性说明收录理由。",
  ],
  "research-analyst": [
    "研究分析",
    "比较库内论文，给出可验证的研究问题",
    "比较不同方法的记忆表示、导航输出和实验条件，提出一个消融实验。",
  ],
  "knowledge-organizer": [
    "知识整理",
    "提出标签、路线与图谱关联建议",
    "找出尚未连到拓扑地图的论文，列出候选关系、依据和需要核实的部分。",
  ],
  "knowledge-reviewer": [
    "知识复核",
    "对照来源抽样检查已有标注",
    "核查输入和输出是否有原文支持，标出训练与部署混淆的位置。",
  ],
  "wiki-maintainer": [
    "网站维护",
    "联合修改 1–4 个文件，验证后送审",
    "优化数据维护页面的入口布局，让手机端按钮更容易点击。",
  ],
};
const models = {
  deepseek: "DeepSeek Flash",
  qwen: "Qwen4-Max",
  minimax: "MiniMax-M4",
};
export function tasks(db, e) {
  const options = (entries) =>
    entries
      .map(([k, v]) => `<option value="${e(k)}">${e(v)}</option>`)
      .join("");
  return `<div class="taskGrid"><section class="pad taskPanel">
    <h2>委派新任务</h2><p>选择职责和模型，写下你希望得到的结果。</p>
    <div class="taskPair"><label>执行智能体<select id="agent">${options(Object.entries(roles).map(([k, v]) => [k, v[0]]))}</select></label>
    <label>执行模型<select id="provider">${options(Object.entries(models))}</select></label></div>
    <p class="taskTip" id="roleTip"></p>
    <label id="scopeLabel">处理范围<select id="scope"><option value="ids">指定论文</option>${options(Object.keys(db.routes).map((r) => ["route:" + r, r]))}<option value="all">全部论文（最多 100 篇）</option></select></label>
    <label id="idsLabel">论文 ID · 多篇用逗号分隔<input id="ids" list="paperIds" placeholder="例如 DUET, NaVILA"><datalist id="paperIds">${options(db.items.filter((x) => x.type === "Paper").map((x) => [x.id, x.title]))}</datalist></label>
    <label id="fileLabel">目标文件 · 用英文逗号分隔<input id="files" value="src/main.js"><span>定位词 · 按文件顺序填写，可留空</span><input id="anchors" placeholder="例如 function maintenance()"></label>
    <label>任务说明<textarea id="instruction" maxlength="1000"></textarea></label>
    <div class="bar"><button id="example">填入示例</button><em></em><small id="taskCount"></small></div>
    <p id="taskWarning" role="status"></p><a class="taskLaunch" id="launch" target="_blank" rel="noopener noreferrer">前往 GitHub 确认发布 ↗</a>
    <p>Issue 和任务结果公开可见。请勿填写密钥或私人笔记。只有仓库所有者发布才会执行，模型按用量计费。</p>
  </section><section class="pad taskPanel"><div class="bar"><h2>最近任务</h2><em></em><button id="refreshTasks">刷新</button></div>
    <div id="runs" aria-live="polite"></div>
    <div class="bar"><a href="${home}/issues?q=is%3Aissue+%22%5BWiki+task%5D%22+in%3Atitle">任务记录 ↗</a><a href="${home}/actions/workflows/tasks.yml">运行日志 ↗</a><a href="${home}/pulls">审核 PR ↗</a></div>
    <hr><h3>交付流程</h3><ol><li>确认预填内容，点击 Create issue。</li><li>在任务评论中查看运行链接和结果。</li><li>报告从运行附件下载。研读结果自动入库，网站代码修改仍需审核。</li></ol>
    <a href="${home}/blob/main/docs/research.md">任务说明与调用上限 ↗</a></section></div>`;
}

export function bindTasks(db) {
  const el = (id) => document.getElementById(id),
    val = (id) => el(id).value.trim();
  const papers = db.items.filter((x) => x.type === "Paper");
  function update() {
    const role = val("agent"),
      provider = val("provider"),
      scope = val("scope"),
      text = val("instruction");
    const site = role === "wiki-maintainer",
      scout = role === "paper-scout",
      reader = role === "paper-reader";
    el("scopeLabel").hidden = site || scout;
    el("fileLabel").hidden = !site;
    el("idsLabel").hidden = site || scout || scope !== "ids";
    el("instruction").placeholder = roles[role][2];
    el("roleTip").textContent =
      roles[role][1] +
      (reader ? "。复核模型自动选用另一家，仅处理九类研读字段。" : "。");
    const ids = [
      ...new Set(
        val("ids")
          .split(/[,，]/)
          .map((x) => x.trim())
          .filter(Boolean),
      ),
    ];
    const selected = papers.filter(
      (x) =>
        scope === "all" ||
        (scope === "ids" ? ids.includes(x.id) : x.route === scope.slice(6)),
    );
    const n = selected.length,
      max = role === "knowledge-reviewer" ? 5 : 100;
    const payload = { agent: role, provider, task: text };
    if (site)
      Object.assign(payload, { target: val("files"), anchor: val("anchors") });
    else if (!scout) payload.scope = scope === "ids" ? ids : scope;
    const title =
      "[Wiki task] " +
      roles[role][0] +
      " · " +
      text.replace(/\s+/g, " ").slice(0, 42);
    const body = "```json\n" + JSON.stringify(payload, null, 2) + "\n```";
    const href = home + "/issues/new?" + new URLSearchParams({ title, body });
    const error = !text
      ? "请填写任务说明。"
      : site && !payload.target
        ? "请填写目标文件。"
        : !site &&
            !scout &&
            (!n || n > max || (scope === "ids" && n !== ids.length))
          ? "请选择 1–" + max + " 篇有效论文，核对 ID 大小写。"
          : href.length > 7800
            ? "内容太长，请缩短说明或改选研究方向。"
            : "";
    el("taskCount").textContent =
      site || scout
        ? "最多 1 次模型调用"
        : n +
          " 篇 · 最多 " +
          (reader
            ? n * 4
            : role === "knowledge-reviewer"
              ? n * 2
              : Math.ceil(n / 6)) +
          " 次模型调用";
    el("taskWarning").textContent = error;
    if (error) el("launch").removeAttribute("href");
    else el("launch").href = href;
  }
  for (const x of document.querySelectorAll(
    ".taskPanel input,.taskPanel select,.taskPanel textarea",
  ))
    x.oninput = update;
  el("example").onclick = () => {
    el("instruction").value = roles[val("agent")][2];
    update();
  };
  async function refresh() {
    const node = el("runs");
    node.textContent = "正在读取 GitHub 运行记录…";
    try {
      const response = await fetch(
        "https://api.github.com/repos/" +
          repo +
          "/actions/workflows/tasks.yml/runs?per_page=50",
        { signal: AbortSignal.timeout(9000) },
      );
      if (!response.ok) throw Error();
      node.replaceChildren();
      for (const run of (await response.json()).workflow_runs) {
        const match = /^Task #(\d+) · (.+)/.exec(run.display_title);
        if (!match || run.conclusion === "skipped") continue;
        const a = document.createElement("a");
        a.href = home + "/issues/" + match[1];
        const status = run.conclusion || run.status;
        a.textContent =
          "#" +
          match[1] +
          " · " +
          match[2].replace(/^\[Wiki task\] /, "") +
          " · " +
          ({
            success: "执行完成",
            failure: "失败",
            queued: "排队中",
            in_progress: "执行中",
            cancelled: "已取消",
          }[status] || status);
        node.append(a);
        if (node.children.length >= 8) break;
      }
      if (!node.childElementCount)
        node.textContent = "近期没有任务。发布后可在这里查看进度。";
    } catch {
      node.textContent = "暂时无法获取进度，请打开下方运行日志。";
    }
  }
  el("refreshTasks").onclick = refresh;
  update();
  refresh();
}
