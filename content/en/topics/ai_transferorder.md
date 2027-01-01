---
title: Transfer orders
keys: [ai_transferorder, ai_transferorderline, new_transferorder]
area: transfer-orders
order: 10
---

A transfer order ships assets and items from one location to another, with an optional approval and separate shipping and
receiving steps. Open transfer orders from **Supply → Transfer Orders**.

## What it is for {#purpose}

When assets travel, there is a time when they are at neither location. A transfer order covers it: the assets are reserved while
the shipment is prepared, *In Transit* on the way, and at the new location only when someone there has received them. Both sides
see what was sent and what arrived, so a lost box is noticed at once and not at the next inventory check.

## When to use it {#use-cases}

- **Stock for a branch** – the central warehouse sends 20 laptops and a box of toner to a branch. The branch receives them piece
  by piece.
- **A UPS moves to another building** – a transport company picks it up on Monday and delivers on Wednesday. Until then it shows
  as *In Transit*, and nobody plans work on it.
- **Both sides must agree** – the sending site has to release a vehicle and the receiving site has to accept it. Each location
  has its own approval policy.
- **A request fulfilled from stock** – an approved asset request finds the printer in another warehouse, and the transfer order
  is created for you.

Use something else when the assets change hands on the spot and nobody has to ship or receive them ([quick
move](ai_quickmove.md)), when only a detail of the asset changes ([quick action](ai_quickaction.md)), or when the asset goes to
a service provider and comes back ([service order](ai_serviceorder.md)).

How to do it, step by step: [Transfer orders guide](../guides/transfer-orders/index.md).

## How it works {#how-it-works}

An order goes from one location to one other location and one person. You list the assets and items, get the order approved if a
policy asks for it, start shipping, and mark what leaves. The other side marks what arrives. The order closes itself when
everything is received.

### Where transfer orders come from {#create}

