---
title: Service orders
keys: [ai_serviceorder, ai_serviceorderline]
area: service-requests
order: 20
---

A service order sends assets to a service provider for repair – under warranty or not – and records what came back.

<!-- CHECK: Service Orders has no entry in the Asset Insider site map. Say here where users open them once that is decided. -->

## What it is for {#purpose}

When an asset leaves for repair, somebody else has it. A service order keeps track of it: which assets went out, to which service
provider, when they are expected back and what the provider did with each. Meanwhile the asset is reserved and shown at the provider,
so nobody plans it, moves it or looks for it on the shelf.

Without a service order, an asset in repair looks like one that is available. A rejected warranty or a replaced device never reaches
the asset's record.

## When to use it {#use-cases}

- **Warranty repair** – three monitors under warranty fail. You send them to the warranty service provider on one service order and
  record for each whether it was repaired or replaced.
- **Paid repair** – a laptop is out of warranty, but worth repairing. It goes to a repair company, and the invoice is added on the
  **Costs** tab.
- **The provider gives another device back** – a faulty phone is exchanged for a new one. The service order creates the new asset with
  its serial number, and the old one is proposed for disposal.
- **Warranty rejected** – the provider finds water damage. The asset loses its warranty and can be sent again as a paid repair.

Use something else when your own people do the repair, or a contractor's visit is planned as a job with tasks and hours
([work order](ai_workorder.md)), and when an asset only moves to another place of yours ([transfer order](ai_transferorder.md) or
[quick move](ai_quickmove.md)).

