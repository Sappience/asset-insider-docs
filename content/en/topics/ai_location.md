---
title: Locations
keys: [ai_location]
area: master-data
order: 30
shape: setup
---

A location is a place where assets and items are kept: a site, a building, a warehouse, a room. Open locations from
**Stakeholders → Locations**.

## What it is for {#purpose}

Locations answer the question *where is it* – and much more follows from the answer. The location of an asset decides who sees it,
who approves its orders, how critical it is and where it appears on the map. Stock is counted per location, assets are moved from
one location to another, and inventory checks are done location by location.

Typical uses:

- **Offices and buildings** – a head office with its floors and rooms, so a printer is found without a phone call.
- **Warehouses and stores** – each has its own stock and its own responsible person.
- **Vehicles and other moving places** – a service van that carries tools and parts is a location and an asset at once.
- **Stages instead of places** – a location *In repair* or *To be sold* collects assets that wait for the same thing.

**AI - Asset Insider Manager** and **AI - Master Data Manager** create and change locations. Step by step:
[Build the location tree](../guides/master-data/index.md#locations).

## What it affects {#effects}

- **Who sees assets, items and orders** – they take the location's [business unit](#business-unit).
- **Where received assets go** – an asset received at the location gets its company, coordinates and business unit. From a purchase
  order it also gets the location's **Primary Person** as assignee.
- **Approvals** – an [approval policy](ai_approvalpolicy.md#matching) for the location comes before a general one.
- **Criticality** – an asset's rating depends on its location and its category. See
  [Criticality matrix](criticality-matrix.md#matching).
- **Maintenance** – [maintenance plans](maintenance-plan.md) can be made for locations as well as for assets.
- **What can be handed out** – a person gets [equipment](contact.md#equipment) only from the locations they are linked to.

## In detail: what a location is {#details}

### Location and Location Code {#create}

The name and, optionally, your own code. Room and floor names repeat from building to building, so a code such as *HQ-02-114* makes
a location clear in lists and lookups. You can search by both.

### Location Behavior {#behavior}

- *Physical* – a real place.
- *Functional* – a role, for example *In repair*. Use it when it matters what the assets are there for, not where they stand.

### Location Type {#type}

What kind of place it is: *Production Plant*, *Construction plant*, *Warehouse*, *Store*, *Office*, *Office Parking*, *Office
Shared Space*, *Room*, *Server Room*, *Facility* or *Other*. It is for finding and grouping: you can search by it and filter the
[Hierarchy Explorer](hierarchy-explorer.md) with it.

### Company {#company}

The [company](account.md) the location belongs to. An asset that is received or transferred here gets this company, so the choice
also decides on whose books the asset appears.

### Primary Person {#primary-person}

The [person](contact.md) responsible for the location. It is required, because Asset Insider needs a name when nobody else is
known:

- assets received from a purchase order get this person as **Assignee**;
- a new [inventory check](ai_inventorycheck.md) of the location starts with this person.

Choose someone who is really there. When the person leaves, change it here first, then hand over the assets they are assignee of.

### Address, phone and email {#address}

Where the location is and how to reach it, for deliveries and for visits.

## In detail: the tree and the map {#tree-map}

### Location tree {#hierarchy}

**Parent Location** builds a tree, for example *Site → Building → Floor → Room*. **Child Locations** lists those below.
Select **Hierarchy** to see the tree in the [Hierarchy Explorer](hierarchy-explorer.md), with the number of assets at each level.

Go as deep as people really look for things. If nobody can say which room an asset is in, stop at the floor.

An asset's criticality depends on its location, so moving a location to another parent recalculates it for the assets there, when a
criticality matrix is active. Assets and stock stay at their own location: they move with it in the tree.

### Coordinates {#coordinates}

Enter **Latitude** and **Longitude** to place the location on the [map](asset-insider-map.md); they are not looked up from the
address. Assets without their own coordinates are shown at their location's position, and assets received at the location take
its coordinates.

## In detail: business unit {#business-unit-details}

### Business unit {#business-unit}

The location's business unit decides who sees it. Assets at the location take the same business unit, so the people of that
business unit see them too. The same goes for its stock and for the orders of the location, for example transfer orders, purchase
orders, inventory checks and work orders. When an asset moves to a location of another business unit, it moves to that business
unit.

Choose the **Business Unit** when you create the location: on a saved location the field is read-only. See
[Business units](systemuser.md#business-units).

## In detail: a location that is also an asset {#location-asset}

### Is an Asset {#is-asset}

Tick **Is an Asset** when the place is itself managed as an asset – for example a building with its own maintenance. The
location and the asset are then linked one to one; untick it to remove the link.

- **Asset** is required and names the asset. The asset is marked as a location automatically – see
  [Is Location](ai_asset.md#is-location).
- When you choose an asset that was linked to another location, that location loses its link.
- Unticking asks you to confirm.

The two records keep their own tasks: assets and stock are kept *at the location*; value, warranty, costs and work orders belong *to
the asset*. The view *Location is an Asset* lists them.

## In detail: the location form {#form}

### People {#people}

The people linked to the location. The link decides what they can be given as equipment, and which assets a quick action can assign
to them. See [Locations of a person](contact.md#locations).

### Approval Policies and Purchase Orders {#policies-orders}

**Approval Policies** lists the policies made for this location. **Purchase Orders** lists the orders shipped here.

### Associated Assets and Associated Items {#associated}

What is at the location. The lists show only what is registered here, not at the locations below. For the total with everything
below, use the [Hierarchy Explorer](hierarchy-explorer.md).

### Parameters {#parameters}

The location's [custom parameter](ai_parameter.md) values, for example its floor area or number of workplaces. A new location gets
the parameters that are set up to apply to new locations.

### PPM {#ppm}

The [maintenance plans](enrollments.md) the location is enrolled in, for example a yearly fire safety inspection.

### Warranty {#warranty}

For a place that has a warranty of its own, for example a new building: the start, duration, end and days left, the
**Warranty Service Provider** and the agreements. It works as for an asset – see [Warranties](ai_warranty.md#coverage).

### Map {#map}

The location and its assets on the [map](asset-insider-map.md).

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#ai-location-master-data-guide}
