# Document processing with human approval

Staff retyped invoices, contracts and receipts. The platform reads each one, checks the math and sends only the doubtful ones to a person.

**What it changes:** Employees stop retyping invoices, contracts and receipts.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/document-processing)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["File lands"] --> S1
  S1["Read fields"] --> S2
  S2["Check the math"] --> S3
  S3["Check vendor"] --> S4
  S4["Approve or post"] --> S5
  S5["Index for search"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Post without review at or above" set to 88% confidence:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| D-401 | Invoice: 400 + 250 + 90, total 740 | Done | Posted to accounting | Math checks, 96% confidence |
| D-402 | Invoice: 1,200 + 300, total 1,650 | Needs a person | Difference of $150 | Lines add up to $1,500, total says $1,650 |
| D-403 | Faded receipt, total 64.10 | Needs a person | Fields shown next to the scan | 71% is under the 88% bar |
| D-404 | Invoice with new bank details, total 5,000 | Stopped | Payment details not changed | New bank details are confirmed by phone, never by document |
| D-405 | Invoice 88 sent again | Stopped | Duplicate not posted | Invoice 88 is already in the books |

Move the slider on the page and the results change.

## Rules it never breaks

- Bank changes never come from a document
- The math is checked in code, not by the model
- Same invoice number posts once

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Azure AI Document Intelligence, Azure Functions, Blob Storage, Azure SQL, Azure AI Search, Microsoft Foundry. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
