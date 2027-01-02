---
title: Budgets
keys: [ai_budget, ai_budgetline, ai_budgetunit]
area: budgets
order: 10
---

A budget plans the year's spending and income on assets – new assets, replacements and disposals – month by month, and compares
the plan with the actual costs. Set budgets up in **Settings → Budgets Setup**.

## What it is for {#purpose}

A budget answers three questions: how much may we spend on assets this year, on what, and how much of it is already spent. The
plan is not only a set of figures. Each planned purchase, replacement or disposal is a line that you later turn into the real
request or disposal, and the costs that follow are added to the same line. So the plan and the actual amounts stay side by side
without anyone copying them from one list to the other.

## When to use it {#use-cases}

- **Buying new equipment** – the Sofia office needs a laptop for a new employee in March. You plan a *Growth* line in March and
  turn it into an asset request when the time comes.
- **Replacing what is worn out** – a delivery van is due for replacement and will be sold. A *Replacement* line plans the price of
  the new van and the money you expect for the old one.
- **Selling or scrapping** – old printers leave the company in June. *Disposal* lines plan what it costs or brings in.
- **Running costs** – maintenance of all vehicles, about the same amount each month. *Value* lines plan the amount, and every
  matching cost counts against them.

To follow what one asset has cost, without a plan to compare it with, its [transactions](ai_cost.md) are enough.

How to do it, step by step: [Budgets guide](../guides/budgets/index.md).

## How it works {#how-it-works}

### Year, months, units and lines {#levels}

A budget has four levels:

| Level | What it is |
|---|---|
| **Budget** | the plan of the whole company for one year; there is one per year |
| **Budget Month** | one of its 12 months, added for you |
| **Budget Unit** | the part of a month for one asset category, one business unit and one budget method |
| **Budget Line** | one planned purchase, replacement, disposal or amount |

### Create a budget {#create}

