---
title: Categories and groups
keys: [ai_group, ai_category]
area: master-data
order: 10
---

Categories and groups sort what you manage. A **category** is a broad class (for example *Vehicles*); a **group** is a kind of
thing within it (for example *Delivery van X200*). Every asset and every item belongs to one group, and every group belongs to
one category. Open them from **Assets → Categories** and **Assets → Groups**.

## Categories {#categories}

- **Category**, **Category Code** and **Description**.
- **Parent Category** builds a tree of categories; **Child Categories** lists those below.

The category form also collects what is set up per category: its **Groups**, **Parameters**, **Failure Types**,
**P&L Centers**, **Transaction Types**, **Approval Policies** and **Costs Setup**, and lists its assets and items.

An asset's criticality is worked out from its category and location; moving a category to another parent recalculates it for
the assets below.

## Groups {#groups}

1. Open **Groups** and select **New**.
2. Fill in **Group**, **Category** and **Group Type**:
   - *Assets* – the group describes assets;
   - *Items* – the group describes spare parts, consumables or tools kept in stock; choose the **Item Type** and the
     **Unit Of Measure**.
3. Optionally add **Group Code**, **Group Photo**, the manufacturer (**OEM**, **OEM Name**, **OEM Description**),
   **Unit Price**, the **Warranty Service Provider** and **Default Warranty Duration (in months)**.
4. Select **Save**.

**Group Type** and **Item Type** can't be changed after the group is created.

On the group form:

- **Vendors** – the companies that supply it.
- **Compatible Products** – other groups that work with it.
- **Parameters** – the [custom parameters](ai_parameter.md) its assets get.
- **Associated Assets** or **Associated Items** – what belongs to the group.

A group photo is copied to the group's assets that have no photo of their own.

## What assets get from their group and category {#inheritance}

- **Parameters** – a new asset, or an asset moved to another group, gets the parameters set up for its group and category,
  with their default values. See [Parameters](ai_parameter.md#groups-categories).
- **Criticality** – from the category (and the location).
- **Maintenance plans** – plans set up for a group or category can apply to its new assets.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#ai-group-master-data-guide}
