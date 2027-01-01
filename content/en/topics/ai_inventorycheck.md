---
title: Inventory checks
keys: [ai_inventorycheck, ai_inventoryline, ai_inventorycheckparametervalue, new_inventorycheck]
area: inventory-checks
order: 10
---

An inventory check counts the assets and items at a location, finds what is missing or misplaced, and can record parameter
values on the way. Open inventory checks from **Actions → Inventory Checks**.

## What it is for {#purpose}

Records drift away from reality: a laptop goes along to another office, a box of filters is used and not booked, a label falls
off. An inventory check compares the list with what is really there and corrects the records in one step – location,
availability, condition and stock. It also leaves proof for the auditor: who checked what, when, and with which result.

## When to use it {#use-cases}

- **The yearly count** – finance needs to know that every asset in the books exists. Each location is checked, and what isn't
  found becomes *Missing*.
- **A stock count** – the warehouse counts its spare parts. Differences are booked, so the next job doesn't plan with parts that
  aren't there.
- **Meter readings on the way round** – while checking the vehicles, the team also writes down each odometer. The values go into
  the history of each vehicle.
- **A new building manager** – before the handover, a check shows what the location really holds, and in which condition.
- **Only one kind of asset** – after a theft, only the laptops of an office are checked, with a category filter.

Use something else when you only correct one asset ([quick action](ai_quickaction.md)) or need a technical inspection with tasks
and a result ([work order](ai_workorder.md)).

How to do it, step by step: [Inventory checks guide](../guides/inventory-checks/index.md).

## How it works {#how-it-works}

A check is for one location. You choose what to count, start it, and get a list of what should be there. The team marks each
asset and counts each item, someone reviews the result, and completing the check corrects the records. Until then nothing
changes on the assets, except that they are reserved for the check.

### Set up a check {#create}

Choose the **Inventory Location** and what to check: **Assets Physical Verification**, **Items Counting**, or both. **Location
Primary Person** is filled in from the location. Optionally plan it with **Inventory Start Date** and **Inventory Due Date**,
narrow it with **Category Filter** (its sub-categories are included) and choose parameters to record under **Parameter Filter**.

