---
title: Assets
keys: [ai_asset, ai_assetevent, ai_attachedtool, ai_equipment, ai_image, ai_manageddevice, ai_document, ai_assetpin]
area: assets
order: 10
---

An asset is anything you track: a machine, a vehicle, a laptop, a building part. Open assets from **Assets → Assets**.
Every asset belongs to a [category and group](ai_group.md), sits at a [location](ai_location.md) of a
[company](account.md), and has an assignee – the person responsible for it.

## Create an asset {#create}

1. Open **Assets** and select **New**.
2. Fill in **Asset** (the name), **Category** and **Group** – the group list offers only groups of the chosen category.
3. Fill in **Company**, **Location** and **Assignee**.
4. Optionally add **Serial Number**, **Description**, **Asset Photo** and a **Parental Asset**.
5. Select **Save**. The asset gets its **Internal Number** automatically.

Assets bought through a purchase order are created when the order is received, with the purchase details filled in.

A new asset is **Ready for Use**, **Operational** and **Free**.

## Serial numbers {#serial-number}

A serial number must be unique: the app refuses one that another asset, a purchase order line or a lease/rent line already
has, and names where it is used. Once saved, a serial number can be changed but not cleared.

## Location, company and assignee {#stakeholders}

On a saved asset, **Category**, **Group**, **Company**, **Location**, **Assignee** and **Asset Ownership** are read-only:
transactions change them – transfer orders, quick moves, service orders, disposals, lease/rent. This keeps the asset's
history complete.

- The asset's business unit follows its location, so the people of that business unit see it.
- When the assignee changes, the asset's owner becomes the assignee's user, if the person has one.

## Availability, condition and reservation {#status}

The header shows three things:

- **Availability** – what the asset is doing: *Ready for Use*, *Reserved*, *In Use*, *In Transit*, *For Inspection*,
  *Missing*, *Lost*, *Disposed* and more.
- **Condition** – *Operational*, *Faulty*, *Broken* or *Non-repairable*. Work orders set it when they are completed.
- **Reservation Status** – which transaction holds the asset: *Free*, *Transfer Order*, *Work Order*, *Quick Move*,
  *Service Order*, *For Inventorying*, *Disposal* or *Lease/Rent*.

Adding an asset to an order reserves it; the asset is free again when the order is finished. A reserved asset can't be used
by another transaction.

## Child assets {#children}

Set **Parental Asset** to build an asset hierarchy – for example a production line with its machines. **Child Assets** lists
the assets below. A child keeps its own location and company. To see or rearrange the whole tree, use
[Hierarchy](hierarchy-explorer.md).

## Parameters {#parameters}

The **Parameters** tab holds the asset's [custom parameter](ai_parameter.md) values. When you choose the group, the asset gets
the parameters set up for its group and category, with their default values. Required parameters without a value are flagged.

## History {#history}

The **Timeline** tab shows the asset's history: every change of assignee, location, company, availability, condition and
disposal, with the value before and after and the order that made it. See [Timeline](asset-timeline.md).

## Tools and equipment {#tools}

- **Attached Tools** – tools (items of type *Tool*) attached to the asset from the stock at its location. Attaching takes the
  tool from stock; detaching returns it.
- **Equipment** – an asset or items handed to a person. While a person holds an asset, it is *In Use* and **In Use By** shows
  the person; when it is returned, it is *Ready for Use* again.

## Other tabs {#tabs}

- **Purchase Info** – vendor, dates, price, invoice and the purchase order the asset came from.
- **Warranty** – the asset's warranty and its warranty agreements. See [Warranties](ai_warranty.md).
- **Lifecycle** – dates, total lifetime, the disposal plan, and the disposal once the asset is disposed.
- **Failure Reports**, **PPM** and **Maintenance** – failures, maintenance plans and the asset's maintenance figures and work
  orders. See [Work orders](ai_workorder.md).
- **Budget** and **Costs** – budget lines and the costs booked on the asset.
- **Notes and Docs** – notes and files.
- **Intune Managed Device** – shown when the asset is linked to a device managed in Microsoft Intune; the device's details are
  copied into the asset's parameters.

## Commands {#commands}

- **Quick Action** – starts a [quick action](ai_quickaction.md) for this asset, with its location filled in.
- **Hierarchy** – opens the asset in the [Hierarchy Explorer](hierarchy-explorer.md).
- **Show Gallery** – opens the asset's images.

## Guides {#guides}

- [Assets guide](../guides/assets/index.md){#ai-asset-assets-guide}
- [Getting started guide](../guides/getting-started/index.md){#ai-asset-getting-started-guide}
