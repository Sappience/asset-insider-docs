---
title: Map
keys: [asset-insider-map]
area: assets
order: 30
---

The map shows your assets and locations on a map. Open it from **Overview → Map**, or from the **Map** tab of a location,
company, business unit, group, category or asset to see only theirs. The map is available when your administrator has set up
the Maps module (Azure Maps or Google Maps).

## What it is for {#purpose}

A list tells you what you have; the map tells you where it is. You see how your assets are spread over sites and regions, where
the critical or broken ones are, and what is close to each other. That helps when you plan visits, send a technician, or decide
where equipment is missing.

## When to use it {#use-cases}

- **Planning a round** – a technician sees which assets near the next job also have an open work order.
- **Finding the risks** – the pins are coloured by criticality, so sites with many critical assets stand out.
- **Broken equipment in a region** – colour the pins by condition and zoom in.
- **Getting there** – find the UPS by its serial number and get directions to it.
- **Checking the addresses** – a building in the wrong city, or with no coordinates, is easy to spot.

Use something else to see where assets were before ([timeline](asset-timeline.md)), or to follow the structure of sites,
buildings and rooms ([Hierarchy Explorer](hierarchy-explorer.md)).

How to do it, step by step: [Analysis guide](../guides/analysis/index.md#map).

## How it works {#how-it-works}

### Where assets appear {#positions}

- An asset with its own latitude and longitude appears at that spot.
- An asset without them appears at its location's coordinates, marked as an approximate position.
- An asset whose location has no coordinates isn't on the map. It is counted under **Without position**.

Locations get their coordinates from **Latitude** and **Longitude** on the [location](ai_location.md#coordinates).

### Filter and colour {#filter}

- Filter the assets or the locations in the [list](#list): the column headers' **Filter by**, or **Edit filters** for more
  conditions. The map follows the filters and shows only the matching records.
- The active filters appear as chips above the map. Select ✕ on a chip to remove that filter, or **Reset view** to go back to
  the start.
- The first ribbon button shows assets, locations or both. **Colour by** colours the asset pins by **Availability**,
  **Condition** or **Criticality rating**; **Legend** shows what the colours mean. Nearby pins are grouped into clusters; zoom
  in to split them.
- **Search** finds an asset by its serial number or internal number, or a place by its address.

### The asset list {#list}

**Show list** opens a list beside the map. It shows the assets – and, on its second tab, the locations – in the part of the map
you see. Select a row to go to it on the map; double-click it to open it. Drag the list's edge to resize it.

Step by step: [Work with the map list](../guides/analysis/index.md#map-list).

### From a pin {#pin}

Select a pin to:

- **Open** the asset or location;
- **Create work order** for the asset, if you may create work orders;
- get **Directions** to it.

## What it changes {#effects}

Nothing. The map only shows data: you can't move an asset by dragging its pin. An asset changes its place on the map when its
coordinates or its location change, for example with a [transfer order](ai_transferorder.md).

**Create work order** only opens a new [work order](ai_workorder.md#create) for the asset. Nothing is created until you save it.

## Who does what {#roles}

| Who | Does |
|---|---|
| Everyone with access to the map | sees the assets and locations their security role lets them read |
| People who may create work orders | create one from a pin |
| Administrator | sets up the [Maps module](ai_module.md#modules) and gives access to the map |

## In detail: positions and counts {#details}

### Own position or the location's {#own-position}

Give an asset its own coordinates when it stands somewhere outside a building or on a large site: a pump, a charging station, a
generator. For laptops and printers the location is enough. They all appear on the same spot, and move on the map when they get
another location.

Several assets on one spot share a pin; select it to see them in a list.

### Which assets and locations are shown {#shown}

Active assets that have a category, and active locations with coordinates. On a **Map** tab only those of the open record: for a
location its own assets, for a company, business unit, group or category theirs. The tabs of a group, category and asset show no
locations.

### The counts above the map {#counts}

**Overview → Map** counts what the map shows after your filters:

| Count | Means |
|---|---|
| **Assets**, **Locations** | shown on the map |
| **With work order** | assets with a work order that is *Scheduled* or *In Progress* |
| **On location position** | assets shown at the coordinates of their location |
| **Without position** | assets that can't be shown, because neither they nor their location has coordinates |

A high number under **Without position** means that locations lack coordinates. Fill them in on the locations: one change brings
all assets of that location onto the map.

## In detail: colours and search {#colour-details}

### Colour by {#colour-by}

| Choice | Use it to see |
|---|---|
| **Criticality rating** | where a failure would hurt most: low, medium and high [criticality](criticality-matrix.md#rating), or no rating |
| **Condition** | where assets are faulty or broken |
| **Availability** | what is in use, ready or in repair |
| **None** | only the places |

The map starts with **Criticality rating**. High is a rating of 7 or more, medium from 4. If the pins have no such colour, the
assets have no rating yet.

### Legend {#legend}

Explains the pins: an asset, an asset with a work order, an approximate position, a location and a group of assets, with the
colours you chose.

### Search {#search}

Type the whole serial number or internal number and press Enter: the map goes to the asset. If your filters hid it, they are
cleared so you can see it. Anything else is searched as an address and marked on the map – for example to see which assets are
near a customer.

### What the map remembers {#remembered}

Your choice of assets and locations, colours, legend and the width of the list. The list is closed whenever you open the map.

## In detail: list and pin {#list-details}

### List {#list-area}

The list follows the map: zoom in to one city and it shows only the assets there. **Edit columns** adds more columns. On a
**Map** tab the list stands below the map.

### Create work order {#work-order}

You need to be allowed to create work orders for that asset. Otherwise you get *You don't have permission to create a work order
for this asset.*

### Messages {#messages}

| You see | Means |
|---|---|
| *The map is not set up.* | there is no active Maps module |
| *The map key is missing on the Maps module.* or *The map provider rejected the key on the Maps module.* | an administrator has to correct the key |
| *You don't have access to the map settings.* | your security role lacks access to the map |
| *Locations are hidden* | you may not read locations; assets without coordinates of their own are then missing too |
| *Open work orders aren't shown* | you may not read work orders |

## Guides {#guides}

- [Analysis guide](../guides/analysis/index.md){#asset-insider-map-analysis-guide}
