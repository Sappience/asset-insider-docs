---
title: Items
keys: [ai_item]
area: items
order: 10
---

Items are spare parts, consumables and tools kept in stock. Open them from **Items → All Items**.

## What it is for {#purpose}

Items answer three questions: how many do we have, where, and what are they worth? A technician can see whether the filter for
tomorrow's job is on the shelf, a planner sees what the coming work needs, and finance sees the value of the stock. Because
every change is recorded as an [item movement](ai_itemmovement.md), you can always see where the stock went.

An item is the stock of one [group](ai_group.md) at one location: the group says what it is (name, unit, price, type), the item
says how many there are at that location. Each group can have only one item per location.

## When to use it {#use-cases}

- **Is the part here?** – before a UPS battery change, you check the batteries at the site: how many are available, and how many
  are already taken by other jobs.
- **What to order** – the view **Items w/ Higher Demand** lists the items that planned work needs more of than you have,
  including what is on its way.
- **The same part in three warehouses** – toner is kept in three buildings. Each building has its own item, so you see which one
  can help out with a [transfer order](ai_transferorder.md).
- **What the stock is worth** – each item shows its value and average cost.

Use an [asset](ai_asset.md) instead when you follow each piece by itself, with a serial number, a person and a history: a laptop
is an asset, a box of cables is an item.

How to do it, step by step: [Items guide](../guides/items/index.md).

## How it works {#how-it-works}

You don't type a stock level. It is the result of the movements: what was received, sent, used and corrected.

### How items are created {#create}

Usually you don't need to create items by hand. The item is created at a location the first time it is needed there:

- when a vendor confirms a [purchase order](ai_purchaseorder.md) with that item;
- when a transfer order to that location is shipped;
- when a [quick move](ai_quickmove.md) hands the stock over there;
- when an [inventory check](ai_inventorycheck.md) finds stock that has no item yet.

An item starts with an available quantity of 0; its first movement brings the stock. Created by hand, it needs only a group and
a location: [Create an item](../guides/items/index.md#create).

### How the quantity moves {#flow}

Stock on the way in is *in transit*. Received, it is *available*. Work that is only planned *soft reserves* it: a wish, nothing
is set aside. Confirmed work or shipments *hard reserve* it: it is still on the shelf but no longer free. When the work is
completed or the shipment has left, it is gone. During a count it is *blocked*.

**Example:** you have 10 filters. A planned work order asks for 4: still 10 available, 4 soft reserved. The work order is
scheduled: 6 available, 4 hard reserved, 10 on hand. The technician uses 3: 7 available, 7 on hand, because the fourth filter
comes back.

## What it changes {#effects}

- **On work orders** – each item to consume shows whether the location has enough of it.
- **On shipments** – a transfer order can't send more than the available quantity.
- **On costs** – what an asset consumes is valued at the item's average cost and booked as a cost on the asset.
- **In inventory checks** – items with available stock are put on the count list of their location, and can't be used until the
  check ends.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes items by hand |
| Warehouse, maintenance, asset and supply chain roles | see items, and change the stock through their transactions; see [who does what with movements](ai_itemmovement.md#roles) |
| **AI - Financial Manager**, **AI - Read-only** | see items, their quantities and value |

## In detail: the item {#details}

### Group and Location {#group-location}

**Group** says what the item is; only groups of type *Items* can be chosen. **Location** says where the stock is. Together they
are unique: a second item for the same group and location isn't accepted.

### What comes from the group and the location {#from-group}

Name, unit price, item type, internal number and category come from the group. The company comes from the location.

### Item type {#item-type}

| Type | For |
|---|---|
| *Spare parts* | parts that are built into an asset: batteries, filters, belts |
| *Consumables* | what is used up: toner, oil, cleaning material |
| *Tools* | what is lent out and comes back: a drill, a measuring device |

*Tools* can be attached to an asset and taken off again ([Tools and equipment](ai_asset.md#tools)).

## In detail: quantities {#quantities}

The **Quantities and Price Breakdown** tab shows how the stock is made up. The numbers come from the item's [item
movements](ai_itemmovement.md):

| Quantity | Means |
|---|---|
| **Available Quantity** | free to use now |
| **Hard Reserved Quantity** | taken by confirmed outgoing movements and consumptions, not yet completed |
| **Blocked Quantity** | frozen while an inventory check counts it |
| **Inbound Transit Quantity** | ordered or sent to this location, not yet received |
| **Soft Reserved Quantity** | requested by movements that are still created (for example on a planned work order) |
| **Total On Hand Quantity** | Available + Hard Reserved + Blocked |
| **Total Quantity** | Total On Hand + Inbound Transit |
| **Expected Demand Quantity** | Soft Reserved + Hard Reserved |

### Which number to look at {#which-number}

- *Can I take one now?* – **Available Quantity**.
- *How many should be on the shelf?* – **Total On Hand Quantity**. Compare this one with what you see in the warehouse.
- *Do I need to order?* – **Expected Demand Quantity** against **Total Quantity**.

### Insufficient Quantities {#insufficient}

In item views, a cross shows **Insufficient Quantities** when the expected demand is higher than the total quantity, and a tick
when there is demand and it is covered. Without demand there is no icon. Stock that is on its way counts, so an item can be
covered and still have nothing available today.

### When the numbers change {#recalculation}

The reserved, blocked and transit quantities are recalculated when stock changes, so they can lag behind for a moment.

## In detail: price and cost {#price}

### Last Purchase Price {#last-price}

Starts as the group's unit price; each purchase order of the item replaces it with that order's unit price. This happens when
the vendor confirms the order, not when the goods arrive.

### Total Amount {#total-amount}

The value of the stock: received amounts minus issued amounts. Counts that find more or less change it too.

### Average Cost {#average-cost}

Total Amount ÷ Total On Hand Quantity; when there is no stock, the Last Purchase Price. New movements are valued at the average
cost.

**Example:** you have 10 filters bought at 20 and receive 10 more at 30. The stock is worth 500, so the average cost is 25, and
a job that uses 2 filters costs 50.

## In detail: transactions and views {#lists}

### Transactions {#transactions}

The **Transactions** list on the item shows all its item movements: receipts, transfers, consumptions, counts and adjustments.
To see where stock went, open the movements from here. Its views explain one number each: **Hard Reserved Quantity**, **Soft
Reserved Quantity** and **Inbound Transit Quantity** list the movements behind it. See [Item movements](ai_itemmovement.md).

### Views {#views}

| View | Shows |
|---|---|
| **All Items** | every item at every location |
| **Available Items** | items with available stock; there are also views for spare parts, consumables and tools |
| **Items in Demand** | items that some work or shipment asks for |
| **Items w/ Higher Demand** | demand is higher than the total quantity: order or transfer more |

## Guides {#guides}

- [Items guide](../guides/items/index.md){#ai-item-items-guide}
