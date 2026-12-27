---
title: Asset requests guide
area: asset-requests
order: 10
---

This guide shows how to ask for new or replacement assets for a location: you create an
[asset request](../../topics/ai_assetrequest.md), add a line per asset, have it approved when a policy applies, choose how each
line is fulfilled and follow it until the assets arrive. The app then creates the
[purchase orders](../../topics/ai_purchaseorder.md), [transfer orders](../../topics/ai_transferorder.md) and
[disposals](../../topics/ai_disposal.md) for you.

## Before you start {#before}

- Know the **Location** that receives the assets and when they are needed.
- Know why you ask: *Growth* for additional assets, or *Replacement* for assets that replace existing ones.
- If the request is covered by a [budget](../../topics/ai_budget.md), have the budget ready: the lines are then chosen from its
  budget lines. A budget can also create the requests for you – see [Request from the budget](../../topics/ai_budget.md#actions).
- Choosing how a line is fulfilled needs the role *AI - Asset Manager*, *AI - Supply Chain Manager* or
  *AI - Warehouse Manager*.
- Whether the request must be approved depends on the [approval policies](../../topics/ai_approvalpolicy.md) for the process
  *Asset Requesting*. Set them up as in the [Approvals guide](../approvals/index.md#policy).

## Create an asset request {#create}

1. Open **Supply → Asset Requests**.

   ![The Asset Requests list](img/asset-requests.png)

2. Select **New** and fill in:
   - **Location** – the location that receives the assets;
   - **Capital Type** – *Growth* or *Replacement*;
   - **Delivery Date** – when the assets are needed. It is copied to the lines and to the purchase orders;
   - **Budgeted** – tick it when the request is in a budget, then choose the **Budget**.
3. Select **Save**. The request gets its number (AIAR-…). Location, capital type, budgeted and budget can't be changed afterwards.

When the location has a matching approval policy, **Approval Policy** is filled in by itself and the business process bar shows
an **Approval** stage.

## Add the lines {#lines}

Add one line per asset you need.

1. Under **Asset Request Lines**, select **New Asset Request Line**.
2. Fill in the line:
   - **Asset Group** – the kind of asset. **Unit Price** is filled in from the group and can't be changed;
   - for a budgeted request, the **Budget Line** instead – only open budget lines with the request's capital type are offered.
     It fills in the asset group and unit price;
   - for a *Replacement* request that isn't budgeted, the **Disposal Asset** – the asset this line replaces;
   - **Comments** for the approvers and the people who fulfil the request, when needed.
3. Select **Save and Close**. <!-- CHECK: button label on the quick create form (Save and Close / Save & Close) -->

   ![A new asset request line](img/new-request-line.png)

The line takes the asset group's name. **Total Amount** and **Requested Quantity** in the header add up the lines.

To ask for add-ons to an asset, open its line and add them under **Asset Request Line Options**. They become option lines of the
main line. <!-- CHECK: options grid label and whether users should be pointed to it at all -->

![The asset request with its details and lines](img/asset-request.png)

## Send for approval {#approval}

Skip this chapter when the bar shows no **Approval** stage: the request needs no approval: when you submit it, its
**Approval Status** becomes *Approved* and its lines are approved at once.

Otherwise send the request as described in the [Approvals guide](../approvals/index.md#send): in the **Approval** stage, set
**Send For Approval** to *Yes* and confirm. **Send For Approval** is available once the request has lines.

- **Approved** – the request goes on to fulfilment. No more lines can be added.
- **Rejected** or **Timed Out** – the request is canceled.
- **No Approvers Found** – fix the policy's approvers, then send it again.

The **Approvers** tab shows who was asked and their answer. The result is copied to every line.

## Choose how each line is fulfilled {#fulfil}

An asset, supply chain or warehouse manager opens each line and chooses the **Fulfillment Method**:

- *New Purchase* – the asset is bought. Choose the **Vendor**;
- *From Stock* – an existing asset is moved to the request's location. Choose the **Asset**.

![An asset request line with its fulfilment method and vendor](img/request-line.png)

Then submit the request:

1. In the business process bar, select the **Fulfillment Method Confirmation** stage.
2. Set **Submit** to *Yes* and confirm.

![The Fulfillment Method Confirmation stage with Submit](img/fulfilment-stage.png)

If a line has no fulfilment method, the app says so and **Submit** goes back to *No*. When the request needs approval, it must be
approved first.

Submitting creates everything in one go:

- one purchase order per vendor for the *New Purchase* lines – already approved and confirmed by the vendor, with the request's
  delivery date;
- one transfer order per source location for the *From Stock* lines – already approved and ready to ship to the request's
  location;
- a disposal for every line with a **Disposal Asset**.

Each line links to its **Purchase Order** or **Transfer Order**. From here, the assets are received on those orders – see
[Receive assets](../../topics/ai_purchaseorder.md#receive-assets) and [Receive](../../topics/ai_transferorder.md#receive).

## Follow the request {#follow}

**Request Status** in the header shows where the request is:

| Request Status | Means |
|---|---|
| **In Progress** | the request is open |
| **Completed** | the assets of all lines have been received; the request becomes read-only |
| **Canceled** | the approval was rejected or timed out; the request becomes read-only |

**Line Status** on each line shows where that line is:

| Line Status | Means |
|---|---|
| **Not Submitted** | not sent for approval yet |
| **In Approval** | waiting for the approvers |
| **Approved** / **Rejected** | the approval's answer; a line that needs no approval is *Approved* |
| **PO Created** / **TO Created** | the request was submitted and the purchase or transfer order exists |
| **PO Received** / **TO Received** | the asset has arrived |

**Completed Quantity** in the header counts the lines received. The views help you find requests that need you, for example
**Pending Approval Asset Requests**, **Pending Fulfillment Method Asset Requests**, **Pending Delivery Asset Requests** and
**Delayed Asset Requests**.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| No **Approval** stage, or **Approval Policy** is empty | No active policy for *Asset Requesting* matches the location (and the lines' category). The request goes on without approval. If it should be approved, set up the policy as in the [Approvals guide](../approvals/index.md#policy). |
| **No Approvers Found** | The policy found nobody to ask. Add or fix its approvers, then set **Send For Approval** again. |
| **Rejected** or **Timed Out**, and the request is **Canceled** | Read the approver's comment on the **Approvers** tab. Fix what was asked and create a new request. |
| "You cannot add more items." | The request has already been sent for approval or submitted. Create a new request for the extra assets. |
| "An Asset Request Line doesn't have Fulfillment Method selected!" | Open every line and choose its **Fulfillment Method**, then submit again. |
| **Fulfillment Method** can't be changed | You need the asset, supply chain or warehouse manager role, or the line's order already exists. |
| The request stays **In Progress** | Some lines aren't received yet. Open their **Purchase Order** or **Transfer Order** and receive the assets there. |
