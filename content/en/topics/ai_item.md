---
title: Items
keys: [ai_item]
area: items
order: 10
---

Items are spare parts, consumables and tools kept in stock. Open them from **Items → All Items**.
An item is the stock of one [group](ai_group.md) at one location: the group says what it is (name, unit, price, type), the item
says how many there are at that location. Each group can have only one item per location.

## Create an item {#create}

1. Open **All Items** and select **New**.
2. Choose the **Group** – a group of type *Items*. Name, unit price, item type, internal number and category come from the group.
3. Choose the **Location**. The company comes from the location.
4. Select **Save**.

Usually you don't need to create items by hand: receiving a purchase order or a transfer order, or moving stock with a quick
move, creates the item at the receiving location if it doesn't exist yet.

## Quantities {#quantities}

The **Quantities and Price Breakdown** tab shows how the stock is made up. The numbers come from the item's
[item movements](ai_itemmovement.md):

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

In item views, a cross shows **Insufficient Quantities** when the expected demand is higher than the total quantity.
The reserved, blocked and transit quantities are recalculated when stock changes, so they can lag behind for a moment.

## Price and cost {#price}

- **Last Purchase Price** – starts as the group's unit price; each purchase order of the item replaces it with that order's
  unit price.
- **Total Amount** – the value of the stock: received amounts minus issued amounts.
- **Average Cost** – Total Amount ÷ Total On Hand Quantity; when there is no stock, the Last Purchase Price. New movements are valued at
  the average cost.

## Transactions {#transactions}

The **Transactions** list on the item shows all its item movements: receipts, transfers, consumptions, counts and adjustments.
To see where stock went, open the movements from here. See [Item movements](ai_itemmovement.md).

## Guides {#guides}

- [Items guide](../guides/items/index.md){#ai-item-items-guide}
