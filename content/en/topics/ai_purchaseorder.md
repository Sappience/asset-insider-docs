---
title: Purchase orders
keys: [ai_purchaseorder, ai_purchaseorderitem, ai_purchaseorderline, new_purchaseorder]
area: purchase-orders
order: 10
---

A purchase order buys assets and items from a vendor and delivers them to a location. Open purchase orders from
**Supply → Purchase Orders**. Approved [asset requests](ai_assetrequest.md) create purchase orders themselves.

## Create a purchase order {#create}

1. Open **Purchase Orders** and select **New**.
2. Fill in **Vendor**, **Ship to Location** and **Expected On**; optionally **Shipping Method** and the invoice details,
   for reference only: received assets take the invoice details from their order line.
3. Select **Save**.
4. Add what you buy:
   - **Assets** – a group of type *Assets*, the quantity and the unit price;
   - **Items** – a group of type *Items*, the quantity and the unit price.
   For each line you can add warranty details, a P&L center and a transaction type.

## The stages {#stages}

| Stage | What happens |
|---|---|
| **Create Purchase Order** | the order and its lines |
| **Approval Stage** | only when an approval policy applies |
| **Vendor Confirmation** | confirm that the vendor accepted the order |
| **Receiving Stage** | receive the assets and items |

**Order Status** shows *Open*, *Delivered* or *Canceled*. A delivered or canceled purchase order becomes read-only.

## Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the ship-to location (and category), set **Send for Approval**.
A rejected or timed-out purchase order is canceled.

## Vendor confirmation {#confirmation}

When you confirm the vendor's acceptance, the receiving lines are prepared:

- for assets, one purchase order line per unit ordered;
- for items, an incoming [item movement](ai_itemmovement.md) at the ship-to location, creating the
  [item](ai_item.md) there if needed.

## Receive assets {#receive-assets}

Assets are received one by one. On each purchase order line, enter the **Serial Number** and tick **Received**. The asset is
created at once:

- at the ship-to location, with the location's company and primary contact as assignee;
- with the group, category, vendor, serial number, purchase price and invoice details;
- with a warranty, when the line has one, and an acquisition cost.

A received line can't be changed.

## Receive items {#receive-items}

Open the item movement, enter **Quantity to receive** and **Confirm**. You can receive in parts. See
[Item movements](ai_itemmovement.md#receive).

## Delivered {#delivered}

When every asset and item is received, the purchase order is marked fully received and **Delivered**, and its delivery date is
set. If it came from an asset request, the request's lines are completed.

## Guides {#guides}

- [Purchase orders guide](../guides/purchase-orders/index.md){#ai-purchaseorder-purchase-orders-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-purchaseorder-approvals-guide}
