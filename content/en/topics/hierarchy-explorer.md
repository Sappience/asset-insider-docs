---
title: Hierarchy Explorer
keys: [hierarchy-explorer, asset-hierarchy-explorer]
area: assets
order: 40
---

The Hierarchy Explorer shows a record with everything above and below it as a tree or a chart. Select **Hierarchy** on an
asset, company, location, category, group or business unit – on the form, or in a list with one row (or none) selected.

## What it is for {#purpose}

A form shows one record and a list shows many, but neither shows how they belong together. The Hierarchy Explorer does: which
machines make up a production line, which rooms a building has, how many assets a company has with all its subsidiaries. It also
shows where the structure is wrong, and lets you put it right.

## When to use it {#use-cases}

- **What does a failure affect?** – a UPS is *Broken*. You open it and see the servers below it.
- **How much is there in total?** – you compare sites by the assets they hold, with all buildings and rooms below them.
- **What does this place or company have?** – you open a building and export all its assets, with those of its rooms, to Excel.
- **Tidying up** – assets that should have a parent, a room under the wrong floor, a machine whose parts are registered at another
  location.
- **Reorganisation** – a department moves to another company or business unit, and you move the branch as a whole.

To see assets by where they are on a map, use the [Map](asset-insider-map.md). To *move* an asset to another place, use a
[transfer order](ai_transferorder.md) or [quick move](ai_quickmove.md): changing the parent changes only the structure.

