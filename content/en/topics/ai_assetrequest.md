---
title: Asset requests
keys: [ai_assetrequest, ai_assetrequestline, ai_bpf_assetrequest]
area: asset-requests
order: 10
---

An asset request asks for new or replacement assets for a location. Open asset requests from **Supply → Asset Requests**.

## What it is for {#purpose}

An asset request separates *what is needed* from *how to get it*. The person who needs the assets doesn't have to know the
vendors or what is in stock; the people who approve see the need and the amount; and the supply team decides line by line
whether to buy or to use what is already there. Once submitted, the request creates the orders by itself and follows them until
the last asset has arrived.

## When to use it {#use-cases}

- **New colleagues** – an office needs five laptops next month. The request has five lines; three laptops are in stock and two
  are bought.
- **Replacing old equipment** – a printer is worn out. The line names the old printer: the new one is ordered and the old one
  goes to disposal, in one request.
- **Buying from the budget** – the vehicles planned for this quarter are requested straight from the budget lines, so the
  spending is matched to the plan.
- **Spending that needs a yes** – every request of a site goes to its manager before anything is ordered.

Use something else when you already know the vendor and need no request ([purchase order](ai_purchaseorder.md)), when an asset
only moves ([transfer order](ai_transferorder.md) or [quick move](ai_quickmove.md)), or when you need spare parts and
consumables: a request is for assets, items are bought with a purchase order.

How to do it, step by step: [Asset requests guide](../guides/asset-requests/index.md).

## How it works {#how-it-works}

A request is for one location. You add one line per asset, get it approved if a policy asks for it, and the supply team chooses
how each line is fulfilled. **Submit** then creates the purchase orders, transfer orders and disposals. From there the request
follows them and completes itself.

### Where requests come from {#create}

