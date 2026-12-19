---
title: Transfer orders
keys: [ai_transferorder, ai_transferorderline, new_transferorder]
area: transfer-orders
order: 10
---

A transfer order ships assets and items from one location to another, with an optional approval and separate shipping and
receiving steps. Open transfer orders from **Supply → Transfer Orders**. Approved [asset requests](ai_assetrequest.md) create
transfer orders for lines fulfilled from stock.

## Create a transfer order {#create}

1. Open **Transfer Orders** and select **New**.
2. Fill in **Location From**, **Location To** (they must differ) and **Assignee To** – the person who gets the assets.
3. Optionally add the **Transport Company**, **Planned Send**, **Planned Receival** and **Shipping Method**.
4. Select **Save**. The locations and the assignee can't be changed afterwards.
5. Add the **Assets**: only free assets at Location From can be chosen. Each asset is reserved for the transfer at once.
6. Add stock to send under **Outbound Items**.

Assets and items can be added until shipping starts or the order is sent for approval.

## The stages {#stages}

| Stage | What happens | Transfer Order status |
|---|---|---|
| **Create Transfer Order** | the order, its assets and items | Requested |
| **Approval Stage** | only when an approval policy applies | Requested → Prepared |
| **Shipping Stage** | the assets and items are shipped | Shipped |
| **Receiving Stage** | they are received at Location To | Received |

A stage can't be moved back. A received or canceled transfer order becomes read-only.

## Approval {#approval}

Approval policies for the shipping location and for the receiving location are picked automatically; when all assets are in one
category, a policy for that category wins. If either applies, set **Send for Approval**. When everyone has approved, the order
is *Prepared*. A rejected or timed-out order is canceled, and its assets are free again.

## Ship {#ship}

1. Set **Start Shipping** and confirm. Every asset line and outbound item is marked ready for shipping.
2. On each asset line, set **Line Status** to *Shipped*.
3. When all lines are shipped, the order is *Shipped*: its assets are *In Transit* and the outbound items leave the stock of
   Location From.

## Receive {#receive}

Set each asset line to *Received* when the asset arrives – you can receive in parts. A received asset gets:

- **Location** = Location To, and its company;
- **Assignee** = Assignee To;
- the location's coordinates;
- *Ready for Use* and free.

Receive the items under **Inbound Items** (see [Item movements](ai_itemmovement.md#receive)). When all assets and items are
received, the order is *Received*. A line can't be set back once shipped or received.

## Cancel an asset {#cancel}

To take an asset off the order before shipping starts, tick **Cancel** on its line and confirm. The line is canceled and the asset
is free again. After shipping has started, lines can't be canceled.

If the shipping and receiving locations belong to different business units, the people of the receiving business unit can see
the order.

## Guides {#guides}

- [Transfer orders guide](../guides/transfer-orders/index.md){#ai-transferorder-transfer-orders-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-transferorder-approvals-guide}
