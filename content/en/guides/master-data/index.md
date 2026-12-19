---
title: Master data guide
area: master-data
order: 10
---

This guide is for the administrator who sets up the master data that everything else in Asset Insider uses: the
[companies](../../topics/account.md), the [people](../../topics/contact.md), the [locations](../../topics/ai_location.md) and
their tree, and the [categories and groups](../../topics/ai_group.md) that sort assets and items. Assets, items, transfers and
work orders all point to these records, so set them up first and in this order.

## Before you start {#before}

- You need the right to create companies, people, locations, categories and groups. Linking people to users needs the
  *System Administrator* or *AI - Asset Insider Manager* role.
- Set up the **Roles** in the **Settings** area first: every person needs a **Main Role**. See
  [Find the settings](../administration/index.md#settings-area).
- Sketch your location tree on paper, for example *Branch → Office Floor → Server Room*, and your categories, for example
  *Fleet & Equipment → Vehicles → Trucks & Trailers*.
- Ask IT which business unit each site belongs to: a location's business unit decides who sees it and its assets. See
  [Business units](../../topics/systemuser.md#business-units).

## The order of the set-up {#order}

| Step | Why first |
|---|---|
| 1. [Companies](#companies) | locations and people belong to a company |
| 2. [People](#people) | every location needs a **Primary Contact** |
| 3. [Locations](#locations) | assets and items are kept at a location |
| 4. [Categories and groups](#categories) | every asset and item belongs to a group |

You can also add a missing company or person on the way: in a lookup, select **+ New**.

## Add your companies {#companies}

Start with your own organisation, then the vendors, service providers and logistics companies you work with.

1. In the **Main Menu**, open **Stakeholders → Companies** and select **New**.

   ![The Companies list](img/companies.png)

2. Fill in **Company** (the name) and **Company Type**, for example *Internal* for your own organisation or *Vendor*.
3. Optionally add the **Tax/VAT ID**, **Parent Company**, **Primary Contact**, the address and **Website**. The **Tax/VAT ID**
   must be unique.
4. Select **Save**.

The saved company lists its **Locations** and **People**; the tabs show its **Associated Assets**, **Associated Items** and
**Map**.

![A company with its locations and people](img/company.png)

A group of companies is a tree: fill in **Parent Company** on each subsidiary. More in [Companies](../../topics/account.md).

## Add the people {#people}

People are everyone who works with your assets – technicians, managers, requesters and contacts at your vendors. A person doesn't
need to be a user of the app.

1. Open **Stakeholders → People** and select **New**.
2. Fill in **First Name**, **Last Name** and **Main Role**, for example *Branch Manager*.
3. Fill in **Company** and **Email**; optionally **Phone**, the address and **Manager**.
4. Select **Save**. The **Main Role** is added to the person's **Roles**; add more roles there when the person does more than
   one job.

![A person with main role, company, manager, system user and roles](img/person.png)

When the person uses the app, link them to their user in **System User**: the assets they are assignee of are then owned by that
user. To link many people at once, select them in the **People** list and choose **Associate User**. A person is matched to the
user whose sign-in name is the person's **Email**; the result lists who could not be matched.
<!-- CHECK: Associate User matches the email to the user's domainname (sign-in name), not to the user's primary email. -->

More in [People](../../topics/contact.md).

## Build the location tree {#locations}

Create the locations from the top down, so each one can name its parent.

1. Open **Stakeholders → Locations** and select **New**.
2. Fill in:
   - **Location** (the name) and optionally a **Location Code**, for example *KTA-011-WH*;
   - **Company** – usually your own organisation;
   - **Location Behavior** – *Physical* for a real place, *Functional* for a role such as *In repair*;
   - **Location Type** – for example *Office*, *Warehouse*, *Store* or *Server Room*;
   - **Primary Contact** – the person responsible.
3. For every location below the top level, choose the **Parent Location**.
4. Add the address, and **Latitude** and **Longitude** to place the location on the
   [map](../../topics/asset-insider-map.md). They are not looked up from the address.
5. Select **Save**.

![A warehouse with its parent location and its child locations](img/location.png)

**Child Locations** on the form lists the locations below. To see the whole tree, select **Hierarchy**: the
[Hierarchy Explorer](../../topics/hierarchy-explorer.md) shows the location with everything above and below it. There you can
also move a location to another parent with **Change parent…**.

![The location tree in the Hierarchy Explorer](img/location-hierarchy.png)

**Business Unit** shows which business unit the location belongs to; the assets at the location take the same business unit.
<!-- CHECK: how an admin changes a location's business unit (field is read-only on the form – by assigning the location?). -->

When the place is itself managed as an asset, for example a building with its own maintenance, tick **Is an Asset** and choose
the **Asset**. More in [Locations](../../topics/ai_location.md).

## Set up categories and groups {#categories}

Categories are the broad classes, groups the kinds of things within them. Every asset and item belongs to one group, and every
group to one category.

1. Open **Assets → Categories** and select **New**.
2. Fill in **Category**, optionally **Category Code** and **Description**.
3. For a sub-category, choose the **Parent Category**.
4. Select **Save**. Repeat until your category tree is complete.

![A category with its parent category and its groups](img/category.png)

The category form also collects what you set up per category, for example its **Parameters**, **Failure Types** and
**Approval Policies**.

### Add the groups {#groups}

1. Open **Assets → Groups** and select **New**.
2. Fill in **Group** and **Category**.
3. Choose the **Group Type**:
   - *Assets* – for things you track one by one, for example a truck model;
   - *Items* – for spare parts, consumables and tools kept in stock; then choose the **Item Type** (*Spare parts*,
     *Consumables* or *Tools*) and the **Unit Of Measure**.
4. Optionally add **Group Code**, **Group Photo**, the manufacturer's details (**OEM Name**, **OEM Description**),
   **Unit Price**, the **Warranty Service Provider** and **Default Warranty Duration (in months)**.
5. Select **Save**. **Group Type** and **Item Type** can't be changed afterwards.

![An item group: group type, item type, unit of measure and category](img/group.png)

On an asset group, add the **Parameters** its assets get and the **Compatible Products**. **Vendors** lists the companies that
supply the group. What assets take from their group and category is in
[Categories and groups](../../topics/ai_group.md#inheritance).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A location can't be saved: **Primary Contact** is required | Add the person first (see [Add the people](#people)), or select **+ New** in the lookup. |
| A person can't be saved: **Main Role** is required | The role is missing. Add it under **Roles** in the **Settings** area. |
| The **Tax/VAT ID** is refused | Another company already has it. Search for that company – it may be a duplicate. |
| A location is missing from the tree | Its **Parent Location** is empty or wrong. Fix it on the form or with **Change parent…** in the Hierarchy Explorer. |
| A record is marked **Loop** in the Hierarchy Explorer | It is one of its own ancestors. Give it another parent. |
| The wrong **Group Type** or **Item Type** | They can't be changed. Create a new group, move the assets or items to it, and deactivate the old group. |
| **Associate User** reports people it could not match | Check that the person's **Email** is the user's sign-in name, or fill in **System User** by hand. |
| Users don't see a location or its assets | The location is in another business unit. See [Business units](../../topics/systemuser.md#business-units). |
