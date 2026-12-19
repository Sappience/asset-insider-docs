---
title: Locations
keys: [ai_location]
area: master-data
order: 30
---

A location is a place where assets and items are kept: a site, a building, a warehouse, a room. Open locations from
**Stakeholders → Locations**.

## Create a location {#create}

1. Open **Locations** and select **New**.
2. Fill in:
   - **Location** (the name) and optionally **Location Code**;
   - **Company** – the company the location belongs to;
   - **Location Behavior** – *Physical* (a real place) or *Functional* (a role, for example *In repair*);
   - **Location Type** – for example *Warehouse*, *Office*, *Room* or *Production Plant*;
   - **Primary Contact** – the person responsible.
3. Optionally choose a **Parent Location** and add the address, phone and email.
4. Select **Save**.

## Location tree {#hierarchy}

**Parent Location** builds a tree, for example *Site → Building → Floor → Room*. **Child Locations** lists those below.
Select **Hierarchy** to see the tree in the [Hierarchy Explorer](hierarchy-explorer.md). An asset's criticality depends on its
location, so moving a location to another parent recalculates it for the assets there.

## Coordinates {#coordinates}

Enter **Latitude** and **Longitude** to place the location on the [map](asset-insider-map.md); they are not looked up from the
address. Assets without their own coordinates are shown at their location's position, and assets received at the location take
its coordinates.

## Business unit {#business-unit}

The location's business unit decides who sees it. Assets at the location take the same business unit, so the people of that
business unit see them too.

## A location that is also an asset {#is-asset}

Tick **Is an Asset** when the place is itself managed as an asset – for example a building with its own maintenance. The
location and the asset are then linked one to one; untick it to remove the link.

## On the location form {#form}

- **People**, **Approval Policies** and **Purchase Orders** shipped here.
- **Associated Assets** and **Associated Items** – what is at the location.
- **Parameters**, **PPM**, **Warranty** and **Map** tabs.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#ai-location-master-data-guide}
