---
title: Item movements
keys: [ai_itemmovement]
area: items
order: 20
---

An item movement records stock going in or out of an [item](ai_item.md) at a location. Open them from
**Items → Item Movements**, or from the **Transactions** list of an item. Most movements are created by transactions –
purchase orders, transfer orders, quick moves, work orders and inventory checks – so you seldom create one by hand.

## Movement types {#types}

| Movement Type | What it does to stock |
|---|---|
| **Inbound** | stock arrives at the location (a purchase order or transfer order receipt) |
| **Outbound** | stock leaves the location (a transfer order or quick move) |
| **Consumption** | stock is used, for example by a work order or on an asset |
| **Block** | stock is frozen while an inventory check counts it |
| **Write-off** | stock is removed after a count found less |
| **Put in stock** | stock is added after a count found more |

**Transaction** shows which transaction the movement belongs to.

## Statuses {#statuses}

**Movement Status** goes **Created → Confirmed → Completed**, or **Canceled**.

- **Created** – requested, not yet committed. The quantity counts as *soft reserved* on the item.
- **Confirmed** – committed. Outgoing and consumed quantities leave **Available Quantity** and count as *hard reserved*;
  incoming quantities count as *in transit*.
- **Completed** – done: the quantity was received, sent or used.

The quantities on a movement: **Requested Quantity**, **Completed Quantity**, and the **Transit Quantity** still open
(requested − completed).

## Receive stock {#receive}

For an inbound movement of a purchase order or transfer order, enter **Quantity to receive** and **Confirm**. The quantity is
added to the item's available stock and to the completed quantity. You can receive in parts; you can't receive more than is
still in transit. When everything is received, the movement is completed, and when all lines are received the purchase order or
transfer order is closed.

## Send stock {#send}

An outbound movement takes the quantity from available stock when it is confirmed. When it is completed, an inbound movement is
created at the receiving location: for a quick move it is received at once; for a transfer order someone receives it there.
A transfer order movement can't be confirmed for more than the available quantity.

## Consumption {#consumption}

Work orders consume the items of their template: the movements are created with the work order, confirmed when it is scheduled
and completed when it is completed. Enter the quantity actually used before the work order is completed: what was not used goes
back to available stock. A completed consumption with a value creates a **cost** on the asset.

To consume items on an asset directly, select **Consume** in the **Spare Parts & Consumables** list on the asset.
If you ask for more than is available, the form warns you.

## Inventory counts {#counts}

When an inventory check starts, a **Block** movement freezes the available stock of each item it counts. When the check is
completed, the stock is released, and the difference between the counted and the expected quantity is booked as a
**Put in stock** or **Write-off** movement.

## Cancel a movement {#cancel}

**Cancel** removes a movement that is not completed yet. On a work order, the owner can cancel while the work order is
Created, Planned or Scheduled; a System Administrator, Asset Insider Manager or Maintenance Manager until it is closed.

## Guides {#guides}

- [Items guide](../guides/items/index.md){#ai-itemmovement-items-guide}
- [Inventory checks guide](../guides/inventory-checks/index.md){#ai-itemmovement-inventory-checks-guide}
