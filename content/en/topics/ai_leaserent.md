---
title: Lease and rent
keys: [ai_leaserent, ai_leaserentitem, ai_leaserentline, new_leaserent, ai_contract]
area: purchase-orders
order: 30
---

A lease/rent records assets you lease or rent from someone, or rent out to a customer, with the contract and its payments.

## Contract and direction {#type}

- **Contract Type** – *Lease* or *Rent*.
- **Lease/Rent Type** – *In* (you take the assets; a cost) or *Out* (you rent your assets out; revenue). A lease is always *In*.
- **Lessor** and **Lessee** – the two parties; they can't be the same.
- **Location** – where the assets are kept or delivered.

A contract is created with the lease/rent when it is first saved.

## Lines {#lines}

Add a **Lease/Rent Item** per group: **Group**, **Quantity**, **Payment**, and optionally warranty details, a P&L center and a
transaction type. Each item gets one **Lease/Rent Line** per unit, where you fill in:

- **Existing Asset** and **Asset** – when the asset is already in Asset Insider (always so for renting out);
- otherwise **Name** and **Serial Number** of the new asset;
- for a lease: **Asset Price**, **Down Payment**, **Capitalized Cost** and **Residual Value**.

## The stages {#stages}

| Stage | What happens |
|---|---|
| **Create Lease/Rent** | the contract, its items and lines |
| **Approval Stage** | only when an approval policy applies |
| **Submit** | every line has an asset or serial number; **Submit** |
| **Signed Contract** | the contract is signed; the assets are updated |
| **Delivering Stage** | the assets are delivered |

When renting out, **Submit** reserves the assets; if one can't be reserved, the submit is undone.

## What the signed contract does {#signed}

- **Renting out** – each asset moves to the lease/rent location, *In Transit*, with the lessee as company and assignee and as
  **Renter**.
- **Leasing or renting in** – an existing asset gets **Asset Ownership** *Lease* or *Rent*; otherwise a new asset is created with
  that ownership (and, for a lease, a warranty).

Each asset is linked to the contract, and the down payment is booked as a cost.

## Delivery and payments {#delivery}

Tick **Delivered** on each line when the asset arrives: it becomes *Ready for Use* and free. When all lines are delivered, the
lease/rent is completed.

The periodic payments are booked as costs every day until the contract's end date; then the contract ends. Assets are not
returned automatically at the end – update them with a transfer or quick action.

## Guides {#guides}

- [Cost and revenue guide](../guides/cost-revenue/index.md){#ai-leaserent-cost-revenue-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-leaserent-approvals-guide}
