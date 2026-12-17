# Invoice capture architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Staff retyped invoices, contracts and receipts. The platform reads each one, checks the math and sends only the doubtful ones to a person.

```mermaid
flowchart LR
  S0["File lands"] --> S1
  S1["Read fields"] --> S2
  S2["Check the math"] --> S3
  S3["Check vendor"] --> S4
  S4["Approve or post"] --> S5
  S5["Index for search"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **reconciliation** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Bank changes never come from a document
- The math is checked in code, not by the model
- Same invoice number posts once

## Integration boundary

The broader architecture involves Azure AI Document Intelligence, Azure Functions, Blob Storage, Azure SQL, Azure AI Search, Microsoft Foundry. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
