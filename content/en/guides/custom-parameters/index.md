---
title: Custom parameters guide
area: custom-parameters
order: 10
---

This guide shows how to record your own information on assets, companies, locations and people: you create a parameter,
give it to the right records – through groups and categories, or one by one – and fill in its values. The examples use a
dynamic parameter, *Battery Health*, that a fleet team reads every month on its ride-on mowers. The reference is in
[Parameters](../../topics/ai_parameter.md).

## Before you start {#before}

- Setting up parameters needs access to the **Settings** area. Creating and associating them needs the right to create and
  change parameters; buttons you can't use are greyed out, and their tooltip says why.
- Decide what you want to record:
  - which tables need it – assets, companies, locations and/or people;
  - *Static* (one value you change when needed) or *Dynamic* (a series of readings over time, such as operating hours);
  - its type and unit, and whether it is mandatory;
  - for assets: which groups or categories get it.
- **Create Column** adds a real column to the tables, and tables have a limit on columns. Ask your support team before you
  turn it on.

## Create a parameter {#create}

1. Switch the area to **Settings** and open **Parameters → Parameters**. The list shows every parameter with its type,
   behavior, tables and associations.

   ![The Parameters list in Settings](img/parameters-list.png)

2. Select **New**. The **New parameter** page opens on its **Details** tab.
3. Under **General**, fill in:
   - **Name** – unique;
     <!-- CHECK: the topic says "letters, digits and spaces; no special characters", but neither the page nor the plug-ins refuse other characters (CreateAttribute only strips them from the column schema name). -->
   - **Behavior** – *Static* or *Dynamic*. A dynamic parameter is always a *Number*;
   - **Type** – *Date*, *Number*, *Text*, *Yes/No*, *Dropdown*, *Relation* or *Calculation*. For a *Relation*, choose the
     **Relation Type** too: *Company*, *Location*, *Person* or *Asset*;
   - optionally **Display Order** (the order on a record's **Parameters** tab) and **Description** (shown as the tooltip);
   - a default value, for the type you chose;
   - for a number, the **Unit Of Measure** – select **+** to add a unit that isn't in the list;
   - for a dynamic parameter, the **Target Value** its readings are compared with.
4. Under **Configuration**, choose **Applicable For** – the tables: *Asset*, *Company*, *Location* and/or *Person* – and,
   if you need it, **Create Column**. Then set, in the row of each table you ticked:
   - **Mandatory** – every record of that table must have a value;
   - **Apply To New** – new records of that table get the parameter by themselves.
5. Select **Save**. The page shows **Parameter created.**

![A parameter's Details tab: General and Configuration](img/parameter-details.png)

Name, behavior, type, relation type and **Create Column** can't be changed after the parameter is created. A table can be
added to **Applicable For** later, but not removed.

- A *Dropdown* parameter gets its list under **Dropdown options** once it is saved: select **New option** for each value,
  then choose the default. See [Dropdowns and units](../../topics/ai_parameter.md#options).
- A *Calculation* works out its value from a **Left side** and a **Right side** – each another parameter or a value – and
  an **Operator**. See [Calculations](../../topics/ai_parameter.md#calculation).

## Give assets the parameter through groups and categories {#groups}

Asset parameters usually come from the asset's group or category. A link from a parameter to a group or category is an
association: it starts as a draft, and nothing reaches the assets until you activate it.

1. On the parameter, open the **Assets** tab. It shows **Associated categories**, **Associated groups** and
   **Associated assets**.
2. Select **Associate** on **Associated groups** (or on **Associated categories**).
3. In the panel, set:
   - **Apply to current assets** – give the parameter to the assets already in the group;
   - **Apply to new assets** – give it to assets added to the group later, or moved to it;
   - **Mandatory** – the assets of this group must have a value;
   - for categories, **Associate Child Categories** – include the child categories;
   - the default value for these assets.
4. Choose the groups and select **Save draft**. The new rows have the status *Draft*.

   ![The Associate groups panel: the association settings and the groups to choose](img/associate-groups.png)

5. Select **Activate associations** in the parameter's ribbon and confirm with **Activate**. The activation runs in the background; the tab shows what runs
   and updates when it has finished. The rows become *Active*, and the group's assets appear under **Associated assets**.

![The Assets tab: the associated categories, groups and assets](img/associations.png)

A draft row can be changed with **Edit** or removed with **Delete**. An active row can only be changed: **Apply to current
assets** and **Associate Child Categories** stay as they were. Select several rows to edit them together.

To give the parameter to single assets, select **Associate** on **Associated assets** and choose them, up to
300 at a time.

A group wins over a category for the same parameter. Values the assets already have are never overwritten. More in
[Link parameters to groups and categories](../../topics/ai_parameter.md#groups-categories).

## Start from a group or category {#from-group}

You can do the same from the other side: open the group or category and its **Parameters** tab.

1. Select **Add parameters**, choose the parameter, set the association settings and save. Repeat it for each parameter.
2. Open the parameter and select **Activate associations** in its ribbon.

![The Parameters tab of a group](img/group-parameters.png)

Activating a parameter activates all its draft associations, also those of other groups and categories.

**Edit** with several rows selected saves every setting in the panel to all of them, so check each one before you save.

## Give companies, locations and people the parameter {#records}

The parameter's tabs **Companies**, **Locations** and **People** each list the records that have the
parameter, with their **Current value**.

- **Associate** – choose the records and select **Associate**. Large selections run in the background.
- **Associate all** – give the parameter to every active record of that table, in the background.
- With **Apply To New** ticked under **Configuration**, records created later get the parameter by themselves.

## Fill in values {#values}

1. Open the asset, company, location or person and its **Parameters** tab. Each parameter is a field, in **Display Order**.
2. Type or choose the value. It is saved at once; **Saved** shows next to the commands.
3. To add a parameter the record doesn't have yet, select **New parameter**, choose the **Parameter** and save.

![The Parameters tab of an asset](img/asset-parameters.png)

- A mandatory parameter is marked as required, with **Required for this group** or **Required for this category** when its
  group or category asks for it.
- Use **⋯** to deactivate a value you no longer need. The view menu shows the **Active** or **Inactive** values; the search
  box filters them by name.
- While a mandatory parameter has no value, the record's form shows a warning with the parameter's name, and changes to
  the record can't be saved.

## Record readings {#readings}

A dynamic parameter isn't typed in: it takes readings.

1. On the **Parameters** tab, select **+** (**Add reading**) next to the parameter.
2. In the panel that opens, enter the **Value** and, when it wasn't taken just now, the **Date**.
3. Select **Save and Close**.

![The panel to add a reading: date and value](img/add-reading.png)

The field shows the last reading. Select **Show details** to see the trend chart against the **Target**, the **Sum**,
**Avg**, **Min** and **Max**, and the **Recent readings**.

![A dynamic parameter's details: the trend against the target, the totals and the recent readings](img/readings.png)

The totals are recalculated on a schedule, so a new reading can take a while to reach them. More in
[Readings](../../topics/ai_parameter.md#readings).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| The assets of a group don't have the parameter | The association is still *Draft*. Open the parameter and select **Activate associations**. |
| A new asset doesn't get the parameter | Check that the group or category association has **Apply to new assets** set to *Yes* and is *Active*. |
| **An association process is running for this parameter in the background** | Wait until it has finished – the tab updates by itself – and try again. |
| **A parameter with this name already exists** | Choose another name, or use the existing parameter. |
| **A saved value can't be removed from Applicable For** | A table, once saved, stays. Deactivate the values you no longer need on the records. |
| A form warns that a required parameter has no value | Fill in the value on the **Parameters** tab, or add a reading for a dynamic parameter. |
| A field or button is greyed out | You don't have the right for it; the tooltip says which. Ask your administrator. |
