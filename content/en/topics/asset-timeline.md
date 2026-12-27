---
title: Timeline
keys: [asset-timeline]
area: assets
order: 20
---

The timeline shows the history of assets as a list of events, newest first. Open it from **Overview → Timeline** for all
assets, or from the **Timeline** tab of an asset for that asset only. It only shows history; you can't change it.

## What it is for {#purpose}

An asset record tells you how things are now. The timeline tells you how they got there: who had the laptop before, when the
generator broke, which order brought the vehicle here. The events are written by Asset Insider itself, as part of each change,
so the history doesn't depend on anyone keeping notes.

## When to use it {#use-cases}

- **Where did it go?** – an asset isn't where it should be. Its last events show the last location, assignee and order.
- **Who had it?** – damage is found when a laptop comes back. The timeline shows each assignee with dates.
- **A troublesome asset** – a printer breaks again and again. Its events show how often it was faulty and repaired.
- **What happened last month** – all assets of one site, grouped by week: what arrived, what moved, what was disposed of.
- **Checking a change** – after a transfer or a quick action, see that every asset got the new values.

Use something else for costs ([cost and revenue](ai_cost.md)), for the work done on an asset ([work orders](ai_workorder.md)),
or to see where assets are now ([map](asset-insider-map.md)).

How to do it, step by step: [Analysis guide](../guides/analysis/index.md#timeline) for all assets,
[Assets guide](../guides/assets/index.md#timeline) for one asset.

## How it works {#how-it-works}

### What is recorded {#events}

An event is written whenever an asset's **Assignee**, **Location**, **Company**, **Availability**, **Condition** or
**Disposed** changes, and when an asset is created. Each event shows:

- the event type and the order that made the change (for example a transfer order), or *Manually*;
- the values before and after;
- when expanded: the description, a photo, the end date and who made it.

Changes made while the asset is reserved by an order are not recorded as separate events. When the order is done, its result is
recorded.

### All assets or one asset {#scope}

The two timelines work the same way. They differ in what you see first:

| | **Overview → Timeline** | **Timeline** tab of an asset |
|---|---|---|
| Events | of all assets you may see | of this asset |
| **Period** at the start | *Last 90 days* | *All* |
| Each event names the asset | yes | no |
| Filter by the assets' own details | yes | no |

The tab is empty for a new asset until you save it.

### Filter and search {#filter}

- **Period** – a preset or your own date range.
- **Event type** – one or more types, each with its number of events.
- **Edit filters** – any other detail of the event, such as **Availability**, **Condition** or **Created by**. For all assets
  also any detail of the asset, such as **Group**, **Category**, **Location** or **Company**.
- **Filter by keyword** finds events by text.

The list loads 50 events at a time; select **Load older events** to see more.

### Group events {#grouping}

Group the list by day, week, month or year. **Smart grouping** puts events of the same type and order made within 10 minutes of
each other together.

## What it changes {#effects}

Nothing. The timeline only shows data: you can't add, change or delete an event there. To correct a wrong value, change the
asset with the right transaction, for example a [quick action](ai_quickaction.md). The wrong value stays in the history and the
correction follows it.

## Who does what {#roles}

| Who | Does |
|---|---|
| Everyone who may see assets and their events | reads the timeline; only events within their access are shown |
| Asset Insider | writes the events |

## In detail: an event {#details}

### Event types {#event-types}

| Event type | Written when |
|---|---|
| *Acquire* | a new asset comes in |
| *Shipped*, *Received* | an order sends the asset, and it arrives |
| *Quick Ownership Change* | a [quick move](ai_quickmove.md) is completed |
| *Quick Change* | a [quick action](ai_quickaction.md) is completed |
| *Faulty*, *Broken*, *Non-repairable* | the asset is found in that condition |
| *Work Complete* | a work order is done |
| *Sent for Repair*, *Repaired*, *Not Repaired*, *Warranty Rejected* | the asset goes out for repair, and the result |
| *Replaced*, *Replacement* | the asset was replaced, or it is the new one |
| *Inventorying* | an [inventory check](ai_inventorycheck.md) corrected it |
| *Order Cancelled* | an order for the asset was canceled |
| *Disposed* | the asset is disposed of |
| *Asset Update* | someone changed the asset itself |

### What made the change {#source}

Each event names its source: the kind of transaction, such as *Transfer Order*, *Work Order* or *Inventory Check*, with a link
to the order. A lease/rent is named without a link. *Manually* means that someone changed the asset directly. Many *Manually*
events for the same asset are a sign that people go around the normal process.

### Values before and after {#changes}

Only what really changed is listed, for example **Location** from one site to another. A value that was empty before, or is
empty now, is shown as such.

### Colours {#colours}

The colour tells you whether an event is good or bad news:

- green – the asset works again, for example *Repaired* or *Work Complete*;
- red – something ended badly, for example *Broken*, *Not Repaired*, *Warranty Rejected* or *Disposed*;
- other colours – the asset is in service or repair, or the event is neutral.

### Details {#event-details}

**Show details** opens the event: its description, a photo if there is one, the end date and who made the change. The time is
shown as how long ago it was; hold the pointer over it for the exact date. Links open in a new tab, so your filters stay.

### Changes that aren't on the timeline {#not-recorded}

- Changes to anything else on the asset, for example its name or parameters.
- The reservation itself: that the asset became *Reserved* isn't an event.
- Changes made while the asset is reserved, for example a new condition for an asset on an open transfer order.

## In detail: filters and groups {#filter-details}

### Period {#period}

Choose a preset, from *Today* to *Last 12 months* or a calendar week, month, quarter or year – or *Custom…* for your own dates:
on, before, after or between dates, or the last days. If you miss an older event in **Overview → Timeline**, remember that it
starts with *Last 90 days*.

### Edit filters {#edit-filters}

Combines conditions, for example all events with the condition *Broken* for assets of the category *Printers*. A condition on
the asset looks at the asset as it is now, not as it was then: a filter for a location finds the full history of the assets that
are there today, also from before they came. **Reset filters** goes back to the start.

### Smart grouping {#smart-grouping}

A purchase of twenty laptops writes twenty events. Smart grouping shows them as one card, for example *Acquire × 20*, which you
can open. It puts together events that follow each other, have the same type and come from the same order. It is on by default;
turn it off to see every event on its own.

### Group by {#group-by}

*Day*, *Week*, *Month* or *Year*. Each group shows its number of events and assets before you open it, so you quickly see in
which period most happened. Groups load when you open them, so there is no **Load older events**.

## Guides {#guides}

- [Assets guide](../guides/assets/index.md){#asset-timeline-assets-guide}
- [Analysis guide](../guides/analysis/index.md){#asset-timeline-analysis-guide}
