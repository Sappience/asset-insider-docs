---
title: Transfer orders guide
area: transfer-orders
order: 10
---

This guide shows how to move assets and stock from one location to another with a transfer order: you create the order, add
the assets and items, send it for approval when a policy applies, ship it and receive it at the other end. Reference details are
in [Transfer orders](../../topics/ai_transferorder.md).

## Before you start {#before}

- You need two different [locations](../../topics/ai_location.md): the one the assets leave and the one they go to.
- The person who gets the assets must be linked to the receiving location; only those people can be chosen.
- The assets must be free at the shipping location: not reserved and not on another transaction. See
  [Availability, condition and reservation](../../topics/ai_asset.md#status).
- Items are sent from the stock of the shipping location. Check its **Available Quantity** first, see
  [Quantities](../../topics/ai_item.md#quantities).
- To move a few assets at once, without shipping and approval, a [quick move](../../topics/ai_quickmove.md) is simpler.

## Create a transfer order {#create}

1. Open **Supply → Transfer Orders**.

   ![The Transfer Orders list](img/transfer-orders.png)

2. Select **New** and fill in the **Create Transfer Order** stage:
   - **Location From** – where the assets and items leave;
   - **Location To** – where they go; it must differ from **Location From**;
   - **Assignee To** – the person who gets the assets. Fill in **Location To** first: only people linked to it can be chosen.
3. Optionally add the **Transport Company**, **Planned Send**, **Planned Receival** and **Shipping Method** (the delivery terms,
   for example *EXW* or *DAP*).
4. Select **Save**. The locations and **Assignee To** can't be changed afterwards.

![A new transfer order: locations, assignee and transport details](img/new-transfer-order.png)

**Planned Send** and **Planned Receival** are for planning only: nothing starts by itself on those dates.

## Add assets and items {#lines}

The saved order shows three lists on the **General** tab: **Assets**, **Outbound Items** and, after shipping, **Inbound Items**.

1. In **Assets**, select **New Transfer Order Line** and pick the **Asset**. Only free assets at **Location From** can be
   chosen. The asset is reserved for the order as soon as the line is saved.
   <!-- CHECK: exact label of the add button in the Assets list (New Transfer Order Line?) -->
2. Repeat for every asset.
3. To send stock, select **New Item Movement** in **Outbound Items**, pick the **Item** and enter the **Quantity**.
   <!-- CHECK: add button label and which fields the user fills in the item movement quick create (Group, Item, Quantity, dates) -->
4. The header shows **Assigned Assets** and **Assigned Items**.

![A transfer order with its assets and outbound items](img/transfer-order-lines.png)

You can add assets and items until shipping starts or the order is sent for approval.

To take an asset off the order before shipping, open its line, tick **Cancel** and confirm. The line is canceled and the asset is
free again. Once shipping has started, lines can't be canceled.

## Send for approval {#approval}

Transfers can have two [approval policies](../../topics/ai_approvalpolicy.md): one for the shipping location and one for the
receiving location. They are picked automatically when you choose the locations and add assets; when all assets share one
category, a policy for that category wins.

- When a policy applies, the order goes through the **Approval Stage**: **Approval Policy Shipping** and
  **Approval Policy Receiving** show the policies. Set **Send for Approval** to *Yes* and confirm. Everything else works as in
  [Send a transaction for approval](../approvals/index.md#send).
- When no policy applies, the order has no **Approval Stage** and goes straight to shipping.

When everyone has approved, **Status** becomes *Prepared*. A rejected or timed-out order is *Canceled*, and its assets are free
again. **No Approvers Found** lets you send it again once the approvers are fixed.
<!-- CHECK: can Start Shipping be set while the approval is still Submitted, or only once the order is Prepared? -->

## Ship {#ship}

1. Move to the **Shipping Stage** of the business process bar.
   <!-- CHECK: does the user select Next Stage, or does the bar move by itself after approval / when lines are added? -->
2. Set **Start Shipping** to *Yes* and confirm "Is the order ready for Shipping?". Every asset line and outbound item becomes
   **Ready for Shipping**, and no more can be added.

   ![The Shipping Stage with Start Shipping](img/shipping-stage.png)

3. When an asset leaves, open its line in **Assets** and set **Line Status** to *Shipped*. Save.

   ![A transfer order line: Line Status set to Shipped](img/asset-line.png)

4. Confirm each outbound item: open it from **Outbound Items** and confirm the quantity. It leaves the available stock of
   **Location From**. See [Send stock](../../topics/ai_itemmovement.md#send).

When every asset line is *Shipped* and every outbound item is confirmed, the order is *Shipped*:

- **Fully Shipped** is *Yes* and **Actual Shipping Date** shows when; each line gets the same **Shipped On** date;
- the assets are *In Transit*;
- the outbound items are completed, and matching **Inbound Items** are created for **Location To**.

Orders created from an approved [asset request](../../topics/ai_assetrequest.md) start shipping by themselves.

## Receive {#receive}

Receiving starts once the order is *Shipped*. You can receive in parts, line by line.

1. When an asset arrives, open its line in **Assets** and set **Line Status** to *Received*. Save. The line gets
   **Received On**, and the asset gets:
   - **Location** = **Location To**, and that location's company;
   - **Assignee** = **Assignee To**;
   - availability *Ready for Use*.
2. Receive each item in **Inbound Items**: open it, enter **Quantity to receive** and confirm. See
   [Receive stock](../../topics/ai_itemmovement.md#receive).

When every asset line is *Received* and every inbound item is completed, the order is *Received*: **Fully Received** is *Yes*,
**Actual Receiving Date** shows when, and the order becomes read-only.

![A received transfer order: received assets and inbound items](img/received-order.png)

A line can't be set back once it is *Shipped* or *Received*.

If the two locations belong to different business units, the people of the receiving business unit can see the order too.

## Follow the order {#follow}

**Status** in the header shows where the order is. It is set automatically.

| Status | Means |
|---|---|
| **Requested** | created; assets and items can still be added |
| **Prepared** | approved by everyone needed; ready to ship |
| **Shipped** | every asset line is shipped and every outbound item is confirmed; the assets are *In Transit* |
| **Received** | everything has arrived at **Location To**; the order is read-only |
| **Canceled** | the approval was rejected or timed out; the assets are free again; the order is read-only |

The **Transfer Orders** list has views to follow the work, for example **Open Transfer Orders**, **Pending Approval**,
**Pending Receival** and **Delayed Transfer Orders** – orders not yet received a day after their **Planned Receival**.
<!-- CHECK: filters of the Open Transfer Orders, Pending Approval and Pending Receival views -->

The **Approvers** tab lists who was asked to approve, and **Expenses** the costs booked on the order (their total is
**Total Accumulated Costs** in the header).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| The asset isn't offered in **Assets** | It isn't at **Location From**, or it isn't free – reserved or on another transaction. Check the asset's location and availability. |
| The person isn't offered in **Assignee To** | Only people linked to **Location To** can be chosen. Link the person to the location, or choose another one. |
| **Assets** or **Outbound Items** can't be added | Shipping has started or the order was sent for approval. Create a second transfer order for what is missing. |
| An outbound item can't be confirmed | There isn't enough available stock at **Location From**. Lower the quantity or wait for stock. |
| **Line Status** can't be set to *Received* | The order isn't *Shipped* yet: ship every asset line and confirm every outbound item first. |
| The order stays *Shipped* | An asset line isn't *Received*, or an inbound item isn't fully received. Check both lists. |
| **No Approvers Found** or *Canceled* after approval | See [When something goes wrong](../approvals/index.md#troubleshooting) in the approvals guide. |
