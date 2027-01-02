---
title: Cost and revenue guide
area: cost-revenue
order: 10
---

This guide shows how the money spent on an asset and the money it brings in are recorded, and where you follow them. Each cost
or revenue is a **transaction**. Most transactions are booked by the processes – purchases, consumed items, work orders,
lease/rent contracts and sales. You add the others by hand. More in [Costs and revenue](../../topics/ai_cost.md).

## Before you start {#before}

- Transactions are in the **Settings** area, under **Cost & Profit Management**. You also see them on the asset and on the order
  that caused them.
- Ask your administrator to set up the **P&L Centers**, the **Transaction Types** and the cost setup of your categories – see
  [Set up the cost setup](#cost-setup). Without them, booked transactions have no P&L center or transaction type, and they
  don't count against a [budget](../../topics/ai_budget.md).

## See all transactions {#list}

1. Switch the area to **Settings** and open **Cost & Profit Management → Transactions**.
2. The **All Transactions** view lists every transaction, the newest first: **Subject**, **Asset**, **P&L Center**,
   **Transaction Type**, **Cash Flow Type**, **Date**, **Net Amount** and **Origin**.

   ![The Transactions list in Settings](img/transactions-list.png)

3. To see totals, open the chart pane: **Transactions by Cash Flow Type**, **Transactions by Origin**, **Transactions by Type**
   or **Transactions by P&L Center**.

## Follow the costs of an asset {#asset}

1. Open the asset and select the **Costs** tab.
2. The grid lists the asset's transactions. Below it, a chart adds them up per P&L center.

   ![The Costs tab of an asset: transactions from a purchase, consumed items and two added by hand](img/asset-costs.png)

The **Budget** tab next to it shows the budget lines of the asset. See [Budgets](../../topics/ai_budget.md#actual).

## Transactions the processes book {#automatic}

You don't create these yourself. They appear when the process reaches the step below.

| When | Subject | Cash Flow Type | Cost Origin |
|---|---|---|---|
| a purchased asset is received | Acquisition | *Cost* | *Purchase Order* |
| items are consumed directly on an asset | the item and its quantity | *Cost* | *Consumption* |
| items are consumed on a work order | the item and its quantity | *Cost* | *Work Order* |
| a work order is completed | the hours worked per assignee, and a **Cost Adjustment** for any difference to the confirmed total | *Cost* | *Work Order* |
| a lease or rent contract is signed, and every payment period | the down payment, then each instalment | *Cost* or *Revenue* | *Contract* |
| an asset is sold in a disposal | Sold | *Revenue* | *Disposal* |

The amount comes from the process: the price of the purchase order line, the value of the consumed items, the hours times the
hourly cost, the contract payment or the sales amount. The P&L center and transaction type come from the order line or the
disposal, or else from the cost setup of the asset's category.

Open a transaction to see the details. **Cost Origin** shows where it came from. A transaction from consumed items also links its
**Item Movement**. **Budget Line** shows the budget line it counts against; it is filled in automatically.

![A transaction booked for consumed items: cost origin, item movement and budget line](img/transaction-automatic.png)

More on each process: [Purchase orders](../purchase-orders/index.md#receive-assets),
[Work orders](../work-orders/index.md#close), [Disposals](../disposals/index.md#complete) and
[Lease/rent](../../topics/ai_leaserent.md#delivery).

## Add a transaction by hand {#manual}

Add costs and revenue the processes don't book – for example a repair at an outside workshop, or income from hiring the asset
out. Transfer orders, service orders and warranties also take their costs by hand.

1. Open the asset and select the **Costs** tab. For a cost of an order, open the order's **Costs** or **Expenses** tab instead.
2. Select **New Transaction** above the grid. The quick create form opens with the asset or the order filled in.

   ![The quick create form for a new transaction](img/new-transaction.png)

3. Fill in:
   - **Subject** – what it is, for example *Tyre replacement – external workshop*;
   - **Asset**, when it isn't filled in;
   - **Cash Flow Type** – *Cost* for money spent on the asset, *Revenue* for money it brings in;
   - **Date** and **Net Amount**;
   - **P&L Center** – only the centers of the asset's business unit are offered;
   - **Transaction Type**, for example *Maintenance & Repair*.
4. Select **Save and Close**.

The asset's business unit is set on the transaction, and the budget line is found when one matches. **Cost Origin** becomes
*Manual* when the transaction doesn't come from an order.

![A transaction added by hand](img/transaction-manual.png)

On a transaction added from an order, **P&L Center** and **Transaction Type** are filled in from the [cost setup](#cost-setup). On one
added from the asset's **Costs** tab, choose them yourself.

## Set up the cost setup {#cost-setup}

The cost setup tells the app which P&L center and transaction type to use for each process. It needs access to the categories.

1. Open **Categories**, open the category and select the **Costs Setup** tab.

   ![The Costs Setup tab of a category: one row per business unit and process](img/cost-setup.png)

2. Select **New Cost Setup** and fill in the **Category**, the **Process** – for example *Purchase Order*, *Work Order*,
   *Disposal*, *Lease Cost*, *Rent Revenue* or *Items Consumption* – the **P&L Center** and the **Transaction Type**.
3. Select **Save**.

The setup belongs to the business unit of its P&L center. Add one setup per category, process and business unit: the app takes
the one of the asset's business unit. More in [Cost setup](../../topics/ai_cost.md#cost-setup).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A booked transaction has no **P&L Center** or **Transaction Type** | The order line or the category's cost setup had none for that process and business unit. Add the cost setup, then fill in the two fields on the transaction by hand. |
| No **Budget Line** on the transaction | No budget line matches its business unit, P&L center, transaction type and month. Check the [budget](../../topics/ai_budget.md#actual), or the transaction's P&L center and type. |
| The P&L center you need isn't offered | It belongs to another business unit than the asset. Check the asset's location, or ask your administrator for a P&L center in that business unit. |
| No transaction after a work order or disposal | It is booked when the work order is completed or the disposal is completed with a sales amount. Check the order's status. |
| A transaction is wrong | Correct its fields and save. Only an administrator can deactivate a transaction. |
