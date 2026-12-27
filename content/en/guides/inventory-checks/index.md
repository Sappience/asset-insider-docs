---
title: Inventory checks guide
area: inventory-checks
order: 10
---

This guide shows how to count what is at a location with an inventory check: you plan the check, start it to get the list of
assets and items, count them, record parameter values on the way, and complete the check so the results reach the
[assets](../../topics/ai_asset.md) and [items](../../topics/ai_item.md). Reference detail is in
[Inventory checks](../../topics/ai_inventorycheck.md).

## Before you start {#before}

- Decide where and what you count: one [location](../../topics/ai_location.md), its assets, its items, or both.
- Decide whether to count only some categories, and which parameters to record on the way, for example a firmware version or a
  meter reading.
- Finish or cancel open transfer orders, work orders and quick moves at the location if you can. An asset that another
  transaction holds is not on the list.
- Everyone who counts needs access to **Inventory Checks**; the counting itself can be done on a tablet or phone.

## Plan the check {#plan}

1. In the **Main Menu**, open **Actions → Inventory Checks** and select **New**.

   ![The Inventory Checks list](img/inventory-checks.png)

2. Choose the **Inventory Location**. **Location Primary Person** is filled in from the location.
3. Set the **Inventory Start Date** and **Inventory Due Date**.
4. In the **Start Inventory** stage of the business process bar, choose what to check: set **Assets Physical Verification**,
   **Items Counting**, or both, to *Yes*.

   ![A new inventory check with the Start Inventory stage open](img/new-check.png)

5. Select **Save**. The check gets its number, for example *AINV-00001010*.
6. Optionally narrow the check:
   - under **Inventory Category Filters**, add categories to **Category Filter** – only assets and items in those categories, and in
     the categories directly under them, are counted;
   - under **Included Inventory Parameter**, add parameters to **Parameter Filter** – their values are recorded on each asset.

   ![A planned check: location, dates, category filter and parameter filter](img/check-general.png)

**Start Inventory** stays locked until the check is saved with at least one of **Assets Physical Verification** or
**Items Counting** set to *Yes*.

## Start the check {#start}

1. In the **Start Inventory** stage, set **Start Inventory** to *Yes*.
2. Confirm **Create Inventory check list**. *Generating inventory list...* shows while the list is made.
   On a large location this takes a few minutes. If it takes longer than two minutes, a message says the list is still
   being created: refresh the page after a few minutes to see all lines.

The **Inventory Status** becomes *In Progress* and the check gets its list:

- every free asset at the location (in the chosen categories) becomes an **inventory line**. The asset is reserved for the check
  (**Reservation Status** *For Inventorying*) so no other transaction can take it;
