---
title: Purchase orders
keys: [ai_purchaseorder, ai_purchaseorderitem, ai_purchaseorderline, new_purchaseorder]
area: purchase-orders
order: 10
---

A purchase order buys assets and items from a vendor and delivers them to a location. Open purchase orders from **Supply →
Purchase Orders**.

## What it is for {#purpose}

A purchase order follows a purchase from the first line to the last delivery: what is ordered, from whom, for how much, who
approved it and what has arrived. When the goods arrive, it turns them into records: every asset gets its serial number,
location, price and warranty, and every item goes into stock. Nobody has to type the same details again, and nothing that was
bought is missing from the asset list.

## When to use it {#use-cases}

- **New laptops for an office** – you order ten laptops from one vendor. When they arrive, the warehouse enters ten serial
  numbers, and ten assets are ready to hand over, each with its price, invoice and warranty.
- **Spare parts for the UPS units** – you order batteries and filters as items. They show as in transit on the item until
  someone receives them, so planners see that stock is coming.
- **An expensive purchase** – orders for a site need a manager's approval. The order can't go to the vendor before the approval
  is there.
- **A delivery in parts** – six of ten printers arrive. You receive the six; the order stays open for the other four.
- **An approved asset request** – the request creates the order by itself, one per vendor, ready to receive.

Use something else when the asset or the stock is already yours at another location ([transfer order](ai_transferorder.md)), or
when a location asks for assets and it isn't decided yet whether to buy them ([asset request](ai_assetrequest.md)).

How to do it, step by step: [Purchase orders guide](../guides/purchase-orders/index.md).

## How it works {#how-it-works}

An order has one vendor and one ship-to location. You add what you buy as rows, get the order approved if a policy asks for it,
confirm that the vendor accepted it, and then receive it piece by piece. The order closes itself when everything has arrived.

### Where purchase orders come from {#create}

