---
title: Costs and revenue
keys: [ai_cost, ai_costcenter, ai_costtype, ai_costsetup]
area: cost-revenue
order: 10
---

Every cost or revenue of an asset is a **transaction**: its purchase, repairs, work, consumed items, lease payments or its sale.
Find them on the asset, on the order that caused them, and in **Settings → Cost & Profit Management → Transactions**.

## What it is for {#purpose}

The price of an asset is only the beginning of what it costs. Repairs, parts, working hours and lease payments follow, and at the
end perhaps a sale. Asset Insider writes each of them down as a transaction on the asset, most of them without anyone typing
anything. So you can see what an asset has really cost, which department carries it, and whether it is still worth keeping.

## When to use it {#use-cases}

- **Repair or replace** – a van is in the workshop again. The transactions on its **Costs** tab show what the last repairs cost
  together.
- **Costs per department** – maintenance of the building goes to Facilities, repairs of laptops to IT. The [cost setup](#cost-setup)
  books them there every time.
- **A cost from outside** – the carrier's invoice for moving a UPS, or a service company's bill. You add it by hand on the
  order it belongs to.
- **Plan against actual** – transactions count against the [budget](ai_budget.md#actual), so you see during the year how much is left.

How to do it, step by step: [Cost and revenue guide](../guides/cost-revenue/index.md).

## How it works {#how-it-works}

### Three questions per amount {#questions}

Each transaction answers three questions:

- **For which asset?** – the asset, and with it the business unit;
- **Who carries it?** – the **P&L Center**;
- **What is it?** – the **Transaction Type**.

### Where transactions come from {#sources}

Most are [booked by the processes](#automatic): when an asset is received, a work order completed or an asset sold. The others you
[add by hand](#manual), for example the costs of a transfer.

### How the P&L center and transaction type are filled in {#fill-in}

Nobody should have to know the right P&L center for each repair. The [cost setup](#cost-setup) holds the answer per category and
process, and the app fills it in on orders and transactions. You can choose others where the field is open.

### How a transaction reaches the budget {#to-budget}

As soon as a transaction is saved, the app looks for the [budget](ai_budget.md) line it belongs to. The rules are in
[How a cost finds its line](ai_budget.md#matching).

## What it changes {#effects}

- **The asset** shows all its costs and revenue on the **Costs** tab.
- **The budget** adds the amount to the actual cost or revenue of the matching line.
- **The work order** counts its transactions as expenses, except those for labour, which it already counts as time cost.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes all transactions, P&L centers, transaction types and cost setups |
| **AI - Financial Manager** | the same for the own business unit; transaction types are shared by the whole company |
| **AI - Asset Manager** | creates and changes transactions in the own business unit and those below it |
| **AI - Maintenance Manager**, **AI - Maintenance Agent**, **AI - Purchasing Agent** | create and change transactions in the own business unit |
| **AI - Inventory Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, **AI - Warehouse Agent**, **AI - Read-only** | read transactions |

## In detail: the transaction {#transactions}

### Subject and Asset {#asset}

**Subject** says in a few words what the amount is for. **Asset** is required when you add a transaction by hand. The asset's
business unit is set on the transaction, so the people of that business unit see it.

### Cash Flow Type {#cash-flow}

*Cost* is money going out, *Revenue* money coming in. The two are added up separately everywhere: on budget lines, budget units and
assets.

### Date and Net Amount {#amount}

**Date** is when the cost or revenue occurred; its year and month decide which budget line it can count against. **Net Amount** is the
amount itself. Transactions booked by a process get the day they are booked, not the day of the invoice.

### P&L Center and Transaction Type {#booking}

Only the P&L centers of the asset's business unit that are linked to its category are offered, and only the transaction types linked
to that category. When the one you need is missing, the [link](#setup) is missing.

### Cost Origin {#origin}

The process the amount came from, for example *Work Order* (the **Origin** column in the **All Transactions** view). It is filled
in for you and can't be changed:

| Cost Origin | The amount comes from |
|---|---|
| *Purchase Order* | a received asset, or a cost added on the order |
| *Contract* | a down payment or instalment of a [lease or rent contract](ai_leaserent.md) |
| *Work Order* | the hours, consumed items, expenses and adjustment of a [work order](ai_workorder.md#costs) |
| *Consumption* | items consumed on an asset without a work order |
| *Disposal* | the sale of an asset, or a cost added on the [disposal](ai_disposal.md) |
| *Transfer Order*, *Service Order*, *Warranty* | a cost added by hand on that order |
| *Manual* | a transaction entered by hand without an order, for example on the asset |

Older transactions entered by hand can have no origin.

### Order and Item Movement {#links}

The transaction links to the order it came from. A transaction from items consumed directly on an asset links its **Item Movement**
instead, so you can see which stock was used.

### Labour {#labour}

The transactions for the hours worked on a work order have **Labour** set to Yes. The work order already counts that work as time
cost, so they are not added to its expenses. **Labour** is set automatically and can't be changed on the form.

### Budget Line {#budget-line}

The [budget](ai_budget.md) line it counts against, filled in automatically. Empty means outside the budget. When the transaction comes
from a budgeted request or disposal, its asset, date, amount, P&L center and transaction type are locked.

## In detail: transactions created automatically {#automatic}

| When | Subject | Cash Flow Type | Cost Origin |
|---|---|---|---|
| a purchased asset is received | Acquisition | Cost | *Purchase Order* |
| a lease or rent contract is signed | down payment | Cost or Revenue | *Contract* |
| every lease or rent payment period | contract instalment | Cost or Revenue | *Contract* |
| a work order is completed | the hours worked per assignee, and any cost adjustment | Cost | *Work Order* |
| items are consumed | the item and its quantity | Cost | *Work Order* or *Consumption* |
| an asset is sold in a disposal | Sold | Revenue | *Disposal* |

Costs of transfers, service orders and warranties are added by hand, on the **Costs** or **Expenses** tab of the order.

### Purchase of an asset {#auto-purchase}

Each received asset gets one transaction with the unit price of its line on the [purchase order](ai_purchaseorder.md#receive-assets).
The P&L center and transaction type come from that line. A line without a price books nothing.

Received stock items book nothing either. Their value becomes a cost when they are consumed, so buying a box of filters doesn't
burden any asset until a filter is fitted.

### Lease and rent {#auto-lease}

- When the contract is signed, the down payment is booked for each asset, if there is one.
- From then on the app checks every day whether the next payment is due. If it is, it books an instalment for each asset and moves the
  next payment forward by the payment frequency: a week, or 1, 3, 6 or 12 months, counted from the due date. The instalment is
  dated on the due date. Missed payments are booked one a day until the contract has caught up.
- On the end date the contract becomes *Expired* and the instalments stop.

Whether it is a cost or revenue depends on the contract: you pay for what you lease, and receive for what you rent out.

### Work order {#auto-work-order}

When a [work order](ai_workorder.md#complete) is completed:

- each assignee with an actual cost gets a transaction with the hours, the role and the person in its subject, marked as **Labour**;
- when a **Confirmed Total Cost** was entered that differs from the calculated total, a **Cost Adjustment** books the difference. It
  is negative when the confirmed cost is lower.

Together the transactions then add up to the confirmed cost. The P&L center and transaction type are those of the work order. A work
order without an asset books transactions without an asset, and these can't be matched to a budget.

### Consumed items {#auto-items}

When the [item movement](ai_itemmovement.md) is completed, the value of the items is booked. On a work order it uses the P&L center
and transaction type of the work order. On an asset without a work order it uses the cost setup of the asset's category for
*Items Consumption*. Items without a value book nothing.

### Sale of an asset {#auto-sale}

A completed disposal with the scenario *Sell* books the **Sales Amount** as revenue. The other
[scenarios](ai_disposal.md#scenario) book nothing; add what the scrapping or return cost by hand.

## In detail: transactions you add by hand {#manual}

### On an order or on the asset {#manual-where}

Add the cost on the order that caused it, when there is one: it then has the right **Cost Origin**, and the P&L center and
transaction type are filled in from the cost setup of that process. On the asset's **Costs** tab there is no process, so
you choose both yourself. Steps: [Add a transaction by hand](../guides/cost-revenue/index.md#manual).

### Avoid counting twice {#double}

Don't add by hand what a process books: the price of a received asset, the hours of assignees or consumed items. For a work order whose
invoice differs from the calculated cost, fill in **Confirmed Total Cost** instead.

## In detail: P&L centers and transaction types {#setup}

- A **P&L Center** is where costs and revenue are booked, for example a department. It belongs to a business unit and has a
  **Center Type**.
- A **Transaction Type** says what the cost is, for example maintenance or fuel.

Both are linked to the categories and to each other on their **Associated** tabs.

### Business unit of a P&L center {#center-business-unit}

You choose it when you create the center, and it can't be changed afterwards. A center is offered only for assets of that business
unit, so a department that works in two business units needs two centers.

### Center Type {#center-type}

*Cost*, *Revenue* or *Profit*: whether the center only spends, only earns or does both. It is information for your reports; it doesn't
limit what can be booked there.

### Associated categories, centers and types {#associated}

The links keep the lists short and prevent wrong bookings. When fuel is linked only to vehicles, nobody can book fuel on a printer.
On a [budget line](ai_budget.md#pl-center), only the transaction types linked to the chosen P&L center are offered.

## In detail: cost setup {#cost-setup}

The cost setup fills in the P&L center and transaction type for you. On the category's **Costs Setup** tab there is a
**Cost Setup** per **Process** with its **P&L Center** and **Transaction Type**. When you choose an asset or group on an order or
transaction, these are filled in from the setup of its category. Steps:
[Set up the cost setup](../guides/cost-revenue/index.md#cost-setup).

### Process {#process}

The same asset can cost money in different ways, and each may belong elsewhere: the purchase of a van to investments, its repairs to the
workshop. That is why there is a setup per process:

| Process | Used on |
|---|---|
| *Purchase Order* | the lines of a purchase order |
| *Work Order* | the work order: its hours, items, expenses and adjustment |
| *Items Consumption* | items consumed on an asset without a work order |
| *Disposal* | the disposal |
| *Lease Cost*, *Rent Cost* | assets you lease or rent from others |
| *Lease Revenue*, *Rent Revenue* | assets you lease or rent out |
| *Transfer Order*, *Service Order*, *Warranty* | the costs you add by hand on them |

### One setup per category, process and business unit {#setup-unique}

A setup belongs to the business unit of its P&L center: add one setup per category, process and business unit, and the app takes the
one of the asset's business unit.

### When no setup is found {#setup-missing}

The P&L center and transaction type stay empty, and you choose them yourself. Only the asset's own category is looked at: a setup on a
category above it doesn't count. A transaction without them can't be matched to a budget.

## Guides {#guides}

- [Cost and revenue guide](../guides/cost-revenue/index.md){#ai-cost-cost-revenue-guide}
