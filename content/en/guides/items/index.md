---
title: Items guide
area: items
order: 10
---

This guide shows how to keep spare parts, consumables and tools in stock: you set up an item, see how much there is at each
location, move and use the stock, and follow every movement. Items are counted, not tracked one by one like assets: each
[item](../../topics/ai_item.md) is the stock of one group at one location, and every change to it is an
[item movement](../../topics/ai_itemmovement.md). The examples use oil filters in a spare parts store.

## Before you start {#before}

- The item needs a [group](../../topics/ai_group.md#groups) with **Group Type** *Items*. The group gives the item its name,
  **Item Type** (*Spare parts*, *Consumables* or *Tools*), **Unit Of Measure** and **Unit Price**.
- The item needs a [location](../../topics/ai_location.md): the store, branch or bay where the stock is kept.
- Each group can have only one item per location.

## Set up an item {#create}

Usually you don't need to: receiving a purchase order or a transfer order, or completing a quick move, creates the item at the
receiving location when it isn't there yet. To set one up by hand, for example before the first count of a store:

1. Open **Items → All Items** and select **New**.
2. In the quick create panel, choose the **Group** – a group of type *Items*.
3. Choose the **Location**.
4. Select **Save and close**.

![The quick create panel for a new item: group and location](img/new-item.png)

Name, unit price, item type, internal number and category come from the group, and the company from the location. The new item
has no stock yet: stock comes in with the transactions in [Move stock](#move).

## See the stock {#stock}

Open **Items → All Items**. The list shows every item with its location, **Average Cost**, unit, **Total On Hand Quantity**,
**Inbound Transit Quantity**, **Total Quantity** and **Expected Demand Quantity**.

![The All Items list with the demand icons](img/items-list.png)

- In **Expected Demand Quantity**, a cross means **Insufficient Quantities**: more is needed than the location has or expects.
  A tick means **Sufficient Quantities**.
- Switch the view to see only part of the stock, for example **Available Items**, **Available Spare parts**,
  **Available Consumables**, **Available Tools** or **Items in Demand**.

Open an item to see its stock at that location. The header shows the **Location** and the **Group**; the **General** tab shows
the main quantities, the **Last Purchase Price**, **Average Cost** and **Total Amount**, and the item's **Transactions**.

![An item: location, group, quantities and transactions](img/item.png)

The **Quantities and Price Breakdown** tab shows how the numbers are made up:

- **Total Quantity** – **Available Quantity** + **Hard Reserved Quantity** + **Inbound Transit Quantity** + **Blocked Quantity**;
- **Expected Demand Quantity** – **Soft Reserved Quantity** + **Hard Reserved Quantity**;
- **Average Price** – **Total Amount** ÷ **Total On Hand Quantity**.

![The Quantities and Price Breakdown tab](img/item-quantities.png)

In the example, 3 filters are available and 1 is hard reserved for a quick move that hasn't been handed over yet. What each
quantity means is in [Quantities](../../topics/ai_item.md#quantities); how the cost is worked out is in
[Price and cost](../../topics/ai_item.md#price). The reserved, blocked and transit quantities are recalculated when stock
changes, so they can lag behind for a moment.

## Move stock {#move}

You don't change an item's quantities by hand. Stock comes in, goes out and is used through transactions, and each of them
creates the item movements for you:

| To … | Use | Movement Type |
|---|---|---|
| buy stock from a vendor | a purchase order – [Receive items](../purchase-orders/index.md#receive-items) | *Inbound* |
| send stock to another location, with shipping and receiving | a transfer order – [Add assets and items](../transfer-orders/index.md#lines), [Ship](../transfer-orders/index.md#ship), [Receive](../transfer-orders/index.md#receive) | *Outbound* here, *Inbound* there |
| hand stock to a person at another location in one step | a quick move – [Hand over assets and stock](../quick-actions/index.md#quick-move) | *Outbound* here, *Inbound* there |
| use parts on a work order | the work order's items – see [Consumption](../../topics/ai_itemmovement.md#consumption) | *Consumption* |
| use parts on an asset directly | **Consume** on the asset – see [Use items on an asset](#consume) | *Consumption* |
| correct the stock after counting it | an inventory check – see [Correct the stock](#count) | *Block*, then *Write-off* or *Put in stock* |

Outgoing stock leaves **Available Quantity** as soon as its movement is confirmed, so it can't be promised twice. Incoming stock
counts as **Inbound Transit Quantity** until it is received.

## Use items on an asset {#consume}

To record parts or consumables used on an asset outside a work order, for example an oil filter changed on a generator:

1. Open the asset. On the **General** tab, select **Spare Parts & Consumables** in the panel on the right (the icons next to
   **Child Assets**).
2. Select **More commands** (⋮) at the top of the list, then **Consume**.
3. Choose the **Item** and enter the **Quantity**. If you ask for more than is available, the form warns you.
4. Select **Save and close**.

![Consume on an asset: item and quantity](img/consume.png)

<!-- CHECK: which items the Item lookup offers (the asset's location is mapped to the movement's Location, and the lookup is
filtered by location) – stock kept in a separate store can then not be chosen; and how Transaction is set to Consumption (no
column mapping from the asset in dev-ai). Walk through once. -->

The movement is completed at once: the quantity leaves the item's stock, and its value is added to the asset as a cost on its
**Costs** tab. The list shows everything consumed on the asset.

## Correct the stock {#count}

When the shelf and the item don't agree, count the stock with an [inventory check](../inventory-checks/index.md) with
**Items Counting** on:

- when the check starts, a *Block* movement freezes each item's available stock – it shows as **Blocked Quantity**;
- you enter the counted quantities – see [Count the items](../inventory-checks/index.md#items);
- when the check is completed, the stock is released and the difference is booked as a *Write-off* (counted less) or
  *Put in stock* (counted more) – see [What completing changes](../inventory-checks/index.md#results).

<!-- CHECK: the item movement quick create also has an Adjustments mode (Write-off / Put in stock, Sdk.quickCreateFormOnLoad),
but no button or mapping in Git opens it with Transaction = Adjustments. Confirm whether users can adjust stock without a count;
if so, add the steps here. -->

## Follow the movements {#follow}

On the item, **Transactions** lists its movements. It opens with **Completed Item Movements**; switch the view to see what
makes up a quantity: **Hard Reserved Quantity**, **Inbound Transit Quantity**, **Soft Reserved Quantity** or
**Item Movements (Block)**.

To see the movements of every item, open **Items → Item Movements**, for example the **In Progress Item Movements** view.

Each row shows what the movement did:

- **Movement Type** – *Inbound*, *Outbound*, *Consumption*, *Block*, *Write-off* or *Put in stock*;
- **Transaction** and its record – the purchase order, transfer order, quick move, work order, inventory check or asset it
  belongs to;
- **Requested Quantity**, **Completed Quantity** and **Transit Quantity**, **Location** and **Location To**;
- **Movement Status** – *Created* → *Confirmed* → *Completed*, or *Canceled*.

![The In Progress Item Movements view: type, transaction, status and quantities](img/item-movement.png)

What each status does to the quantities is in [Statuses](../../topics/ai_itemmovement.md#statuses). Movements are changed by
their transaction, not by hand: to receive stock, ship it or cancel it, open the purchase order, transfer order, quick move or
work order. Only work order movements can be canceled from the movement itself – see
[Cancel a movement](../../topics/ai_itemmovement.md#cancel).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A cross in **Expected Demand Quantity** | More is needed than the location has or expects. Order it with a [purchase order](../purchase-orders/index.md) or bring it from another location with a [transfer order](../transfer-orders/index.md). Switch the item's **Transactions** to **Soft Reserved Quantity** or **Hard Reserved Quantity** to see what needs it. |
| You can't create the item: it already exists | Each group has only one item per location. Open the existing item at that location. |
| **Available Quantity** is lower than the stock on the shelf | Part of it is reserved or blocked. Check **Hard Reserved Quantity** and **Blocked Quantity** on the **Quantities and Price Breakdown** tab, and their movements in **Transactions**. |
| The quantities don't add up straight after a change | The reserved, blocked and transit quantities are recalculated in the background. Wait a moment and refresh the item. |
| Received stock doesn't show | The movement isn't received yet: its **Movement Status** is still *Confirmed*. Receive it on the purchase order or transfer order. |
| The stock is wrong and nobody knows why | Follow the item's **Transactions** to find the movement, then count the stock with an [inventory check](../inventory-checks/index.md). |
