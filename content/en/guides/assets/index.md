---
title: Assets guide
area: assets
order: 10
---

This guide shows the everyday work with assets: you find an asset, read its form, create or edit one, see where it sits in the
asset hierarchy and follow its history on the timeline. Changes that have their own process – a move, a new assignee, a repair,
a disposal – are made with that process, and the guide links to it. Reference details are in
[Assets](../../topics/ai_asset.md).

## Before you start {#before}

- Every asset needs a [category and a group](../../topics/ai_group.md), a [location](../../topics/ai_location.md) of a
  [company](../../topics/account.md), and an assignee – the person responsible for it. Check that they exist before you create
  assets.
- Assets you buy are created for you when a [purchase order is received](../purchase-orders/index.md#receive-assets). Create
  assets by hand only for what you already own.
- You see the assets of your business unit. An asset's business unit follows its location.

## Find an asset {#find}

1. Open **Assets → Assets**. The list shows the active assets with their serial number, category, group, availability,
   condition, reservation, company, location and assignee.

   ![The Assets list](img/assets-list.png)

2. To find one asset, type in **Search**. It finds the asset by its name, **Serial Number** or **Internal Number**, and by its
   category, group, location, assignee, company, vendor, warranty service provider or purchase order.
3. To narrow the list, switch the view – for example *My Active Assets*, *Free Assets*, *Faulty Assets*, *Missing Assets* or
   *Warranty expiring next 30 days* – or filter a column from its header.
4. Double-click a row to open the asset.

To see where your assets are, open **Overview → Map**. See [Map](../../topics/asset-insider-map.md).

## Read the asset form {#form}

The header shows what the asset is doing right now:

- **Availability** – for example *Ready for Use*, *In Use*, *Reserved*, *In Transit* or *Missing*;
- **Condition** – *Operational*, *Faulty*, *Broken* or *Non-repairable*;
- **Reservation Status** – *Free*, or the kind of transaction that holds the asset, for example *Transfer Order* or
  *Work Order*.

More in [Availability, condition and reservation](../../topics/ai_asset.md#status).

The **General** tab has the asset's details:

- **Asset Details** – name, **Asset Photo**, **Description**, **Serial Number**, **Internal Number**, **Category**, **Group**
  and the **Parental Asset** it belongs to;
- **Stakeholders** – **Company**, **Location**, **Assignee** and **Asset Ownership**, and **In Use By** when a person holds
  the asset;
- on the right, the **Child Assets**, the **Attached Tools** and the spare parts and consumables used on it.

![An asset's General tab: header, asset details, stakeholders and child assets](img/asset-general.png)

The other tabs:

| Tab | Shows |
|---|---|
| **Purchase Info** | vendor, purchase and invoice dates, price, and the purchase order or lease/rent the asset came from |
| **Warranty** | whether the asset has a warranty, until when, and its [warranty agreements](../../topics/ai_warranty.md) |
| **Lifecycle** | the asset's dates, its disposal plan and, once disposed, the disposal – see [below](#lifecycle) |
| **Parameters** | the asset's [custom parameter](../../topics/ai_parameter.md#values) values |
| **Failure Reports**, **PPM**, **Maintenance** | failures, maintenance plans and work orders – see [below](#maintenance) |
| **Budget**, **Costs** | budget lines and the [costs and revenues](../../topics/ai_cost.md) booked on the asset |
| **Timeline** | the asset's history – see [below](#timeline) |
| **Gallery** | the asset's pictures – see [below](#gallery) |
| **Notes and Docs** | notes and files |

**Intune Managed Device** appears only when the asset is linked to a device managed in Microsoft Intune. 

## Create an asset {#create}

1. In **Assets → Assets**, select **New**.

   ![A new asset](img/new-asset.png)

2. Under **Asset Details**, fill in **Asset** – the name – and choose the **Category**, then the **Group**. Only groups of the
   chosen category are offered.
3. Under **Stakeholders**, fill in **Company**, **Location** and **Assignee**.
4. Optionally add **Serial Number**, **Description**, **Asset Photo**, **NFC Tag ID** and a **Parental Asset**.
5. Select **Save**.

The asset gets its **Internal Number**, and the parameters of its group and category with their default values. A new asset is
*Ready for Use*, *Operational* and *Free*.

A **Serial Number** must be unique: the app refuses one that another asset, a purchase order line or a lease/rent line already
has, and says where it is used. Once saved, it can be changed but not cleared.

An asset can also be a place, for example a building with its own maintenance: see
[Asset that is a location](../../topics/ai_asset.md#is-location).

## Edit an asset {#edit}

Open the asset, change the field and select **Save**. You can change the name, **Description**, **Serial Number**,
**Asset Photo**, **NFC Tag ID**, **Parental Asset**, and the **Purchase Info**, **Warranty** and **Lifecycle** details.

**Category**, **Group**, **Company**, **Location**, **Assignee** and **Asset Ownership** are read-only on a saved asset. They
change only through a transaction, so the asset's history stays complete:

| To | Use |
|---|---|
| change the availability, the assignee or the condition of a free asset | **Quick Action** in the command bar – see the [Quick actions guide](../quick-actions/index.md#single) |
| hand an asset over to another person in person | a [quick move](../quick-actions/index.md#quick-move) |
| move an asset to another location | a [transfer order](../transfer-orders/index.md) |
| report a fault | a [service request](../service-requests/index.md) |
| repair or maintain it | a [work order](../work-orders/index.md) |
| sell, scrap or return it | a [disposal](../disposals/index.md) |

## Plan the asset's life {#lifecycle}

The **Lifecycle** tab holds the asset's dates and its disposal plan.

1. Open the asset and select the **Lifecycle** tab.
2. Under **Dates**, fill in:
   - **Date of Birth** – when the asset's life started, for example its manufacturing date;
   - **Installation Date** – when it was installed at its site;
   - **First Exploitation** – when it was first put into service.
3. Under **Disposal Plan**, fill in:
   - **Planned Total Life [months]** – how many months from the **Date of Birth** the asset should serve;
   - **Planned Usage Period [months]** – how long you plan to use it; for planning only;
   - **Disposal scenario** – how it is to be disposed of, for example *Sell*. For *Other*, describe it in
     **Other disposal scenario**.
4. Select **Save**.

![The Lifecycle tab: dates, disposal plan and total lifetime](img/asset-lifecycle.png)

**Total Lifetime** counts from **First Exploitation**, or from **Created On** when it is empty. The form shows it in days.

With a **Planned Total Life** and a **Disposal scenario**, a [disposal](../disposals/index.md) is proposed for a free asset once
it reaches that age. **Disposal Info** shows the disposal once the asset is disposed, and **Replaced Asset** or
**Replacement Asset** when a repair replaced it.

## Follow maintenance and costs {#maintenance}

- **Failure Reports** lists the failures reported on the asset.
- **PPM** shows the [maintenance plans](../maintenance-plans/index.md) the asset is enrolled in.
- **Maintenance** shows the asset's figures – **Mean Time to Repair**, **Mean Time Between Failure**,
  **Preventive Maintenance Compliance [%]**, completed maintenance time and work order counts – and, under
  **Maintenance Journal**, its work orders.
- **Costs** lists the costs and revenues booked on the asset, for example its acquisition and the repairs.

![The Maintenance tab: maintenance metrics and the work orders in the Maintenance Journal](img/asset-maintenance.png)

A work order sets the asset's **Condition** when it is completed. A condition change can also start a work order of a
maintenance plan, for example a repair when the asset becomes *Faulty*. See the [Work orders guide](../work-orders/index.md).

## See the asset's place in the hierarchy {#hierarchy}

Assets can form a tree: a rack with its servers, a vehicle with its tracker. **Parental Asset** links an asset to the one above
it, and **Child Assets** on the **General** tab lists the ones below. A child keeps its own location and company.

1. Open the asset and select **Hierarchy** in the command bar. The Hierarchy Explorer opens with the asset selected and its
   path open.

   ![The Hierarchy Explorer: an asset with its parent and children](img/asset-hierarchy.png)

2. Switch between **Tree** and **Chart**, and select an asset to see its details in the side panel. The tabs list what belongs
   to it, for example its **Assets**, **Tools** and **Transactions**.
3. To move an asset under another one, select **Change parent…** and choose the **New Parent**, or drag the asset onto its new
   parent in the chart. **Same company only** and **Same location only** narrow the search.

More in [Hierarchy Explorer](../../topics/hierarchy-explorer.md).

## Follow the asset's history {#timeline}

The **Timeline** tab lists the asset's events, newest first. An event is written whenever the asset's **Assignee**,
**Location**, **Company**, **Availability**, **Condition** or **Disposed** changes. Each event shows what changed, from which
value to which, and the order that made the change – for example a quick action or a transfer order – or *Manually*.

![The Timeline tab of an asset: its acquisition and two condition changes](img/asset-timeline.png)

- Filter by **Event type** and **Period** with the chips, by availability, condition or who made the change with **Edit filters**,
  or search the events.
- Expand an event to see its description, photo and who made it.
- **Load older events** shows more.

The timeline only shows history: you can't change it. For the history of all assets, open **Overview → Timeline**. More in
[Timeline](../../topics/asset-timeline.md).

## Keep pictures in the gallery {#gallery}

The **Gallery** tab holds the asset's pictures, also those added on its work orders, inventory checks, service requests, failure
reports and disposals. The same steps work on the **Gallery** tab of those records.

![The Gallery tab of an asset, grouped by source](img/asset-gallery.png)

### Add pictures {#gallery-add}

1. Open the **Gallery** tab and select **Add images**, or drop the files on the gallery. JPG, PNG, GIF and BMP pictures of up to 10 MB
   can be added.
2. Write a **Description** for each picture, or one **Description for all images**. This is optional, but it helps to find them later.

3. Select **Add**.

On an inventory check, open the line of the asset first and add the picture there.

### Find and open a picture {#gallery-open}

- Search by file name or description, or choose one **Source**.
- With **Group by**, arrange the pictures by *Source* or *Month*, or choose *None*.
- Select a picture to open it in full size. There you can also download it or open it in a new tab.

![An opened picture with its details and commands](img/gallery-picture.png)

### Change a picture {#gallery-change}

Select **More commands** (⋮) on a picture:

- **Edit description** – say what the picture shows.
- **Set as asset photo** – use it as the **Asset Photo**. The earlier photo is kept in the gallery.
- **Replace** – put another file in its place.
- **Delete** – delete it for good, in every gallery where it shows.

To delete several, point at the pictures, mark their check boxes and select **Delete** at the top.

Pictures of a completed or canceled record can't be changed any more. More in [Images Gallery](../../topics/images-gallery.md).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Location**, **Assignee** or **Company** can't be changed | They are read-only on a saved asset. Use a [quick action](../quick-actions/index.md), a [quick move](../quick-actions/index.md#quick-move) or a [transfer order](../transfer-orders/index.md). |
| The serial number is refused | Another asset, purchase order line or lease/rent line already has it; the message says which. Check the number on the asset. |
| The **Group** you need isn't offered | Choose the right **Category** first: only its groups are offered. A missing group is added by an administrator, see [Categories and groups](../../topics/ai_group.md). |
| *The Asset is reserved for another transaction.* | A transfer order, work order or other transaction holds the asset. **Reservation Status** shows which kind; finish or cancel that transaction first. |
| An asset is missing from the list | It may be inactive, or in a business unit you can't see. Switch the view to *Inactive Assets*, or ask your administrator. |
| **Add images** is grey | The asset is inactive, or you may not change it. Point at the command to see why. |
| **Parameters** shows required values without a value | Fill them in on the **Parameters** tab. See [Enter values](../../topics/ai_parameter.md#values). |
