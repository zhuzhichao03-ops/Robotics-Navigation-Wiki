import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

test("candidate drafts stay local and never overwrite prior work", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (const dir of ["src", "research-out"]) fs.mkdirSync(path.join(cwd, dir));
  fs.writeFileSync(
    path.join(cwd, "src/db.json"),
    JSON.stringify({ items: [], routes: { route: [] }, tax: {}, edges: [] }),
  );
  fs.writeFileSync(
    path.join(cwd, "research-out/candidates.json"),
    JSON.stringify([
      {
        source: "https://arxiv.org/abs/2401.12345",
        title: "Example",
        kind: "arXiv",
      },
    ]),
  );
  const run = (id) =>
    execFileSync(
      process.execPath,
      [path.resolve("scripts/prepare.js"), "1", id, "route"],
      { cwd, stdio: "pipe" },
    );
  assert.throws(() => run("../outside"));
  run("sample");
  assert.match(
    fs.readFileSync(path.join(cwd, "research-out/sample.md"), "utf8"),
    /status: unverified/,
  );
  assert.throws(() => run("sample"));
  assert.equal(fs.existsSync(path.join(cwd, "content")), false);
});
