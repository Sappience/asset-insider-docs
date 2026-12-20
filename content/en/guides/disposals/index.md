---
title: Disposals guide
area: disposals
order: 10
---

This guide shows how to take an asset out of use: you create a disposal for the asset, choose what happens to it, send it
for approval when a policy asks for one, and complete it. It also shows what the disposal changes on the asset and how to
follow your disposals. Reference detail is in [Disposals](../../topics/ai_disposal.md).

## Before you start {#before}

- One disposal is for one asset. To dispose of several assets, create a disposal for each.
- The asset must be free: an asset that is reserved by another transaction – a transfer order, a service order, a lease/rent –
  can't be disposed of until that transaction is done. See [Availability, condition and reservation](../../topics/ai_asset.md#status).
- Decide what happens to the asset: sold, taken apart, returned, scrapped or something else. For a sale, have the buyer and
  the amount ready.
- Ask your administrator whether disposals need approval. They do when an active
  [approval policy](../../topics/ai_approvalpolicy.md) for the *Disposal* process matches the asset.

## Create a disposal {#create}

1. Open **Actions → Disposals**. The list shows **All Disposals**.

   ![The Disposals list](img/disposals.png)

2. Select **New**.
3. Choose the **Disposed asset**. The search finds assets by name or internal number. The asset can't be changed after you save.

   ![A new disposal: the disposed asset and the disposal scenario](img/new-disposal.png)

4. Choose the **Disposal scenario** – what happens to the asset:
   - *Sell* – fill in the **Sales Amount**, and optionally the **Customer** who buys it;
   - *Disassemble*, *Return* or *Scrap*;
   - *Other* – describe it in **Other disposal scenario**.
5. If another asset takes over from this one, tick **Successor Asset Available** and choose the **Successor asset**.
6. Select **Save**.

The disposal gets its number, for example *AIDI-00001014*, the **Disposal status** *Requested* and the **Disposal Origin**
*Manually*. The asset is reserved for the disposal: other transactions can't use it any more. The disposal also copies the
asset's internal and serial number.

![A saved disposal for a sale: customer, sales amount and the approval and completion fields](img/disposal-sell.png)

<!-- CHECK: P&L Center and Transaction Type under the sale fields – optional? Used for the Sold cost line? DI-Complete doesn't copy them to the cost. -->

## Send for approval {#approval}

When a disposal policy applies to the asset's location and category, the saved disposal shows **Subject of Approval** and the
policy in **Approval Policy**. You then send it for approval before you complete it.

1. Tick **Send for Approval**.
2. Confirm that you want to send it.

The approvers are asked at once, and **Approval Status** shows *Submitted*. When they approve, the disposal goes *In Progress*;
when they reject it, or nobody answers in time, it is *Canceled* and the asset is free again. How approvals work, who is asked
and how they answer is in the [Approvals guide](../approvals/index.md#send).

If no active policy matches the asset, the disposal has no **Approval Policy** and needs no approval: go straight on to
complete it.

<!-- CHECK: can Complete be ticked while the approval is Submitted? Nothing in the form script stops it. -->

## Complete the disposal {#complete}

When the asset has really been sold, scrapped or returned:

1. Open the disposal.
2. Tick **Complete**.
3. Confirm that you want to complete it.

The **Disposal status** becomes *Completed*, and the disposal becomes read-only and inactive. You find it again in the
**Completed Disposals** view.

## What changes on the asset {#asset}

A completed disposal changes the asset by itself:

- the asset is marked **Disposed**, with the disposal scenario, and made inactive – it no longer shows in the active asset
  views;
- its **Availability** becomes *Disposed*;
- its **Lifecycle** tab shows the disposal under **Disposal Info**;
- it is free again – no transaction holds it;
- it is taken out of its maintenance plans, and its open work orders are canceled with the reason *Disposed*;
- its history gets a *Disposed* event. See [Timeline](../../topics/asset-timeline.md).

![The Lifecycle tab of a disposed asset](img/asset-lifecycle.png)

For a sale, the sales amount is booked as revenue: a cost line *Sold* appears on the disposal's **Costs** tab and on the asset.
See [Transactions created automatically](../../topics/ai_cost.md#automatic). Other costs of the disposal – for example a
fee to take the asset away – can be added on the **Costs** tab too.

![The Costs tab of a completed sale](img/disposal-costs.png)

## Cancel a disposal {#cancel}

To stop a disposal that is still *Requested*:

1. Open the disposal.
2. Tick **Cancel**.
3. Confirm that you want to cancel it.

The **Disposal status** becomes *Canceled* and the asset is free again. A canceled disposal can't be used again: create a new
one when needed.

## Follow your disposals {#follow}

**Disposal status** shows where a disposal is:

| Disposal status | Means |
|---|---|
| **Requested** | created; the asset is reserved; waiting for approval or completion |
| **In Progress** | approved; waiting to be completed |
| **Completed** | done; the asset is disposed |
| **Canceled** | stopped by hand, rejected or timed out; the asset is free again |

The views of the **Disposals** list help you find them: **Open Disposals**, **Pending for Approval**, **Completed Disposals**,
**Canceled Disposals**, **Sold Assets** and **Replacements**.

Not every disposal is made by hand. **Disposal Origin** shows where it came from:

- *Manually* – created by hand, from a budget line, or from an [asset request](../asset-requests/index.md#fulfil) that
  replaces an asset;
- *Proposal* – proposed every day for free assets that reached their planned life;
- *Automatically* – when an asset's condition becomes *Non-repairable*, or its availability becomes *Lost*, *Sold* or
  *Replace*.

Such disposals are *Requested* like the others: check them, then complete or cancel them. More in
[Where disposals come from](../../topics/ai_disposal.md#origin).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| The asset can't be chosen, or the save fails because the asset is reserved | Another transaction holds the asset. Finish or cancel that transaction, then create the disposal. |
| No **Approval Policy**, though disposals should need approval | No active disposal policy matches the asset's location and category. Ask your administrator to check the policy's **Process**, **Policy Type**, **Policy Apply**, **Category** and status. |
| **Approval Status** *No Approvers Found* | The policy found nobody to ask. Ask your administrator to fix its approvers, then tick **Send for Approval** again. |
| The disposal is *Canceled* after approval | An approver rejected it, or nobody answered in time. Read the comment on the **Approvers** tab and create a new disposal when it should go on. |
| **Disposal scenario** can't be changed | It is locked once chosen and saved, or once the disposal is sent for approval. Cancel the disposal and create a new one. |
| The asset is still active after you completed the disposal | Completing runs in the background. Wait a minute and refresh the asset. |
