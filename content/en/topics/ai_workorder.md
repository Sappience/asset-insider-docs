---
title: Work orders
keys: [ai_workorder, ai_task, ai_assignee, ai_failurereport, ai_workorderline, ai_bpf_workorder, work-orders, ai-dialogs]
area: maintenance
order: 10
---

A work order records work to be done on an asset. Open them from **Maintenance → Work Orders**.

## What it is for {#purpose}

A work order plans and records one job on an asset: what has to be done, where, by whom, by when and at what cost. It keeps the
people, items and tasks of the job together, takes the job through planning, work and review, and leaves the work and its
cost in the asset's history.

## When to use it {#use-cases}

- **Regular maintenance** – a UPS is tested every quarter. The [maintenance plan](maintenance-plan.md) creates each work order when
  it is due, with its tasks, people and items; the technician does the test and records the result.
- **Something is broken** – an employee reports a faulty printer in a [service request](ai_servicerequest.md). You create the work
  order from the request; completing the work order completes the request too.
- **One-off work** – an asset needs an inspection or a repair that nobody planned. You create the work order by hand, with a
  [template](ai_workordertemplate.md) when it is a standard job.
- **The work finds another problem** – you close the work order with a follow-up order, which takes over its details.

Use something else when an asset goes out for repair to a service provider ([service order](ai_serviceorder.md)), or when only its
person, availability or condition changes and no work is done ([quick action](ai_quickaction.md)).

How to do it, step by step: [Work orders guide](../guides/work-orders/index.md).

## How it works {#how-it-works}

A work order goes from *Created* through *Planned*, *Scheduled*, *In Progress* and *For Review* to *Completed*. It can be stopped on
the way as *Canceled* or *Missed*.

### Where work orders come from {#create}

