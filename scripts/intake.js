import fs from "node:fs";
import { intake } from "../src/intake.js";
const event = JSON.parse(
  fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"),
);
const owner = event.repository.owner.login;
if (
  event.sender.login !== owner ||
  event.issue.user.login !== owner ||
  event.action !== "opened"
)
  throw Error("Owner only");
const payload = JSON.parse(
  event.issue.body.trim().match(/^```json\s*([\s\S]*?)\s*```$/)?.[1] || "null",
);
if (!/^\d{4}-\d\d-\d\d$/.test(payload?.day)) throw Error("Unknown day");
const archive = JSON.parse(
  fs.readFileSync("data/daily/" + payload.day + ".json", "utf8"),
);
const x = archive.items.find((x) => x.source === payload.source);
if (!x) throw Error("Unknown candidate");
const db = JSON.parse(fs.readFileSync("src/db.json", "utf8"));
const md = intake(payload.day, x, payload.edit, db);
fs.writeFileSync("content/papers/" + payload.edit.id.trim() + ".md", md, {
  flag: "wx",
});
