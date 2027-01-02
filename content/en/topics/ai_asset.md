---
title: Assets
keys: [ai_asset, ai_assetevent, ai_attachedtool, ai_equipment, ai_manageddevice, ai_document, ai_assetpin]
area: assets
order: 10
---

An asset is anything you track: a machine, a vehicle, a laptop, a building part. Open assets from **Assets → Assets**.

## What it is for {#purpose}

The asset record is the one place that says what you own or use, where it is, who is responsible for it, what state it is in and
what it has cost. Every asset belongs to a [category and group](ai_group.md), sits at a [location](ai_location.md) of a
[company](account.md), and has an assignee – the person responsible for it. Everything else in Asset Insider – moves, repairs,
maintenance, inventory checks, costs, disposal – works on this record and writes its result back to it.

## When to use it {#use-cases}

- **An asset register** – every laptop, printer and vehicle has one record with its serial number, location and assignee, so you
  can answer an auditor or an insurer at any time.
- **Knowing what is available** – before you buy another printer, you look for one that is *Ready for Use* and *Free*.
- **Following the life of expensive equipment** – a UPS has its purchase, warranty, maintenance, failures and costs in one place,
  which shows when a replacement is cheaper than the next repair.
- **Machines made of parts** – a production line is one asset with its machines below it, each with its own history.
- **Handing out equipment** – a technician gets a measuring device or a set of tools, and the asset shows who has it.

Use an [item](ai_item.md) instead for what you count and don't track one by one: spare parts, consumables and tools in stock.

How to do it, step by step: [Assets guide](../guides/assets/index.md).

## How it works {#how-it-works}

### How an asset is created {#create}

An asset is created by hand, or from an order:

