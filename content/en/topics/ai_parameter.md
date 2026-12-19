---
title: Parameters
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
---

Parameters are your own fields: anything you want to record about assets, companies, locations or people that the app has no
field for – a capacity, a licence plate, a meter reading. Set them up in **Settings → Parameters → Parameters**.

## Create a parameter {#create}

Select **New**; the parameter page opens on its **Details** tab. Under **General**:

- **Name** – unique.
- **Behavior**:
  - *Static* – one value that you change when needed;
  - *Dynamic* – a series of readings over time, for example operating hours. A dynamic parameter is always a *Number*.
- **Type** – *Date*, *Number*, *Text*, *Yes/No*, *Dropdown*, *Relation* or *Calculation*. For a *Relation*, the
  **Relation Type** says what it points to: *Company*, *Location*, *Person* or *Asset*.
- **Applicable For** – *Asset*, *Company*, *Location* and/or *Contact* (people). A table can be added later, but not removed.
- **Unit Of Measure** for numbers, a default value and, for a dynamic parameter, the **Target Value** its readings are compared
  with.

Under **Configuration**, each table you ticked has a row:

- **Mandatory** – every record of that table must have a value;
- **Apply To New** – new records of that table get the parameter by themselves.

Name, behavior, type, relation type, unit and **Create Column** can't be changed after the parameter is created.

**Create Column** also adds the parameter as a real column to the tables it applies to, so it can be used in views, filters and
reports. The column and the parameter value are kept the same.

## Dropdowns and units {#options}

- A *Dropdown* parameter has its own list of options, under **Dropdown options** once the parameter is saved.
- Units are kept in **Settings → Parameters → Unit Of Measures** (name and description); you can also add one with **+** on the
  parameter page.

## Calculations {#calculation}

A *Calculation* parameter works out its value from two sides – each a parameter or a fixed number – and an operator
(+, −, ×, ÷). For a dynamic parameter, choose which figure of its readings to use: last reported, minimum, maximum, sum or
average. Dividing by zero leaves the value empty.

## Link parameters to groups and categories {#groups-categories}

To give the assets of a group or category a parameter, associate them: on the parameter's **Associations** tab with
**Associate groups** or **Associate categories**, or on the group's or the category's **Parameters** tab with
**Add parameters**. Each association has a default value, **Mandatory**, and:

- **Apply to current assets** – add the parameter to the assets that are already in the group or category;
- **Apply to new assets** – add it to assets created in the group or category later, or moved to the group;
- for a category, **Associate Child Categories** – include its child categories.

New associations are saved as drafts with **Save draft**; nothing reaches the assets until you select **Activate drafts**. The
activation runs in the background and takes all draft associations of the parameter, also those of other groups and categories.
A draft can be edited or deleted. An active association can only be changed, and its **Apply to current assets** and
**Associate Child Categories** stay as they were.

- A group association wins over a category association for the same parameter.
- Values the assets already have are never overwritten, and moving an asset to another group doesn't remove the old group's
  parameters.

Companies, locations and people get a parameter whose **Configuration** has **Apply To New** for their table when the record is
created. To give it to existing records, use **Associate** or **Associate all** on the parameter's **Associations** tab.

## Enter values {#values}

The **Parameters** tab of an asset, company, location or person lists its parameter values:

- change a value in place – it is saved at once;
- a mandatory parameter is marked as required, with **Required for this group** or **Required for this category** when its
  group or category asks for it;
- **New parameter** adds a parameter the record doesn't have yet;
- deactivate a value you no longer need, and show the inactive values.

While a mandatory parameter has no value, the record's form shows a warning with the parameter's name.

## Readings {#readings}

For a dynamic parameter, select **Add reading** and enter the value and the date. The field shows the last reading; **Show details**
shows the readings as a trend chart against the **Target**, with the sum, average, minimum and maximum. These totals are
recalculated on a schedule, so a new reading can take a while to reach them.

## Guides {#guides}

- [Custom parameters guide](../guides/custom-parameters/index.md){#ai-parameter-custom-parameters-guide}
