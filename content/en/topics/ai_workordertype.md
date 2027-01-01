---
title: Maintenance settings
keys: [ai_workordertype, ai_maintenancetype, ai_role, ai_failuretype, ai_failurecause, ai_failureaction, ai_resolution, ai_rootcause, ai_nonworkingday]
area: maintenance
order: 50
shape: setup
---

The lists that work orders and maintenance plans choose from. They are set up once, under **Settings**, and kept current.

## What it is for {#purpose}

These lists give maintenance a common language. When everyone chooses *Calibration* or *Worn part* from the same list, you can count
how often it happens, compare sites and see what it costs. With free text, the same fault has ten names.

Keep each list short: a dozen clear entries are used correctly, a hundred aren't. Each list has an **Active** and an **Inactive**
view: deactivate an entry you no longer use instead of deleting it, so older work orders keep their values.

## What it affects {#effects}

| List | Used on | Decides |
|---|---|---|
| Work order types | work orders, work order templates | what kind of work it is, and whether it counts as downtime |
| Maintenance types | maintenance plans | whether the work is preventive or corrective, in all figures |
| Roles | assignees of work orders and templates | who can be assigned, and the hourly cost |
| Failure types, causes and actions | service requests, work orders, failure reports, maintenance plans | how failures are recorded, and which failure starts a plan |
| Resolutions and root causes | work orders | how the work ended, and why it was needed |
| Non-working days | work orders, tasks, pipelines | which days a duration skips |

**AI - Asset Insider Manager** and **AI - Master Data Manager** can create and change all of them. For the other roles, see each list.

## In detail: work order types {#work-order-types}

**Settings → Maintenance → Work Order Types.** The kind of work a work order is, for example *Inspection*, *Repair* or *Calibration*.
Every work order and every [work order template](ai_workordertemplate.md) needs one. **AI - Maintenance Manager** can also create and
change them.

### Work Order Type {#type-name}

The name users pick. Name the kind of work, not the asset or the reason: *Repair*, not *Printer repair*.

### Report As Downtime {#type-downtime}

Marks work orders of this type as downtime; a work order takes the value from its type when a user chooses the type or a
maintenance plan creates the order, and it can be changed there. Choose it for work during which the asset can't be used, such as a repair. Leave it off for a visual inspection. See
[Report As Downtime](ai_workorder.md#downtime).

### Description {#type-description}

What the type is for. When a user chooses the type on a work order, Asset Insider can also take it over as the description of the
work order.

## In detail: maintenance types {#maintenance-types}

**Settings → Maintenance → Maintenance Types.** The kind of maintenance a [maintenance plan](maintenance-plan.md#maintenance-type)
does, for example *Statutory inspection*, *Yearly service* or *Repair after failure*. Every plan needs one. **AI - Maintenance
Manager** can also create and change them.

### Work Kind {#work-kind}

*Preventive* (planned work) or *Corrective* (work that answers a fault). It is required, because the
[PPM Schedule](enrollments.md) figures use it: the preventive share, compliance, planned work and costs. Only preventive work counts
for [compliance](enrollments.md#compliance).

Choose it by the reason for the work, not by what is done: changing a battery every three years is preventive, changing it because it
failed is corrective. A change applies to the figures of all plans with this type.

**Maintenance Type** is the name, and **Description** explains when to use it.

## In detail: roles {#roles}

**Settings → Maintenance → Roles.** The skills or trades that do the work, for example *Electrician* or *Technician*. A work order
asks for people by role (its **Resources** tab), and a work order template lists the roles it needs. **AI - Maintenance Manager** can
also create and change them.

These roles are about the work. They give no access to Asset Insider; the security roles do that.

### Hourly Cost {#role-cost}

The cost of one hour of this role, used for the time cost of work orders. It is filled in when the role is chosen on an assignee or
an assignee template, and can be changed there. A new hourly cost applies to people added afterwards; existing work orders and
templates keep theirs. See [Hourly cost](ai_workorder.md#hourly-cost).

### People {#role-people}

The people who have this role. On a work order, only they are offered for the role. One person can have several roles.

**Role** is the name, and **Description** says what the role covers.

## In detail: failures {#failures}

**Settings → Maintenance → Failure Types.** A three-level list to record what went wrong:

- **Failure type** – what failed, with a name, an optional code and a description. On the **Associations** tab, link it to the asset
   categories it applies to.
- **Failure causes** – on the failure type's form: why it failed, each with an optional code.
- **Failure actions** – on the failure cause's form: what to do about that cause.

For example: *Doesn't print* – *Worn roller* – *Replace the roller*.

These people can also create and change them: **AI - Asset Manager**, **AI - Inventory Manager**, **AI - Maintenance Agent**,
**AI - Maintenance Manager**, **AI - Warehouse Agent** and **AI - Warehouse Manager**.

### Where failures are used {#failures-use}

A work order and a [service request](ai_servicerequest.md#failure-type) carry a **Failure Type**. A
[failure report](ai_workorder.md#failure-reports) records the type, cause and action found for one asset.

Only what fits is offered: on a failure report the types of the asset's category, then the causes of the type, then the actions of
the cause. Changing the type clears the cause and the action. On a service request, the failure types follow from the chosen
[sub-category](ai_servicerequest.md#categories).

### Failures that start work {#failures-plan}

A reported failure can start a maintenance plan. An event plan that names the failure type creates the work order when the failure
is reported for an asset the plan applies to. Use it for failures where the answer is always the same. See
[Plan type](maintenance-plan.md#plan-type).

## In detail: resolutions {#resolutions}

**Settings → Maintenance → Resolutions** and **Root Causes.** Short lists (name and description) that close a work order: on the work
order's **Resolution** section the user picks how the problem was solved and what caused it.

- **Resolutions** say how the work ended, for example *Repaired*, *Part replaced* or *No fault found*.
- **Root causes** say why the work was needed, for example *Wear*, *Wrong use* or *Power failure*.

Many work orders with the root cause *Wrong use* call for training, not for more repairs. Unlike failure causes, root causes don't
depend on a failure type. See [Resolution](ai_workorder.md#resolution).

**AI - Maintenance Manager** can also create and change them, and **AI - Asset Manager** those of the own business unit and the units
below it.

## In detail: non-working days {#non-working-days}

**Settings → General → Non Working Days.** Public holidays and company days off: **Day Name**, **Day Type** (*Holiday* or *Company
Specific*) and **Date**.

When Asset Insider works out a duration in days – of a work order, a task or a pipeline – it skips weekends and the days in this list.
A job of three days that starts on Thursday morning ends on Tuesday morning; when the Monday is a holiday, it ends on Wednesday
morning.

Only active entries count: a deactivated day is a working day again.

Work orders created by a maintenance plan are the exception: their due date is counted in calendar days.

### Date {#day-date}

One date in one year. A holiday that returns every year needs an entry for each year. Add next year's holidays before the year starts;
durations that were calculated before aren't changed.

### Day Type {#day-type}

*Holiday* for a public holiday, *Company Specific* for a day off of your own company. Both are skipped in the same way. The days apply
to all locations, whatever country they are in.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workordertype-work-orders-guide}
