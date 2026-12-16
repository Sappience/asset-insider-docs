---
title: Parameters
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
---

Parameters are your own fields: anything you want to record about assets, companies, locations or people that the app has no
field for – a capacity, a licence plate, a meter reading. Set them up in **Settings → Parameters → Parameters**.

## Create a parameter {#create}

Select **New**; the parameter page opens.

- **Name** – letters, digits and spaces; no special characters.
- **Applicable For** – *Asset*, *Company*, *Location* and/or *Contact* (people). A choice can't be removed once saved.
- **Parameter Behavior**:
  - *Static* – one value that you change when needed;
  - *Dynamic* – a series of readings over time, for example operating hours.
- **Custom Parameter Type** – *Date*, *Number*, *Text*, *Yes/No*, *Dropdown*, *Relation* (to a company, location, person or asset) or
  *Calculation*.
- **Unit Of Measure** for numbers.
- **Mandatory Asset**, **Mandatory Company**, **Mandatory Location**, **Mandatory Contact**, and a default value.

Behavior, type, relation and unit can't be changed after the parameter is created.

**Create Column** also adds the parameter as a real column to the tables it applies to, so it can be used in views, filters and
reports. The column and the parameter value are kept the same.

## Dropdowns and units {#options}

- A *Dropdown* parameter has its own list of options.
- Units are kept in **Settings → Parameters → Unit Of Measures** (name and description); you can also add one from the
  parameter page.

## Calculations {#calculation}

A *Calculation* parameter works out its value from two sides – each a parameter or a fixed number – and an operator
(+, −, ×, ÷). For a dynamic parameter, choose which figure of its readings to use: last reported, minimum, maximum, sum or
average. Dividing by zero leaves the value empty.

## Link parameters to groups and categories {#groups-categories}

To give the assets of a group or category a parameter, link it on the group's or the category's **Parameters** list. Each link
has a default value, **Mandatory**, and:

- **Apply to current assets** – add the parameter to the assets that are already in the group or category;
- **Apply to new assets** – add it to assets created in the group or category later, or moved to the group.

New links start as drafts. **Activate** them to apply them. A category link can include its child categories.

- A group link wins over a category link for the same parameter.
- Values the assets already have are never overwritten, and moving an asset to another group doesn't remove the old group's
  parameters.

Parameters for companies, locations and people are added when the record is created, if the parameter applies to new records
of that table.

## Enter values {#values}

The **Parameters** tab of an asset, company, location or person lists its parameter values:

- change a value in place – it is saved at once;
- **Required** marks a mandatory parameter, and says whether its group or category requires it;
- add a parameter the record doesn't have yet;
- deactivate a value you no longer need, and show the inactive values.

A record with mandatory parameters that have no value is flagged as **missing mandatory parameters**.

## Readings {#readings}

For a dynamic parameter, select **Add reading** and enter the date and the value. The panel shows the readings as a trend
chart, or as totals, against an optional **Target Value**. Each new reading updates the last reported value and the sum,
average, minimum and maximum.
