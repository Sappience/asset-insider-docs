---
title: Disposals
keys: [ai_disposal]
area: disposals
order: 10
---

A disposal takes an asset out of use. Open disposals from **Actions → Disposals**.

## What it is for {#purpose}

A disposal is the controlled end of an asset's life: sold, scrapped, returned, taken apart or replaced. It records why and how the
asset leaves, gets the approval when one is needed, books the revenue of a sale, and makes sure the asset is no longer maintained,
planned or used by anyone.

## When to use it {#use-cases}

- **Selling used equipment** – old laptops are sold to a buyer. Each disposal records the customer and the amount, and the revenue
  is booked.
- **Scrapping what can't be repaired** – an asset becomes *Non-repairable*, and its disposal is created for you to check and
  complete.
- **End of the planned life** – every day, free assets that reached their planned life are proposed for disposal, so nothing stays
  in use just because it was forgotten.
- **Replacing an asset** – a new asset takes over from the old one. The disposal names it as the successor.

Use something else when an asset only moves ([quick move](ai_quickmove.md) or [transfer order](ai_transferorder.md)), gets another
assignee ([quick action](ai_quickaction.md)), or goes out for repair and comes back ([service order](ai_serviceorder.md)).

How to do it, step by step: [Disposals guide](../guides/disposals/index.md).

## How it works {#how-it-works}

A disposal starts as *Requested* and reserves the asset at once, so no other transaction can use it. When it needs approval, it is
*In Progress* once approved. You complete it when the asset has really left, or cancel it. One disposal is for one asset.

### Where disposals come from {#origin}

**Disposal Origin** shows how a disposal was created:

- **Manually** – created by hand or from a budget line;
- **Proposal** – proposed every day for free assets that reached their planned life (**Planned disposal** is ticked);
- **Automatically** – from an [asset request](ai_assetrequest.md) that replaces an asset, or when an asset's condition becomes
  *Non-repairable*, or its availability becomes *Lost*, *Sold* or *Replace* (for example after a replacement in a
  [service order](ai_serviceorder.md)).

The asset is reserved for the disposal as soon as it is created.

### Disposal scenarios {#create}

The **Disposal scenario** says what happens to the asset: *Sell*, *Disassemble*, *Return*, *Scrap* or *Other* (described in **Other
disposal scenario**).

- For *Sell*, the disposal holds the **Customer** and **Sales Amount**, and optionally the P&L center and transaction type.
- When a new asset takes over, **Successor Asset Available** is ticked and the **Successor asset** chosen.