How to do it, step by step: [Send an asset for warranty repair](../guides/warranties/index.md#repair).

## How it works {#how-it-works}

One service order is for one service provider, one starting location and one kind of repair. Each asset is a line and goes its own way:
it is added, sent, and returned with a result. When every line is returned, the service order is completed.

### The order and its assets {#create}

A service order says what kind of repair it is, where the assets are now, who repairs them and where. The assets are added as lines
once the order is saved. Each asset is reserved for the service order as soon as its line is saved.

Before that, the asset's availability says that it needs a repair: *For Warranty Repair* or *For Out Of Warranty Repair*, set with a
[quick action](ai_quickaction.md). Only such assets can be added (see [Asset](#asset)).

### Send {#send}

**Send** is ticked on a line when the asset leaves. It goes *In Transit* to the repair location, with the service provider as its
company. It can't be undone. Lines can be sent on different days.

### Return {#return}

When the asset comes back, the line gets a **Service Resolution** – what the provider did – and **Returned** is ticked. The line is
completed, and the asset is updated by the resolution. Lines can be returned on different days, each with its own resolution.

Step by step: [Record what came back](../guides/warranties/index.md#return).

## What it changes {#effects}

### While the asset is out {#asset-out}

| When | The asset |
|---|---|
| The line is saved | *Reserved*, for the service order |
| **Send** is ticked | *In Transit*, at the **Repair Location**, with the **Service Provider** as its company |
| **Returned** is ticked | as its **Service Resolution** says, see below |

### When it is returned {#resolutions}

The asset is back at Location From, with that location's company, and free again – except a replaced one:

| Service Resolution | The asset |
|---|---|
| **Repaired** | *Ready for Use*, condition *Operational* |
| **Not Repaired** | *Ready for Use*, condition unchanged |
| **Warranty Rejected** | *For Out Of Warranty Repair*; its warranty is removed |
| **Replaced** | a new asset is created with the new serial number and takes over the warranties; the old asset is set to *Replace* and a disposal is created for it |

Every step is recorded in the asset's history.

### The replacement asset {#replacement-asset}

For *Replaced*, the new asset takes over the old one's name, category, group, assignee, parent and vendor. It is at Location From,
*Ready for Use* and *Operational*, and the two assets name each other. If the old asset was under warranty, its warranties, warranty
start, duration and service provider move to the new asset.

The old asset stays at the repair location, because it doesn't come back. Its [disposal](ai_disposal.md#from-asset) has the scenario
*Replace* and waits for someone to check and complete it. Other details, such as the purchase price and the parameters, aren't
copied to the new asset.

### Costs {#costs}

A service order books no costs by itself. Costs of the repair – the invoice, the transport – go on the **Costs** tab, each for one of
the order's assets. See [Costs and revenue](ai_cost.md).

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | create and change service orders in the own business unit |
| **AI - Asset Insider Manager** | creates and changes all service orders |
| **AI - Warehouse Agent** | changes existing service orders in the own business unit, for example marks assets as sent or returned; can't create one |
| **AI - Asset Manager**, **AI - Read-only** | see them |
| Asset Insider | reserves the assets, moves them on **Send** and **Returned**, creates the replacement asset, completes the order |

A service order belongs to the business unit of its **Location From**.

## In detail: the order {#details}

### Service Order Type {#type}

*Warranty repair* or *Out Of Warranty Repair*. It decides which assets can be added. All assets of one order have the same type, so an
asset whose warranty is rejected goes on a new order for the paid repair. It can't be changed after saving.

### Location From {#location-from}

Where the assets are now, and where they come back to. Only assets at this location can be added. It can't be changed after saving.

### Service Provider {#provider}

The company that repairs the assets. A sent asset has this company until it comes back. For a warranty repair, it is the **Warranty
Service Provider** of the assets. It can't be changed after saving.

### Repair Location {#repair-location}

Where the assets are repaired. It takes over **Location From**, for a repair on site, and can be changed when the assets go somewhere
else. With the same location, a sent asset stays there but is still *In Transit*, with the provider as its company, until it is
returned. It can't be changed after saving.

### Transport Company and Expected Return Date {#planning}

Both are optional and for your information. Nothing happens by itself on the expected return date, so look at the open orders
regularly.

### Service Order Status {#status}

| Status | Means |
|---|---|
| *In Progress* | from the start until the last asset is returned |
| *Completed* | every line is returned; the order is inactive |
| *Canceled* | stopped; the order is inactive |

**Assigned Quantity** in the header is the number of assets on the order.

## In detail: the lines {#line-details}

### Asset {#asset}

Which assets are offered depends on the type of the order. They must be at **Location From**, and free – not reserved by another
transaction – and:

| Service Order Type | Offered |
|---|---|
| *Warranty repair* | assets *For Warranty Repair*, with warranty days left, whose **Warranty Service Provider** is the order's service provider |
| *Out Of Warranty Repair* | assets *For Out Of Warranty Repair* |

The asset's internal and serial number are copied to the line. The asset can't be changed after saving.

### Service Resolution {#resolution}

What the provider did. It can be chosen once **Send** is ticked, and is locked once saved:

- *Repaired* – the asset works again. Its condition becomes *Operational*.
- *Not Repaired* – it comes back as it was. It is *Ready for Use* all the same, so change its condition or availability, or create
  a disposal, when it can't be used.
- *Warranty Rejected* – the provider doesn't accept the warranty. The asset's warranty start, duration and service provider are
  removed, its links to warranties are ended, and the day of the rejection is recorded.
- *Replaced* – another device came back. See [The replacement asset](#replacement-asset).

### Returned {#returned}

Ticked when the asset is back. It is available once the resolution is chosen, and for *Replaced* once the new serial number is filled
in. It completes the line, and starts the changes on the asset.

### Serial Number (Replacement) and Replacement {#replacement}

**Serial Number (Replacement)** is the serial number of the device you got instead. It is only for *Replaced*. **Replacement** then
shows the new asset, once it is created.

### Line Status {#line-status}

*In Progress* until the asset is returned, then *Completed*. A *Canceled* line is inactive and doesn't keep the order open. The status
can't be changed by hand on the form.

## Guides {#guides}

- [Warranties guide](../guides/warranties/index.md){#ai-serviceorder-warranties-guide}
- [Service requests guide](../guides/service-requests/index.md){#ai-serviceorder-service-requests-guide}
