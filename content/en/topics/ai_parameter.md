---
title: Parameters
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
---

Parameters are your own fields: anything you want to record about assets, companies, locations or people that the app has no
field for – a capacity, a licence plate, a meter reading. Set them up in **Settings → Parameters → Parameters**; the values
are on the **Parameters** tab of each record.

## What it is for {#purpose}

A UPS has a capacity and a battery date, a vehicle a licence plate and a mileage, a building a floor area. No app has a field for
everything, and not every asset needs every field: a mileage on a printer only gets in the way.

With parameters you define the field once and decide who gets it: all assets, or only those of a group or category. Everyone then
records the same fact in the same place and in the same unit, and required facts are not forgotten. The values can also drive the
work: a maintenance plan can follow a mileage, and a criticality rating can use a repair time. Without parameters such facts end up
in notes and spreadsheets, where nobody can filter, compare or act on them.

## When to use it {#use-cases}

- **Facts that differ by kind of asset** – laptops need a memory size, vehicles a licence plate. You
  [associate](#groups-categories) each parameter with its group or category, and an asset shows only what fits it.
- **A meter or a measurement** – operating hours or a temperature are reported again and again. A [dynamic](#behavior) parameter
  keeps every [reading](#readings), shows the trend and compares it with a target.
- **Facts that must be complete** – every building needs a fire safety certificate date. A [mandatory](#mandatory) parameter
  reminds people until it is filled in.
- **A result from other values** – the load of a UPS as a share of its capacity. A [calculation](#calculation) works it out and
  keeps it up to date.
- **Maintenance by usage** – a [maintenance plan](maintenance-plan.md) services vehicles every 10,000 km of the reported mileage.

First look whether the record already has a field for it: a serial number, a purchase date or a condition needs no parameter. To
rate how critical an asset is, use the [Criticality Matrix](criticality-matrix.md); a parameter can feed it.

How to do it, step by step: [Custom parameters guide](../guides/custom-parameters/index.md).

## How it works {#how-it-works}

### Definition, association and value {#setup}

Three things work together:

| | What it is | Where |
|---|---|---|
| Parameter | the definition: name, type, unit, who can have it | **Settings → Parameters → Parameters** |
| Association | the rule that gives the parameter to the assets of a group or category | the parameter's **Assets** tab, or the **Parameters** tab of the group or category |
| Value | what is recorded for one asset, company, location or person | the **Parameters** tab of the record |

A record has at most one value of each parameter. A dynamic parameter keeps its readings under that one value.

### How a record gets a parameter {#ways}

- **By its group or category** – assets only, through an [active association](#activate).
- **When it is created** – when the parameter's [Apply To New](#apply-to-new) is on for that kind of record.
- **By choosing records** – **Associate** on the parameter's page gives it to [existing records](#associate-records).
- **By hand on the record** – with [New parameter](#new-parameter), for one record.
- **From other work** – a work order task, an inventory check or a connected device system can [record a value](#other-sources).

Every one of these ways only adds. A value that is there already is never overwritten, and a parameter is never taken away.

### Which setting counts: group, category or parameter {#levels}

The same parameter can be set up on three levels, with different settings. For an asset, the most specific level decides:

| Level | Counts when |
|---|---|
| 1. Group association | the asset's group has an active association with the parameter |
| 2. Category association | the group has none, and the asset's category has one |
| 3. The parameter's own configuration | neither the group nor the category has one |

The level that counts decides everything: the default value, **Mandatory** and **Apply to new assets**. Nothing is filled in from
the level below. So a group association with **Apply to new assets** set to *No* keeps the parameter away from new assets of that
group, even when the category would add it.

Companies, locations and people have no groups or categories here: for them the parameter's own configuration always counts.

### Where the values are used {#used}

- **Maintenance plans** – [triggers](maintenance-plan.md#trigger), conditions and [branches](maintenance-plan.md#branches) can use
  a parameter: a date, a reading, a choice.
- **Criticality** – an [attribute](criticality-matrix.md#source) can take its value from a mandatory number parameter of the
  asset.
- **Work orders and inventory checks** – people record values during the work.
- **Views, filters and reports** – when the parameter has its own [column](#create-column).

## What it changes {#effects}

- **Activating associations** adds the parameter, with its default value, to the assets that don't have it yet
  ([Activate associations](#activate)).
- **Choosing the group or category of an asset** adds the parameters set up for it. Moving an asset to another group doesn't
  remove the old group's parameters.
- **A missing mandatory value** marks the record and stops its form from being saved ([Mandatory](#mandatory)).
- **A new value or reading** recalculates the [calculations](#calculation) that use it, can change the asset's criticality rating,
  and can start the work of a maintenance plan.
- **A parameter with its own column** writes each value to the record's column, and the other way round.

## Who does what {#roles}

### Roles {#permissions}

| Who | Does |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | create and change parameters, dropdown options, units and associations; activate associations; enter values and readings |
| **AI - Master Data Manager** | creates and changes parameters, dropdown options, units and associations; sees the values |
| **AI - Maintenance Agent** | sees the values, and can add a parameter to a record |
| Other roles | see the parameters and values |
| Asset Insider | gives records their parameters, calculates, checks the mandatory ones |

Activating associations and associating records add values, so they need the right to create values. An **AI - Asset Manager**
changes the values in their own business unit and the ones below it. **Create Column** needs a separate right. Without the needed
right, the page is read-only and says so.

## In detail: the parameter {#create}

### The list {#list}

The list shows every parameter with its type, behavior, unit and the tables it applies to. **Associations** counts the assets,
companies, locations and people that have the parameter; a counter is grey when the parameter doesn't apply to that table. The list
shows active and inactive parameters; narrow it with the **Status** filter. Select a name to open the parameter.

The parameter's page has a **Details** tab and, once it is saved, one tab for each table it applies to: **Assets**,
**Companies**, **Locations**, **People**.

### Name and description {#name}

**Name** is unique, also among inactive parameters, and has at most 100 characters. Choose it with care: it can't be changed
later. **Description** is shown as a tooltip where people enter the value – a good place for how to measure it.

### Behavior {#behavior}

| Behavior | Meaning | Example |
|---|---|---|
| *Static* | one value that you change when needed | a capacity, a licence plate |
| *Dynamic* | a series of readings over time; the earlier ones are kept | operating hours, a mileage |

A dynamic parameter is always a *Number*. Choose *Dynamic* when the history matters, not only the current value.

### Type {#type}

| Type | Holds |
|---|---|
| *Date* | a date |
| *Number* | a number, with up to two decimals |
| *Text* | free text |
| *Yes/No* | one of two answers |
| *Dropdown* | one of the [options](#options) you define |
| *Relation* | a link to another record; **Relation Type** says which: *Company*, *Location*, *Person* or *Asset* |
| *Calculation* | a result worked out from [other values](#calculation) |

Prefer a *Dropdown* to a *Text* when the possible answers are known: everyone then uses the same words, and the values can be
filtered and compared.

### Applicable For {#applicable-for}

The tables whose records can have the parameter: *Asset*, *Company*, *Location* and/or *Person*. A table can be added
later, but not removed.

### Unit Of Measure {#unit}

What a number or a calculation is measured in. It is shown next to every value, so nobody has to guess whether a capacity is in
kVA or kW.

### Default value {#default-value}

The value a record starts with when it gets the parameter. Use it when most records have the same value, and leave it empty when a
guess would be worse than no value. A group or category association has its own default, which starts as the parameter's.

A dropdown can have a default once its options are saved. A calculation has none.

### Target Value {#target}

For a dynamic parameter: the value its [readings](#readings) are compared with. It can be changed at any time.

### Display Order {#display-order}

The place of the parameter on the **Parameters** tab of a record. The lowest number comes first; parameters without a number come
last, in alphabetical order.

### Mandatory {#mandatory}

Every record of that table must have a value. **Mandatory** is set for each table under **Configuration**, and for assets also on
each [association](#associations); the [most specific level](#levels) decides.

- On the **Parameters** tab the value is marked as required and can't be emptied.
- While a mandatory parameter has no value, the record's form shows a warning with the parameter's name, and changes on the form
  can't be saved until the value is there. A dynamic parameter needs a reading.
- It checks the parameters the record has. A parameter the record never got is not reported as missing.
- Inactive values and calculations are not checked.

### Apply To New {#apply-to-new}

New records of that table get the parameter by themselves when they are created. It is set for each table under **Configuration**.
For assets of a group or category that has its own association, the association's **Apply to new assets** counts instead.

Existing records are not touched: give them the parameter with [Associate](#associate-records).

### Create Column {#create-column}

**Create Column** also adds the parameter as a real column to the tables it applies to, so it can be used in views, filters and
reports, and in maintenance plans. The column and the parameter value are kept the same: a change in one reaches the other. Values
entered before are copied into the new column, which is created in the background.

Use it for the few parameters you filter or report on, not for all of them: a table can hold only a limited number of columns.
Ask support before you create many. The choice can't be undone.

### What can't be changed later {#locked}

Name, behavior, type, relation type and **Create Column** can't be changed after the parameter is created, and neither can the
sides and the operator of a calculation. The values already recorded would lose their meaning.

The **Unit Of Measure** is only a label next to the value: choose it with care, because the values already recorded are not converted
when it changes.

If one of them is wrong, create a new parameter, and switch off **Apply To New** (and **Apply to new assets** on its
associations) on the other one, so that new records no longer get it.

## In detail: dropdowns and units {#options}

### Dropdown options {#dropdown-options}

A *Dropdown* parameter has its own list of options, under **Dropdown options** once the parameter is saved. Each text can appear
only once in the list. When you delete an option that is the default value, you are warned first.

### Units {#units}

Units are kept in **Settings → Parameters → Unit Of Measures** (name and description); you can also add one with **+** on the
parameter page. All parameters share the list, so use one spelling for each unit.

## In detail: calculations {#calculation}

### The two sides {#calculation-sides}

A *Calculation* parameter works out its value from two sides and an operator (+, −, ×, ÷). Each side is another parameter or a
fixed number, and at least one side is a parameter. Only number parameters can be used, not another calculation.

For a dynamic parameter, choose which figure of its readings to use: last reported, minimum, maximum, sum or average. The
**Formula** is written for you, so everyone can read how the value comes about.

### When it is recalculated {#calculation-update}

The value is worked out again whenever the value or a reading of one of its sides is saved. Nobody can type over it. Both sides
need a value: when the value of one is emptied, the result is emptied too. Dividing by zero also leaves the result empty.

*Example:* a UPS has **Load** (dynamic, in kW) and **Capacity** (static, in kW). A calculation with the last reported load ÷ the
capacity gives 0.72 for a load of 36 and a capacity of 50. With the next reading of 40 it becomes 0.8.

A record that gets the calculation also gets the parameters of its two sides, if it doesn't have them yet.

## In detail: groups and categories {#groups-categories}

### Associations {#associations}

An association gives a parameter to the assets of a [group or category](ai_group.md). You can make it from either side:

- on the parameter's **Assets** tab, with **Associate** under **Associated Categories** or **Associated Groups** – for one
  parameter and several groups or categories;
- on the group's or the category's **Parameters** tab, with **Add parameters** – for one group or category.

Each association has its own settings:

| Setting | Meaning |
|---|---|
| **Default Value** | the value the assets start with; it starts as the parameter's default |
| **Mandatory** | the assets must have a value |
| **Apply to current assets** | add the parameter to the assets that are already in the group or category |
| **Apply to new assets** | add it to assets created in the group or category later, or moved to it |
| **Associate Child Categories** | for a category: include its child categories, at every level |

A [group association wins](#levels) over a category association for the same parameter.

### Draft and active {#association-status}

New associations are saved as drafts with **Save draft**; nothing reaches the assets until you activate them. This lets you set up
all groups first and check them.

| | Draft | Active |
|---|---|---|
| Reaches the assets | no | yes |
| Can be changed | everything | **Default Value**, **Mandatory** and **Apply to new assets**; **Apply to current assets** and **Associate Child Categories** stay as they were |
| Can be deleted | yes | no |

A change to an active association counts from then on. It doesn't change the values the assets already have.

### Changing several at once {#bulk-edit}

You can select several associations and edit them together. The two places work differently:

- on the **parameter's** page only the settings you change are saved;
- on the **group's or category's** tab every setting shown is saved to all the selected ones, also those you didn't touch. The
  switches start with *No* and the default value starts empty, so set each of them before you save.

One default value for several parameters is possible only when they have the same type. Dropdowns, and relations to different
tables, are edited one at a time.

### Activate associations {#activate}

**Activate associations** is on the parameter's own page, not on the group or category. It takes **all** draft associations of the
parameter, also those of other groups and categories, and runs in the background. A message on the page shows how many drafts wait
and when the activation is running.

- With **Apply to current assets**, the assets of the group or category that don't have the parameter get it, with the default
  value of the association. Groups come first, then categories.
- With **Associate Child Categories**, each child category gets its own association with the same settings, unless it already has
  one. You can change it there later.
- Values the assets already have are never overwritten.

While the activation runs, new associations of that parameter have to wait.

### Give it to existing records {#associate-records}

Under **Associated Assets**, and on the **Companies**, **Locations** and **People** tabs, **Associate** gives the parameter to the
records you choose, up to 300 at a time. For companies, locations and people, **Associate all** takes every record that doesn't
have it yet. Large numbers are handled in the background.

The records start with the parameter's default value. Those that already have the parameter are left as they are.

## In detail: values on a record {#record-values}

### The Parameters tab {#values}

The **Parameters** tab of an asset, company, location or person lists its parameter values, in their
[display order](#display-order). Change a value in place – it is saved at once.

A mandatory parameter is marked as required, with **Required for this group** or **Required for this category** when its group or
category asks for it.

### New parameter {#new-parameter}

Adds a parameter the record doesn't have yet. Use it for the exception – one asset with something special. When all assets of a
kind need the parameter, an [association](#associations) saves the work and keeps them the same.

### Deactivate a value {#deactivate-value}

Deactivate a value you no longer need, and show the inactive values with the view **Inactive**. An inactive value is hidden and not
checked as required. It is kept, and you can activate it again.

### Values from other work {#other-sources}

- **Work orders** – a **Custom Parameter** [task](ai_workorder.md#tasks) writes its value to the asset when the order is
  completed.
- **Inventory checks** – values recorded during an [inventory check](ai_inventorycheck.md) are written to the assets when the
  check is completed.
- **Microsoft Intune** – when the integration is set up, device details can fill the parameters you choose
  ([Modules](ai_module.md)).

## In detail: readings {#readings}

### Add reading {#add-reading}

A dynamic parameter gets its values as readings: a value and a date, which is today unless you change it. Each reading is added to
the earlier ones; nothing is overwritten.

The field shows the last reported reading: the one with the latest date. You can add an older reading afterwards; it joins the earlier
ones and doesn't change the last value.

### Show details {#reading-details}

**Show details** shows the readings as a trend chart against the **Target**, for the last days, months or the whole time, with the
sum, average, minimum and maximum. These totals are recalculated on a schedule, so a new reading can take a while to reach them.

Read the figure that fits the parameter: for a mileage the maximum is the current state, for a temperature the average and the
extremes matter, and a sum makes sense only for amounts such as fuel filled in.

## Guides {#guides}

- [Custom parameters guide](../guides/custom-parameters/index.md){#ai-parameter-custom-parameters-guide}
