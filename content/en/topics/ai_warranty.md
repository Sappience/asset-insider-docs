---
title: Warranties
keys: [ai_warranty, ai_warrantytoasset, ai_warrantytocompany, ai_warrantytolocation]
area: warranties
order: 10
---

A warranty records what a supplier or manufacturer covers. Open them from **Maintenance → Warranties**.

## What it is for {#purpose}

A warranty keeps, in one place, who covers an asset, for how long and on what terms, together with the certificate. It shows which
assets a supplier still has to repair, so you don't pay for a repair that is covered, and which warranties end soon, so you can act
in time.

## When to use it {#use-cases}

- **New equipment arrives** – you receive ten laptops with a three-year warranty on a purchase order. The warranty is created and
  linked to all ten for you.
- **You buy an extension** – the supplier offers two more years for the servers. You add a second warranty of the type *Extension*
  next to the main one.
- **An asset breaks down** – before you pay for a repair, you check whether it is still in warranty. If it is, it goes to the
  warranty service provider on a [service order](ai_serviceorder.md).
- **A whole site is covered** – an installer gives a warranty on everything in a building. You link the warranty to the location.

How to do it, step by step: [Warranties guide](../guides/warranties/index.md).

## How it works {#how-it-works}

A warranty is created from a purchase order or [by hand](../guides/warranties/index.md#create), and is then linked to the assets and
locations it covers. Each asset counts down its own warranty from the dates on its **Warranty** tab.

### Warranties from purchase orders {#from-purchase-orders}

When a purchase order receives new assets, Asset Insider creates their warranty and links it to each asset. The warranty service
provider and the duration come from the purchase order item; for a new item they are filled in from the asset group’s default
warranty provider and duration.

### What a warranty records {#create}

- **Warranty Service Provider** – the company that gives the warranty (required).
- **Warranty Type** – *Main* for the original warranty, *Extension* for an extended one (required).
- **Warranty Duration (in months)**, and the **Duration** and **Coverage** options.
- **Description** – what is covered and what is not.

Provider, type and duration can't be changed after you save.

### Assets and locations {#coverage}

After saving, add what the warranty covers:

- **Assets** – the assets under this warranty.
- **Locations** – the locations it covers, for a warranty on a whole site or building.

One warranty can cover many assets, and an asset can have more than one warranty (a main warranty and an extension).

### When an asset is in warranty {#asset-dates}

The asset's **Warranty Start** plus its **Warranty Duration (in months)** gives the **Warranty End**, and **Warranty Days Left**
counts down to it. The views **In Warranty**, **Warranty expiring next 30 days** and **Out of Warranty** of the assets list use these
dates.

## What it changes {#effects}

- **On the asset** – assets received on a purchase order get their warranty start, duration and service provider. For a warranty you
  create by hand, [fill in the dates on the asset](../guides/warranties/index.md#asset-dates).
- **For repairs** – only assets with warranty days left can go on a service order of the type *Warranty repair*.
- **After a warranty repair** – *Warranty Rejected* removes the asset's warranty; with *Replaced*, the new asset takes over the
  warranties of the old one.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Supply Chain Manager**, **AI - Maintenance Manager**, **AI - Asset Insider Manager** | create and change warranties |
| Warranty service provider | the company that gives the warranty and repairs under it; it is a company record, not a user |

## In detail: the terms {#details}

### Warranty Service Provider {#provider}

The company that gives the warranty and handles the warranty repairs. It is often the supplier, but can also be the
manufacturer or a repair company. It can't be changed after you save.

The asset has a **Warranty Service Provider** of its own, on its **Warranty** tab. A warranty repair goes to that company, so
keep the two the same.

### Warranty Type {#type}

- *Main* – the original warranty that comes with the asset. It always has a duration and a description.
- *Extension* – something added later: more time, wider coverage, or both. **Duration** and **Coverage** then say what it adds.

It can't be changed after you save.

### Duration and Coverage {#extension}

These two show only for an extension:

- **Duration** – *Yes* when the extension has its own length; **Warranty Duration (in months)** is then required.
- **Coverage** – *Yes* when the extension has its own terms; describe them in **Description**.

An extension that only adds coverage, for example accidental damage, has **Duration** *No*.

### Warranty Duration (in months) {#duration}

How long the warranty lasts, in months: 36 for three years. For a warranty from a purchase order it comes from the order's
item. It can't be changed after you save.

### Description {#description}

What the warranty covers and what it doesn't, in a few words: parts, labour, on-site service, exclusions. It holds up to 100
characters; keep the full terms in the document.

### Documents {#documents}

Keep the warranty certificate with the record: upload it to **Warranty Document**, or put a link to it in **Warranty Document URL**
when it is stored elsewhere (SharePoint, the supplier's portal).

## In detail: the asset's warranty dates {#asset-warranty}

### Warranty Start {#start}

The day the warranty starts on this asset. For assets received on a purchase order it is the day of receiving. Assets under
one warranty can have different start dates, for example when they were delivered in parts.

### Warranty End and Warranty Days Left {#end}

Both are calculated: the end is the start plus the duration, and the days left count down to it. **Has Warranty** is *Yes*
while the warranty runs. When the start or the duration is empty, the asset counts as out of warranty.

### An extension and the asset's dates {#extension-dates}

Linking an extension to an asset doesn't change the dates on the asset. To count the extra time, change the asset's **Warranty
Duration (in months)** to the full length: 36 months plus an extension of 24 months is 60.

### Assets that have been replaced {#replaced}

When a warranty repair ends with *Replaced*, the new asset takes over the warranties and the warranty start of the old one.
The warranty doesn't begin again.

## In detail: costs and end of a warranty {#end-details}

### Costs {#costs}

The **Costs** tab lists the costs booked against the warranty, for example the price of an extension.

### Deactivate a warranty {#deactivate}

When a warranty has ended and you no longer want it in the active lists, select **Deactivate**. It moves to **Inactive Warranties**
and keeps its history.

Deactivating a warranty doesn't change the dates on its assets.

## Guides {#guides}

- [Warranties guide](../guides/warranties/index.md){#ai-warranty-warranties-guide}
