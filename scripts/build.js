import fs from "node:fs";
import { parse, stringify } from "yaml";
import { validate } from "./validate.js";
const read = (p) => fs.readFileSync(p, "utf8"),
  data = (n) => parse(read("data/" + n + ".yaml"));
function decode(p) {
  let s = read(p);
  if (!p.endsWith(".md")) return [parse(s)].flat();
  let m = s.match(/^---\r?\n([\s\S]+?)\r?\n---\s*([\s\S]*)$/);
  if (!m) throw Error(p);
  return [{ ...parse(m[1]), body: m[2] }];
}
let files = fs
  .readdirSync("content", { recursive: true })
  .filter((x) => /\.md$/.test(x));
let items = files.flatMap((p) => decode("content/" + p)),
  extra = process.argv.slice(2).flatMap(decode);
items.push(...extra);
let db = {
  items,
  demos: JSON.parse(read("data/demos.json")),
  annotations: JSON.parse(read("data/annotations.json")),
  tax: data("taxonomy"),
  routes: data("routes"),
  edges: [
    ...data("relations"),
    ...items.flatMap((x) =>
      (x.links || []).map((e) => ({ ...e, source: x.id })),
    ),
  ],
  aliases: data("aliases"),
  glossary: data("glossary"),
};
for (const [group, tags] of Object.entries(db.tax))
  for (const tag of tags)
    if (!db.glossary[group]?.[tag]?.trim())
      throw Error("缺少标签释义 " + group + " / " + tag);
validate(db);
db.supplements = {};
const notes = Object.entries(db.annotations);
if (fs.existsSync("data/reviews")) {
  for (const name of fs.readdirSync("data/reviews").filter(n => n.endsWith(".json")).sort()) {
    const a = JSON.parse(read("data/reviews/" + name));
    (db.supplements[a.id] ??= []).push(a);
    notes.push([a.id,a]);
  }
}
const covered = new Set();
for (const [id, a] of notes) {
  if (a.demo) db.demos[id] ??= a.demo;
  const paper = items.find(x => x.id === id && x.type === "Paper");
  if (!paper || a.source !== paper.source || id !== a.id || !/^\d+$/.test(a.run)
      || !Object.keys(a.fields).length || a.fields.results && !a.fields.protocol)
    throw Error("无效的复核来源 " + id);
  for (const key of Object.keys(a.fields)) {
    const code = JSON.stringify([id,key]);
    if (covered.has(code)) throw Error("重复研读字段 " + code);
    covered.add(code);
  }
  for (const [key, pair] of Object.entries(a.fields))
    if (!/^(problem|architecture|input|output|training|path|protocol|results|limits)$/.test(key)
        || !Array.isArray(pair) || pair.length !== 2
        || !pair.every(v => typeof v === "string" && v.trim() && v.length <= 220)
        || pair[1].split(/\s+/).length > 10)
      throw Error("无效的复核字段 " + id + " " + key);
}
for (const [id,d] of Object.entries(db.demos)) {
  if (!items.some(x=>x.id===id && x.type==="Paper") ||
      ![d.page,d.video].every(v=>typeof v==="string" && /^https:\/\//.test(v) && new URL(v).protocol==="https:"))
    throw Error("Invalid demonstration link "+id);
}
for (let { body = "", ...x } of extra)
  fs.writeFileSync(
    "content/" +
      (x.type === "Paper" ? "papers" : "concepts") +
      "/" +
      encodeURIComponent(x.id) +
      ".md",
    "---\n" + stringify(x) + "---\n" + body,
    { flag: "wx" },
  );
fs.writeFileSync("src/db.json", JSON.stringify(db, null, 2));
console.log(items.length, "records", db.edges.length, "relations");
