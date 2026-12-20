---
title: Inventory checks
keys: [ai_inventorycheck, ai_inventoryline, ai_inventorycheckparametervalue, new_inventorycheck]
area: inventory-checks
order: 10
---

An inventory check counts the assets and items at a location, finds what is missing or misplaced, and can record parameter values
on the way. Open inventory checks from **Actions → Inventory Checks**.

## Set up a check {#create}

1. Open **Inventory Checks** and select **New**.
2. Choose the **Inventory Location**. **Location Primary Contact** is filled in from the location.
3. Optionally set **Inventory Start Date** and **Inventory Due Date**.
4. Choose what to check: **Assets Physical Verification**, **Items Counting**, or both.
5. Select **Save**.
6. Optionally narrow the check with **Category Filter** (sub-categories are included) and choose parameters to record under
   **Parameter Filter**.

## The stages {#stages}

| Stage | Inventory Status |
|---|---|
| **Start Inventory** | Not Started → In Progress |
| **Check Inventory** | In Progress → For Review |
| **Review Inventory** | For Review → Reviewed |
| **Complete Inventory** | Completed |

## Start {#start}

Set **Start Inventory** and confirm. The check then lists:

- every free asset at the location (in the chosen categories) as an **inventory line**; each is reserved for the check;
- every item with stock at the location; the stock is blocked until the check ends.

The location, and what is checked, can't be changed after the start.

## Count {#count}

On each inventory line, set **Inventory Line Status** to *Found* or *Missing*, and fill in the parameter values and the condition. An asset
that is found but not on the list can be added: it is marked as additional and found.

When the counting is done, tick **Inventory Check Complete** (status *For Review*); the reviewer ticks
**Inventory Review Complete** (*Reviewed*).

## Complete {#complete}

Complete the last stage. You are warned if lines have no status; they count as *Missing*. Then:

- found assets get back their previous availability; missing ones become *Missing*;
- an additional asset from another location becomes *Misplaced*, moves to the checked location, takes its **Company** and is assigned to its primary
  contact;
- the parameter values and conditions are written to the assets;
- the assets are free again and the item stock is unblocked.

## Guides {#guides}

- [Inventory checks guide](../guides/inventory-checks/index.md){#ai-inventorycheck-inventory-checks-guide}
