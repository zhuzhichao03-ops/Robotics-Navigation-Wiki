import test from "node:test";
import assert from "node:assert/strict";
import { match } from "../src/filter.js";
import { validate } from "../scripts/validate.js";
let x = {
  id: "a",
  type: "Paper",
  source: "unknown",
  status: "unverified",
  tags: { task: ["VLN"], goal: ["Pixel"] },
};
let db = {
  items: [x],
  tax: { task: ["VLN", "Point"], goal: ["Pixel"] },
  routes: {},
  edges: [],
};
let a = ['["task","VLN"]', '["task","Point"]', '["goal","Pixel"]'];
test("OR within, AND across", () => {
  assert.ok(match(x, a));
  assert.ok(!match(x, a.slice(1)));
});
test("strict", () => assert.ok(!match(x, a, true)));
test("valid", () => validate(db));
for (let [k, v] of Object.entries({
  duplicate: { items: [x, x] },
  tag: { tax: {} },
  link: { items: [{ ...x, body: "[[missing]]" }] },
  relation: { edges: [{ source: "a", target: "missing" }] },
}))
  test(k, () => assert.throws(() => validate({ ...db, ...v })));
