---
title: Item movements
keys: [ai_itemmovement]
area: items
order: 20
---

An item movement records stock going in or out of an [item](ai_item.md) at a location. Open them from **Items → Item
Movements**, or from the **Transactions** list of an item.

## What it is for {#purpose}

Item movements are the logbook of your stock. Each one says what moved, how many, when, at what value and for which transaction.
Together they give the quantities on the item, so a wrong stock level can always be traced to the movement that caused it. A
movement also shows what is about to happen: stock that is asked for, set aside or on its way.

## When to use it {#use-cases}

- **Receiving a delivery** – 50 filters were ordered and 30 arrive. The warehouse receives 30 on the movement; 20 stay in
  transit.
- **Sending stock to a branch** – the outbound movement of a transfer order is confirmed when the box leaves.
- **Using parts on a job** – a work order asks for two batteries. They are set aside when the job is scheduled, and booked as a
  cost on the UPS when it is done.
- **Using a part without a work order** – a technician changes a printer's toner in passing and consumes it directly on the
  printer.
- **Where did it go?** – ten cables are missing. The item's completed movements show who used them and for what.

Most movements are created by transactions – purchase orders, transfer orders, quick moves, work orders and inventory checks –
so you seldom create one by hand. To move assets as well as stock, use a [quick move](ai_quickmove.md) or a [transfer
order](ai_transferorder.md).

How to do it, step by step: [Items guide](../guides/items/index.md).

## How it works {#how-it-works}

A movement belongs to one item at one location. Its **type** says what it does to the stock, its **status** says how far it is,
and its **transaction** says why.

### Movement types {#types}

| Movement Type | What it does to stock |
|---|---|
| **Inbound** | stock arrives at the location (a purchase order or transfer order receipt, a quick move, a returned tool) |
| **Outbound** | stock leaves the location (a transfer order or quick move, a tool handed out) |
| **Consumption** | stock is used, for example by a work order or on an asset |
| **Block** | stock is frozen while an inventory check counts it |
| **Write-off** | stock is removed after a count found less |
| **Put in stock** | stock is added after a count found more |

### Statuses {#statuses}

**Movement Status** goes **Created → Confirmed → Completed**, or **Canceled**.

- **Created** – requested, not yet committed. The quantity counts as *soft reserved* on the item.
- **Confirmed** – committed. Outgoing and consumed quantities leave **Available Quantity** and count as *hard reserved*;
  incoming quantities count as *in transit*.
- **Completed** – done: the quantity was received, sent or used.

### Receive stock {#receive}

For an inbound movement of a purchase order or transfer order, enter **Quantity to receive** and **Confirm**. The quantity is
added to the item's available stock and to the completed quantity. You can receive in parts; you can't receive more than is
still in transit. When everything is received, the movement is completed, and when all lines are received the purchase order or
transfer order is closed.

