---
title: Warranties
keys: [ai_warranty, ai_warrantytoasset, ai_warrantytocompany, ai_warrantytolocation]
area: warranties
order: 10
---

A warranty records what a supplier or manufacturer covers, for how long, and for which assets and locations. Open them from
**Maintenance → Warranties**.

## Create a warranty {#create}

1. Open **Warranties** and select **New**.
2. In **Warranty Summary**, fill in:
   - **Warranty Service Provider** – the company that gives the warranty (required).
   - **Warranty Type** – *Main* for the original warranty, *Extension* for an extended one (required).
   - **Warranty Duration (in months)**, and the **Duration** and **Coverage** options.
   - **Description** – what is covered and what is not.
3. Select **Save**.

## Documents {#documents}

Keep the warranty certificate with the record: upload it to **Warranty Document**, or put a link to it in **Warranty Document URL**
when it is stored elsewhere (SharePoint, the supplier's portal).

## Assets and locations {#coverage}

After saving, add what the warranty covers:

- **Assets** – the assets under this warranty.
- **Locations** – the locations it covers, for a warranty on a whole site or building.

One warranty can cover many assets, and an asset can have more than one warranty (a main warranty and an extension).

## Warranties from purchase orders {#from-purchase-orders}

When a purchase order receives new assets, Asset Insider creates their warranty and links it to each asset. The warranty service
provider and the duration come from the purchase order item; for a new item they are filled in from the asset group’s default
warranty provider and duration.

## Costs {#costs}

The **Costs** tab lists the costs booked against the warranty, for example the price of an extension.

## Deactivate a warranty {#deactivate}

When a warranty has ended and you no longer want it in the active lists, select **Deactivate**. It moves to **Inactive Warranties**
and keeps its history.

## Guides {#guides}

- [Warranties guide](../guides/warranties/index.md){#ai-warranty-warranties-guide}