- **By hand** – you choose the **Vendor**, the **Ship to Location** and the date in **Expected On**, and add **Assets** and
  **Items**. Step by step: [Create a purchase order](../guides/purchase-orders/index.md#create).
- **From an asset request** – when an [asset request](ai_assetrequest.md) is submitted, it creates one order per vendor for its
  *New Purchase* lines. The order is already approved and confirmed, because the request was approved. It has one row with
  quantity 1 for each request line, and is expected on the request's delivery date.

### The stages {#stages}

| Stage | What happens | To go on you need |
|---|---|---|
| **Create Purchase Order** | the order and its rows | vendor, location, expected date and at least one row |
| **Approval Stage** | only when an approval policy applies | the approval |
| **Vendor Confirmation** | you confirm that the vendor accepted the order | **Confirmed by vendor** |
| **Receiving Stage** | the assets and items are received | everything received |

A stage can't be moved back.

### Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the ship-to location (and category), the order shows **Subject of
Approval** and you set **Send for Approval**. An approved order goes on to the vendor. A rejected purchase order is canceled.
Without an answer in time it is canceled too, except with parallel approvers: then it stays open and you can send it again.

### Vendor confirmation {#confirmation}

When you confirm the vendor's acceptance, the receiving lines are prepared:

- for assets, one purchase order line per unit ordered;
- for items, an incoming [item movement](ai_itemmovement.md) at the ship-to location, creating the [item](ai_item.md) there if
  needed.

### Receiving {#receiving}

Assets are received one by one, each with its serial number. Items are received by quantity, all at once or in parts. Both can
be spread over days and people. See [Receive assets](#receive-assets) and [Receive items](#receive-items).

## What it changes {#effects}

| When | What happens |
|---|---|
| The order is confirmed by the vendor | the receiving lines are created; ordered items show as **Inbound Transit Quantity**; the order's unit price becomes the item's **Last Purchase Price** |
| An asset is received | the asset is created, with its warranty and an acquisition cost |
| Items are received | the quantity is added to the available stock |
| Everything is received | the order is fully received and *Delivered*, and becomes read-only |
| The order is rejected, or sequential approvers don't answer in time | the order is *Canceled* and becomes read-only |

When the order came from an asset request, each request line gets its asset and is completed as soon as that asset is received.

### Delivered {#delivered}

When every asset and item is received, the purchase order is marked fully received and *Delivered*, and **Delivered On** is set
to that day. If it came from an asset request, the request's lines are completed. You don't close the order by hand.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Supply Chain Manager**, **AI - Asset Insider Manager** | create and change purchase orders |
| **AI - Purchasing Agent**, **AI - Warehouse Agent** | change existing orders, for example confirm and receive them; they can't create orders |
| Approvers | approve or reject the order, when an approval policy asks for it |
| **AI - Asset Manager**, **AI - Read-only** | see purchase orders |

## In detail: the order {#order-details}

### Vendor and Ship to Location {#vendor-location}

The **Vendor** is the company you buy from; the **Ship to Location** is where the goods go. The location decides much more than
the address: which approval policy applies, where the assets and items are created, and which company and person the assets get.
Both are required and can't be changed after you save. If one is wrong, create a new order.

The order belongs to the business unit of the ship-to location.

### Expected On and Delivered On {#dates}

**Expected On** is the delivery date you agreed with the vendor (required). The incoming item movements take it as their
requested date, and the order appears in **Delayed Purchase Orders** when the date has passed and the order is still open.
**Delivered On** is filled in when the last piece is received.

### Shipping Method {#shipping-method}

The delivery term agreed with the vendor, as one of the Incoterms: *EXW*, *FCA*, *CPT*, *CIP*, *DAT*, *DAP*, *DDP*, *FAS*,
*FOB*, *CFR* or *CIF*. It is for information, and can't be changed once the order is sent for approval or confirmed by the
vendor.

### Invoice details {#invoice}

**Invoice Date**, **Invoice Number** and **Invoice Link** on the order are for reference only: received assets take the invoice
details from their order row.

### Totals in the header {#totals}

- **Ordered Quantity** – all assets and items ordered.
- **Received Quantity** – the assets received plus the item quantity received. Compare it with the ordered quantity to see what
  is still to come.
- **Total Amount** – the sum of all rows, quantity × unit price.

### Expenses, notes and documents {#expenses}

The **Expenses** tab lists the [costs](ai_cost.md) booked for the order. The acquisition costs of its assets appear there as
they are received. Keep quotes, order confirmations and delivery notes on **Notes and Docs**.

## In detail: assets and items on the order {#rows}

### Group {#group}

What you buy, as a [group](ai_group.md#groups): a group of type *Assets* under **Assets**, a group of type *Items* under
**Items**. It fills in the unit price, and for assets the warranty duration and warranty service provider set on the group. You
can change them for this order.

### Ordered Quantity {#ordered-quantity}

How many you buy. Assets are ordered in whole numbers, because each becomes a record of its own. Items can have decimals, for
example 2.5 litres.

### Unit Price {#unit-price}

The price of one unit. For items it is required: the stock is valued with it. For assets it is optional, but without it the
asset gets no purchase price and no acquisition cost is booked.

### P&L Center and Transaction Type {#pl-center}

Only for assets. They are copied to the acquisition cost of each asset, so the purchase lands in the right place in your cost
reports and budget. See [P&L centers and transaction types](ai_cost.md#setup).

### Warranty {#warranty}

Only for assets. Tick **Has Warranty** when the assets come with a warranty; the duration and the warranty service provider are
then required. You can add the warranty document or a link to it.

All assets of the row share one [warranty](ai_warranty.md#from-purchase-orders). It is created when the first of them is
received; from then on, the warranty details of the row can't be changed. Each asset's own warranty starts on the day it is
received, so laptops that arrive a month later are also covered a month longer.

### Invoice details of a row {#row-invoice}

Every asset of the row gets this invoice date, number and link. When a delivery comes with two invoices, use two rows.

### When rows can be added {#adding}

You can add assets and items until the order is sent for approval or confirmed by the vendor. After that the app answers "You
cannot add more items." Check the rows before you send the order: after *No Approvers Found* you can send it again, but you
can't add rows.

You never add purchase order lines yourself. The app creates them, one per asset, when the vendor confirms.

## In detail: approval and confirmation {#approval-details}

### Which policy applies {#policy}

The policy is chosen for the process *Purchasing* when you choose the ship-to location, and checked again when you add rows. A
policy of the location goes before a global one. When all rows are in one category, a policy for that category goes first; with
several categories, only policies without a category count.

### Send for Approval {#send}

It can be set once the order has a row. The approvers see the vendor, the location, the date, and the assets and items with
their quantities and prices. The **Approvers** tab shows who was asked and what they answered.

### Approval Status {#approval-status}

| Approval Status | What it means for the order |
|---|---|
| *Not Submitted* | not sent yet; you can still change the rows |
| *Submitted* | the approvers have been asked; the order waits |
| *Approved* | the approval date is filled in; the order can be confirmed |
| *Rejected* | an approver said no; the order is canceled |
| *Timed Out* | no answer in time; the order is canceled, or with parallel approvers you can send it again |
| *No Approvers Found* | the policy found nobody to ask; fix the policy and send again |

### Confirmed by vendor {#confirmed}

Set it when the vendor has accepted the order, and answer the question "Is the order confirmed by the vendor?" It is available
once the order has a row and, when an approval is needed, once it is approved. It can't be undone, because it creates the
receiving lines and tells everyone that stock is on its way.

### Order Status {#order-status}

**Order Status** shows *Open*, *Delivered* or *Canceled*. A delivered or canceled purchase order becomes read-only.

## In detail: receiving {#receiving-details}

### Receive assets {#receive-assets}

Assets are received one by one. On each purchase order line, enter the **Serial Number** and tick **Received**. The asset is
created:

- at the ship-to location, with the location's company, coordinates and business unit, and its primary person as assignee;
- with the group, category, vendor, serial number, purchase price and invoice details;
- *Ready for Use*, with the group's photo if the group has one;
- with a warranty, when the row has one, and an acquisition cost dated that day, when the row has a price.

It takes a moment before the asset appears on the line. A received line can't be changed: correct the asset itself.

Step by step: [Receive the assets](../guides/purchase-orders/index.md#receive-assets).

### Serial Number {#serial-number}

It must be unique: a number that already belongs to another asset or order line is refused. **Received** becomes available when
it is filled in. The view **PO waiting for S/N** lists the orders with lines that have no serial number yet. See [Serial
numbers](ai_asset.md#serial-number).

### Receive items {#receive-items}

Open the item movement, enter **Quantity to receive** and **Confirm**. You can receive in parts, but not more than is still in
transit. See [Item movements](ai_itemmovement.md#receive).

## In detail: views {#views}

| View | Shows |
|---|---|
| **Open Purchase Orders** | everything not delivered or canceled |
| **Pending Approval** | sent, waiting for the approvers |
| **Pending Vendor Confirmation** | ready for the vendor's answer |
| **Pending Delivery** | confirmed, not everything received |
| **Delayed Purchase Orders** | open, and the expected date has passed |
| **Fully Received Purchase Orders** | delivered in full |
| **PO waiting for S/N** | assets still without a serial number |
| **Rejected Purchase Orders** | not approved |

## Guides {#guides}

- [Purchase orders guide](../guides/purchase-orders/index.md){#ai-purchaseorder-purchase-orders-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-purchaseorder-approvals-guide}
