---
title: Lease and rent
keys: [ai_leaserent, ai_leaserentitem, ai_leaserentline, new_leaserent, ai_contract]
area: purchase-orders
order: 30
---

A lease/rent records assets you lease or rent from someone, or rent out to a customer, with the contract and its payments.

<!-- CHECK: where users open Lease/Rents – the app's site map has no entry for them. -->

## What it is for {#purpose}

Not every asset is bought. Leased and rented assets stand among your own, need the same care, and cost money every month until
the contract ends. A lease/rent brings the assets, the other party and the contract together: you know which assets aren't
yours, when they have to go back, and what they cost. It works the other way too, when you rent your own assets to a customer.

## When to use it {#use-cases}

- **Leasing a vehicle fleet** – ten new vehicles for 36 months. Each becomes an asset with its price, residual value and monthly
  payment.
- **Renting for a short time** – a generator for a building project, returned after two months.
- **Renting out your equipment** – a customer rents your printers. Each printer shows who the renter is, and the payments are
  revenue.
- **An approved request** – someone [requested an asset](ai_assetrequest.md#fulfillment), and it is leased or rented instead of
  bought. The lease/rent is created for you.

Use a [purchase order](ai_purchaseorder.md) when you buy, and a [transfer order](ai_transferorder.md) when your own assets move
between your own locations.

<!-- CHECK: no guide has the steps for a lease/rent. Link to the chapter once it is written. -->

## How it works {#how-it-works}

You record the parties, the items and a line per asset. When everything is filled in and approved, you submit it, sign the
contract and receive or hand over the assets. The contract then books the payments until its end date.

### Contract and direction {#type}

- **Contract Type** – *Lease* or *Rent*.
- **Lease/Rent Type** – *In* (you take the assets; a cost) or *Out* (you rent your assets out; revenue). A lease is always *In*.
- **Lessor** and **Lessee** – the two parties; they can't be the same.
- **Location** – where the assets are kept or delivered.

A contract is created with the lease/rent when it is first saved.

### Items and lines {#lines}

Add a **Lease/Rent Item** per group: **Group**, **Quantity**, **Payment**, and optionally warranty details, a P&L center and a
transaction type. Each item gets one **Lease/Rent Line** per unit, where you fill in:

- **Existing Asset** and **Asset** – when the asset is already in Asset Insider (always so for renting out);
- otherwise **Name** and **Serial Number** of the new asset;
- for a lease: **Asset Price**, **Down Payment**, **Capitalized Cost** and **Residual Value**.

### The stages {#stages}

| Stage | What happens |
|---|---|
| **Create Lease/Rent** | the contract, its items and lines |
| **Approval Stage** | only when an approval policy applies |
| **Submit** | every line has an asset or serial number; **Submit** |
| **Signed Contract** | the contract is signed; the assets are updated |
| **Delivering Stage** | the assets are delivered |

For a rent, **Submit** reserves the assets on the lines; if one can't be reserved, none is and the submit is undone. New
assets have nothing to reserve. A lease reserves nothing.

### Delivery and payments {#delivery}

Tick **Delivered** on each line when the asset arrives: it becomes *Ready for Use* and free. When all lines are delivered, the
lease/rent is completed.

The contract is checked every day. When a payment is due, it is booked, until the contract's end date; then the contract ends.
Assets are not returned automatically at the end – update them with a transfer or quick action.

## What it changes {#effects}

### What the signed contract does {#signed}

- **Renting out** – each asset moves to the lease/rent location, *In Transit*, with the lessee as company and assignee and as
  **Renter**.
- **Leasing or renting in** – an existing asset gets **Asset Ownership** *Lease* or *Rent*; otherwise a new asset is created with
  that ownership (and, for a lease with warranty details, a [warranty](ai_warranty.md)). Either way the asset is *In Transit* to
  the lease/rent location.

Each asset is linked to the contract, and the down payment is booked as a cost. The asset's
[timeline](asset-timeline.md#events) shows the change with *Lease/Rent* as its source.

### Company and assignee {#stakeholders}

Who the asset belongs to afterwards depends on the lessee:

| Lessee | Company of the asset | Assignee of the asset |
|---|---|---|
| a company | the lessee | the primary person of the location |
| a person | the company of the location | the lessee |

### Payments {#payments}

Each due payment is booked as one [cost or revenue](ai_cost.md) per line, on the asset: a cost for *In*, revenue for *Out*. So
the cost of a leased vehicle stands next to its repairs and fuel.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes lease/rents and contracts |
| **AI - Supply Chain Manager** | the same, for their own business unit |
| Approvers | approve or reject, when an [approval policy](ai_approvalpolicy.md) applies |
| **AI - Asset Manager**, **AI - Read-only** | read lease/rents |
| **AI - Financial Manager** | reads the contracts |
| Asset Insider | creates the contract, lines, assets and warranties, and books the payments |

## In detail: the parties and the place {#details}

### Contract Type and Lease/Rent Type {#contract-type}

A *Lease* is long-term financing: each asset has a price, a residual value and usually a down payment. A *Rent* only has the
regular payment. *In* and *Out* decide whether the payments are costs or revenue.

Changing one of the two clears **Lessor** and **Lessee**, because other parties are then offered. After the first save, the
types, the parties, the location and the vendor can't be changed. If one is wrong, start a new lease/rent.

### Lessor and Lessee {#parties}

The lessor gives the assets, the lessee uses them. Each can be a company or a person. For a lease, the lessee is one of your own
companies.

### Location {#location}

Where the assets go when the contract is signed. The location also decides which approval policy applies. When an asset on a
line is at another location, you get a warning, because it will have to travel.

### Expected Acquisition Date {#expected-date}

When you expect the assets. It is for planning only: nothing starts on that date. The view **Lease/Rent Lines by Expected
Acquisition Date** shows what is coming.

### Vendor {#vendor}

The supplier of the assets, when that isn't the lessor – for example the car dealer, while a bank is the lessor. New assets get
this vendor.

## In detail: items {#item-details}

### Group and Quantity {#group}

What you lease or rent, and how many. A line is created for each unit, named after the group's model. An item can't be changed
after saving, so check the quantity first.

New assets get the group and its category, and with them the [parameters and maintenance](ai_group.md#inheritance) that belong to
it.

### Payment and Total Payment {#payment}

**Payment** is the amount for one unit in one period, for example one month. **Total Payment** is the payment multiplied by the
quantity. How long a period is stands on the contract, in **Payment Frequency**.

### Has Warranty {#warranty}

For a lease only. The provider, duration and document are filled in from the group, and you can change them. When the contract is
signed, one warranty is created for the item and covers all its new assets. Existing assets keep the warranties they have.

### P&L Center and Transaction Type {#cost-setup}

How the payments and the down payment are classified in your [costs and revenue](ai_cost.md#setup). Only P&L centers of the
lease/rent's business unit can be chosen.

### Asset Request Line {#asset-request}

The line of the [asset request](ai_assetrequest.md) the item comes from. Such a lease/rent is a type *In*, is already approved
and has quantity 1 per item. No other items can be added by hand. When the asset is delivered, the request line gets the asset
and is completed.

## In detail: lines {#line-details}

### Existing Asset, Name and Serial Number {#existing-asset}

Tick **Existing Asset** when the asset is already in Asset Insider – for example when a rental is extended with a new contract.
When you rent in, only assets of the lessee are offered.

A new asset needs a **Serial Number**, which must be unique among all assets and lines. Its **Name** becomes the name of the
asset.

### Asset Price, Down Payment, Capitalized Cost and Residual Value {#lease-amounts}

All four are required on each line of a lease:

- **Asset Price** – what the asset would cost to buy;
- **Down Payment** – what you pay at the start. It is booked as a cost on the day the contract is signed;
- **Capitalized Cost** – the amount that is financed;
- **Residual Value** – what the asset is expected to be worth at the end.

Enter them as they stand in the contract: Asset Insider adds them up on the contract but doesn't calculate one from the other.
Only the down payment and the regular payment are booked.

### Delivered {#delivered}

Possible once the contract is signed, and can't be undone. The asset gets a *Received* event on its timeline.

## In detail: approval and progress {#progress}

### Approval {#approval}

When an [approval policy](ai_approvalpolicy.md#matching) for *Leasing/Renting* applies, the lease/rent shows **Subject of
Approval** and can't be submitted before it is approved. When it is rejected, it is canceled. When nobody answers within 28 days,
**Send for Approval** goes back to *No* and you can send it again – unless the policy has sequential approvers who were being
asked: then it is canceled.

### Submit {#submit}

Possible when every line is complete: an asset on each line when renting out, an asset or a serial number otherwise, and the
four amounts for a lease. For a rent, the assets on the lines are then *Reserved* with the reservation *Lease/Rent*. If
**Submit** goes back to *No*, an asset on a line is held by another transaction – then none of the assets is
reserved – or the order has no lines. A rent with only new assets can be submitted.

### Signed Contract {#signed-contract}

Confirm this only when both parties have signed. It changes the assets, books the down payment and starts the contract. It can't
be undone.

## In detail: the contract {#contract}

### Payment Frequency, Last Payment and Next Payment {#frequency}

**Payment Frequency** is *Weekly*, *Monthly*, *Quarterly*, *Half-Yearly* or *Yearly*. Every day, Asset Insider books the payment
of each signed contract whose **Next Payment** has come. **Last Payment** then shows that day, and Next Payment moves one period
on, counted from the due date. The cost is dated on the due date too.

When payments were missed, for example because Next Payment was filled in with a past date, Asset Insider books one missed
payment a day until it has caught up.

When Next Payment is empty, it is filled in with the **Maturity Date** plus one period. **A contract without a Next Payment or
Contract End Date books nothing**, so fill in the dates as soon as the contract is signed.

### Contract Start Date, Contract End Date and Term Length {#term}

On the **Contract End Date** the contract becomes *Expired* and no more payments are booked; one that is already due is still
booked that day. The start date and **Term Length (months)** are for your information: the end date isn't calculated from them.

### Type Of Lease and Interest Rate {#lease-terms}

**Type Of Lease** is *Open-end* or *Close-end*, as agreed in the contract: whether you settle a difference in value at the end or
simply return the asset. **Interest Rate** is for your information. Neither changes the payments.

### Contract Status {#contract-status}

| Status | Means |
|---|---|
| *Not Signed* | the lease/rent isn't signed yet; nothing is booked |
| *Signed* | in force; payments are booked |
| *Expired* | the end date has come |
| *Terminated* | ended early; no more payments are booked |

### Totals and Costs {#totals}

The contract adds up the amounts of all lines: down payment, payment, asset price, capitalized cost and residual value. The
**Costs** tab lists what has been booked so far. **Cash Flow Type** shows whether it is a cost or revenue.

### Views {#views}

- **Active Lease/Rent In** and **Active Lease/Rent Out** – what you lease or rent in, and what customers have from you.
- **Contract End in Next 3 Month** – contracts to extend or end. Check it every month and plan the return of the assets.
- **Unsigned**, **Expired** and **Terminated** contracts – the other states.

## Guides {#guides}

- [Cost and revenue guide](../guides/cost-revenue/index.md){#ai-leaserent-cost-revenue-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-leaserent-approvals-guide}