- **By hand** – you name it and choose its **Category**, **Group**, **Company**, **Location** and **Assignee**. The group list
  offers only groups of the chosen category. Step by step: [Create an asset](../guides/assets/index.md#create).
- **From a purchase order** – assets bought through a [purchase order](ai_purchaseorder.md) are created when the order is
  received, with the purchase details filled in. See [Assets from a purchase order](#from-purchase-order).
- **From a repair** – when a [service order](ai_serviceorder.md) ends with *Replaced*, the replacement asset is created for you.

A new asset is **Ready for Use**, **Operational** and **Free**. It gets its **Internal Number**, the business unit of its location
and the parameters of its group and category automatically.

### Transactions change the asset, not the form {#stakeholders}

On a saved asset, **Category**, **Group**, **Company**, **Location**, **Assignee** and **Asset Ownership** are read-only. This
keeps the asset's history complete: each change has an order that explains it. Location, company, assignee and ownership are
changed by transactions – transfer orders, quick moves, quick actions, service orders, lease/rent.

| To | Use |
|---|---|
| move the asset to another location, with shipping and receiving | [transfer order](ai_transferorder.md) |
| hand it over on the spot | [quick move](ai_quickmove.md) |
| change only the availability, the assignee or the condition | [quick action](ai_quickaction.md) |
| repair or maintain it with your own people | [work order](ai_workorder.md) |
| send it to a service provider | [service order](ai_serviceorder.md) |
| rent it out, or take one on lease | [lease or rent](ai_leaserent.md) |
| take it out of use | [disposal](ai_disposal.md) |

### Availability, condition and reservation {#status}

The header shows three things. They answer three different questions:

- **Availability** – what the asset is doing: *Ready for Use*, *Reserved*, *In Use*, *In Transit*, *For Inspection*,
  *Missing*, *Lost*, *Disposed* and more.
- **Condition** – whether it works: *Operational*, *Faulty*, *Broken* or *Non-repairable*. Work orders set it when they are
  completed.
- **Reservation Status** – which transaction holds the asset: *Free*, *Transfer Order*, *Work Order*, *Quick Move*,
  *Service Order*, *For Inventorying*, *Disposal* or *Lease/Rent*.

Adding an asset to an order reserves it; the asset is free again when the order is finished. A [work order](ai_workorder.md#reserve)
is different: it holds the asset only while the work is in progress, and only when it is set to reserve it. A reserved asset can't
be used by another transaction. This is what prevents two people from planning the same asset at the same time.

All values are explained in [In detail: availability, condition and reservation](#status-details).

### Child assets {#children}

Set **Parental Asset** to build an asset hierarchy – for example a production line with its machines. **Child Assets** lists
the assets below. A child keeps its own location and company. To see or rearrange the whole tree, use
[Hierarchy](hierarchy-explorer.md).

## What it changes {#effects}

- **Who sees the asset** – the asset's business unit follows its location, so the people of that business unit see it.
- **Who owns the record** – when the assignee changes, the asset's owner becomes the assignee's user, if the person has one. For a
  person without a user, the owner stays as it was.
- **Parameters** – the group and category decide which [custom parameters](ai_parameter.md) the asset has.
- **Criticality** – the asset gets its rating from the [criticality matrix](criticality-matrix.md) that fits its location and
  category. The rating is worked out again when one of them changes.
- **Maintenance plans** – a new or changed asset is checked against the active [maintenance plans](maintenance-plan.md). A plan
  whose conditions it meets can enroll it.
- **Disposal** – an asset that becomes *Non-repairable*, *Lost*, *Sold* or *Replace* gets a
  [disposal](ai_disposal.md#from-asset) to check and complete.
- **History** – every important change is written to the [timeline](#history).

### What each transaction does to the asset {#transaction-effects}

| Transaction | While it is open | When it is finished |
|---|---|---|
| Transfer order | *Reserved*; *In Transit* once shipped | new location, its company and coordinates, and new assignee; *Ready for Use* |
| Quick move | *Reserved* | new location and assignee, the assignee's company; the availability it had before |
| Work order that reserves the asset | *Reserved* while in progress | *Ready for Use*, with the condition from the work order |
| Service order | *Reserved*; once sent *In Transit*, at the service provider | depends on the result – see [After a repair](#after-repair) |
| Inventory check | *Reserved* for the count | see [After an inventory check](#after-inventory) |
| Disposal | reserved for the disposal | *Disposed* and inactive |
| Rent out | *Reserved*; *In Transit* once the contract is signed | *Ready for Use* at the renter's location |

When a transfer order or work order is canceled, the asset is *Ready for Use* and *Free* again. After a canceled quick move it is
*Free*, with the availability it had before.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes all assets |
| **AI - Asset Manager** | creates and changes the assets of their business unit and those below it |
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | hand out equipment and attach tools, as the two roles above; use **Return** and **Detach** |
| Everyone else with an Asset Insider role | sees the assets their role and business unit allow; **AI - Asset Insider Baseline User** sees their own |
| Asset Insider | sets availability, condition, reservation, location and assignee when transactions are finished |

## In detail: identity {#details}

### Asset, Description and Asset Photo {#name}

**Asset** is the name people see in every list and search. Make it recognisable without opening the record, for example the model
and its use.

**Description** says more. For an asset from a purchase order, it is the **OEM Description** of its group.

**Asset Photo** is shown on the form, on the [map](asset-insider-map.md) and in the hierarchy. An asset without its own photo gets
its group's photo when it is received from a purchase order, or when the group's photo changes. Any picture of the [gallery](images-gallery.md#set-photo) can become the photo, and the earlier photo is kept there.

### Internal Number {#internal-number}

Your own number for the asset. It is given automatically when the asset is saved and can't be changed. Use it on labels and in
messages: unlike the name, it is never the same for two assets. You can search by it.

### Serial Number {#serial-number}

The manufacturer's number. A serial number must be unique: the app refuses one that another asset, a purchase order line or a
lease/rent line already has, and names where it is used. Once saved, a serial number can be changed but not cleared.

The check also covers orders that are not received yet. This way the same device can't be registered once by hand and once more
from the order it came with.

### Category and Group {#category-group}

The **Category** is the broad class, the **Group** the kind of thing within it. They decide the asset's parameters, criticality
and the policies and plans that apply to it, so choose them with care: they can't be changed on the form of a saved asset. See
[What assets get from their group and category](ai_group.md#inheritance).

### Is Location and Related Location {#is-location}

Set **Is Location** to *Yes* when the asset is also a place, for example a building with its own maintenance or a service van that
carries stock. **Related Location** is then required and names the [location](ai_location.md#is-asset). The two records are linked
one to one: the location is marked as an asset automatically.

Setting it back to *No* asks you to confirm and removes the link on both sides. When you choose a location that was linked to
another asset, that asset loses its link.

## In detail: stakeholders {#stakeholder-details}

### Company {#company}

The company that has the asset. It usually follows from another choice: after a transfer it is the company of the new location,
after a quick move or a change of assignee it is the company of the new assignee. While the asset is out for repair, it is the
service provider.

### Location {#location}

Where the asset is. The location decides the asset's business unit and is part of its criticality. An asset without its own
coordinates appears on the map at its location's position.

### Assignee {#assignee}

The [person](contact.md) responsible for the asset. The assignee doesn't have to be the one who uses it: that is **In Use By**.
When the assignee is linked to a user, that user becomes the asset's owner and sees it among their own assets.

### In Use By {#in-use-by}

The person who has the asset in hand. It is filled in when the asset is given to someone as [equipment](#equipment), and cleared
when it is returned. You can't change it on the asset.

### Asset Ownership and Renter {#ownership}

**Asset Ownership** says on what terms you have the asset: *Own*, *Lease*, *Rent* or *Other*. A signed [lease or
rent](ai_leaserent.md) contract sets it for you. **Renter** shows who rents the asset from you, and appears only when it is filled
in.

## In detail: availability, condition and reservation {#status-details}

### Availability values {#availability}

| Availability | Means | Usually set by |
|---|---|---|
| *Ready for Use* | can be used or added to a transaction | a new asset, a finished transaction, or a quick action |
| *Reserved* | held by an open transaction | adding it to an order |
| *In Use* | a person has it | handing it out as equipment, or a quick action |
| *In Transit* | on its way | a shipped transfer order, a sent service order, a signed contract |
| *For Inspection* | to be checked before it is used again | – |
| *For Warranty Repair* | to be repaired under warranty | a quick action |
| *For Out Of Warranty Repair* | to be repaired at your cost | a repair whose warranty claim was rejected, or a quick action |
| *Available for Transfer* | can be given to another location | a quick action |
| *Misplaced* | found at a location where it wasn't registered | an [inventory check](ai_inventorycheck.md#complete) |
| *Missing* | not found where it should be | an inventory check |
| *Lost* | given up as lost; a disposal is created | – |
| *Sold* | sold; a disposal is created | – |
| *Replace* | replaced by another asset; a disposal is created | a repair with the result *Replaced* |
| *Disposed* | out of use for good | a completed [disposal](ai_disposal.md#complete) |

A dash means that no order or quick action sets the value.

*Missing* and *Lost* are not the same. *Missing* is a question: the asset may turn up at the next count. *Lost* is a decision: it
starts the disposal.

### Condition values {#condition}

- *Operational* – works as it should.
- *Faulty* – works, but not as it should.
- *Broken* – doesn't work.
- *Non-repairable* – can't be repaired. A disposal with the scenario *Scrap* is created.

The condition is set by a completed work order, a quick action, an inventory check that recorded it, or a repair. A change of
condition can also start work: a [maintenance plan](maintenance-plan.md) can create a repair when an asset becomes *Faulty*.

### Reservation Status {#reservation}

It names the kind of transaction that holds the asset. When you can't add an asset to an order, look here first, then finish or
cancel that transaction. The reservation is removed for you; you don't clear it by hand.

### After a repair {#after-repair}

How a [service order](ai_serviceorder.md#return) ends decides what happens to the asset:

| Result | The asset |
|---|---|
| *Repaired* | *Ready for Use* and *Operational*, back at its location and company |
| *Not Repaired* | *Ready for Use*, free again; the condition isn't changed |
| *Warranty Rejected* | *For Out Of Warranty Repair*; its warranty is removed |
| *Replaced* | *Replace*, with a disposal; a new asset takes over its name, category, group, assignee and warranty, with the new serial number |

### After an inventory check {#after-inventory}

While an [inventory check](ai_inventorycheck.md) runs, the free assets of its location are held as *For Inventorying*. When it is
completed:

- a found asset goes back to the availability it had before; one that was *Missing* becomes *Ready for Use*;
- an asset that wasn't found becomes *Missing*;
- an asset of another location that was found here becomes *Misplaced*. It is moved to the checked location and its company, and
  assigned to the person responsible for the check.

A condition, photo or parameter value recorded during the count is copied to the asset.

## In detail: purchase and warranty {#purchase-warranty}

### Purchase Info {#purchase}

| Field | Meaning |
|---|---|
| **Manual entry** | *Yes* for an asset you created by hand; *No* for one from a purchase order |
| **Vendor**, **Purchase Price** | who you bought it from and for how much; from a purchase order they are filled in and can't be changed |
| **Purchase date** | when it was bought; from a purchase order, the date it was received |
| **Acquisition condition** | *New*, *Refurbished* or *Used* – its state when you got it, not today's **Condition** |
| **Invoice Date**, **Invoice Number**, **Invoice Link** | the vendor's invoice; from a purchase order they are filled in |
| **Purchase Order**, **Purchase Order Line** | the order the asset came from |
| **Purchase Order Number**, **Purchase Order Link** | for an asset entered by hand: the order in your other system |
| **Lease/Rent**, **Lease/Rent Line** | the contract the asset belongs to; filled in when it is signed |

### Assets from a purchase order {#from-purchase-order}

When a purchase order is [received](ai_purchaseorder.md#receive-assets), one asset is created per received piece. It gets:

- the name of the order line, the serial number entered on receipt, and the photo and description of its group;
- the ship-to location, with its company, business unit and coordinates;
- the location's **Primary Person** as assignee – change it later with a quick action or quick move when someone else gets the
  asset;
- its vendor, price, invoice and warranty details;
- a cost of the type *Acquisition*, when the order line has a unit price. See [Costs and revenues](ai_cost.md#automatic).

### Warranty {#warranty}

The **Warranty** tab shows whether the asset is covered today and until when:

- **Has Warranty** is *Yes* while the warranty has a start and a duration and hasn't ended;
- **Warranty End** is the start plus the duration in months, and **Warranty Days Left** counts down to it;
- **Warranty Service Provider** is the company that repairs it under warranty. A service order for a warranty repair offers only
  assets of its provider;
- **Warranty Agreements** lists the contracts behind it. See [Warranties](ai_warranty.md#asset-dates).

## In detail: life and disposal {#lifecycle}

### Dates {#dates}

- **Date of Birth** – when the asset's life started, for example its manufacturing date. The planned life is counted from it.
- **Installation Date** – when it was installed at its site.
- **First Exploitation** – when it was first put into service. **Total Lifetime** counts from it.

### Total Lifetime {#total-lifetime}

How long the asset has been in service, counted from **First Exploitation**, or from **Created On** when it is empty, and shown
in days. It is used for **Mean Time Between Failure**, so fill in **First Exploitation** for equipment that was in use before you registered it.

### Disposal plan {#disposal-plan}

- **Planned Total Life [months]** – how many months from the **Date of Birth** the asset should serve.
- **Planned Usage Period [months]** – how long you plan to use it; for planning only.
- **Disposal scenario** – what should happen at the end: *Sell*, *Disassemble*, *Return*, *Scrap* or *Other*. *Other* must be
  described in **Other disposal scenario**.

With a date of birth, a planned total life and a scenario, a free asset is [proposed for disposal](ai_disposal.md#proposals) once
it reaches that age.

### Disposal Info {#disposal-info}

Shown once the asset is disposed: **Disposed**, **Disposal Date** and the **Disposal**. A disposed asset is inactive; you find it in
the view *Disposed Assets*. **Replacement Asset** and **Replaced Asset** link an asset to the one that took over from it, or that
it took over from.

## In detail: maintenance {#maintenance}

The tabs **Failure Reports**, **PPM** and **Maintenance** show the asset's failures, its [maintenance plans](enrollments.md) and its
[work orders](ai_workorder.md). The work orders are listed under **Maintenance Journal**.

The figures on **Maintenance** are recalculated when a work order of the asset is completed. *Unplanned* means work orders with
[Report As Downtime](ai_workorder.md#downtime); *planned* means all others.

### Mean Time to Repair {#mttr}

The time of the completed unplanned work divided by the number of completed unplanned work orders: how long a repair takes on
average. When it rises, look at spare parts, skills or the age of the asset.

### Mean Time Between Failure {#mtbf}

The total lifetime without the unplanned maintenance time, divided by the number of completed unplanned work orders: how long the
asset runs before it fails. When it falls, the asset fails more often.

### Preventive Maintenance Compliance [%] {#compliance}

The completed planned work orders as a share of all planned ones. A low value means that planned maintenance is put off.

### Planned Maintenance Percentage [%] {#planned-percentage}

The time of completed planned work as a share of all completed maintenance time. A low value means that most of the work is a
reaction to failures.

### Times and counts {#maintenance-totals}

The other fields are what the four figures are made of: the completed time of unplanned, planned and preventive work (preventive is
work from a maintenance plan), the expected time of planned work, and the number of work orders, all and completed.

## In detail: parameters and history {#parameters-history}

### Parameters {#parameters}

The **Parameters** tab holds the asset's [custom parameter](ai_parameter.md) values. When you choose the group, the asset gets
the parameters set up for its group and category, with their default values. Required parameters without a value are flagged.

When both the group and the category set up the same parameter, the group's setting counts. Parameters are only added: values the
asset already has are kept, also when it moves to another group.

### History {#history}

The **Timeline** tab shows the asset's history: every change of assignee, location, company, availability, condition and
disposal, with the value before and after and the order that made it. See [Timeline](asset-timeline.md).

A change made without an order is marked *Manually*. Changes made while the asset is *Reserved* are not listed one by one: you see
the result of the order.

## In detail: tools and equipment {#tools}

Two lists look alike, but answer different questions: **Attached Tools** says what is on the asset, **Equipment** says what a
person has.

### Attached Tools {#attached-tools}

Tools (items of type *Tools*) attached to the asset from the stock at its location, for example a jack kept in a vehicle. Attaching
takes the tool from stock; detaching returns it. You can attach no more than is available there. Each line keeps its attachment
and detachment date and is *Attached* or *Detached*. Select **Detach** to take a tool off.

### Equipment {#equipment}

An asset or items handed to a person. You add it on the [person's](contact.md#equipment) **Equipment List**. While a person holds
an asset, it is *In Use* and **In Use By** shows the person; when it is returned, it is *Ready for Use* again.

- Only assets and tools at the person's **Locations** are offered.
- The asset is shared with the person's user, so they see it. The share ends when it is returned.
- When the asset is given to someone else, the first hand-over is closed as *Returned* automatically.
- Tools leave the stock when they are handed out and come back when they are returned.

Handing out equipment doesn't change the assignee or the location. When responsibility moves too, use a
[quick move](ai_quickmove.md).

## In detail: other tabs {#tabs}

- **Purchase Info** – vendor, dates, price, invoice and the purchase order the asset came from. See [above](#purchase).
- **Warranty** – the asset's warranty and its warranty agreements. See [Warranties](ai_warranty.md).
- **Lifecycle** – dates, total lifetime, the disposal plan, and the disposal once the asset is disposed.
- **Failure Reports**, **PPM** and **Maintenance** – failures, maintenance plans and the asset's maintenance figures and work
  orders. See [above](#maintenance).

### Budget and Costs {#costs}

**Budget** lists the [budget](ai_budget.md) lines for the asset. **Costs** lists the [costs and revenues](ai_cost.md) booked on it:
what you paid for it, what its repairs cost, what its sale brought. Together they show what the asset costs over its whole life.

### Spare Parts & Consumables {#spare-parts}

On the **General** tab: the [item movements](ai_itemmovement.md) for this asset, so you see which parts went into it.

### Notes and Docs {#documents}

Notes and files of the asset, for example its manual or acceptance report.

### Images {#images}

The **Gallery** tab holds more pictures than the one **Asset Photo**, for example of damage or of the type plate. It also shows the
pictures added on the asset's work orders, inventory checks, service requests, failure reports and disposals. A picture can be up to
10 MB. More in [Images Gallery](images-gallery.md).

### Intune Managed Device {#intune}

Shown when the asset is linked to a device managed in Microsoft Intune; the device's details are copied into the asset's
parameters. The details are updated by the daily import and can't be changed here. A device belongs to one asset. When the link is
removed, the parameter values that came from the device are emptied.

The connection to Intune is set up in [Modules](ai_module.md).

### Asset pins {#pins}

Labels on the asset's 3D model, for example on a valve or a filter. They are shown when you open the model.

## In detail: commands and views {#commands-views}

### Commands {#commands}

- **Quick Action** – starts a [quick action](ai_quickaction.md) for this asset, with its location filled in.
- **Hierarchy** – opens the asset in the [Hierarchy Explorer](hierarchy-explorer.md).

### Views {#views}

The list opens with all active assets. Other views answer a question straight away:

| You want to know | Views |
|---|---|
| what you are responsible for | your own active assets |
| what can be used in a transaction, and what is held | free assets, reserved assets |
| who has what | assets in use by a person |
| what needs attention | assets by condition; missing and lost assets |
| what is covered | assets in warranty, out of warranty, and with a warranty that expires in the next 30 days |
| what waits for repair | free assets for warranty and out of warranty repair |
| what belongs together | assets with a parental asset; assets that are also locations |
| what is gone | disposed and inactive assets |

## Guides {#guides}

- [Assets guide](../guides/assets/index.md){#ai-asset-assets-guide}
- [Getting started guide](../guides/getting-started/index.md){#ai-asset-getting-started-guide}