- **By hand** – [create a work order](../guides/work-orders/index.md#create) for one-off work.
- **From a service request** – for the asset someone reported.
- **From a maintenance plan** – the plan creates its work orders when they come due.

A **Work Order Template** can fill in most of the order (see [Templates](#template)). However it starts, a work order is handled the
same way from then on.

### The stages {#stages}

The process bar at the top leads the work order through its stages. Each stage asks for its own fields, and only the fields of the
current stage can be changed. Moving to the next stage sets the **Work Order Status**:

| Stage | Asks for | Status |
|---|---|---|
| Initiation | asset, type, expected dates and duration | Created |
| Scheduling | the dates, company, location, primary assignee | Planned |
| Actual Start | **Actual Start Date** | Scheduled |
| In Progress | **Asset Condition**, **Actual End Date** | In Progress |
| Review | **Calculated Total Cost** (check, not required), **Confirmed Total Cost**, **Close Order As** | For Review |

Once the actual start date is filled in, only a System Administrator or an Asset Insider Manager can move the order back to an
earlier stage.

### Complete a work order {#complete}

On the **Review** stage choose **Close Order As**:

- **Completed** – confirm, and the order is completed.
- **With New Follow-Up Order** – a new work order opens, filled in from this one (asset, location, company, assignee, template, type,
  priority, failure type and more). When you save it, this order is completed and the new one opens. If you cancel the new order,
  nothing is completed.

Only a System Administrator, an Asset Insider Manager or a Maintenance Manager can complete a work order. A completed order is
inactive and read-only.

Step by step: [Complete the work order](../guides/work-orders/index.md#close).

### Cancel or mark as missed {#cancel}

**Cancel** and **Missed** on the ribbon ask for a reason, then close the order:

- Its open assignees and tasks are canceled, its open item movements are removed, and a reserved asset is released.
- **Cancel** also cancels a linked service request; **Missed** leaves it open.

The owner can do this while the order is Created, Planned or Scheduled; a System Administrator, Asset Insider Manager or
Maintenance Manager at any time before it is closed. A canceled or missed order is inactive and read-only.

## What it changes {#effects}

A work order changes other records as it moves on. The biggest change is at the end: a completed order sets the asset's condition,
takes the items out of stock, and books the cost of the work.

### What happens at each status {#status-effects}

- **Scheduled** – the order's item movements are confirmed for the start date, its assignees are scheduled, task due dates follow
  the order's due date, and the primary assignee is added to the assignees if missing.
- **In Progress** – with **Reserve Asset** on, the asset (and the assets of the tasks) are reserved, so no other transaction can use
  them.
- **Completed** – the asset is free again and takes the order's **Asset Condition**; item movements are completed; the values of
  custom-parameter tasks are written to the asset; time costs and any cost adjustment are booked (see [Costs](#costs)); a linked
  service request is completed.
- Moving back to **Created** or **Planned** sets item movements and assignees back as well.

### Costs {#costs}

The **Cost Overview** tab compares expected and actual cost:

- **Expected** – items (requested quantity × price) + time (estimated hours × hourly cost) + expenses.
- **Actual** – items consumed + time (actual hours × hourly cost) + expenses (the cost records on the **Expenses** tab).
- **Confirmed Total Cost** – the cost you confirm on the Review stage.

When the order is completed, a cost record is booked for each assignee's work, and a **Cost Adjustment** for the difference
between the confirmed and the calculated total. The records for the assignees' work are marked **Labour**: that work is already
in the time cost, so the expenses leave them out and it is not counted twice.

## Who does what {#roles}

| Who | Does |
|---|---|
| Owner of the work order | plans it; can cancel it or mark it as missed while it is Created, Planned or Scheduled |
| Primary assignee | the person in charge of the work |
| Assignees | do the work, each in a **Role** that gives the hourly cost |
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, System Administrator | complete the order; can cancel it at any time before it is closed |

The **AI - Maintenance Agent** role can create and change work orders, but not complete them.

## In detail: the job {#details}

### Asset {#asset}

The asset the work is done on. Choose it first: it fills in the company, execution location and primary assignee when they are
empty, and a template needs it too.

### Work Order Name and Description {#name}

**Work Order Name** is a short title next to the order's number; you can search by it. **Work Order Description** says what
needs to be done. A template fills it in, and choosing a **Work Order Type** can offer the type's own description.

### Work Order Type {#type}

The kind of work, for example inspection or repair, from your list of [work order
types](ai_workordertype.md#work-order-types). It is used to group and report the work, and it decides **Report As Downtime**.

### Priority {#priority}

How urgent the work is: *Low*, *Medium*, *Important* or *High*. It helps people decide what to do first; it doesn't change the
dates.

### Failure Type {#failure-type}

What failed, from your list of [failure types](ai_workordertype.md#failures). Fill it in for repairs, so you can see later
which failures happen most often.

### Report As Downtime {#downtime}

Marks the order as downtime of the asset: the asset couldn't be used because of it. It comes from the work order type or the
template, and you can change it. These orders are in the **Downtime** view.

### Reserve Asset {#reserve}

When it is on, the asset and the assets of the tasks are reserved while the work is *In Progress*, so nobody can transfer,
dispose of or hand them over meanwhile. They are free again when the order is completed or canceled. Leave it off for work
that doesn't stop the asset from being used.

### Templates {#template}

A **Work Order Template** fills in the order from a standard job. Choose the asset first; the template then replaces the current
values:

- on the form: type, priority, description, expected duration, reserve asset, and company, location and primary assignee – a fixed
  value, a parameter's value or the asset's own value, as the template says;
- when you save: the assignees (per role), the items to consume and the tasks.

Changing or removing the template later replaces only what has not started yet: tasks not started, assignees still planned, item
movements still created. See [Work order templates](ai_workordertemplate.md).

## In detail: assignment and dates {#assignment}

### Company {#company}

The company of the work order, usually the asset's. It is filled in from the asset when empty, or by the template.

### Execution Location {#location}

Where the work is done; the items are taken from the stock of this location. It is filled in from the asset when empty.
Changing it moves the open item movements to the new location.

### Primary Assignee {#primary-assignee}

The person responsible for the order as a whole. When the order becomes *Scheduled*, this person is added to the assignees if
missing.

### Pipeline {#pipeline}

The [pipeline](ai_workorderpipeline.md) that groups this order with the other orders of a larger job. The pipeline's status
follows its orders.

### Dates and duration {#dates}

**Expected Start Date**, **Expected Due Date** and **Expected Duration** fill each other in: enter two and the third is calculated.
**Expected Duration** is a length of time, not a number of days: type it as, for example, *30 minutes*, *4 hours* or *2 days*
(it is kept in minutes). The calculation counts days around the clock and skips weekends and the
[non-working days](ai_workordertype.md#non-working-days). When all three are filled in and the duration is longer than the time
between the dates, the duration shows a warning. **Actual Duration** is calculated the same way from the actual dates.

## In detail: checks before and during the work {#checks}

### Indicators {#indicators}

The **Indicators** section warns about problems; it doesn't stop you:

| Indicator | Warns when | Checked while |
|---|---|---|
| Location Check | the asset is at another location than the order | Planned, Scheduled |
| People Assigned | a role on the Resources tab has no person | Planned |
| Availability Check | the location doesn't have enough of an item | Planned |
| Reservation Check | the asset is reserved by another transaction | Scheduled |
| Mandatory Tasks | a mandatory task isn't completed | In Progress, For Review |

### What to do about a warning {#indicator-actions}

- **Location Check** – move the asset, or change the **Execution Location** when the work is done where the asset is.
- **People Assigned** – choose a person for each role on the **Resources** tab.
- **Availability Check** – bring the missing items to the location, or ask for a smaller quantity.
- **Reservation Check** – find out which transaction holds the asset, and finish it or agree on another date.
- **Mandatory Tasks** – complete the tasks marked as mandatory.

## In detail: people and items {#people-items}

### Resources {#resources}

The **Resources** tab lists who does the work and what it uses:

- **Assignees** – one row per person needed, with a **Role**, the **Assignee** (person), estimated and actual work hours. The hourly
  cost comes from the role.
- **Items** – the items to consume, as item movements from the order's location. Changing the execution location moves the open
  item movements to the new location.

### Role and Assignee {#role}

The **Role** is the skill the job needs, for example electrician, and brings the hourly cost. The **Assignee** is the person.
A template can ask for a role without naming a person; you choose the person when you plan. Both are locked once the assignee
is *Scheduled*.

### Estimated and Actual Work Hours {#hours}

**Estimated Work Hours** × **Hourly Cost** gives the expected cost of a person, **Actual Work Hours** × **Hourly Cost** the
actual one. A scheduled assignee without actual hours shows a warning in the list: without them, that person's work costs
nothing in your reports.

### Hourly Cost {#hourly-cost}

It is filled in from the role, and you can change it for this order, for example for overtime.

### Items {#items}

Each item is an [item movement](ai_itemmovement.md) of the type *Consumption*. It follows the order: *Created* while you plan,
*Confirmed* when the order is *Scheduled* – the quantity is then set aside for it – and *Completed* when the order is
completed, which takes it out of stock.

## In detail: tasks {#task-details}

### Tasks {#tasks}

The **Tasks** tab holds the steps of the job. Each task has a type:

- **Verification** – pick a result;
- **Instruction** – confirm it was done (yes / no);
- **Text** – write a note;
- **Custom Parameter** – enter a value (a date, number, text, choice or record) that is written to the asset's parameter when the
  order is completed.

Select a task and **Complete**: enter its value and the **Asset Condition**. A **Mandatory** task shows a warning until it is
completed. **Cancel** cancels a task; its asset is released.

### Associated Asset and Associated Group {#task-asset}

A task can be done on the order's asset or on one of its child assets, for example the battery of a UPS. When the template
names an **Associated Group**, the task goes to the child asset of that group. A custom-parameter task writes its value to the
associated asset.

### Task assignee, priority and dates {#task-plan}

- **Assignee** – which of the order's people does the task.
- **Order** – the sequence of the steps.
- **Priority** – *Low*, *Normal* or *High*.
- **Start Date**, **Due Date** and **Duration** – fill each other in, counting working days only. The due date follows the
  order's when the order is scheduled.

### Asset Condition of a task {#task-condition}

The condition the task's asset is left in. When the order is completed, a child asset takes the condition from its task; the
order's own asset takes the one from the order.

## In detail: the result {#result}

### Actual Start Date and Actual End Date {#actual-dates}

When the work really started and finished. The end can't be before the start. **Actual Duration** is calculated from them in
working days.

### Asset Condition {#condition}

The condition the asset is left in: *Operational*, *Faulty*, *Broken* or *Non-repairable*. The asset takes it when the order
is completed. Choose *Non-repairable* with care: it also creates a [disposal](ai_disposal.md#from-asset) for the asset.

### Resolution, Root Cause and Actions Taken {#resolution}

- **Resolution** – how the problem was solved, from your [list](ai_workordertype.md#resolutions).
- **Root Cause** – what caused it, from the same setup.
- **Actions Taken** – what was done, in your own words.

They aren't required, but they are what you look for the next time the same asset fails.

## In detail: cost fields {#cost-details}

### Items, time and expenses {#cost-parts}

| | Expected | Actual |
|---|---|---|
| Items | requested quantity × price | cost of the items consumed |
| Time | estimated hours × hourly cost | actual hours × hourly cost |
| **Expenses** | cost records on the **Expenses** tab | the same |

All of them are calculated. Use **Expenses** for what isn't an item or an hour, such as a contractor's invoice or travel.

### Confirmed Total Cost and Cost Adjustment {#confirmed}

**Confirmed Total Cost** starts as the actual total and you can correct it on the **Review** stage. The difference is booked
as a **Cost Adjustment**. For example, with an actual total of 180 and a confirmed total of 200, an adjustment of 20 is
booked.

### P&L Center and Transaction Type {#cost-setup}

How the costs of the order are classified in your [costs and revenue](ai_cost.md#setup).

## In detail: related records and views {#related}

### Origin and failure reports {#origin}

The **Origin** tab shows where an automatic order came from: the **Trigger**, and the **Maintenance Plan**, **Enrollment Line**,
**Failure Report** or **Service Request**. A failure report records the failure type, cause and action found; when the order is
completed, its failure reports are linked to the asset.

### Failure reports {#failure-reports}

A failure report has a **Failure Type**, a **Failure Cause** and a **Failure Action**. Each depends on the one before: only
the causes of the chosen type and the actions of the chosen cause are offered. A failure type can also start an event
[maintenance plan](maintenance-plan.md).

### Gallery {#gallery}

Pictures of the work, for example before and after the repair. They show in the gallery of the asset too. The tab appears once the work
order has an **Asset**; when the order is completed or canceled, its pictures can't be changed any more. More in
[Images Gallery](images-gallery.md).

### Follow-up orders {#follow-up}

An order created with *With New Follow-Up Order* names the earlier one in **Associated Work Order**. The earlier order lists
its follow-ups on the **Follow Up Orders** tab.

### Views {#views}

- **Open Work Orders** – everything that isn't closed.
- **Pending Jobs**, **Planned Jobs** and **Scheduled Jobs** – open orders that are *Created*, *Planned* or *Scheduled*.
- **Delayed Work Orders** – open orders about a day or more past their expected due date.
- **Downtime** – orders with **Report As Downtime**.
- **Completed**, **Canceled** and **Missed Work Orders** – the closed ones.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#workorder-guide}
- [Service requests guide](../guides/service-requests/index.md){#ai-workorder-service-requests-guide}
