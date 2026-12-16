import cytoscape from "cytoscape";

const palette = {
  Paper: "#087f72",
  Concept: "#426ccc",
  Algorithm: "#b77920",
  Framework: "#bd5080",
  Tag: "#8659bc",
  Model: "#2987a3",
  Robot: "#c66840",
  Dataset: "#657789",
  Benchmark: "#517738",
  Institution: "#aa4853",
  Hardware: "#885f4b",
};
const relations = {
  uses: "#148575",
  related_to: "#6481aa",
  same_family: "#835ec7",
  extends: "#c47926",
  inspired_by: "#bc6486",
  contrasts_with: "#be4f49",
  prerequisite: "#397eb7",
};
export function draw({
  db,
  mode,
  preview,
  p,
  list,
  filtered,
  colors,
  detail,
  related,
  e,
  chip,
  key,
  url,
}) {
  const { items, edges, routes } = db,
    container = document.querySelector("#cy"),
    info = document.querySelector("#info"),
    input = document.querySelector("#lookup");
  const tree = mode === 2,
    layout = preview ? "" : p.get("layout"),
    direction = tree && !layout,
    type = preview ? "" : p.get("type"),
    force = !tree && !preview && p.has("force");
  const dark = document.body.classList.contains("dark"),
    bg = dark ? "#213043" : "#fff",
    ink = dark ? "#eef4ff" : "#22334a";
  container.addEventListener("wheel", wheel, { capture: true, passive: false });
  const cy = cytoscape({
    container,
    minZoom: 0.06,
    maxZoom: 4,
    style: [
      {
        selector: "node",
        style: {
          shape: "round-rectangle",
          width: "data(w)",
          height: 34,
          label: "data(label)",
          "font-size": 14,
          "font-weight": 500,
          "font-family": "Segoe UI, Microsoft YaHei",
          "text-valign": "center",
          color: ink,
          "background-color": bg,
          "border-color": "data(color)",
          "border-width": 1.5,
        },
      },
      {
        selector: ".hub",
        style: {
          "background-color": "data(color)",
          color: "white",
          "font-weight": 700,
          height: 40,
        },
      },
      {
        selector: ".quiet",
        style: {
          "border-color": dark ? "#526178" : "#cdd7e1",
          color: dark ? "#adbed2" : "#65778d",
        },
      },
      {
        selector: ".selected",
        style: {
          "border-width": 3,
          "underlay-color": "data(color)",
          "underlay-opacity": 0.13,
          "underlay-padding": 6,
        },
      },
      {
        selector: "edge",
        style: {
          width: 1.6,
          "curve-style": "straight",
          "line-color": "data(color)",
          opacity: 0.55,
        },
      },
      {
        selector: ".branch",
        style: {
          "curve-style": "taxi",
          "taxi-direction": "horizontal",
          "taxi-turn": "45%",
          "taxi-turn-min-distance": 5,
        },
      },
      {
        selector: "edge[rel]",
        style: {
          "target-arrow-shape": "triangle",
          "target-arrow-color": "data(color)",
          "arrow-scale": 1.05,
        },
      },
      {
        selector: 'edge[rel="related_to"],edge[rel="same_family"]',
        style: { "line-style": "dashed" },
      },
      { selector: ".muted", style: { opacity: 0.18 } },
      { selector: ".emphasis", style: { opacity: 1, width: 2.5 } },
    ],
  });
  const allowed = new Set(list.map((x) => x.id));
  const byId = new Map(items.map((x) => [x.id, x]));
  for (const a of edges)
    for (const [i, j] of [
      [a.source, a.target],
      [a.target, a.source],
    ])
      if (allowed.has(i) && byId.get(j)?.type !== "Paper") allowed.add(j);
  const active = items.filter((x) => !filtered || allowed.has(x.id));
  const groups = Object.entries({
    ...routes,
    ...(list.some((x) => !x.route) ? { 未分类: [] } : {}),
  })
    .map(([name, ids], i) => ({
      name,
      color: colors[i % colors.length],
      concepts: ids
        .filter((id) => !filtered || allowed.has(id))
        .map((id) => byId.get(id)),
      papers: list
        .filter((x) => (x.route || "未分类") === name)
        .sort((a, b) => (b.date || "").localeCompare(a.date || "")),
    }))
    .filter((g) => g.concepts.length + g.papers.length);
  const records = new Map(active.map((x) => [x.id, x]));
  const connections = edges.filter(
    (a) => records.has(a.source) && records.has(a.target),
  );
  if (!tree)
    for (const x of list)
      for (const [k, tags] of Object.entries(x.tags || {}))
        for (const v of tags) {
          const tag = key(k, v),
            id = "@" + tag;
          records.set(id, { id, type: "Tag", name: v, tag, zh: k });
          connections.push({ source: x.id, target: id });
        }
  const candidates = [...records.values()].filter(
    (x) =>
      (!type || tree || x.type === type) &&
      (!tree || layout !== "time" || x.type === "Paper"),
  );
  const neighbors = (id) =>
    new Set(
      connections.flatMap((a) =>
        a.source === id ? [a.target] : a.target === id ? [a.source] : [],
      ),
    );
  const routeOf = (id) =>
    groups.find((g) => [...g.concepts, ...g.papers].some((x) => x.id === id));
  let focus = preview
    ? null
    : candidates.find((x) => x.id === p.get("focus"))?.id;
  let open =
    routeOf(focus) || groups.find((g) => g.name === p.get("r")) || groups[0];
  const label = (x) => x.name || x.id;
  const meter = document.createElement("output");
  meter.className = "scale";
  container.after(meter);
  cy.on("zoom", () => (meter.textContent = Math.round(cy.zoom() * 100) + "%"));
  const measure = document.createElement("canvas").getContext("2d");
  measure.font = "600 14px Segoe UI, Microsoft YaHei";
  function add(
    x,
    pos,
    text = label(x),
    classes = "",
    color = palette[x.type],
    min = 104,
  ) {
    if (cy.getElementById(x.id).length) return;
    cy.add({
      data: {
        id: x.id,
        label: text,
        color,
        w: Math.max(min, Math.ceil(measure.measureText(text).width) + 30),
      },
      position: pos,
      classes,
    });
  }
  function connect(source, target, color, rel, classes = "") {
    if (cy.getElementById(source).length && cy.getElementById(target).length)
      cy.add({
        data: { source, target, color, ...(rel ? { rel } : {}) },
        classes,
      });
  }
  function column(arr, x, step, fn) {
    arr.forEach((obj, i) =>
      fn(obj, { x, y: (i - (arr.length - 1) / 2) * step }),
    );
  }
  function fit() {
    cy.fit(cy.elements(), preview ? 15 : 32);
    if (cy.zoom() > (preview ? 1 : 1.2)) {
      cy.zoom(preview ? 1 : 1.2);
      cy.center();
    }
    meter.textContent = Math.round(cy.zoom() * 100) + "%";
  }
  function branches() {
    if (preview) {
      add({ id: "@" }, { x: 0, y: 0 }, "自主导航", "hub", colors[0]);
      column(groups, 224, 56, (g, pos) => {
        const id = "@" + g.name;
        add({ id }, pos, g.name, "hub", g.color, 165);
        connect("@", id, g.color, null, "branch");
        const item = g.papers[0] || g.concepts[0];
        add(item, { x: 480, y: pos.y }, item.id, "", g.color);
        connect(id, item.id, g.color);
      });
      return;
    }
    column(groups, 0, 61, (g, pos) => {
      const expanded = g === open;
      add(
        { id: "@" + g.name },
        pos,
        (expanded ? "− " : "＋ ") +
          g.name +
          "  " +
          (g.concepts.length + g.papers.length),
        expanded ? "hub" : "quiet",
        g.color,
        212,
      );
    });
    if (!open) return;
    for (const [entries, x] of [
      [open.concepts, -307],
      [open.papers, 289],
    ]) {
      column(entries, x, 46, (item, pos) => {
        add(item, pos, item.id, "", palette[item.type], x < 0 ? 174 : 142);
        connect("@" + open.name, item.id, open.color, null, "branch");
      });
    }
  }
  function timeline() {
    const years = new Map();
    for (const x of [...list].sort((a, b) =>
      (a.date || "z").localeCompare(b.date || "z"),
    )) {
      const y = x.date?.slice(0, 4) || "待核实";
      if (!years.has(y)) years.set(y, []);
      years.get(y).push(x);
    }
    let y = 0;
    for (const [yr, papers] of years) {
      add({ id: "@" + yr }, { x: 0, y }, yr, "hub", colors[0]);
      papers.forEach((x, i) =>
        add(
          x,
          { x: 238 + (i % 3) * 222, y: y + Math.floor(i / 3) * 47 },
          (x.date?.slice(5) || "") + "  " + x.id,
        ),
      );
      y += Math.ceil(papers.length / 3) * 47 + 18;
    }
  }
  function network() {
    if (!candidates.length) return;
    if (!focus && !force)
      focus = [...candidates].sort(
        (a, b) => neighbors(b.id).size - neighbors(a.id).size,
      )[0].id;
    if (!force) {
      const center = records.get(focus),
        near = [...neighbors(focus)].map((id) => records.get(id));
      const left = near.filter((x) => x.type !== "Tag"),
        right = near.filter((x) => x.type === "Tag");
      if (!right.length) right.push(...left.splice(Math.ceil(left.length / 2)));
      add(
        center,
        { x: 0, y: 0 },
        label(center),
        "hub",
        palette[center.type],
        145,
      );
      for (const [group, x] of [
        [left, -270],
        [right, 270],
      ])
        column(group, x, 52, (n, pos) =>
          add(n, pos, label(n), "", palette[n.type], 145),
        );
      if (p.get("depth") === "2" && !preview) {
        const outer = new Set();
        for (const x of near)
          for (const id of neighbors(x.id))
            if (!cy.getElementById(id).length) outer.add(id);
        const arr = [...outer].map((id) => records.get(id));
        for (const side of [0, 1])
          column(
            arr.filter((_, i) => i % 2 === side),
            side ? 550 : -550,
            46,
            (n, pos) => add(n, pos),
          );
      }
    } else {
      const visible = new Set(candidates.map((x) => x.id));
      if (type)
        for (const x of candidates)
          for (const id of neighbors(x.id)) visible.add(id);
      let i = 0;
      for (const id of visible) {
        const a = records.get(id);
        add(a, { x: (i % 9) * 220, y: Math.floor(i++ / 9) * 90 });
      }
    }
    for (const a of connections) {
      if (
        !force &&
        p.get("depth") !== "2" &&
        a.source !== focus &&
        a.target !== focus
      )
        continue;
      connect(
        a.source,
        a.target,
        relations[a.relation] || "#9c8acb",
        a.relation,
      );
    }
    if (force)
      cy.layout({
        name: "cose",
        animate: false,
        randomize: false,
        nodeRepulsion: () => 60000,
        idealEdgeLength: () => 150,
        componentSpacing: 90,
        nodeOverlap: 50,
      }).run();
  }
  function render() {
    cy.elements().remove();
    if (direction) branches();
    else if (tree && layout === "time") timeline();
    else if (tree) {
      for (const x of active) add(x, { x: 0, y: 0 });
      for (const a of connections)
        connect(a.source, a.target, relations[a.relation], a.relation);
      rankLayout(cy, info);
    } else network();
    if (!cy.nodes().length) {
      if (info) info.textContent = "没有匹配的节点，请调整筛选条件。";
      return;
    }
    fit();
    if (preview) return;
    if (focus && cy.getElementById(focus).length) highlight(focus);
    else if (info)
      info.innerHTML =
        direction && open
          ? "<h2>" +
            e(open.name) +
            "</h2><p>左侧为技术概念，右侧为论文。点击中间的方向切换或折叠。</p>" +
            [
              ["技术概念", open.concepts],
              ["研究论文", open.papers],
            ]
              .map(
                ([name, a]) =>
                  "<h4>" +
                  name +
                  " · " +
                  a.length +
                  "</h4>" +
                  a.map((x) => "<div>" + detail(x) + "</div>").join(""),
              )
              .join("")
          : "<h2>浏览节点</h2>点击节点查看详情，或输入关键词定位。";
  }
  function highlight(id) {
    const x = records.get(id),
      n = cy.getElementById(id);
    cy.elements().removeClass("selected muted emphasis");
    n.addClass("selected");
    if (force || (tree && layout === "dag")) {
      let near = n.closedNeighborhood();
      if (p.get("depth") === "2") near = near.closedNeighborhood();
      cy.elements().difference(near).addClass("muted");
      cy.fit(near, 45);
      if (cy.zoom() > 1.2 || cy.zoom() < 0.7) {
        cy.zoom(1);
        cy.center(n);
      }
    } else if (tree && cy.zoom() < 0.73) {
      cy.zoom(0.94);
      cy.center(n);
    }
    n.connectedEdges().addClass("emphasis");
    info.innerHTML = x.tag
      ? "<h2>" +
        e(x.name) +
        "</h2><p>" +
        e(x.zh) +
        "</p>筛选论文 " +
        chip(x.tag)
      : "<small>" +
        e(x.type) +
        "</small><h2>" +
        detail(x) +
        "</h2><p>" +
        e(x.zh || x.innovation || "") +
        '</p><a href="' +
        e(
          url(tree ? 3 : 2, {
            focus: id,
            type: null,
            layout: null,
            force: null,
          }),
        ) +
        '">' +
        (tree ? "进入图谱 →" : "查看方向树 →") +
        "</a>" +
        related(id);
    info.scrollTop = 0;
  }
  function select(id) {
    const g = groups.find((g) => "@" + g.name === id);
    if (preview) {
      location.hash = url(
        mode,
        g ? { r: g.name } : records.has(id) ? { focus: id } : {},
      );
      return;
    }
    if (g) {
      open = open === g ? null : g;
      focus = null;
    } else if (records.has(id)) {
      focus = id;
      if (direction) open = routeOf(id);
    } else return;
    if (focus) p.set("focus", focus);
    else p.delete("focus");
    if (type && focus && type !== records.get(focus).type) {
      location.hash = url(mode, { type: null, focus });
      return;
    }
    history.replaceState(null, "", "#" + p);
    if (!g && cy.getElementById(id).length && (tree || force)) highlight(id);
    else render();
  }
  cy.on("tap", "node", (ev) => select(ev.target.id()));
  cy.on("mouseover", "node", () => (container.style.cursor = "pointer"));
  cy.on("mouseout", "node", () => (container.style.cursor = ""));
  function zoom(factor, x = cy.width() / 2, y = cy.height() / 2) {
    cy.zoom({
      level: Math.min(4, Math.max(0.06, cy.zoom() * factor)),
      renderedPosition: { x, y },
    });
  }
  function wheel(ev) {
    if (!ev.deltaY) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    const rect = container.getBoundingClientRect();
    const delta =
      ev.deltaY * (ev.deltaMode === 1 ? 32 : ev.deltaMode === 2 ? 100 : 1);
    zoom(
      Math.exp(-Math.sign(delta) * Math.min(Math.abs(delta) * 0.004, 0.48)),
      ev.clientX - rect.left,
      ev.clientY - rect.top,
    );
  }

  document
    .querySelectorAll("[data-act=zoom]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          b.dataset.v === "Maximize"
            ? fit()
            : zoom(b.dataset.v === "Plus" ? 1.4 : 1 / 1.4)),
    );
  if (input) {
    const options = document.createElement("datalist");
    options.id = "suggestions";
    for (const x of candidates) options.append(new Option(label(x), label(x)));
    input.after(options);
    input.setAttribute("list", options.id);
    input.onkeydown = (ev) => {
      if (ev.key !== "Enter") return;
      const q = input.value.trim().toLowerCase();
      const x =
        candidates.find((x) => label(x).toLowerCase() === q) ||
        candidates.find((x) =>
          (label(x) + " " + (x.zh || "")).toLowerCase().includes(q),
        );
      if (x) select(x.id);
      else info.textContent = "未找到节点，请检查当前筛选条件。";
    };
  }
  render();
  return () => {
    container.removeEventListener("wheel", wheel, true);
    cy.destroy();
  };
}
function rankLayout(cy, info) {
  let unresolved = cy.nodes().filter((n) => n.degree() > 0);
  let isolates = cy.nodes().difference(unresolved);
  let col = 0;
  while (unresolved.length) {
    const layer = unresolved.filter((n) =>
      n.incomers("node").intersection(unresolved).empty(),
    );
    if (!layer.length) {
      info.textContent = "存在循环关系，无法完全分层。请检查关系方向。";
      isolates = isolates.union(unresolved);
      break;
    }
    layer.positions((n, i) => ({ x: col * 315, y: i * 49 }));
    unresolved = unresolved.difference(layer);
    col++;
  }
  isolates.positions((n, i) => ({
    x: (col + (i % 4)) * 302,
    y: Math.floor(i / 4) * 49,
  }));
}