- every item with available stock at the location (in the chosen categories) gets an item line, and that stock is blocked until the check ends. More in
  [Inventory counts](../../topics/ai_itemmovement.md#counts);
- each asset gets a value row for every parameter in **Parameter Filter**, with its current value.

From now on what is checked can't be changed; the location is fixed since the first save. Select **Next Stage** to go to **Check Inventory**.

## Count the assets {#count}

1. Open the **Inventory List** tab. **Inventory List Assets** lists the assets to find, with their category, numbers and status.

   ![The Inventory List tab of a check in progress](img/inventory-list.png)

2. Find each asset and select its line. The inventory line opens next to the list.
3. Set **Inventory Line Status** to *Found* or *Missing*.
4. For a found asset, optionally set **Asset Current Condition** – for example *Faulty* – add **Notes**, and take an
   **Asset Photo**.
5. Select **Save**.

![An inventory line: status, condition, notes and parameter values](img/inventory-line.png)

### An asset that is not on the list {#additional}

When you find an asset that isn't on the list – for example one that belongs to another location:

1. On **Inventory List Assets**, select **New Inventory Line**.
2. Choose the **Asset**. Its details are copied, and the line is marked as additional and *Found*.
3. Select **Save**. The asset is reserved for the check too.

<!-- CHECK: the subgrid button label – "New Inventory Line" is the platform default for the Inventory Line table. -->

## Record parameter values {#parameters}

When the check has a **Parameter Filter**, each inventory line shows **Inventory List Parameter Value**: the parameter, its
**Previous Value** and its **New Value**.

1. On the inventory line, select the parameter.
2. Enter the value you read on the asset. The form shows the field that fits the parameter: a number, text, date, Yes/No,
   dropdown option or a related record.
3. Select **Save**. **New Value** is filled in from what you entered.

Leave a parameter empty to keep the asset's current value. More about parameters in
[Assets](../../topics/ai_asset.md#parameters).

## Count the items {#items}

When **Items Counting** is on, **Inventory List Items** on the **Inventory List** tab lists the items at the location. Their
**Requested Quantity** is the stock that was available when the check started.

1. Count each item on the shelf.
2. Type the counted quantity in **Quantity**, on the item's row in the list. **Item** and **Requested Quantity** can't be changed.

![Inventory List Items: requested and counted quantity](img/item-counts.png)

Fill in **Quantity** for every item, also when the count matches. An item left without **Quantity** counts as
not counted: its stock is released unchanged, with no write-off.

## Review and complete {#complete}

1. When the counting is done, select **Next Stage** if needed, and in **Check Inventory** set **Inventory Check Complete** to
   *Yes*. The **Inventory Status** becomes *For Review*.
2. The reviewer goes through the lists, moves to **Review Inventory** and sets **Inventory Review Complete** to *Yes*
   (*Reviewed*).
3. Move to **Complete Inventory** and set **Complete Inventory** to *Yes*. If some lines still have no status, you are asked
   to confirm: they count as *Missing*. Select **OK**, or **Cancel** to go back and count them.
4. Select **Finish** on the business process bar.

You can't go back to an earlier stage. Each tick box can only be set in its own stage.

![A completed inventory check](img/completed-check.png)

## What completing changes {#results}

When **Complete Inventory** is set, the check updates the assets and items, and then becomes *Completed* and read-only:

| On the check | What happens |
|---|---|
| Asset *Found* | gets its previous **Availability** back and is free again |
| Asset *Missing* | **Availability** becomes *Missing*; it is free again, so it can be found by a later check |
| Additional asset from another location | **Availability** becomes *Misplaced*; it moves to the checked location, takes that location's **Company** and is assigned to the location's primary person |
| A *Missing* asset that is *Found* again | **Availability** becomes *Ready for Use* |
| **Asset Current Condition** | written to the asset's **Condition**; empty keeps the old condition |
| Parameter **New Value** | becomes the asset's parameter value |
| **Asset Photo** | becomes the asset's photo |
| Item counted lower | the stock is unblocked and the difference is booked as a **Write-off** |
| Item counted higher | the stock is unblocked and the difference is booked as **Put in stock** |

Every change is recorded on the asset's history. More in [Availability, condition and reservation](../../topics/ai_asset.md#status)
and [Quantities](../../topics/ai_item.md#quantities).

## Follow the results {#follow}

- **Inventory Checks** lists the open checks with their **Inventory Status**; switch the view to see completed ones.
- On a completed check, the **Inventory List** tab keeps every line with its status, condition and notes.
- To follow up missing assets, open **Assets** and filter **Availability** on *Missing*; misplaced ones on *Misplaced*.
- Item adjustments show on the item's **Transactions** list, as **Write-off** and **Put in stock** movements.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Start Inventory** is locked | Save the check first, with **Assets Physical Verification** or **Items Counting** set to *Yes*. |
| The list is empty, or an asset is not on it | Only free assets at the location (in the chosen categories) are listed. An asset reserved by another transaction or disposed is left out. Finish the other transaction, or add the asset as an [additional line](#additional). |
| The location can't be changed | It is fixed once the check is saved. Create a new check for the other location. |
| **Inventory Check Complete** or **Complete Inventory** can't be set | Move the business process bar to that stage first, with **Next Stage**. |
| An item has no available stock during the check | Its stock is blocked by the check. It is released when the check is completed. |
| The stock of an item didn't change after completing | Check that **Quantity** was filled in on its row of **Inventory List Items**. |
| An asset is *Missing* after the check | It wasn't found, or its line had no status. Find it in a later check, or start a [disposal](../../topics/ai_disposal.md) if it is lost. |
