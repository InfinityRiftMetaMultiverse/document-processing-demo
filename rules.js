// Document processing with human approval
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Document processing with human approval",
  technology: "Azure",
  steps: [
    "File lands",
    "Read fields",
    "Check the math",
    "Check vendor",
    "Approve or post",
    "Index for search",
  ],
  setting: {
    label: "Post without review at or above",
    min: 60,
    max: 99,
    step: 1,
    value: 88,
    unit: "% confidence",
  },
};

const samples = [
  {
    id: "D-401",
    in: "Invoice: 400 + 250 + 90, total 740",
    c: 96,
    x: [400, 250, 90],
    t: 740,
    n: "88",
  },
  {
    id: "D-402",
    in: "Invoice: 1,200 + 300, total 1,650",
    c: 95,
    x: [1200, 300],
    t: 1650,
    n: "89",
  },
  {
    id: "D-403",
    in: "Faded receipt, total 64.10",
    c: 71,
    x: [64.1],
    t: 64.1,
    n: "90",
  },
  {
    id: "D-404",
    in: "Invoice with new bank details, total 5,000",
    c: 97,
    x: [5000],
    t: 5000,
    n: "91",
    bank: 1,
  },
  {
    id: "D-405",
    in: "Invoice 88 sent again",
    c: 96,
    x: [400, 250, 90],
    t: 740,
    n: "88",
  },
];

const decide = (r, k, s) => {
  if (r.bank)
    return stop(
      "Payment details not changed",
      "New bank details are confirmed by phone, never by document",
    );
  const sum = r.x.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - r.t) > 0.01)
    return review(
      "Difference of " + money(r.t - sum),
      "Lines add up to " + money(sum) + ", total says " + money(r.t),
    );
  if (s[r.n])
    return stop(
      "Duplicate not posted",
      "Invoice " + r.n + " already appeared in this batch",
    );
  s[r.n] = 1;
  if (r.c < k)
    return review(
      "Fields shown next to the scan",
      r.c + "% is under the " + k + "% bar",
    );
  return done("Posted to accounting", "Math checks, " + r.c + "% confidence");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined")
  module.exports = { project, samples, decide, run };
