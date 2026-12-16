import cytoscape from "cytoscape";
let folded = new Set();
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
  let { items, edges, routes } = db,
    container = document.querySelector("#cy"),
    info = document.querySelector("#info"),
    tree = mode === 2,
    layout = preview ? "" : p.get("layout"),
    type = preview ? "" : p.get("type"),
    focus = preview ? "" : p.get("focus"),
    dark = document.body.classList.contains("dark"),
    ink = dark ? "#e3ebf5" : "#25364c",
    bg = dark ? "#202c3d" : "white";
  let cy = cytoscape({
    container,
    wheelSensitivity: 0.24,
    minZoom: 0.08,
    maxZoom: 3,
    style: [
      {
        selector: "node",
        style: {
          label: "data(label)",
          color: ink,
          "background-color": "data(color)",
          "border-color": "data(color)",
          "border-width": 1.3,
          width: 15,
          height: 15,
          "font-size": 11,
          "text-margin-y": 4,
          "font-family": "Segoe UI, Microsoft YaHei",
          "text-outline-color": bg,
          "text-outline-width": 2,
        },
      },
      {
        selector: "node[box]",
        style: {
          shape: "roundrectangle",
          width: "data(w)",
          height: 29,
          "background-color": bg,
          "text-valign": "center",
          "text-margin-y": 0,
          "font-size": 12,
          "text-outline-width": 0,
        },
      },
      {
        selector: "node[root]",
        style: {
          "background-color": "data(color)",
          color: "#fff",
          "font-weight": "bold",
          height: 35,
        },
      },
      {
        selector: "edge",
        style: {
          width: 1.4,
          "line-color": "data(color)",
          "curve-style": "bezier",
          "control-point-step-size": 50,
          opacity: 0.69,
        },
      },
      {
        selector: "edge[branch]",
        style: {
          "curve-style": "unbundled-bezier",
          "control-point-distances": [0, 0],
          "control-point-weights": [0.25, 0.75],
          "edge-distances": "node-position",
        },
      },
      {
        selector: "edge[rel]",
        style: {
          "target-arrow-shape": "triangle",
          "target-arrow-color": "data(color)",
          "line-style": "dashed",
          label: preview ? "" : "data(rel)",
          "font-size": 9,
          color: ink,
          "text-background-color": bg,
          "text-background-opacity": 1,
        },
      },
      { selector: ".dim", style: { opacity: 0.12 } },
      {
        selector: ".picked",
        style: { "border-width": 4, "border-color": "#f5ad40" },
      },
    ],
  });
  let lookup = {},
    types =
      "Paper Concept Algorithm Model Framework Dataset Benchmark Robot Institution Hardware Tag".split(
        " ",
      );
  function build() {
    cy.elements().remove();
    let nodes = [],
      links = [],
      ids = new Set(),
      idx = 0;
    function add(id, label, color, x, y, root = false, obj = {}) {
      if (ids.has(id)) return;
      ids.add(id);
      lookup[id] = obj;
      nodes.push({
        data: {
          id,
          label,
          color,
          w: Math.max(
            79,
            [...label].reduce(
              (n, c) => n + (c.charCodeAt(0) > 255 ? 13 : 7.3),
              25,
            ),
          ),
          ...(tree ? { box: 1 } : {}),
          ...(root ? { root: 1 } : {}),
        },
        position: { x, y },
      });
    }
    function line(source, target, color, rel) {
      links.push({
        data: { source, target, color, ...(rel ? { rel } : { branch: 1 }) },
      });
    }
    let allowed = new Set(list.map((x) => x.id));
    for (let a of edges)
      if (allowed.has(a.source) && !list.some((x) => x.id === a.target))
        if (items.find((x) => x.id === a.target)?.type !== "Paper")
          allowed.add(a.target);
    let active = items.filter((x) => !filtered || allowed.has(x.id));
    if (tree && !layout) {
      let y = 0;
      Object.entries(
        list.some((x) => !x.route) ? { ...routes, 未分类: [] } : routes,
      ).forEach(([r, concepts], i) => {
        let papers = list
            .filter((x) => (x.route || "未分类") === r)
            .sort((a, b) => (b.date || "").localeCompare(a.date || "")),
          a = [
            ...concepts
              .filter((id) => !filtered || allowed.has(id))
              .map((id) => items.find((x) => x.id === id)),
            ...papers,
          ];
        if (filtered && !a.length) return;
        if (preview && a.length)
          a = [
            papers[0]?.status === "abstract" ? papers[0] : a[0],
            a.find((x) => x !== a[0] && x !== papers[0]),
          ].filter(Boolean);
        let c = colors[i % 6],
          id = "@" + r,
          closed = !preview && folded.has(r),
          n = closed ? 1 : preview ? 1 : Math.ceil(a.length / 3),
          mid = y + (n - 1) * 24;
        add(id, (closed ? "＋ " : "") + r, c, 208, mid, true, { route: r });
        line("@", "@" + r, c);
        if (!closed)
          a.forEach((x, j) => {
            add(
              x.id,
              x.id,
              c,
              preview ? 415 + j * 207 : 475 + (j % 3) * 294,
              y + (preview ? 0 : Math.floor(j / 3) * 48),
              false,
              x,
            );
            line(id, x.id, c);
          });
        y += n * (preview ? 56 : 48) + (preview ? 0 : 24);
      });
      if (y)
        add("@", "自主导航", colors[0], 0, (y - (preview ? 56 : 72)) / 2, true);
    } else if (layout === "time" && tree) {
      let last = "",
        col = 0;
      for (let x of [...list].sort((a, b) =>
        (a.date || "z").localeCompare(b.date || "z"),
      )) {
        let year = x.date?.slice(0, 4) || "待核实";
        if (year !== last) {
          last = year;
          idx++;
          col = 0;
          add("@" + year, year, colors[0], 0, idx * 64, true);
        }
        add(
          x.id,
          (x.date || "") + " " + x.id,
          colors[1],
          200 + col++ * 210,
          idx * 64,
          false,
          x,
        );
        line("@" + year, x.id, colors[0]);
      }
    } else {
      for (let x of active) {
        if (preview && !edges.some((a) => [a.source, a.target].includes(x.id)))
          continue;
        if (!type || type === x.type)
          add(
            x.id,
            x.id,
            [
              "#138878",
              "#497ee6",
              "#da8a35",
              "#b267cc",
              "#ed6379",
              "#33a6c4",
              "#bd935a",
              "#996541",
              "#647599",
              "#a94956",
              "#9084cf",
            ][types.indexOf(x.type)],
            0,
            0,
            false,
            x,
          );
        if (!tree && !preview && (!type || type === "Tag"))
          for (let [k, a] of Object.entries(x.tags || {}))
            for (let v of a) {
              let id = "@" + key(k, v);
              add(id, v, "#9084cf", 0, 0, false, { tag: key(k, v) });
              if (!type) line(x.id, id, "#a6a2cb");
            }
      }
    }
    if (!preview)
      for (let a of edges)
        if (ids.has(a.source) && ids.has(a.target))
          line(
            a.source,
            a.target,
            [
              "#bf6490",
              "#158375",
              "#9c6729",
              "#5557ca",
              "#d25f3b",
              "#53819b",
              "#9257b4",
            ][
              "prerequisite uses extends inspired_by same_family related_to contrasts_with"
                .split(" ")
                .indexOf(a.relation)
            ],
            a.relation,
          );
    cy.add([...nodes, ...links]);
    if (!nodes.length) {
      if (info) info.textContent = "没有匹配的节点";
      return;
    }
    if (tree && layout === "dag") rankLayout(cy, info);
    if (!tree)
      cy.layout({
        name: "cose",
        animate: false,
        randomize: true,
        nodeRepulsion: () => 18000,
        idealEdgeLength: () => 95,
        componentSpacing: 75,
      }).run();
    fit();
    if (focus && ids.has(focus)) pick(cy.getElementById(focus));
  }
  function fit() {
    cy.fit(cy.elements(), preview ? 18 : 32);
  }
  function pick(n) {
    if (!n.length) return;
    let id = n.id(),
      x = lookup[id];
    if (preview) {
      location.hash = url(mode, x.id ? { focus: id } : {});
      return;
    }
    if (x.route && !x.id) {
      folded.has(x.route) ? folded.delete(x.route) : folded.add(x.route);
      build();
      return;
    }
    if (p.get("focus") !== id) {
      p.set("focus", id);
      history.replaceState(null, "", "#" + p);
    }
    let near = n.closedNeighborhood();
    if (p.get("depth") === "2") near = near.closedNeighborhood();
    cy.elements().removeClass("picked dim").difference(near).addClass("dim");
    n.addClass("picked");
    if (p.has("depth")) cy.fit(near, 50);
    else {
      if (cy.zoom() < 0.55) cy.zoom(0.85);
      cy.center(n);
    }
    info.innerHTML = x.tag
      ? chip(x.tag)
      : x.id
        ? "<small>" +
          e(x.type) +
          "</small><h2>" +
          detail(x) +
          "</h2>" +
          e(x.zh || x.innovation || "") +
          '<p><a href="' +
          e(url(tree ? 3 : 2, { focus: id, type: null, layout: null })) +
          '">' +
          (tree ? "进入图谱" : "查看方向树") +
          "</a></p>" +
          related(id)
        : "自主导航";
  }
  cy.on("tap", "node", (ev) => pick(ev.target));
  cy.on("tap", (ev) => {
    if (ev.target === cy) cy.elements().removeClass("dim picked");
  });
  cy.on("mouseover", "node", () => (container.style.cursor = "pointer"));
  cy.on("mouseout", "node", () => (container.style.cursor = ""));
  document
    .querySelectorAll("[data-act=zoom]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          b.dataset.v === "Maximize"
            ? fit()
            : cy.zoom({
                level: cy.zoom() * (b.dataset.v === "Plus" ? 1.3 : 1 / 1.3),
                renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 },
              })),
    );
  let input = document.querySelector("#lookup");
  if (input)
    input.onkeydown = (ev) => {
      if (ev.key === "Enter") {
        let n = cy
          .nodes()
          .filter((n) =>
            n
              .data("label")
              .toLowerCase()
              .includes(input.value.trim().toLowerCase()),
          )[0];
        if (n) pick(n);
        else info.textContent = "未找到节点";
      }
    };
  if (focus) folded.delete(items.find((x) => x.id === focus)?.route);
  build();
  return () => cy.destroy();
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
