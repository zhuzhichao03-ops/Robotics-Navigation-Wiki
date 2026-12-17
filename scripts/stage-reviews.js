import fs from "node:fs";
import { intake } from "../src/intake.js";
const read = p => JSON.parse(fs.readFileSync(p,"utf8"));
const db = read("src/db.json");
const run = process.env.GITHUB_RUN_ID;
const edits = read("research-out/edits.json");
if (!/^\d+$/.test(run) || !Array.isArray(edits) || edits.length > (process.env.WIKI_TASK === "reader" ? 100 : 5))
  throw Error("Unexpected review batch");
const summary = ["请逐条对照原文核查方法、标签与协议。AI 复核未改变正式条目状态。", ""];
for (const [i,{note,day,route}] of edits.entries()) {
  const {id,source,fields} = note;
  if (note.run !== run || typeof id !== "string" || /[\r\n]/.test(id))
    throw Error("Invalid run");
  if (day) {
    if (!/^\d{4}-\d\d-\d\d$/.test(day) || !/^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}$/.test(source)
        || id !== "arXiv-"+source.split("/").pop()) throw Error("Invalid candidate");
    const x = read("data/daily/"+day+".json").items.find(x=>x.source===source);
    if (!x || x.kind!=="arXiv" || !x.topics.includes(route)) throw Error("Archive mismatch");
    const edit = { id, route, innovation: fields.architecture[0] };
    for (const k of ["input","output","limits"]) if (fields[k]) edit[k]=fields[k][0];
    fs.writeFileSync("content/papers/"+id+".md",intake(day,x,edit,db),{flag:"wx"});
  } else {
    const x = db.items.find(x=>x.id===id && x.type==="Paper" && x.source===source);
    if (!x || Object.keys(fields).some(k=>x[k] && !["unknown","未知"].includes(x[k])))
      throw Error("Existing field or unknown paper");
  }
  fs.mkdirSync("data/reviews",{recursive:true});
  fs.writeFileSync("data/reviews/"+run+"-"+i+".json",JSON.stringify(note,null,2)+"\n",{flag:"wx"});
  summary.push("review-id: "+id, (day?"入库草稿":"研读补全")+" · "+source+" · "+Object.keys(fields).join(", "),"");
}
fs.writeFileSync("research-out/pr.md",summary.join("\n"));
