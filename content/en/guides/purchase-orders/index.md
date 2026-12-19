---
title: Purchase orders guide
area: purchase-orders
order: 10
---

This guide shows how to buy assets and items with a purchase order: you create the order, add what you buy, send it for
approval when a policy applies, record the vendor's confirmation and receive the goods at the ship-to location. Approved
[asset requests](../../topics/ai_assetrequest.md) create purchase orders themselves; you then go on from the vendor
confirmation. Reference details are in [Purchase orders](../../topics/ai_purchaseorder.md).

## Watch it in two minutes {#video}

![Purchase orders in two minutes: create an order, add what you buy, approval and vendor confirmation, receive the assets](video/purchase-orders.webm)

## Before you start {#before}

- Purchase orders are in the **Supply** group of the site map: open **Purchase Orders**.
- The vendor must exist as a company, and the ship-to location as a [location](../../topics/ai_location.md).
- What you buy must exist as a [group](../../topics/ai_group.md): a group of type *Assets* for assets you receive one by one,
  with a serial number; a group of type *Items* for stock you receive as a quantity. A group's unit price and warranty
  details are copied to the order.
- When purchases must be approved, an [approval policy](../../topics/ai_approvalpolicy.md) for the *Purchasing* process must
  exist. See the [Approvals guide](../approvals/index.md#policy).

![The Open Purchase Orders view](img/purchase-orders.png)

The list opens on **Open Purchase Orders**. Other views help you follow the work: **Pending Approval**,
**Pending Vendor Confirmation**, **Pending Delivery**, **Delayed Purchase Orders** (open orders whose **Expected On** date has
passed), **Fully Received Purchase Orders** and **Rejected Purchase Orders**.

## Create a purchase order {#create}

1. In **Purchase Orders**, select **New**.
2. Fill in:
   - **Vendor** – the company you buy from; received assets get it as their vendor;
   - **Ship to Location** – where the vendor delivers; received assets and items are placed here, and it decides the approval
     policy;
   - **Expected On** – when you expect the delivery;
   - optionally **Shipping Method** – the delivery terms agreed with the vendor (Incoterms).
3. Select **Save**. The order gets its number, for example *AIPO-00001112*.

![A new purchase order in the Create Purchase Order stage](img/new-purchase-order.png)

**Vendor** and **Ship to Location** can't be changed after the first save. **Shipping Method** is locked once the order is sent
for approval or confirmed by the vendor.

## Add what you buy {#lines}

The **General** tab has two grids: **Assets** and **Items**. Each row is one group you buy.

1. In **Assets** (or **Items**), select **New**. <!-- CHECK: exact label of the subgrid's add button (New / + New Purchase Order Item) -->
2. Pick the **Group**. The group type, **Unit Price** and the warranty details are filled in from the group.
3. Enter the **Ordered Quantity**. For items, decimals are allowed and **Unit Price** is required.
4. For assets, optionally fill in:
   - **P&L Center** and **Transaction Type** – they go on the acquisition cost of each asset received;
   - **Has Warranty**, with **Warranty Duration (in months)** and **Warranty Service Provider** – a warranty is created when the
     first asset is received; see [Warranties from purchase orders](../../topics/ai_warranty.md#from-purchase-orders);
   - the invoice details (**Invoice Date**, **Invoice Number**, **Invoice Link**) – each asset received from the line gets them.
5. Select **Save & Close**.

**Total Amount** is **Unit Price** times the ordered quantity. The order's header adds up **Ordered Quantity**,
**Received Quantity** and **Total Amount** of all its lines.

![A purchase order with its header totals, stages and asset lines](img/purchase-order.png)

Select a row in **Assets** or **Items** to open that line.

![A purchase order line: group, quantity, price and category](img/purchase-order-item.png)

You can add lines only until the order is sent for approval or confirmed by the vendor. After that, the app says
*You cannot add more items.*

## Send for approval {#approval}

The app picks the approval policy itself, from the ship-to location and the categories of the lines; it checks again when you
add lines. When one applies, **Approval Policy** is filled in, **Subject of Approval** is *Yes*, and the order goes through the
**Approval Stage** before the vendor confirmation. Without a policy, the order goes straight to **Vendor Confirmation**.

To send the order, set **Send for Approval** to *Yes* in the **Approval Stage** and confirm. The approvers, the answers and the
statuses are explained in the [Approvals guide](../approvals/index.md#send). The **Approvers** tab of the order lists who was
asked and their answer.

A rejected or timed-out order is canceled.

## Record the vendor's confirmation {#confirm}

When the vendor accepts the order:

1. In the business process bar, select **Next Stage** until **Vendor Confirmation** is active – after the approval, or straight
   from **Create Purchase Order** when no policy applies.
   <!-- CHECK: whether the stage moves by itself after the approval, or the user selects Next Stage -->

2. Set **Confirmed by vendor** to *Yes* and confirm the question *Is the order confirmed by the vendor?*

![The Vendor Confirmation stage of a purchase order](img/vendor-confirmation.png)

The order is then prepared for receiving:

- for each asset line, one receiving line per unit ordered;
- for each item line, an incoming [item movement](../../topics/ai_itemmovement.md) at the ship-to location, with **Expected On**
  as its requested date. The [item](../../topics/ai_item.md) is created at the location if it isn't there yet.

The business process bar moves forward only. You can't go back to an earlier stage.

## Receive assets {#receive-assets}

Assets are received one by one, each with its serial number.

1. Open the purchase order and select the asset row in **Assets**.
2. In **Lines**, enter the **Serial Number** of a delivered asset.
3. Tick **Received** and save.

![The Lines grid of a purchase order line, ready for serial numbers](img/receive-lines.png)

The asset is created at the ship-to location, in the line's group and category, with the vendor, serial number, purchase price
and invoice details. Its acquisition cost is recorded as a [transaction](../../topics/ai_cost.md#automatic), and its warranty is
created or linked. The received line links to the new **Asset** and can't be changed any more.
<!-- CHECK: the asset is created by a Power Automate flow (PO - PO Line Received Create Asset); say "after a moment" if it isn't immediate -->

A serial number must be unique: saving is refused when an asset or another order line already has it. See
[Serial numbers](../../topics/ai_asset.md#serial-number).

## Receive items {#receive-items}

1. Open the purchase order and select the item row in **Items**.
2. Open its **Item Movement**.
3. Enter **Quantity to receive** and select **Confirm**. You can receive in parts.

The quantity is added to the item's stock at the ship-to location. More in
[Item movements](../../topics/ai_itemmovement.md#receive).
<!-- CHECK: no purchase order with item lines in dev-ai; walk through once and add a screenshot -->

## Follow the status {#status}

The header shows **Order Status**, **Ordered Quantity**, **Received Quantity** and **Total Amount**.

| Order Status | Means |
|---|---|
| **Open** | the order is in progress: being created, approved, confirmed or received |
| **Delivered** | every asset and item is received; **Fully Received** is *Yes* and **Delivered On** shows the date |
| **Canceled** | the approval was rejected or timed out |

A delivered or canceled order becomes read-only. If the order came from an asset request, the request's lines are completed
when the assets are received.

![A delivered purchase order](img/delivered-order.png)

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Send for Approval** or **Confirmed by vendor** isn't available | Add at least one line first. Both become available once the order has a line. |
| *You cannot add more items.* | The order has been sent for approval or confirmed by the vendor. Create a new purchase order for the rest. |
| *You cannot add lines directly.* | Receiving lines are created by the vendor confirmation. Set **Confirmed by vendor** instead of adding lines by hand. |
| No **Approval Stage** although purchases need approval | No policy matched the ship-to location and the categories. Check the policy in the [Approvals guide](../approvals/index.md#troubleshooting). |
| **No Approvers Found** | **Send for Approval** is set back to *No*. Fix the approvers of the policy, then send again. |
| No receiving lines after the vendor confirmation | Wait a moment and refresh the form: the lines and item movements are created in the background. |
| Saving a received line is refused | The serial number is already used by another asset or order line. Check the serial number with the vendor. |
| The order stays **Open** after the last delivery | An asset line or item movement isn't received yet. Compare **Ordered Quantity** with **Received Quantity**. |
