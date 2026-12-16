export const canonical = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .replace(
      /^https?:\/\/(?:www\.)?(arxiv.org\/(?:abs|pdf|html)\/|doi.org\/)/,
      "",
    )
    .replace(/^(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/, "$1")
    .replace(/\/$/, "");
const title = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
export function existing(x, items) {
  return items.find(
    (y) =>
      y.type === "Paper" &&
      ([y.source, y.doi, y.github].some(
        (a) => a && canonical(a) === canonical(x.source),
      ) ||
        title(y.title) === title(x.title)),
  );
}
export function intake(day, x, edit, db) {
  if (x.kind === "GitHub" || existing(x, db.items))
    throw Error("项目或已收录记录不可重复入库");
  const id = edit.id?.trim();
  if (
    !/^[A-Za-z0-9][A-Za-z0-9_.-]{0,69}$/.test(id || "") ||
    id.endsWith(".") ||
    /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(id)
  )
    throw Error("简称须以字母或数字开头，仅限英文、数字、点、横线和下划线");
  if (db.items.some((y) => y.id.toLowerCase() === id.toLowerCase()))
    throw Error("简称已存在，请核对占位条目或更换简称");
  if (!Object.hasOwn(db.routes, edit.route)) throw Error("请选择研究方向");
  const tags = {};
  for (const [k, t] of edit.tags || []) {
    if (!Object.hasOwn(db.tax, k) || !db.tax[k].includes(t))
      throw Error("无效标签");
    (tags[k] ??= []).push(t);
  }
  const record = {
    id,
    type: "Paper",
    title: x.title,
    source: x.source,
    route: edit.route,
    status: "unverified",
    added: new Date().toISOString().slice(0, 10),
    tags,
  };
  if (x.source.startsWith("https://doi.org/")) record.doi = x.source.slice(16);
  for (const k of ["innovation", "input", "output", "limits"]) {
    const v = (edit[k] || "").trim();
    if (v.length > 1000) throw Error("单个字段最多 1000 字");
    if (v) record[k] = v;
  }
  if (!record.innovation) throw Error("请填写核对过的方法摘要");
  return (
    "---\n" +
    JSON.stringify(record, null, 2) +
    "\n---\n\n来源记录见 [科研日报](#p=8&day=" +
    day +
    ")。\n"
  );
}
