---
title: Asset requests
keys: [ai_assetrequest, ai_assetrequestline, ai_bpf_assetrequest]
area: asset-requests
order: 10
---

An asset request asks for new or replacement assets for a location. Once approved, it is fulfilled by buying new assets or by
moving assets from stock. Open asset requests from **Supply → Asset Requests**.

## Create an asset request {#create}

1. Open **Asset Requests** and select **New**.
2. Fill in **Location**, **Capital Type** (*Growth* or *Replacement*) and **Delivery Date**.
3. If the request is in a budget, tick **Budgeted** and choose the **Budget**.
4. Select **Save**, then add the **Asset Request Lines**: one line per asset, with its **Asset Group**, **Unit Price** and, for a
   replacement, the **Disposal Asset** it replaces.

A disposal asset is reserved for disposal as soon as its line is saved.

## The stages {#stages}

| Stage | What happens |
|---|---|
| **Create** | the request and its lines |
| **Approval** | only when an approval policy applies: send for approval and wait for the result |
| **Fulfillment Method Confirmation** | choose how each line is fulfilled, then **Submit** |
| **Receive** | the assets arrive; the request completes itself |

**Request Status** shows *In Progress*, *Completed* or *Canceled*.

## Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the request's location (and category), the request must be approved
before it can go on. Set **Send for Approval**. The approval result is copied to every line.

- **Approved** – go on to fulfillment. Lines can no longer be added.
- **Rejected** – the request is canceled.
- **No Approvers Found** – the policy found nobody to approve; fix the policy and send again.

## Fulfillment {#fulfillment}

For each line, an authorised person (Asset Manager, Supply Chain Manager, Warehouse Manager) chooses the **Fulfillment Method**:

- **New Purchase** – with the **Vendor** to buy from;
- **From Stock** – with the existing asset to move.

**Submit** is possible only when every line has a fulfillment method. Submitting creates the transactions in one go:

- one [purchase order](ai_purchaseorder.md) per vendor for the *New Purchase* lines – already approved and confirmed;
- one [transfer order](ai_transferorder.md) per source location for the *From Stock* lines – already shipping;
- a [disposal](ai_disposal.md) for every line with a disposal asset.

## Completion {#complete}

Each line follows its transaction: *PO Created* → *PO Received*, or *TO Created* → *TO Received*. When all lines are received, the
request is completed and closed.

## Guides {#guides}

- [Asset requests guide](../guides/asset-requests/index.md){#ai-assetrequest-asset-requests-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-assetrequest-approvals-guide}