- **By hand** – any user can ask: choose the **Location**, the **Capital Type** and the **Delivery Date**, and add the **Asset
  Request Lines**, one line per asset. Step by step: [Create an asset request](../guides/asset-requests/index.md#create).
- **From a budget** – select budget lines and **Request**. One request per location and capital type is created, marked as
  budgeted, with that day as the delivery date. See [Request and dispose from the budget](ai_budget.md#actions).

### The stages {#stages}

| Stage | What happens |
|---|---|
| **Create** | the request and its lines |
| **Approval** | only when an approval policy applies: send for approval and wait for the result |
| **Fulfillment Method Confirmation** | choose how each line is fulfilled, then **Submit** |
| **Receive** | the assets arrive; the request completes itself |

**Request Status** shows *In Progress*, *Completed* or *Canceled*.

### Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the request's location (and category), the request must be approved
before it can go on. Set **Send for Approval**. The approval result is copied to every line.

- **Approved** – go on to fulfillment.
- **Rejected** or **Timed Out** – the request is canceled.
- **No Approvers Found** – the policy found nobody to approve; fix the policy and send again.

Lines can no longer be added once the request is sent. Without a policy, the request and its lines are approved when you submit.

### Fulfillment {#fulfillment}

For each line, an authorised person (Asset Manager, Supply Chain Manager, Warehouse Manager) chooses the **Fulfillment Method**:

- **New Purchase** – with the **Vendor** to buy from;
- **From Stock** – with the existing asset to move.

**Submit** is possible only when every line has a fulfillment method. Submitting creates the transactions in one go:

- one [purchase order](ai_purchaseorder.md) per vendor for the *New Purchase* lines – already approved and confirmed;
- one [transfer order](ai_transferorder.md) per source location for the *From Stock* lines – already shipping;
- a [disposal](ai_disposal.md) for every line with a disposal asset.

### Completion {#complete}

Each line follows its transaction: *PO Created* → *PO Received*, or *TO Created* → *TO Received*. When all lines are received,
the request is completed and closed. Nobody has to close it.

## What it changes {#effects}

| When | What happens |
|---|---|
| A line with a disposal asset is saved | the old asset is reserved for disposal, so nobody plans anything else with it |
| A budgeted line is saved | its budget line is linked and *In Progress* |
| The request is submitted | purchase orders, transfer orders and disposals are created |
| An asset is received | the line shows the asset and is completed; its budget line is *Completed* |
| All lines are completed | the request is *Completed* and read-only |
| Rejected or timed out | the request is *Canceled* and read-only; its budget lines are *Created* again and can be requested once more; an asset it was going to replace is free again, unless another open request or an open disposal uses it |

The purchase cost of a budgeted request goes to its budget line, so the budget compares planned and actual spending. See
[Planned and actual](ai_budget.md#actual).

## Who does what {#roles}

| Who | Does |
|---|---|
| Every user (**AI - Asset Insider Baseline User**) | creates requests and changes their own |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Purchasing Agent**, **AI - Asset Insider Manager** | create and change requests |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, System Administrator | choose the fulfillment method |
| Approvers | approve or reject, when an approval policy asks for it |
| **AI - Financial Manager**, **AI - Read-only** | see requests |

## In detail: the request {#request-details}

### Location {#location}

Where the assets are needed (required). It decides which approval policy applies, where bought assets are delivered and where
assets from stock are sent. The request belongs to the location's business unit. For assets at two locations, make two requests.

### Capital Type {#capital-type}

Why you need the assets (required):

- *Growth* – more than you have today, for example for new colleagues;
- *Replacement* – instead of an asset that leaves. Unless the request is budgeted, each line then names the asset it replaces.

### Budgeted and Budget {#budgeted}

Tick **Budgeted** when the assets are in the budget, and choose the **Budget**. The lines are then chosen from the budget
instead of typed, so the request can't ask for what wasn't planned.

Location, budget and capital type can't be changed after you save.

### Delivery Date and Delivered On {#dates}

**Delivery Date** is when you need the assets (required). Every line gets it, and so do the purchase orders as their expected
date. When it has passed and the request is still open, it appears among the delayed requests. **Delivered On** is filled in
when the last asset arrives.

### Totals in the header {#totals}

**Total Amount** is the sum of the line prices – what the approvers decide on. **Requested Quantity** counts the lines and
**Completed Quantity** the ones that have arrived.

## In detail: the lines {#line-details}

### One line per asset {#one-line}

Each line becomes one asset, so ten laptops are ten lines. That way three can come from stock and seven from a vendor, and each
line shows where its asset is.

### Asset Group {#asset-group}

What kind of asset you need, as a [group](ai_group.md#groups) (required, unless the request is budgeted). It gives the line its
price.

### Budget Line {#budget-line}

For a budgeted request (required). You can choose open lines of the same budget and capital type that have a group and aren't
requested yet. The budget line gives the group.

### Disposal Asset {#disposal-asset}

The asset that leaves, for a *Replacement* that isn't budgeted (required). Only free assets of the request's location can be
chosen. A disposal asset is reserved for disposal as soon as its line is saved. When the request is submitted, its disposal is
created as *Requested*; someone still has to complete it when the asset has really left. For a budgeted line, the asset and the
disposal scenario come from the budget.

### Unit Price {#unit-price}

It comes from the group and can't be changed on the line. The purchase order takes it over. If it is out of date, correct the
price on the group before you add the line.

### Options of a line {#options}

When an asset needs something with it, for example a docking station for a laptop, add it under **Asset Request Line Options**.
Each option becomes a request line of its own.

### Line Status {#line-status}

| Line Status | Means |
|---|---|
| *Not Submitted* | not sent for approval yet, or to be sent again |
| *In Approval* | the approvers have been asked |
| *Approved* | ready for a fulfillment method and **Submit** |
| *Rejected* | not approved |
| *PO Created*, *TO Created* | ordered, or on its way from another location |
| *PO Received*, *TO Received* | the asset has arrived; the line is completed |

### When lines can be added {#adding}

Until the request is sent for approval or submitted. After that the app answers "You cannot add more items."

## In detail: approval {#approval-details}

### Which policy applies {#policy}

A policy for the process *Asset Requesting*: one of the location goes before a global one. When all lines are in one category, a
policy for that category goes first; with several categories, only policies without a category count. The policy is checked
again when lines are added.

### Send for Approval and Submit {#send-submit}

They are two different things. **Send for Approval** asks whether you *may* have the assets. **Submit** *orders* them. When a
policy applies, **Submit** stays locked until the request is approved.

## In detail: fulfillment {#fulfillment-details}

### New Purchase or From Stock {#method}

Check the stock first: an asset that is free at another location costs only its transport. *From Stock* needs the **Asset** – a
free one; *New Purchase* needs the **Vendor**. The app names the missing choice if you submit too early: "An Asset Request Line
doesn't have Fulfillment Method selected!"

### What the orders look like {#orders}

The new orders skip what the request has already settled:

- **Purchase orders** are approved and confirmed by the vendor, so they wait for serial numbers. Agree the order with the vendor
  before you submit.
- **Transfer orders** are approved and shipping has started, so the source location can mark the assets as shipped.

The line links to its purchase order or transfer order, so the person who asked can see how far it is.

## In detail: views {#views}

Each view is one step, so everyone opens the one that waits for them: open requests, unsubmitted, pending approval, pending
fulfillment method, pending delivery, delayed, completed and rejected requests.

## Guides {#guides}

- [Asset requests guide](../guides/asset-requests/index.md){#ai-assetrequest-asset-requests-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-assetrequest-approvals-guide}
