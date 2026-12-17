# Invoice capture contract

[Overview](../README.md) · [Rules](../rules.js)

## Post without review at or above

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 60% confidence | 88% confidence | 99% confidence | 1 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "D-401",
  "in": "Invoice: 400 + 250 + 90, total 740",
  "c": 96,
  "x": [
    400,
    250,
    90
  ],
  "t": 740,
  "n": "88"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "D-401",
  "result": "done",
  "out": "Posted to accounting",
  "why": "Math checks, 96% confidence"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
