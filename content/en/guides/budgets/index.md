---
title: Budgets guide
area: budgets
order: 10
---

This guide shows how to plan a year's spending on assets and follow it: you create a [budget](../../topics/ai_budget.md), add
budget units and budget lines month by month, turn planned assets into [asset requests](../../topics/ai_assetrequest.md) and
[disposals](../../topics/ai_disposal.md), and compare the plan with the actual [costs](../../topics/ai_cost.md).

## Before you start {#before}

- Setting up budgets needs access to the **Settings** area.
- The budget year starts in the **Fiscal year first month** of the Budgeting [module](../../topics/ai_module.md#modules). Check
  it before you create the first budget.
- Costs are matched to budgets through **P&L centers** and **transaction types**. Set them up first, as in
  [P&L centers and transaction types](../../topics/ai_cost.md#setup).
- Decide what you plan:
  - *Quantity* lines – assets to buy or dispose of: new assets (*Growth*), assets that replace old ones (*Replacement*) or assets
    that go without replacement (*Disposal*);
  - *Value* lines – an amount, for example for maintenance or consumables, for a whole category, a group or a single asset.

## Create a budget {#create}

1. Switch the area to **Settings** and open **Budgets Setup → Budgets**.

   ![The Budgets list in Settings](img/budgets.png)

2. Select **New**, choose the **Year** and select **Save**.

The budget is named after the year, for example *Budget CY2027*. Its 12 **Budget Months** are added by themselves a moment later,
from the first month of the fiscal year; refresh the form to see them. There is one budget per year, and the year can't be
changed after saving.

![A budget with its budget months](img/budget.png)

## Add budget units {#units}

A budget unit groups the lines of one month for one business unit, asset category and budget method. It shows their totals.

1. In **Budget Months**, open the month.
2. Under **Budget Units**, select **New Budget Unit** and fill in: <!-- CHECK: button label on the Budget Units sub-grid -->
   - **Business Unit** and **Asset Category**;
   - **Budget Method** – *Top-down* when an amount is given to you from above, *Bottom-up* when the unit's total is just the sum
     of its lines;
   - for *Top-down*, both the **Allocated Budget Amount (Cost)** and **(Revenue)** you were given; enter 0 for the one you
     don't have.
3. Select **Save and Close**. The unit is named after the month and category, for example *July 2026 - Printing*.

![A budget month with its budget units](img/budget-month.png)

Each month can have only one unit per business unit, asset category and budget method.

## Add budget lines {#lines}

Add a line for each planned purchase, disposal or amount.

1. Open the budget unit.
2. Under **Budget Lines**, select **New Budget Line**. Budget, month, category, business unit and method come from the unit.
3. Fill in:
   - **P&L Center** – only the business unit's centers are offered – and **Transaction Type**;
   - **Budgeting Type** – *Quantity* or *Value*;
   - **Budgeting Level** – *Group* (and *Category* for top-down) for quantity lines; *Category*, *Group* or *Asset* for value
     lines. For a value line, choose the **Asset Group** or **Asset** it asks for;
   - for a quantity line, the **Location** and the **Capital Type**:
     - *Growth* – the **Asset Group** to buy;
     - *Replacement* – the **Asset Group** to buy, the **Disposal Asset** it replaces and the **Disposal Scenario**;
     - *Disposal* – the **Disposal Asset** and the **Disposal Scenario**.
   - **Total Budgeted Amount (Cost)** and/or **Total Budgeted Amount (Revenue)**. For *Growth* and *Replacement*, the cost is
     filled in from the asset group's price.
4. Select **Save and Close**.

![A new budget line: a quantity line for an asset group](img/new-budget-line.png)

A quantity line plans one asset. To plan several of the same kind, a *Growth* line has **Quantity** (1 to 10) once the asset group
is chosen: the app adds the other lines. **Replicate until EOY** copies the line into every later month of the budget.

To plan more for a *Growth* or *Replacement* line – for example its yearly maintenance – open the line while its **Line Status** is *Created* and add lines under
**Additional Budgeting**. They are value lines for the asset, in the month you choose; with **Replicate until EOY** they are
copied into every later month of the year. When the asset is delivered, they get the new asset. To copy a line in the same
month, select it in the unit's **Budget Lines** and select **Replicate**. The copy has no asset, disposal
asset or disposal scenario.


## Check the plan {#plan}

The budget unit adds up its lines: **Total Budgeted Amount (Cost)** and **(Revenue)**. For top-down units, compare them with the
**Allocated Budget Amount**.

![A budget unit with its totals and budget lines](img/budget-unit.png)

**Budgets Setup → Budget Lines** lists all lines of every budget, with their capital type, asset group, line status and amounts.

## Request and dispose from the budget {#request}

When the time comes, turn the planned assets into requests and disposals:

1. Open **Budgets Setup → Budget Lines** and select the lines.
2. Select:
   - **Request** – creates one [asset request](../asset-requests/index.md) per location and capital type, marked **Budgeted**,
     with a line per budget line. The app lists the new requests and opens **Asset Requests**;
   - **Disposal** – creates a [disposal](../disposals/index.md) per line, with the budgeted revenue as sales amount.

![Budget lines selected, with Request and Disposal](img/budget-lines.png)

The requests then go on as any other: send them for approval and choose how each line is fulfilled, as in the
[Asset requests guide](../asset-requests/index.md#approval).

You can also add a budget line to a request by hand: create a request with **Budgeted** ticked and the **Budget**, and choose
the **Budget Line** on each request line – see [Add the lines](../asset-requests/index.md#lines). Only open lines of the request's
capital type are offered.

![A budgeted asset request made from a budget line](img/budgeted-request.png)

**Line Status** on the budget line follows the request or disposal:

| Line Status | Means |
|---|---|
| **Created** | still a plan; also again after its request or disposal was rejected, timed out or canceled |
| **In Progress** | an asset request line or a disposal was created from it |
| **Completed** | the requested asset was delivered, or the disposal was completed |

## Follow spending {#actual}

Costs find their budget line by themselves, as **Budget Line** on the [transaction](../../topics/ai_cost.md#transactions):

- the purchase of a budgeted request's asset counts against that request's budget line;
- any other cost – repairs, work orders, consumed items, lease payments – counts against a *Value* line of the asset's business
  unit with the same **P&L Center**, **Transaction Type** and month: the asset's own line, else its group's, else its category's.

**Total Actual Amount (Cost)** and **(Revenue)** on the line and on the unit then show what was spent next to what was planned.
They are recalculated when a cost gets its budget line. After other changes they are refreshed in the background; select the refresh
icon next to a total to recalculate it at once.

A cost that finds no line stays without **Budget Line**: it is unbudgeted. More in
[Planned and actual](../../topics/ai_budget.md#actual).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| The budget has no **Budget Months** | They are added a moment after saving. Refresh the form. If they still don't come, check that the Budgeting module has a **Fiscal year first month**. |
| A duplicate error when you save a budget | There is already a budget for that year. Open it instead. |
| A duplicate error when you save a budget unit | The month already has a unit for that business unit, asset category and budget method. Add the lines to that unit. |
| **P&L Center** or **Transaction Type** offers nothing | The P&L centers aren't linked to the business unit, or the transaction types to the P&L center. Check the [cost setup](../../topics/ai_cost.md#setup). |
| A budget line isn't offered on a request line | Only lines of the request's budget and capital type with **Line Status** *Created* and an asset group are offered. A line already in a request isn't offered again. |
| **Request** or **Disposal** isn't in the command bar | Select at least one line first. |
| *The selected budget lines are already completed.* | None of the selected lines can be requested or disposed of any more. Select other lines. Check **Line Status** first: a line that is already in a request isn't left out by itself. |
| A cost has no **Budget Line** | No value line matches its business unit, P&L center, transaction type and month. Add a value line for it, or leave it as unbudgeted spending. |
| **Total Actual Amount** doesn't show a new cost yet | Totals are refreshed in the background. Select the refresh icon next to the total. |