Step by step: [Plan the check](../guides/inventory-checks/index.md#plan).

### The stages {#stages}

| Stage | Inventory Status |
|---|---|
| **Start Inventory** | Not Started → In Progress |
| **Check Inventory** | In Progress → For Review |
| **Review Inventory** | For Review → Reviewed |
| **Complete Inventory** | Completed |

Each stage has its own tick box, available only in that stage. A check doesn't go back.

### Start {#start}

Set **Start Inventory** and confirm. The check then lists:

- every free asset at the location (in the chosen categories) as an **inventory line**; each is reserved for the check;
- every item with available stock at the location (in the chosen categories); the stock is blocked until the check ends.

What is checked can't be changed after the start.

### Count {#count}

On each inventory line, set **Inventory Line Status** to *Found* or *Missing*, and fill in the parameter values and the
condition. An asset that is found but not on the list can be added: it is marked as additional and found.

When the counting is done, tick **Inventory Check Complete** (status *For Review*); the reviewer ticks **Inventory Review
Complete** (*Reviewed*).

## What it changes {#effects}

### While the check runs {#while-running}

The listed assets are *Reserved*, with the reservation status *For Inventorying*, so they can't be moved, serviced or disposed
of. The blocked stock can't be used. Plan the check for a quiet moment and don't leave it open longer than needed.

### Complete {#complete}

Complete the last stage. You are warned if lines have no status; they count as *Missing*. Then:

- found assets get back their previous availability; missing ones become *Missing*;
- an additional asset from another location becomes *Misplaced*, moves to the checked location, takes its **Company** and is
  assigned to its primary person;
- the parameter values, conditions and new photos are written to the assets;
- the assets are free again and the item stock is unblocked;
- the differences in the item count are booked as [item movements](ai_itemmovement.md#counts).

The check is *Completed* and read-only, and each asset's timeline shows it.

| The asset was | You marked it | It becomes |
|---|---|---|
| listed at this location | *Found* | what it was before the check, for example *In Use* |
| *Missing* before | *Found* | *Ready for Use* |
| listed at this location | *Missing*, or nothing | *Missing* |
| from another location | *Found* (added by you) | *Misplaced*, now at this location |

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Inventory Manager**, **AI - Asset Insider Manager** | create, start, review and complete checks |
| **AI - Warehouse Agent** | counts: changes existing checks and lines; can't create a check |
| Location Primary Person | the person in charge of the location; gets the misplaced assets found there |
| **AI - Asset Manager**, **AI - Read-only** | see checks and their results |

## In detail: planning {#planning}

### Inventory Location {#location}

The place you check (required). It can't be changed after you save. Before the start, the form shows the assets and items of the
location, so you can see how much there is to count.

### Location Primary Person {#primary-person}

Filled in from the location (required). Assets from elsewhere that are found here are assigned to this person when the check is
completed.

### Inventory Start Date and Inventory Due Date {#dates}

For planning only; they don't start or stop anything. A check that isn't started by its start date is in the view for delayed
starts, and one that isn't completed by its due date in the overdue view.

### Assets Physical Verification and Items Counting {#what-to-check}

At least one must be *Yes* before you can start. Check assets and items together when the same team walks the location; separate
them when the warehouse counts at another time.

### Category Filter {#category-filter}

Limits the list to some categories, both for assets and for items. The sub-categories of a chosen one, on every level, are
added at the start. Leave it empty to check everything.

### Parameter Filter {#parameter-filter}

The [parameters](ai_parameter.md) to record on the way, for example the odometer or the firmware version. Each asset that has
the parameter gets a row for it, with its current value next to the new one.

### Start Inventory {#start-details}

Available once the check is saved and at least one of the two is *Yes*. The app tells you that all included assets will be
marked as reserved, then prepares the list. For a big location this takes a while; open the check again a little later. Assets
held by another transaction, such as an open work order or transfer, aren't listed.

## In detail: checking assets {#asset-lines}

### Inventory Line Status {#line-status}

*Found* when you have seen the asset, *Missing* when you looked and it isn't there. A line left empty counts as *Missing* at the
end, so mark every asset you see.

### Asset Current Condition {#condition}

*Operational*, *Faulty*, *Broken* or *Non-repairable*, as you see it. Leave it empty to keep the condition the asset has. A
*Non-repairable* asset gets a [disposal](ai_disposal.md#origin).

### Notes and Asset Photo {#notes-photo}

Notes stay with the line. A new photo replaces the asset's photo when the check is completed. The earlier photo is kept in the asset's
gallery.

### Gallery {#gallery}

More pictures of what you found. Add them on the **Gallery** tab of the line while the check is *In Progress*. The **Gallery** tab of the
check shows the pictures of all its lines, and they show in the gallery of each asset. More in [Images Gallery](images-gallery.md).

### An asset that isn't on the list {#additional}

Add it to the check. It is marked as additional and *Found*, its details are copied, and it is reserved for the check. You can
add free assets that aren't disposed. This is how assets that wandered from another location get back into the records.

### Parameter values {#parameters}

Enter the **New Value** in the form that fits the parameter: a date, a number with its unit, a text, yes or no, a choice, or a
record. Leave it empty to keep the value. When the check is completed:

- a *static* parameter, such as the colour, gets the new value instead of the old one;
- a *dynamic* parameter, such as the odometer, gets a new value with its date, and the earlier values stay in its history.

See [Parameters on an asset](ai_asset.md#parameters).

## In detail: counting items {#item-lines}

### Counted quantity {#counted}

Enter what is on the shelf. The difference with the blocked quantity is booked when the check is completed: more as *Put in
stock*, less as *Write-off*. Leave it empty when you didn't count the item; its stock then stays as it was. To say that nothing
is left, enter 0.

Stock that is already set aside for a scheduled job isn't in the blocked quantity. Put it apart before you count.

### Stock that isn't on the list {#new-items}

Items without available stock aren't listed. If you find some anyway, add the group and the quantity: the item is created if the
location doesn't have it, and the quantity is put in stock.

## In detail: review and views {#review}

### For Review {#for-review}

The review is the moment to look again: the lines marked *Missing*, the additional assets and the big differences. Nothing is
written to the assets or the stock before the check is completed.

### Views {#views}

There is a view for each moment: all open checks, planned, with a delayed start, in progress, for review, overdue and closed.

## Guides {#guides}

- [Inventory checks guide](../guides/inventory-checks/index.md){#ai-inventorycheck-inventory-checks-guide}
