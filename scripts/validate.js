export function validate({ items, tax, routes, edges }) {
  let ids = new Set(),
    papers = new Set();
  function check(ok, msg) {
    if (!ok) throw Error(msg);
  }
  for (let x of items) {
    check(
      typeof x.id === "string" &&
        x.id.trim() &&
        !ids.has(x.id) &&
        !x.id.startsWith("@"),
      "Duplicate or invalid ID " + x.id,
    );
    ids.add(x.id);
    check(
      "Paper Concept Algorithm Model Framework Dataset Benchmark Robot Institution Hardware Tag"
        .split(" ")
        .includes(x.type) &&
        x.status &&
        x.source,
      "metadata " + x.id,
    );
    if (x.route) check(Object.hasOwn(routes, x.route), "route " + x.route);
    for (let k of ["title", "doi", "source"])
      if (x.type === "Paper" && x[k] && x[k] !== "unknown") {
        let v = k + x[k].trim().toLowerCase();
        check(!papers.has(v), "Duplicate " + v);
        papers.add(v);
      }
    for (let [k, a] of Object.entries(x.tags || {}))
      check(
        Array.isArray(tax[k]) &&
          Array.isArray(a) &&
          a.every((v) => tax[k].includes(v)),
        "Invalid tag " + x.id + " " + k,
      );
  }
  for (let id of [
    ...Object.values(routes).flat(),
    ...items.flatMap((x) =>
      Array.from((x.body || "").matchAll(/\[\[([^\]]+)\]\]/g), (m) => m[1]),
    ),
  ])
    check(ids.has(id), "Invalid link " + id);
  for (let e of edges)
    check(
      ids.has(e.source) &&
        ids.has(e.target) &&
        e.source !== e.target &&
        "prerequisite uses extends inspired_by same_family related_to contrasts_with"
          .split(" ")
          .includes(e.relation) &&
        e.description &&
        e.reference &&
        e.verification_status,
      "Invalid relation " + JSON.stringify(e),
    );
}
