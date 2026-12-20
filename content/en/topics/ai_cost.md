---
title: Costs and revenue
keys: [ai_cost, ai_costcenter, ai_costtype, ai_costsetup]
area: cost-revenue
order: 10
---

Every cost or revenue of an asset is a **transaction**: its purchase, repairs, work, consumed items, lease payments or its sale.
Find them on the asset, on the order that caused them, and in **Settings → Cost & Profit Management → Transactions**.

## Transactions {#transactions}

A transaction has:

- **Subject** and **Asset**;
- **Cash Flow Type** – *Cost* or *Revenue*;
- **Date** and **Net Amount**;
- **P&L Center** and **Transaction Type**;
- **Cost Origin** – the process it came from, for example *Work Order* (the **Origin** column in the **Active Transactions**
  view). A transaction from consumed items also links its **Item Movement**;
- **Budget Line** – the [budget](ai_budget.md) line it counts against, filled in automatically.

The asset's business unit is set on the transaction.

## Transactions created automatically {#automatic}

| When | Subject | Cash Flow Type |
|---|---|---|
| a purchased asset is received | Acquisition | Cost |
| a lease or rent contract is signed | down payment | Cost or Revenue |
| every lease or rent payment period | contract instalment | Cost or Revenue |
| a work order is completed | the hours worked per assignee, and any cost adjustment | Cost |
| items are consumed | the item and its quantity | Cost |
| an asset is sold in a disposal | Sold | Revenue |

The transactions for the hours worked on a work order have **Labour** set to Yes. The work order already counts that work as time
cost, so they are not added to its expenses. **Labour** is set automatically and can't be changed on the form.

Costs of transfers, service orders and warranties are added by hand, on the **Costs** or **Expenses** tab of the order.

## P&L centers and transaction types {#setup}

- A **P&L Center** is where costs and revenue are booked, for example a department. It belongs to a business unit and has a
  **Center Type**.
- A **Transaction Type** says what the cost is, for example maintenance or fuel.

Both are linked to the categories and to each other on their **Associated** tabs.

## Cost setup {#cost-setup}

The cost setup fills in the P&L center and transaction type for you. On the category's **Costs Setup** tab, add a
**Cost Setup** per **Process** – for example *Purchase Order*, *Work Order*, *Disposal*, *Lease Cost*, *Rent Revenue* or
*Items Consumption* – with its **P&L Center** and **Transaction Type**. When you choose an asset or group on an order or
transaction, these are filled in from the setup of its category. A setup belongs to the business unit of its P&L center: add one
setup per category, process and business unit, and the app takes the one of the asset's business unit.

## Guides {#guides}

- [Cost and revenue guide](../guides/cost-revenue/index.md){#ai-cost-cost-revenue-guide}
