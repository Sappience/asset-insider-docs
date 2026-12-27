---
title: Categories and groups
keys: [ai_group, ai_category]
area: master-data
order: 10
shape: setup
---

Categories and groups sort what you manage. Open them from **Assets → Categories** and **Assets → Groups**.

## What it is for {#purpose}

A **category** is a broad class (for example *Vehicles*); a **group** is a kind of thing within it (for example *Delivery van
X200*). Every asset and every item belongs to one group, and every group belongs to one category.

They are more than labels. What you set up once on a category or a group applies to everything in it: which parameters an asset has,
how critical it is, which failures can be reported, who approves its purchase, how it is maintained. With good categories and
groups, a new asset is set up correctly the moment its group is chosen.

Typical uses:

- **Standard equipment** – the group *Laptop 14"* holds the model's photo, price, vendor and warranty. Every purchase starts with
  the right values.
- **Different rules for different classes** – vehicles need a mileage and an inspection date, buildings a floor area. Each category
  brings its own parameters.
- **Reporting** – costs, failures and stock are compared by category, then by group.
- **Stock** – filters, cables and drills are groups of items, with their unit of measure.

**AI - Asset Insider Manager** and **AI - Master Data Manager** create and change categories and groups. Step by step:
[Set up categories and groups](../guides/master-data/index.md#categories).

## What it affects {#effects}

### What assets get from their group and category {#inheritance}

- **Parameters** – a new asset, or an asset moved to another group, gets the parameters set up for its group and category,
  with their default values. The group's setting wins over the category's. See [Parameters](ai_parameter.md#groups-categories).
- **Criticality** – from the category (and the location). See [Criticality matrix](criticality-matrix.md#matching).
- **Maintenance plans** – plans set up for a group or category can apply to its new assets. See
  [Maintenance plans](maintenance-plan.md#enrollment-setup-section).
- **Photo and description** – an asset received from a purchase order gets the group's photo and its **OEM Description**.

### What orders and items get from the group {#order-defaults}

| From the group | Goes to |
|---|---|
| **OEM Name** | the name of new items and of purchase order and lease/rent lines |
| **Unit Price** | new items, and the lines of purchase orders, asset requests and budgets, as a suggestion |
| **Warranty Service Provider**, **Default Warranty Duration (in months)** | purchase order and lease/rent lines, as a suggestion |
| **Item Type**, **Unit Of Measure**, **Internal Number** | new [items](ai_item.md) |

A suggestion can be changed on the order. Changing the group later doesn't change orders and items that already exist.

## In detail: categories {#categories}

### Category, Category Code and Description {#category-name}

The name, your own short code and an explanation of what belongs here. The description helps the people who choose a category for a
new group.

### Parent Category {#parent-category}

**Parent Category** builds a tree of categories, for example *IT equipment → Computers → Laptops*; **Child Categories** lists
those below. Select **Hierarchy** to see the tree in the [Hierarchy Explorer](hierarchy-explorer.md).

Keep the tree as deep as your rules differ. A level that has no rules, reports or responsibilities of its own only adds clicks.

An asset's criticality is worked out from its category and location; moving a category to another parent recalculates it for
the assets below, when a [criticality matrix](criticality-matrix.md) is active.

### What is set up per category {#category-setup}

The category form also collects what is set up per category, and lists its assets and items:

| On the form | What it does |
|---|---|
| **Groups** | the groups in the category |
| **Parameters** | the [custom parameters](ai_parameter.md) its assets get |
| **Failure Types** | what can go wrong with its assets; used in failure reports and [work orders](ai_workorder.md#failure-type) |
| **P&L Centers**, **Transaction Types** | how its costs and revenues are classified. See [Costs and revenues](ai_cost.md#setup) |
| **Costs Setup** | the classification used for costs booked automatically. See [Cost setup](ai_cost.md#cost-setup) |
| **Approval Policies** | who approves transactions with its assets. See [Approval policies](ai_approvalpolicy.md#matching) |

### Category views {#category-views}

The list shows all active categories. Switch to the main categories to see only the top of the tree – those without a parent.

## In detail: groups {#groups}

### Group Type {#group-type}

The first decision for a group:

- *Assets* – the group describes assets: things you track one by one, each with its own location, assignee and history.
- *Items* – the group describes spare parts, consumables or tools kept in stock and counted.

Ask yourself whether it matters *which one* it is. For a laptop it does; for a box of screws only the number counts.

**Group Type** and **Item Type** can't be changed after the group is created. The type also decides which fields and tabs the form
shows.

### Item Type and Unit Of Measure {#item-type}

For groups of items, both are required.

| Item Type | For |
|---|---|
| *Spare parts* | parts built into an asset during a repair |
| *Consumables* | things that are used up, for example oil or paper |
| *Tools* | things that are handed out and come back. Only tools can be attached to an [asset](ai_asset.md#attached-tools) or given to a [person](contact.md#equipment) |

**Unit Of Measure** is how the stock is counted, for example pieces or litres.

### Category of a group {#group-category}

Every group belongs to one **Category**. On an asset, only the groups of the chosen category are offered, so a group in the wrong
category can't be found where people look for it.

### Group Code and Group Photo {#group-photo}

**Group Code** is your own short code.

A group photo is copied to the group's assets that have no photo of their own. This happens when you add or change the group photo,
and when assets are received from a purchase order. Assets with their own photo keep it.

### Manufacturer {#oem}

**OEM**, **OEM Name** and **OEM Description** say who makes it and what the manufacturer calls it. On groups of items they are
called **Manufacturer**, **Manufacturer Name** and **Manufacturer Description**.

Write the name as you want to read it on orders: new items, purchase order lines and lease/rent lines are named after it.

### Unit Price {#unit-price}

What one piece usually costs. It is suggested wherever a price is needed – see
[What orders and items get from the group](#order-defaults) – so budgets and requests start from a realistic amount. It is not the
price of the assets you already have: each asset keeps its own **Purchase Price**.

### Default warranty {#default-warranty}

For groups of assets. **Warranty Service Provider** is the company that repairs under warranty, **Default Warranty Duration (in
months)** how long the warranty usually lasts. Both are suggested on new purchase order and lease/rent lines, and from there reach
the asset. See [Warranties](ai_warranty.md#from-purchase-orders).

### Vendors {#vendors}

The companies that supply it. Keep the list complete, so buyers see where the group can be bought.

### Compatible Products {#compatible-products}

Other groups that work with it, for example the docking station for a laptop. For groups of assets.

### Parameters of a group {#group-parameters}

The [custom parameters](ai_parameter.md) its assets get. Set up on the group what is special to this kind of thing, and on the
category what all its groups share. For groups of assets.

### Associated Assets and Associated Items {#associated}

What belongs to the group: its assets, or its items in stock, depending on the group type. The views *Asset Groups* and *Item
Groups* split the list of groups in the same way.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#ai-group-master-data-guide}
