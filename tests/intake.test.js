import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { intake, existing } from "../src/intake.js";
import { parse } from "yaml";
import { validate } from "../scripts/validate.js";
const day = "2026-12-16",
  x = {
    kind: "arXiv",
    source: "https://arxiv.org/abs/2612.24029",
    title: "Example: Navigation",
    topics: [],
  };
const edit = {
  id: "Example",
  route: "Test",
  innovation: "Test summary",
  tags: [["tasks", "VLN"]],
};
const db = {
  routes: { Test: [] },
  items: [],
  edges: [],
  tax: { tasks: ["VLN"] },
};
test("reject project, duplicate, invalid topic and unsafe ID", () => {
  assert.throws(() => intake(day, { ...x, kind: "GitHub" }, edit, db));
  assert.throws(() => intake(day, x, { ...edit, id: "../../file" }, db));
  assert.throws(() =>
    intake(day, x, { ...edit, tags: [["tasks", "bad"]] }, db),
  );
  const prior = {
    type: "Paper",
    source: "https://arxiv.org/pdf/2612.24029v2.pdf",
  };
  assert.equal(existing(x, [prior]), prior);
  assert.throws(() => intake(day, x, edit, { ...db, items: [prior] }));
});
test("owner issue generates one validated local paper and never overwrites", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "digest-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (const d of ["src", "data/daily", "content/papers"])
    fs.mkdirSync(path.join(cwd, d), { recursive: true });
  const write = (name, v) =>
    fs.writeFileSync(path.join(cwd, name), JSON.stringify(v));
  write("src/db.json", db);
  write("data/daily/" + day + ".json", { items: [x] });
  const run = (login, source) => {
    write("event.json", {
      repository: { owner: { login: "owner" } },
      sender: { login },
      action: "opened",
      issue: {
        user: { login },
        body: "```json\n" + JSON.stringify({ day, source, edit }) + "\n```",
      },
    });
    execFileSync(process.execPath, [path.resolve("scripts/intake.js")], {
      cwd,
      env: { ...process.env, GITHUB_EVENT_PATH: path.join(cwd, "event.json") },
      stdio: "pipe",
    });
  };
  assert.throws(() => run("stranger", x.source));
  assert.throws(() => run("owner", "https://example.com/"));
  run("owner", x.source);
  const entry = parse(
    fs
      .readFileSync(path.join(cwd, "content/papers/Example.md"), "utf8")
      .split("\n---\n")[0],
  );
  assert.equal(entry.status, "unverified");
  assert.equal(entry.source, x.source);
  validate({ ...db, items: [entry] });
  assert.throws(() => run("owner", x.source));
});