You choose only the **Year**. The budget is named after the year, and its 12 **Budget Months** are added a moment after you save.
The year starts in the **Fiscal year first month** of the Budgeting [module](ai_module.md#modules). When that is July, the
budget of 2027 runs from July 2027 to June 2028.

The year can't be changed after saving. Steps: [Create a budget](../guides/budgets/index.md#create).

### From plan to purchase {#actions}

A quantity line is a plan until you act on it. In the budget line lists and the budget catalog dashboards, you select lines and
then:

- **Request** – creates [asset requests](ai_assetrequest.md), one per budget, location and capital type, marked as budgeted. Each
  budget line becomes one request line, with the asset group, the asset to replace and the budgeted cost as unit price;
- **Disposal** – creates a [disposal](ai_disposal.md) per line, planned and budgeted, with the budgeted revenue as sales amount.
  The scenario, the P&L center and the transaction type come from the line.

For a *Replacement* line you use only **Request**: the disposal of the replaced asset follows from the request, with the scenario
of the line.

The two dashboards **Asset Requests - Budgeted Request Catalog** and **Asset Requests - Budgeted Disposal Catalog** show the lines
that are still waiting. With nothing selected there, **Unbudgeted Request** and **Unbudgeted Disposal** start a request or
disposal outside the budget.

Steps: [Request and dispose from the budget](../guides/budgets/index.md#request).

### Planned and actual {#actual}

Costs are matched to budget lines automatically. There are two ways, and the first one that applies is used:

- **By process** – a cost from a budgeted transaction – for example the purchase of a budgeted asset request – goes to that
  transaction's budget line. This is the only way a quantity line gets actual amounts.
- **By the kind of cost** – any other cost goes to a value line of the same business unit, P&L center, transaction type and month –
  for the asset, else its group, else its category.

A cost that matches no line has no budget line: it is outside the budget. Each line and unit adds up its actual cost and revenue
from these [costs](ai_cost.md). The rules in detail are in [How a cost finds its line](#matching).

## What it changes {#effects}

- **Asset requests and disposals** started from a line are marked as budgeted and keep the link to it.
- **Transactions** get their **Budget Line** from the matching. Those that come from a budgeted request or disposal also take the
  line's P&L center and transaction type, and can no longer be changed by hand.
- **Reserved assets** – when a replacement is requested, the asset to dispose of is reserved for its disposal.
- **Nothing is blocked.** A budget compares; it doesn't stop a purchase that costs more than planned, or a cost without a line.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes budgets, units and lines of every business unit |
| **AI - Financial Manager** | creates and changes budgets for the company, and the units and lines of the own business unit |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Read-only** | read the budget |

Requesting or disposing from a line also needs the right to create [asset requests](ai_assetrequest.md) or
[disposals](ai_disposal.md).

## In detail: budget units {#units}

Lines are grouped into **Budget Units** by month, asset category, business unit and budget method. The unit comes first: you add
it to the budget month, then add its lines. Each month can have only one unit per business unit, asset category and budget method.
These four can't be changed on the form after saving.

Steps: [Add budget units](../guides/budgets/index.md#units).

### Budget Method {#method}

The method says where the figures come from.

| Method | Use it when | Allocated amounts |
|---|---|---|
| *Top-down* | management gives each business unit an amount, and you plan how to use it | you fill in both **Allocated Budget Amount (Cost)** and **(Revenue)** |
| *Bottom-up* | the business units list what they need, and the total is the budget | not shown |

The method also decides the levels of a quantity line: *Category* is offered only for top-down.

### Allocated Budget Amount {#allocated}

The amounts the unit was given, for cost and for revenue. Both are required for *Top-down*; enter 0 where you expect none. They are
there to compare with: the lines of the unit may add up to more, and the app doesn't stop you.

### Total Budgeted Amount and Total Actual Amount {#unit-totals}

The units show the totals: **Total Budgeted Amount** and **Total Actual Amount**, for cost and for revenue. Budgeted is the sum of
all lines of the unit. Actual is the sum of the net amounts of the transactions on those lines.

When a transaction gets its budget line, the totals of the line and its unit are recalculated at once. After other changes, such as a
new line or a changed amount, they are refreshed in the background, which can take a few hours. Use the refresh icon next to a total
to recalculate it at once.

## In detail: budget lines {#lines}

Add a **Budget Line** in a [budget unit](#units) for each planned spending or income in that month. Budget, month, category,
business unit and **Budget Method** come from the unit. After saving, what the line is for can't be changed; the budgeted amounts can.

Steps: [Add budget lines](../guides/budgets/index.md#lines).

### Budgeting Type {#type}

- *Quantity* – an asset to buy or dispose of. The line is a task to carry out: you request or dispose from it.
- *Value* – an amount, for example a year of maintenance. Nothing is requested from it; matching costs count against it.

### Budgeting Level {#level}

The level says how precise the line is.

| Level | *Quantity* line | *Value* line |
|---|---|---|
| *Category* | top-down only: any asset of the unit's category | the costs of all assets of the category |
| *Group* | an asset of one group, for example a laptop model | the costs of the assets of one group |
| *Asset* | – | the costs of one asset |

A more precise value line wins: when a van has its own line and its group has one too, the van's costs go to the van's line.

### Capital Type {#capital-type}

For a quantity line. It says what happens to the number of assets you have, and what else you fill in:

| Capital Type | Meaning | You also fill in |
|---|---|---|
| *Growth* | new assets; you will have one more | the asset group |
| *Replacement* | a new asset instead of an existing one | the group, the asset to dispose of and the disposal scenario |
| *Disposal* | an asset leaves without a successor | the asset and the disposal scenario; at *Group* level also the group |

### Location {#location}

Where the new asset is needed, or the disposed one is. A quantity line needs it, and only locations of the unit's business unit are
offered. Lines for the same location and capital type end up in the same asset request.

### Disposal Asset and Disposal Scenario {#disposal-asset}

The asset that leaves, and how: *Sell*, *Disassemble*, *Return*, *Scrap* or *Other*. The [scenarios](ai_disposal.md#scenario) are
those of a disposal. You choose from the assets of the line's group or category. An asset can be the disposal asset of only one
budget line, so it can't be planned to leave twice.

### P&L Center and Transaction Type {#pl-center}

Where the amount is booked and what kind of cost it is. You choose from the P&L centers of the business unit, and then from the
transaction types [linked to that center](ai_cost.md#setup). For a value line these two decide which costs count against it, so use
the same ones as your [cost setup](ai_cost.md#cost-setup) fills in on orders.

### Budgeted cost and revenue {#amounts}

| Line | Cost | Revenue |
|---|---|---|
| *Growth* | required; filled in from the price of the asset group, and you can change it | – |
| *Replacement* or *Disposal*, scenario *Sell* | required | required |
| *Replacement* or *Disposal*, another scenario | optional | – |
| *Value* | at least one of the two | at least one of the two |

For *Replacement* the cost, too, is filled in from the price of the asset group.

### Quantity and Replicate until EOY {#quantity}

A budget line stands for one asset. To plan more, let the app add the other lines for you. Both
fields appear on a new line once the **Asset Group** is chosen:

- **Quantity** – for *Growth* lines, from 1 to 10. With 5, saving adds four more lines to the same month.
- **Replicate until EOY** – copies the line into every later month of the budget. With a quantity of 5, each of those months gets
  five lines. A line without a quantity, for example an imported one, counts as one.

Units that are missing in the later months are created with the allocated amounts of the first unit, so check them for a top-down
budget. The copies are independent lines: changing the first one doesn't change them.

### Replicate {#replicate}

The **Replicate** button copies one selected line in the list of a unit, in the same month. The copy keeps the type, group,
location, P&L center, transaction type and amounts, but not the asset, the asset to dispose of or the scenario: those belong to one
line only.

### Additional Budgeting {#additional}

A new asset costs more than its price. To plan further amounts for the asset of a *Growth* or *Replacement* line – for example its
yearly maintenance – add lines under **Additional Budgeting** while its **Line Status** is *Created*. They are value lines for the
asset, in the month you choose; with **Replicate until EOY** they are copied into every later month of the year. Their unit is
created when it doesn't exist.

The asset doesn't exist yet, so these lines wait. When the requested asset is delivered, they get the asset and appear among the
active budget lines, and its costs count against them. Their amounts are in the totals of the unit from the start.

### Lines from the asset {#from-asset}

An asset you already have can be planned from its own **Budget** tab. Lines added there are value lines for that asset; you choose
the budget and the month.

### Line Status {#line-status}

| Line Status | Meaning |
|---|---|
| *Created* | planned; no open request or disposal |
| *In Progress* | an asset request or a disposal was created from it |
| *Completed* | the requested asset is delivered, or the disposal is completed |

The status follows the request or disposal by itself. The line becomes *Created* again, and you can request or dispose of it once
more, when:

- the asset request is rejected, times out or is canceled before it is submitted;
- the disposal is rejected, times out or is canceled.

A *Replacement* line follows its asset request, not the disposal of the replaced asset.

## In detail: how a cost finds its line {#matching}

The matching runs when a [transaction](ai_cost.md#transactions) is created, and again when its asset, date, P&L center or transaction
type changes.

### Costs of budgeted requests and disposals {#matching-process}

When the purchase, transfer, lease or rent comes from a budgeted request line, or the disposal from a budget line, the transaction
goes to that line. It takes the line's P&L center and transaction type, whatever the order says, and is then locked: its asset,
date, amount, P&L center and transaction type stay as they are.

### All other costs {#matching-value}

The app looks for a *Value* line that has the same:

- business unit as the asset,
- P&L center and transaction type,
- month and year: the budget month of the transaction's date, also when your fiscal year doesn't start in January.

It takes the first it finds: a line for the asset, else for the asset's group, else for its category. Only the asset's own category
counts, not the categories above it.

A transaction without a **Date** gets no budget line until the date is filled in.

### When a cost has no budget line {#unbudgeted}

A transaction stays without a budget line when nothing matches, or when it has no asset, P&L center or transaction type. It is then
an unbudgeted cost: it counts for the asset, not for the budget.

A line you add later doesn't pick up costs that are already booked. They are matched again only when one of the four fields above
changes. So plan the lines before the costs arrive.

## In detail: lists and dashboards {#views}

| List | Shows |
|---|---|
| **Active Budget Lines** | all lines of the plan, except additional budgeting that still waits for its asset |
| **Budgeted Asset Request Catalog** | *Growth* and *Replacement* lines that are still *Created*: what you can request |
| **Budgeted Disposal Catalog** | *Disposal* lines that are still *Created*: what you can dispose of |

The two dashboards use the catalogs. In **Budget Lines** itself you see every line, also those already requested: check
**Line Status** before you select **Request** there.

## Guides {#guides}

- [Budgets guide](../guides/budgets/index.md){#ai-budget-budgets-guide}