- **By hand** – you choose **Location From**, **Location To** and **Assignee To**, and add the assets and the **Outbound
  Items**. Step by step: [Create a transfer order](../guides/transfer-orders/index.md#create).
- **From an asset request** – when an [asset request](ai_assetrequest.md) is submitted, it creates one order per source location
  for its *From Stock* lines. The order is already approved and ready for shipping, and its **Assignee To** is
  the primary person of Location To.

### The stages {#stages}

| Stage | What happens | Transfer Order status |
|---|---|---|
| **Create Transfer Order** | the order, its assets and items | *Requested* |
| **Approval Stage** | only when an approval policy applies | *Requested* → *Prepared* |
| **Shipping Stage** | the assets and items are shipped | *Shipped* |
| **Receiving Stage** | they are received at Location To | *Received* |

A stage can't be moved back. Without an approval policy the order stays *Requested* until it is shipped.

### Approval {#approval}

Approval policies for the shipping location and for the receiving location are picked automatically; when all assets are in one
category, a policy for that category wins. If either applies, set **Send for Approval**. When everyone has approved, the order
is *Prepared*. A rejected or timed-out order is canceled, its assets are free again and its items are no longer soft
reserved.

### Shipping {#ship}

**Start Shipping** says that the preparation is over: every asset line and outbound item is marked ready for shipping. Then each
asset line is set to *Shipped* and each outbound item is confirmed. When all of them are done, the order is *Shipped*: its
assets are *In Transit* and the outbound items have left the stock of Location From.

### Receiving {#receive}

Set each asset line to *Received* when the asset arrives – you can receive in parts. Receive the items under **Inbound Items**
(see [Item movements](ai_itemmovement.md#receive)). When all assets and items are received, the order is *Received*. A line
can't be set back once shipped or received.

## What it changes {#effects}

| When | Assets | Items |
|---|---|---|
| Added to the order | reserved for the transfer: *Reserved*, reservation status *Transfer Order* | the quantity is soft reserved at Location From |
| Marked *Shipped* or confirmed | – | the quantity leaves the available stock and is hard reserved |
| The whole order is *Shipped* | *In Transit* | gone from Location From; in transit to Location To, where the item is created if needed |
| Received | at Location To, *Ready for Use* and free | added to the available stock of Location To |
| Order rejected or timed out | *Ready for Use* and free, at Location From | the item movements are *Canceled*; the quantity is no longer soft reserved |

A received asset gets:

- **Location** = Location To, and its company;
- **Assignee** = Assignee To;
- the location's coordinates;
- *Ready for Use* and free.

When the order came from an asset request, the request line is completed as soon as its asset is received.

### The receiving business unit {#sharing}

If the shipping and receiving locations belong to different business units, the people of the receiving business unit can see
the order. It is shared with them as soon as it is created, so they know what is coming.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, **AI - Asset Insider Manager** | create and change transfer orders |
| **AI - Warehouse Agent** | ships and receives existing orders; can't create them |
| Approvers of the shipping and of the receiving location | approve or reject the order, when an approval policy asks for it |
| **AI - Read-only** | sees transfer orders |

## In detail: the order {#order-details}

### Location From and Location To {#locations}

Where the assets and items leave and where they arrive. They must differ, and both are required. Location From decides what you
can add: only its free assets and its stock. It also gives the order its business unit. The two locations decide which approval
policies apply.

### Assignee To {#assignee}

The person who gets the assets on arrival. You can choose among the people of Location To, so choose the location first. The
person is the assignee of every asset on the order; for assets that go to different people, create an order per person or change
the assignee afterwards.

The locations and the assignee can't be changed after you save.

### Planned Send and Planned Receival {#planned-dates}

The dates you plan with. They move nothing by themselves, but an open order whose **Planned Receival** has passed appears in
**Delayed Transfer Orders**. The actual shipping and receiving dates are filled in when the order is shipped and received.

### Transport Company and Shipping Method {#transport}

**Transport Company** is the logistics company that carries the shipment. **Shipping Method** is the delivery term, one of the
Incoterms such as *EXW*, *DAP* or *DDP*. Both are for information. The shipping method can't be changed once the order is sent
for approval or shipping has started.

### Totals in the header {#totals}

- **Assigned Assets** – the assets on the order, without canceled lines.
- **Assigned Items** – the total quantity of items on the order.
- **Total Accumulated Costs** – the costs booked for the order on the **Expenses** tab, such as the transport invoice.

## In detail: assets and items {#lines}

### Assets {#asset-lines}

Only free assets at Location From can be chosen. Each is reserved at once, so no other transaction can take it. The asset of a
line can't be changed: cancel the line and add another.

### Outbound Items and Inbound Items {#item-lines}

**Outbound Items** lists the stock to send, as [item movements](ai_itemmovement.md#send) of Location From. When the order is
shipped, **Inbound Items** takes its place: the same quantities, to be received at Location To. The stock keeps its value: it
arrives at the average cost it had at Location From.

### When they can be added {#adding}

Assets and items can be added until shipping starts or the order is sent for approval. After *No Approvers Found* you can add
again.

### Line Status {#line-status}

| Line Status | Means |
|---|---|
| *Requested* | on the order, waiting |
| *Prepared* | ready to leave (optional; use it to show what is packed) |
| *Shipped* | has left Location From |
| *Received* | has arrived at Location To |
| *Canceled* | taken off the order |

You can change it once shipping has started. *Received* is possible only after the whole order is *Shipped*; before that the app
answers "The asset is not Shipped yet". A shipped or received line can't go back.

### Cancel an asset {#cancel}

To take an asset off the order before shipping starts, tick **Cancel** on its line and confirm. The line is canceled and the
asset is free again. After shipping has started, lines can't be canceled. Choosing *Canceled* in **Line Status** isn't accepted;
use **Cancel**.

## In detail: approval {#approval-details}

### Two policies {#policies}

Each side can have its own policy: one for shipping from Location From and one for receiving at Location To. For each side, a
policy of the location goes before a global one, and a policy for the category goes first when all assets share that category.
The items on the order don't count for the category.

### One approval for both {#send}

You send the order once. The approvers of the shipping side are asked first, then those of the receiving side, then the
sequential approvers one by one. The order goes on only when the whole approval is done.

### Approval Status {#approval-status}

| Approval Status | What it means for the order |
|---|---|
| *Submitted* | the approvers have been asked; shipping can't start yet |
| *Approved* | the order is *Prepared* and can go to the Shipping Stage |
| *Rejected*, *Timed Out* | the order and its asset lines are *Canceled*; the assets are *Ready for Use* and free |
| *No Approvers Found* | neither side's policy found anyone to ask; fix the policy and send again |

See [Approval policies](ai_approvalpolicy.md).

## In detail: shipping and receiving {#shipping-details}

### Start Shipping {#start-shipping}

It is available in the **Shipping Stage** and asks "Is the order ready for Shipping?" With an approval policy, that stage opens
only after the approval. From then on the list is final: nothing can be added or canceled.

### Confirm the outbound items {#confirm-items}

Each outbound item needs **Confirm**. It checks the stock: you can't confirm more than the available quantity. Asset lines and
items count together – an order with all assets shipped waits until its last item is confirmed.

### Transfer Order status {#status}

*Requested*, *Prepared*, *Shipped*, *Received* or *Canceled*. The app sets it; you don't choose it. A received or canceled
transfer order becomes read-only.

## In detail: views {#views}

| View | Shows |
|---|---|
| **Open Transfer Orders** | requested, prepared and shipped orders |
| **Pending Approval** | sent, waiting for the approvers |
| **Pending Receival** | shipped, on the way to you |
| **Delayed Transfer Orders** | open, and the planned receival has passed |
| **Fully Received Transfer Orders** | arrived in full |
| **Rejected Transfer Orders** | rejected, or not answered in time |

## Guides {#guides}

- [Transfer orders guide](../guides/transfer-orders/index.md){#ai-transferorder-transfer-orders-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-transferorder-approvals-guide}
