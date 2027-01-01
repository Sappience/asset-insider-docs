---
title: Pipelines
keys: [ai_workorderpipeline]
area: maintenance
order: 20
---

A pipeline groups the work orders of one larger job – for example all the checks of one location's yearly service – so you can
follow them as one. Open pipelines from **Maintenance → Pipelines**.

## What it is for {#purpose}

Some jobs are bigger than one asset. The yearly service of an office building can mean 40 work orders: one for each air conditioner,
UPS and fire extinguisher. Each needs its own tasks, hours and result, but the question from above is about all of them: *is the
building done, when, and what did it cost?*

A pipeline answers it. It has its own dates and responsible person, counts its work orders, adds up their cost, and shows how far the
whole job is.

## When to use it {#use-cases}

- **The yearly service of a location** – a [maintenance plan](maintenance-plan.md) on the location creates one pipeline each year,
  with a work order for every asset in it.
- **A round of inspections** – every quarter, all vehicles of a depot are checked in the same week. The manager follows one pipeline
  instead of 25 work orders.
- **A project** – an office is refurbished, and printers, screens and cabling are worked on. You create a pipeline by hand and add
  the work orders to it.

Use something else for one job on one asset: a [work order](ai_workorder.md) with tasks and assignees is enough. Work orders that
only happen at the same time need no pipeline either.

How to do it, step by step: [Work orders guide](../guides/work-orders/index.md).

## How it works {#how-it-works}

A pipeline does no work itself. The work is in its work orders, and the pipeline follows them.

### Where pipelines come from {#create}

- **From a maintenance plan** – a plan for locations with the action *Create Pipeline* creates it from a
  [pipeline template](ai_workordertemplate.md#pipeline-template), for each location and each due action. The name, description,
  priority and duration come from the template. The work orders of the location's assets join it as they are created. In the meantime,
  the form says that the work orders are being generated.
- **By hand** – you create the pipeline with its name and dates, and choose it in the field
  [Pipeline](ai_workorder.md#pipeline) of each work order that belongs to it.

A work order is in one pipeline at most. When it is moved to another one, both are updated.

### Status from the work orders {#status}

The pipeline's status follows its work orders:

- while any work order is open – **In Progress** once one has started, else **Created**;
- when none is open – **Completed** if at least one was completed, else **Missed** if one was missed, else **Canceled**.

For example, a pipeline has ten work orders. The first one starts: *In Progress*. Nine are completed and the last one is canceled:
*Completed*. A work order counts as started from *In Progress* on.

A closed pipeline opens again when one of its work orders is reopened. A pipeline without work orders keeps the status it has.

**Actual Start Date** is the earliest actual start of its work orders; when the pipeline is completed, **Actual End Date** is the
latest actual end.

An administrator can turn this off with the environment variable *Pipeline status from work orders*; the status is then set by hand.
The actual dates aren't filled in from the work orders then, and open work orders don't stop you from closing the pipeline.

### Close a pipeline by hand {#close}

Normally you don't need to: the last work order closes the pipeline. You can't set a pipeline to **Completed** or **Missed** while it
still has open work orders: complete, cancel or close them first. The message says how many are still open.

When you complete a pipeline, empty actual dates are filled in: from the work orders, or with the current time when they have none.
A missed pipeline gets no dates.

### Pipelines that stay empty {#empty}

Every day, pipelines that were created but never got a work order are canceled once their expected due date has passed. This happens,
for example, when a location has no asset that the plan applies to.

## What it changes {#effects}

A pipeline doesn't change its work orders or their assets. Changing its dates, priority or primary assignee doesn't change those of
the work orders. What its status does change:

- A *Completed*, *Canceled* or *Missed* pipeline is inactive and moves out of the active pipelines.
- When a maintenance plan created the pipeline, the planned action it belongs to gets the same status: *In Progress*, *Completed*,
  *Canceled* or *Missed*. So the [PPM Schedule](enrollments.md) of the location shows whether its service was done.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Maintenance Agent**, **AI - Maintenance Manager**, **AI - Asset Insider Manager** | create and change pipelines |
| **AI - Asset Insider Baseline User**, **AI - Asset Manager**, **AI - Read-only** | see pipelines |
| Asset Insider | creates the pipelines of maintenance plans, sets the status and actual dates, cancels empty pipelines |

## In detail: the pipeline {#form}

### Pipeline Name and Description {#name}

What the job is. From a maintenance plan, both come from the pipeline template.

### Primary Assignee {#primary-assignee}

The person responsible for the job as a whole. Each work order has its own primary assignee.

### Priority {#priority}

How important the whole job is. It is for your planning, and doesn't change the priority of the work orders.

### Expected Start Date, Expected Duration and Expected Due Date {#dates}

When the job is planned. For a pipeline of a maintenance plan, the date of the planned action is either its start or its due date, as
the plan's [Pipeline Date Reference](maintenance-plan.md#action-date-type-location) says; the duration gives the other one.

The dates are for the pipeline as a whole. The due date also decides when an empty pipeline is canceled.

### Actual Start Date and Actual End Date {#actual-dates}

When the work really started and ended. They are filled in from the work orders. Compare them with the expected dates to see whether
the job was on time.

### Work orders, number and cost {#work-orders}

The form shows the pipeline's work orders as a list and as a chart. The header shows how many there are and the **Actual Total
Cost**, the sum of their confirmed costs. Canceled and missed work orders are left out of both, because no work was done.

### Status {#status-field}

| Status | Means |
|---|---|
| *Created* | no work order has started |
| *In Progress* | at least one work order has started, and at least one is still open |
| *Completed* | all are closed, and at least one was completed |
| *Missed* | all are closed; none was completed, and at least one was missed |
| *Canceled* | all are canceled, or the pipeline stayed empty |

### Gallery {#gallery}

The pictures of the whole job: those added on the pipeline and those of all its work orders. Once the pipeline is completed or canceled,
its own pictures can't be changed any more. More in [Images Gallery](images-gallery.md).

### Origin {#origin}

Where the pipeline came from: the **Maintenance Plan**, the **Enrollment Line** – the planned action – and the **Pipeline Template**.
They are filled in by the plan and can't be changed. A pipeline created by hand has none.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workorderpipeline-work-orders-guide}