Step by step: [Purchase orders: receive the items](../guides/purchase-orders/index.md#receive-items).

### Send stock {#send}

An outbound movement takes the quantity from available stock when it is confirmed. When it is completed, an inbound movement is
created at the receiving location: for a quick move it is received at once; for a transfer order someone receives it there. A
transfer order movement can't be confirmed for more than the available quantity.

### Consumption {#consumption}

Work orders consume the items of their template: the movements are created with the work order, confirmed when it is scheduled
and completed when it is completed. Enter the quantity actually used before the work order is completed: what was not used goes
back to available stock. A completed consumption with a value creates a **cost** on the asset.

To consume items on an asset directly, select **Consume** in the **Spare Parts & Consumables** list on the asset. If you ask for
more than is available, the form warns you. Step by step: [Use items on an asset](../guides/items/index.md#consume).

### Inventory counts {#counts}

When an inventory check starts, a **Block** movement freezes the available stock of each item it counts. When the check is
completed, the stock is released, and the difference between the counted and the expected quantity is booked as a **Put in
stock** or **Write-off** movement.

## What it changes {#effects}

| Movement | When confirmed | When completed |
|---|---|---|
| **Inbound** | in transit to the location | available stock goes up as you receive |
| **Outbound** | available goes down, hard reserved goes up | the stock has left; it is on its way to, or at, the other location |
| **Consumption** | available goes down, hard reserved goes up | the used quantity is gone and becomes a cost on the asset; the rest is available again |
| **Block** | available goes to 0, blocked goes up | the stock is released |
| **Write-off**, **Put in stock** | – | available stock is corrected |

The value of the item's stock follows: what comes in adds to it, what goes out takes from it, each at the movement's unit cost.
See [Price and cost](ai_item.md#price).

### Costs on the asset {#asset-costs}

A completed consumption books quantity used × unit cost as a [cost](ai_cost.md#automatic) on the asset. For a work order it gets
the work order's P&L center and transaction type; for a direct consumption they come from the cost setup of the asset's
category.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Warehouse Manager**, **AI - Warehouse Agent**, **AI - Supply Chain Manager**, **AI - Asset Manager**, **AI - Maintenance Manager**, **AI - Maintenance Agent**, **AI - Asset Insider Manager** | create and change movements: receive, send and consume |
| **AI - Inventory Manager**, **AI - Purchasing Agent** | change existing movements, for example receive them |
| Owner of a work order | can cancel its movements while the work order is Created, Planned or Scheduled |
| **AI - Financial Manager**, **AI - Read-only** | see movements |

## In detail: what a movement records {#details}

### Transaction {#transaction}

**Transaction** shows which transaction the movement belongs to. It is set by the app:

| Transaction | The movement comes from |
|---|---|
| *Purchase Order* | an order confirmed by the vendor |
| *Transfer Order* | the outbound or inbound items of a transfer order |
| *Quick Move* | items handed over with a quick move |
| *Work Order* | items used by a work order |
| *Inventory Check* | the stock blocked for a count |
| *Adjustments* | the difference a count found |
| *Consumption* | items used directly on an asset |
| *Equipment* | items handed to a person, or returned |
| *Attachment* | a tool attached to an asset, or taken off |

### Requested, Completed and Transit Quantity {#quantities}

- **Requested Quantity** – what was ordered, asked for or blocked.
- **Completed Quantity** – what was really received, sent or used.
- **Transit Quantity** – still open: requested − completed.

**Example:** 50 ordered, 30 received: requested 50, completed 30, transit 20. The item shows 20 in **Inbound Transit Quantity**.

### Requested Date {#requested-date}

When the stock is needed or expected: the expected date of a purchase order, or the scheduled start of a work order. Use it to
see what the coming weeks need.

### Unit cost and total cost {#cost}

The unit cost is the item's average cost at the moment the movement is created; for a purchase order it is the price on the
order. The total is completed quantity × unit cost. A later price change doesn't change movements that are already there.

### Related Item Movement {#related}

The movement this one came from: the outbound movement behind an inbound one, or the block behind a count difference. Use it to
follow stock from one location to the next.

## In detail: receiving and sending {#receive-send}

### Receive in parts {#partial}

**Quantity to receive** is available while the movement is *Confirmed*. For less than the open quantity, the app asks "Do you
want to perform Partial Receive?" and the rest stays in transit. For more, it answers "Quantity is greater than expected".

### Send with a transfer order {#send-transfer}

The movement is *Created* while the order is prepared; quantity and dates can still be changed. Once shipping has started you
confirm it, and the app checks the available quantity. It is completed when the whole order is shipped, and the inbound movement
at Location To then waits for someone to receive it. See [Transfer orders](ai_transferorder.md#ship).

### Send with a quick move {#send-quick}

The stock is taken from the available quantity as soon as you add the item. A warning tells you when you ask for more than is
available. When the quick move is completed, the stock is at the new location at once.

### Tools and equipment {#equipment}

Handing items to a person, or attaching a tool to an asset, takes them out of stock at once; returning or detaching puts them
back. See [Tools and equipment](ai_asset.md#tools).

## In detail: consumption {#consumption-details}

### On a work order {#work-order}

| Work order | Movement | Stock |
|---|---|---|
| Created, Planned | *Created* | soft reserved |
| Scheduled, In Progress | *Confirmed* | set aside: no longer available to others |
| Back from Scheduled to Planned | *Created* again | the quantity is available again |
| Completed | *Completed* | the used quantity is gone, the rest is available again; if no used quantity was entered, the requested quantity counts as used |
| Canceled | removed | everything set aside is available again |

While the movement is *Created*, the list shows whether the location has enough stock. Items added to a work order that is
already scheduled are set aside at once. See [Items on a work order](ai_workorder.md#items).

### Directly on an asset {#direct}

The movement is completed as soon as you save it: the stock goes down and the cost is on the asset. There is nothing to confirm,
so check the quantity first.

## In detail: counts and corrections {#count-details}

### Blocked stock {#blocked}

The whole available quantity is blocked, so nobody takes from the shelf while it is counted. Stock that is already hard reserved
for a job isn't part of the block. It comes back when the [inventory check](ai_inventorycheck.md) is completed.

### Count differences {#differences}

The difference is counted − blocked. More than expected gives a *Put in stock* movement, less gives a *Write-off*, both with the
transaction *Adjustments* and valued at the average cost. An item without a counted quantity isn't corrected.

### Cancel a movement {#cancel}

**Cancel** removes a movement of a work order that is not completed yet; a quantity that was set aside is available again. The
app asks you to confirm, and the movement is deleted, not kept as *Canceled*. The owner can cancel while the work order is
Created, Planned or Scheduled; a System Administrator, **AI - Asset Insider Manager** or **AI - Maintenance Manager** until it
is closed.

The movements of a canceled quick move get the status *Canceled*, and their quantity is available again.

## In detail: views {#views}

| View | Shows |
|---|---|
| **In Progress Item Movements** | created and confirmed movements: what is still open |
| **Completed Item Movements** | what has really happened |
| **Soft Reserved Quantity** | requested by planned work and shipments |
| **Hard Reserved Quantity** | set aside for scheduled work and shipments |
| **Inbound Transit Quantity** | on its way: what to expect at your location |
| **Blocked in Inventory check** | frozen by a running count |

## Guides {#guides}

- [Items guide](../guides/items/index.md){#ai-itemmovement-items-guide}
- [Inventory checks guide](../guides/inventory-checks/index.md){#ai-itemmovement-inventory-checks-guide}