Step by step: [Create a disposal](../guides/disposals/index.md#create).

### Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the asset's location and category, the disposal shows
**Subject of Approval**. Tick **Send for Approval** and confirm. An approved disposal is *In Progress*; a rejected or timed-out
one is canceled.

## What it changes {#effects}

### Complete or cancel {#complete}

Tick **Complete** and confirm. The asset is then:

- marked as disposed, with the disposal scenario, and made inactive;
- removed from its maintenance plans; its open work orders are canceled;
- for a sale, the sales amount is booked as revenue.

Tick **Cancel** instead to stop the disposal: the asset is free again. Costs of the disposal go on the **Costs** tab.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | create, check, complete and cancel disposals |
| Approvers | approve or reject, when an [approval policy](ai_approvalpolicy.md) applies |
| Asset Insider | proposes disposals every day and creates them for lost, sold, replaced or non-repairable assets |

## In detail: the asset and the scenario {#details}

### Disposed asset {#disposed-asset}

The asset that is taken out of use. It must be free: an asset reserved by another transaction can't be disposed of until that
transaction is done. Saving the disposal reserves the asset and copies its internal and serial number to the disposal.

The asset can't be changed after saving. If it is the wrong one, cancel the disposal and create a new one.

### Disposal scenario {#scenario}

What happens to the asset. You choose one of these:

- *Sell* – the asset is sold. **Sales Amount** is required, and the amount is booked as revenue when the disposal is completed.
- *Disassemble* – the asset is taken apart.
- *Return* – the asset goes back to its owner or supplier.
- *Scrap* – the asset is thrown away or recycled.
- *Other* – anything else; **Other disposal scenario** is then required.

Three more scenarios appear on disposals that Asset Insider creates from the asset's availability: *Lost*, *Sold* and
*Replace*. A disposal for a *Non-repairable* asset gets *Scrap*.

The scenario can't be changed once it is saved, or once the disposal is sent for approval. When the disposal is completed, the
scenario is also written on the asset.

### Successor asset {#successor}

The asset that takes over from the disposed one. Tick **Successor Asset Available** to choose it. For the scenario *Replace*
it is ticked for you and the successor is required; after a repair with the result *Replaced*, the replacement asset is filled
in.

### Customer, Sales Amount, P&L Center and Transaction Type {#sale}

These belong to a sale:

- **Customer** – who the asset goes to. Optional.
- **Sales Amount** – what the asset was sold for.
- **P&L Center** and **Transaction Type** – how the revenue is classified in your [costs and revenue](ai_cost.md#setup).

### Planned disposal {#planned}

*Yes* when the disposal was planned: it was proposed for an asset at the end of its planned life, or comes from a budgeted
asset request. Use it to tell planned replacements from losses and breakdowns in your reports.

### Budget Line and Asset Request Line {#sources}

The [budget](ai_budget.md) line or [asset request](ai_assetrequest.md) line the disposal comes from. They show only when they
are filled in, and can't be changed.

A budget line you dispose of from the budget follows its disposal: *In Progress*, then *Completed* – or *Created* again when the
disposal is canceled, rejected or times out. See [Line Status](ai_budget.md#line-status).

## In detail: disposals created for you {#automatic}

### Daily proposals {#proposals}

Once a day, Asset Insider proposes a disposal for every asset that meets all of these:

- it is free – not reserved by another transaction – and not disposed yet;
- it has a **Date of Birth**, a **Planned Total Life [months]** and a **Disposal scenario** on its **Lifecycle** tab;
- its date of birth plus its planned total life has passed.

The disposal takes over the asset's scenario and is marked as **Planned disposal**. An asset without one of the three values
is never proposed, so fill them in for the assets whose end of life you want to manage.

If you cancel a proposal and the asset still meets the conditions, it is proposed again the next day. To keep the asset
longer, extend its **Planned Total Life [months]**.

### Disposals from an asset's condition or availability {#from-asset}

A disposal is created as soon as one of these is set on an asset:

| On the asset | Scenario of the disposal |
|---|---|
| Condition *Non-repairable* | *Scrap* |
| Availability *Lost* | *Lost* |
| Availability *Sold* | *Sold* |
| Availability *Replace* | *Replace* |

It stays *Requested* until someone checks it and completes or cancels it.

## In detail: approval and status {#status-details}

### Disposal status {#status}

| Status | Means |
|---|---|
| *Requested* | created; the asset is reserved |
| *In Progress* | approved; waiting to be completed |
| *Completed* | done; the asset is disposed and the disposal is read-only |
| *Canceled* | stopped by hand, rejected or timed out; the asset is free again |

A canceled disposal can't be used again: create a new one.

### Subject of Approval and Approval Policy {#policy}

Asset Insider looks for an active [approval policy](ai_approvalpolicy.md) for disposals. A policy for the asset's location
comes before a general one, and one for its category before one without a category. Proposed and automatic disposals
get their policy in the same way.

When a policy is found, **Subject of Approval** is *Yes* and the policy is filled in. Without one, the disposal needs no
approval.

### Approval Status {#approval-status}

- *Submitted* – the approvers have been asked. They are listed on the **Approvers** tab.
- *Approved* – the disposal goes *In Progress*, and **Approval Date** is filled in.
- *Rejected* or *Timed Out* – the disposal is canceled.
- *No Approvers Found* – the policy found nobody to ask. **Send for Approval** goes back to *No*, so you can send it again
  once the policy is corrected.

### Costs {#costs}

The **Costs** tab lists what belongs to the disposal: the revenue of a sale, booked for you as *Sold*, and other costs you
add, for example the fee for taking the asset away.

### Gallery {#gallery}

Pictures that show the state of the asset when it left. They show in the gallery of the asset too. The tab appears once the disposal has
an asset; when the disposal is completed or canceled, its pictures can't be changed any more. More in
[Images Gallery](images-gallery.md).

## Guides {#guides}

- [Disposals guide](../guides/disposals/index.md){#ai-disposal-disposals-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-disposal-approvals-guide}
