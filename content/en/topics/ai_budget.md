---
title: Budgets
keys: [ai_budget, ai_budgetline, ai_budgetunit]
area: budgets
order: 10
---

A budget plans the year's spending and income on assets – new assets, replacements and disposals – month by month, and compares
the plan with the actual costs. Set budgets up in **Settings → Budgets Setup**.

## Create a budget {#create}

1. Open **Budgets** and select **New**.
2. Choose the **Year** and select **Save**. The budget is named after the year, and its 12 **Budget Months** are added. The
   year starts in the **Fiscal year first month** of the Budgeting [module](ai_module.md#modules).

The year can't be changed after saving.

## Budget lines {#lines}

Add a **Budget Line** for each planned spending or income in a month:

- **Budgeting Type** – *Quantity* (a number of assets) or *Value* (an amount);
- **Budgeting Level** – *Category*, *Group* or *Asset*;
- **Budget Method** – *Top-down* or *Bottom-up*;
- **Capital Type** – *Growth* (new assets; needs the asset group), *Replacement* (needs the group, the asset to dispose of and the
  disposal scenario) or *Disposal* (needs the asset and the scenario);
- **P&L Center** and **Transaction Type**;
- the budgeted cost and/or revenue.

For a quantity, the line is copied once per asset. With **Replicate until EOY**, it is copied into every later month of the year
too. Use **Additional Budgeting** on a line to plan further amounts for single assets.

## Budget units {#units}

Lines are grouped into **Budget Units** by month, asset category, business unit and budget method. The units are created with
the lines and show the totals: **Total Budgeted Amount** and **Total Actual Amount**, for cost and for revenue. For top-down
budgets, fill in the **Allocated Budget Amount**.

## Planned and actual {#actual}

Costs are matched to budget lines automatically:

- a cost from a budgeted transaction – for example the purchase of a budgeted asset request – goes to that transaction's budget
  line;
- any other cost goes to a value line of the same business unit, P&L center, transaction type and month – for the asset, else its
  group, else its category.

Each line and unit adds up its actual cost and revenue from these [costs](ai_cost.md).

## Request and dispose from the budget {#actions}

In the budget line lists and the budget catalog dashboards, select lines and then:

- **Request** – creates [asset requests](ai_assetrequest.md), one per location and capital type, marked as budgeted;
- **Disposal** – creates a [disposal](ai_disposal.md) per line, planned and budgeted, with the budgeted revenue as sales amount.

With nothing selected, **Unbudgeted Request** and **Unbudgeted Disposal** start a request or disposal outside the budget.

When a budgeted asset request line is delivered, its budget line is completed.
