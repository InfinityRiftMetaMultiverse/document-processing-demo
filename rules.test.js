const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "D-401": ["done", "Posted to accounting"],
  "D-402": ["review", "Difference of $150"],
  "D-403": ["review", "Fields shown next to the scan"],
  "D-404": ["stop", "Payment details not changed"],
  "D-405": ["stop", "Duplicate not posted"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 99 changes D-401", () => {
  const row = run(99).find((r) => r.id === "D-401");
  assert.deepEqual(
    [row.result, row.out],
    ["review", "Fields shown next to the scan"],
  );
});

test("an invoice in review cannot be submitted twice in one batch", () => {
  const batch = run(97);
  assert.equal(batch.find((r) => r.id === "D-401").result, "review");
  assert.equal(batch.find((r) => r.id === "D-405").result, "stop");
});