How to do it, step by step: [See the asset's place in the hierarchy](../guides/assets/index.md#hierarchy).

## How it works {#how-it-works}

### The hierarchies {#hierarchies}

| Opened from | Shows |
|---|---|
| Asset | the asset tree by **Parental Asset** |
| Category or group | categories, with their groups |
| Company | companies by parent company |
| Location | locations by parent location |
| Business unit | business units |

Opened from a record, the page selects it and opens the path to it. Opened without one, it shows the whole hierarchy. With more than
one row selected in a list, it asks you to select one or none. Assets have their own page; on the page for the other hierarchies you
switch between them with the first button.

### Find your way {#navigate}

- Switch between the **Tree** and the **Chart** view.
- Select a record to see its details and counts in the side panel.
- The tabs list what belongs to the selected record – **Assets**, **Tools**, **Transactions**, **Items**, **People**, **Users** or
  **Locations**, depending on the hierarchy. Export a tab to Excel.

### Own and total numbers {#counts}

Most records show two numbers of assets: those of the record itself, and the **Total** with everything below it. A building with 3
assets of its own and 250 in its rooms shows both. The numbers in the tree are updated regularly, about every hour. The cards in the
side panel are counted when you open the record, so the two can differ for a short time.

You see only what you have access to. When a number is hidden from you, it shows as –, and a note says so.

## What it changes {#effects}

Looking changes nothing. Records can't be created or deleted here. The one thing you can change is the parent.

### Change the parent {#change-parent}

Select **Change parent…**, or drag a record onto another in the chart. You need the right to change both records.

- For assets, **Same company only** and **Same location only** narrow the search for the new parent. The asset keeps its own
  location and company.
- Moving a business unit asks you to confirm.

Everything below the record moves with it. What else follows depends on the hierarchy:

| You move | What follows |
|---|---|
| an asset | only its **Parental Asset** changes |
| a category | the [criticality](criticality-matrix.md) of the assets below is recalculated, when a matrix is active |
| a group | it gets another **Category** |
| a location | the criticality of the assets there is recalculated, when a matrix is active |
| a company | only its **Parent Company** changes |
| a business unit | who can see its records, and which roles apply |

## Who does what {#roles}

| Who | Does |
|---|---|
| Everyone who can see the records | opens the hierarchies and exports lists |
| **AI - Asset Manager**, **AI - Asset Insider Manager** | change the parent of assets |
| **AI - Master Data Manager**, **AI - Asset Insider Manager** | change the parent of categories, groups, companies and locations |
| Administrators with the right to change business units | move business units |

## In detail: the tree and the chart {#tree-chart}

### Tree {#tree}

One row per record, with its numbers or states in columns. Use it to compare and to work down a long structure.
**Expand all** opens up to 200 branches at once; when something is open, the button becomes **Collapse all**.

Large hierarchies load in steps: 50 top records at a time, then **Load more**, and up to 500 records below one parent.

### Chart {#chart}

The same records as connected cards. Use it to explain a structure to others and to rearrange it by dragging. You can zoom, fit the
chart to the window, centre the selected record and find your way with the small overview map. The page remembers for each hierarchy
which of the two views you used last.

### What an asset shows {#asset-marks}

An asset shows its **Condition** and **Availability**, and marks for what needs a look:

| Mark | Means |
|---|---|
| **Other location**, **Other company** | the asset is somewhere else than its parent. It can be right – or a part that was moved without its machine |
| not operational below | somewhere below there are assets that are *Faulty*, *Broken* or *Non-repairable*, also when the branch is closed |
| attached tools | how many [tools](ai_asset.md#attached-tools) are attached |

### Loop {#loop}

A record that is its own ancestor is marked **Loop**; fix its parent. It happens when, for example, A is the parent of B and B the
parent of A. The mark is shown in the tree; the chart leaves the repeated record out. **Change parent…** doesn't let you create a
loop.

### Disabled business units {#disabled}

Disabled business units are shown and marked **Disabled**, because they can still own records. Hide them with the filter.

## In detail: find and filter {#find}

### Show: in a hierarchy or not {#show}

For assets, companies and locations. **In a hierarchy** is where you start: the top records that have something below them.
**Not in a hierarchy** lists the records that stand alone – use it to find what still needs a parent. **All** shows both.

### Filters {#filters}

| Hierarchy | Filter by |
|---|---|
| Asset | company, location, category, business unit |
| Category | groups of assets or of items; categories with or without assets |
| Location | behaviour, type |
| Business unit | with or without disabled units |

A filter finds matches at every level and shows them under their parents, so you still see where they belong. **Edit filters** adds
other conditions, and **Reset** goes back to the start.

### Search {#search}

Search finds records at every level and opens the path to them. It shows the first 25 matches; type more of the name when yours is
not among them.

## In detail: the side panel {#panel}

The panel shows the selected record, with its path at the top. Select a name in the path to go there. You can make the panel wider
or fold it away.

### Overview {#overview}

Cards with counts, the record's main details, and its place in the hierarchy. Select a number to open the list behind it. For an
asset, the cards also tell how many assets below are at another location or company.

### Include records below {#include-below}

The lists include what belongs to the records below; switch **Include records below** off to see only the record's own. For a record
with more than 250 records below it, the lists show only its own.

### Lists of the selected record {#lists}

| Tab | For | Shows |
|---|---|---|
| **Assets** | all | the assets, with bars for availability and condition that also filter the list |
| **Items** | locations, categories and groups | items with an available quantity |
| **People** | companies, locations | the people who belong there |
| **Users** | business units | the enabled users |
| **Locations** | companies, business units | their locations |
| **Tools** | assets | tools attached to the asset |
| **Transactions** | all | orders and other transactions |

**Export to Excel** saves the list with its shown columns, up to 5,000 rows.

### Transactions {#transactions}

Everything that is happening with the assets of a branch in one list: work orders, transfer orders, quick moves, purchase orders,
disposals, quick actions, service requests, asset requests, item movements, attached tools and equipment. It starts with the open
ones; change the status filter to see the finished ones too. For each type, the latest 500 are shown.

Look here before you close a site or take a machine out of use: it shows what is still open.

## In detail: changing the parent {#change-details}

### New parent {#new-parent}

The search doesn't offer the record itself or anything below it, so no loop can appear. **Make it a top-level record** removes the
parent. A drop in the chart opens the same window with the new parent filled in; nothing changes until you confirm. Drop a record on
the top card to make it a top-level record. A group always belongs to a category, so it can only move to another category.

If you may not change the record or link it to the new parent, a message says so.

### Same company only, Same location only {#same-only}

Both are on at first, because an asset and its parts are usually in one place. Switch them off to choose a parent elsewhere. A note
then reminds you that the asset keeps its own location and company.

### Groups {#group-parent}

The parent of a group is its category. Changing it is the way to move a group with a wrong category: its **Category** changes, not the
category of the assets it already has.

### Business units {#business-unit-parent}

Moving a business unit changes who can see its records and which roles apply. That is why you confirm it a second time with
**Move business unit**. The top business unit can't be moved, no other can become a top one, and disabled units aren't offered as a
parent. See [Business units](systemuser.md#business-units).

## Guides {#guides}

- [Assets guide](../guides/assets/index.md){#hierarchy-explorer-assets-guide}
- [Master data guide](../guides/master-data/index.md){#hierarchy-explorer-master-data-guide}
