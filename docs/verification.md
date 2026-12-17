# Invoice capture verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 60% confidence | 88% confidence | 99% confidence |
|---|---|---|---|---|
| D-401 | Invoice: 400 + 250 + 90, total 740 | done | done | review |
| D-402 | Invoice: 1,200 + 300, total 1,650 | review | review | review |
| D-403 | Faded receipt, total 64.10 | done | review | review |
| D-404 | Invoice with new bank details, total 5,000 | stop | stop | stop |
| D-405 | Invoice 88 sent again | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **reconciliation** panel fits.
2. Set **Post without review at or above** to **99% confidence**. Confirm **D-401** shows “Fields shown next to the scan”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **88% confidence**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Route the faded receipt to accounting for a second look. Apply each setting, then compare the highlighted D-403 record with its corresponding card. Reset the batch before performing the next check.
