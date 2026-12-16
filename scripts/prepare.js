// Turn one reviewed candidate into a local, untracked Markdown draft.
import fs from "node:fs";
import { stringify } from "yaml";
import { validate } from "./validate.js";
const [number, id, route] = process.argv.slice(2);
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,90}$/.test(id || ""))
  throw Error("请提供文件安全的论文简称");
const db = read("src/db.json");
const x = read("research-out/candidates.json")[Number(number) - 1];
if (!x || x.kind === "GitHub" || !Object.hasOwn(db.routes, route))
  throw Error("请从 1 开始选择论文序号并指定 data/routes.yaml 中的方向");
const record = {
  id,
  type: "Paper",
  route,
  status: "unverified",
  title: x.title,
  source: x.source,
  doi: x.doi || "unknown",
  tags: {},
};
if (
  !/^https:\/\/(arxiv\.org\/abs\/\d{4}\.\d{4,5}|doi\.org\/10\.\S+)$/.test(
    x.source,
  )
)
  throw Error("来源不受支持");
validate({ ...db, items: [...db.items, record] });
const aid = x.source.match(/abs\/(\d{4}\.\d{4,5})$/)?.[1];
const path = "research-out/" + aid + ".json";
let notes = "";
if (aid && fs.existsSync(path)) {
  const evidence = read(path);
  if (evidence.source !== x.source) throw Error("证据与候选不一致");
  notes =
    "## 模型草稿，逐项核对后移除此段\n\n" + JSON.stringify(evidence, null, 2);
}
const output = "research-out/" + id + ".md";
fs.writeFileSync(output, "---\n" + stringify(record) + "---\n" + notes + "\n", {
  flag: "wx",
});
console.log(output, "仅本地草稿。人工审阅后按 docs/research.md 导入。");
