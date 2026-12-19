---
title: Maintenance settings
keys: [ai_workordertype, ai_maintenancetype, ai_role, ai_failuretype, ai_failurecause, ai_failureaction, ai_resolution, ai_rootcause, ai_nonworkingday]
area: maintenance
order: 50
---

The lists that work orders and maintenance plans choose from. An administrator sets them up once, under **Settings**, and keeps them
current. Each list has an **Active** and an **Inactive** view: deactivate an entry you no longer use instead of deleting it, so older
work orders keep their values.

## Work order types {#work-order-types}

**Settings → Maintenance → Work Order Types.** The kind of work a work order is, for example *Inspection*, *Repair* or *Calibration*.
Every work order and every work order template needs one.

- **Work Order Type** – the name users pick.
- **Report As Downtime** – marks work orders of this type as downtime; a work order takes the value from its type.
- **Description** – what the type is for.

## Maintenance types {#maintenance-types}

**Settings → Maintenance → Maintenance Types.** The kind of maintenance a maintenance plan does.

- **Maintenance Type** – the name.
- **Work Kind** – *preventive* (planned work) or *corrective* (work that answers a fault). The PPM Schedule figures use it: the
  preventive share, compliance, planned work and costs.
- **Description**.

## Roles {#roles}

**Settings → Maintenance → Roles.** The skills or trades that do the work, for example *Electrician* or *Technician*. A work order
asks for people by role (its **Resources** tab), and a work order template lists the roles it needs.

- **Role** and **Description**.
- **Hourly Cost** – the cost of one hour of this role, used for the time cost of work orders.
- **People** – the people who have this role.

## Failure types, causes and actions {#failures}

**Settings → Maintenance → Failure Types.** A three-level list to record what went wrong:

1. **Failure type** – what failed, with a name, an optional code and a description. On the **Associations** tab, link it to the asset
   categories it applies to.
2. **Failure causes** – on the failure type's form: why it failed, each with an optional code.
3. **Failure actions** – on the failure cause's form: what to do about that cause.

A work order and a service request carry a **Failure Type**. A failure report records the type, cause and action found for one
asset.

## Resolutions and root causes {#resolutions}

**Settings → Maintenance → Resolutions** and **Root Causes.** Short lists (name and description) that close a work order: on the work
order's **Resolution** section the user picks how the problem was solved and what caused it.

## Non-working days {#non-working-days}

**Settings → General → Non Working Days.** Public holidays and company days off: **Day Name**, **Day Type** (*Holiday* or *Company
Specific*) and **Date**.

When Asset Insider works out a duration in days – of a work order, a task or a pipeline – it skips weekends and the days in this list.
Add next year's holidays before the year starts.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workordertype-work-orders-guide}
