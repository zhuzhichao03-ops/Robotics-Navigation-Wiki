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
