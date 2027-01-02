---
title: Work order templates
keys: [ai_workordertemplate, ai_tasktemplate, ai_assigneetemplate, ai_itemtemplate, ai_pipelinetemplate]
area: maintenance
order: 40
---

A template describes a standard job once, so every work order for it starts the same: the type, the people, the items and the steps.
Templates are under **Settings → Templates**.

## What it is for {#purpose}

Most maintenance work repeats: the same inspection, on many assets, year after year. A template holds what the job always needs, so
nobody writes it again and nothing is forgotten. Everyone does the job in the same way, whoever plans it and whoever does it.

Templates also carry the estimate. The hours, roles and items of a template give the cost of one such job, and Asset Insider uses it
to forecast the cost of planned work long before a [work order](ai_workorder.md) exists.

## When to use it {#use-cases}

- **Planned maintenance** – the yearly service of a UPS. A [maintenance plan](maintenance-plan.md) names the template and creates a
  complete work order for every UPS, each year.
- **A checklist that must be followed** – an inspection of vehicles with ten mandatory checks. The technician gets the same ten tasks
  every time.
- **Regular readings** – a monthly check of printers. One task asks for the page counter and saves the value on the asset.
- **A job that is planned by hand, but often** – preparing a laptop for a new employee. The planner chooses the template on a new work
  order and only changes what is different this time.
- **A budget for next year** – with the hours and items filled in, the planned work of the coming year shows its estimated cost.

Use no template for a one-off job: fill in the [work order](ai_workorder.md#create) itself.

How to do it, step by step: [Work orders guide](../guides/work-orders/index.md).

## How it works {#how-it-works}

### What a template holds {#work-order-template}

A **work order template** (**Settings → Templates → Work Order Templates**) has the general details of the job – type, priority,
description, duration, who and where. Below them, it lists three kinds of rows:

| Rows | Say | Belong to |
|---|---|---|
| Task templates | what must be done, step by step | any number of templates: the same step can be shared |
| Assignee templates | which roles are needed, how many people and for how long | this template |
| Item templates | which items are used up | this template |

A fourth kind, the [pipeline template](#pipeline-template), is separate. It is for jobs that group several work orders.

### Two ways a template is used {#two-ways}

- **By hand** – a user chooses the template on a work order. The asset must be chosen first, because the template can take values
  from it. After a confirmation, the values of the template replace those on the work order. What is empty in the template stays as
  it is. The tasks, assignees and items are added when the work order is saved.
- **By a maintenance plan** – the plan's action names the template. When the action is due, the work order is created complete.

The two ways differ in two points:

| | By hand | By a maintenance plan |
|---|---|---|
| Due date | start date plus **Expected Duration**; weekends and [non-working days](ai_workordertype.md#non-working-days) are skipped. A due date that is already filled in stays | calendar time, counted from the date of the plan's action; weekends and non-working days aren't skipped |
| *Select Parameter* | the **asset's own** value of the parameter; when the asset has none, the parameter's **default** value | the **asset's own** value of the parameter; when the asset has none, the field stays empty |

### Changing a template {#changes}

A changed template applies to work orders that choose it afterwards. Existing work orders keep what they got.

On an existing work order, choosing another template replaces only the tasks, assignees and items that have not started yet. Started
and completed tasks, people who have begun and items that have been moved stay. Choosing the template it already has changes nothing.
To take over a changed template, clear the field, save, and choose the template again.

A task template can be shared. A change to it reaches every work order template that uses it.

Inactive task, assignee and item templates are not copied to new work orders. Deactivate one to leave it out without deleting it.

## What it changes {#effects}

A template changes nothing on an asset. It fills in the work order:

| In the template | On the work order |
|---|---|
| Type, priority, description | copied |
| Expected Duration | the expected duration and the due date |
| Reserve Asset | whether the asset is [reserved](ai_workorder.md#reserve) while the work is in progress |
| Assignment | the company, location and primary assignee |
| Task templates | one [task](ai_workorder.md#tasks) each, not started, with the due date of the work order |
| Assignee templates | one [assignee](ai_workorder.md#resources) row per person needed, with the role, hours and hourly cost, but without a name |
| Item templates | one [item movement](ai_itemmovement.md) per group, from the execution location |

The **Total Cost** of the template is the estimate of planned actions that have no work order yet. You see it as forecast on the
[PPM Schedule](enrollments.md#forecast).

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, **AI - Master Data Manager** | create and change the work order templates with their tasks, assignees and items |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | see the templates |
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, a System Administrator | create and change the pipeline templates; the other roles above can see them |
| Asset Insider | copies the template to the work order, and calculates the costs |

## In detail: the work order template {#details}

### Work Order Template {#name}

The name. Users and maintenance plans choose the template by it, so name the job and the kind of asset: *UPS – yearly service* rather
than *Service*.

### Work Order Type, Priority and Description {#general}

**Work Order Type** and **Work Order Priority** are required. The work order also takes over **Report As Downtime**
from the [type](ai_workordertype.md#work-order-types), by hand and from a maintenance plan. **Work Order Description** tells the person who does the
work what the job is about; leave the single steps to the tasks.

### Expected Duration {#duration}

How long the job takes, as a length of time – for example 4 hours or 2 days. It is required, because it gives the due date. It is the
time from start to end, not the working hours of the people: those are in the assignee templates.

### Assignment {#assignment}

How the work order gets its **Company**, **Location** and **Primary Assignee**. For each, you choose where the value comes from:

| Choice | The value | Use it when |
|---|---|---|
| *Select Manually* | the one you pick in the template | it is always the same, for example one service provider |
| *Select Parameter* | the value of a [parameter](ai_parameter.md) | the assets have different ones, for example a parameter *Service company* |
| *Current Asset Property* | the asset's own company, location or assignee | the work is done where the asset is, or by the person who has it |

When a choice is left empty, the template doesn't fill in that value.

The location matters for the items: they are taken from the work order's execution location. Without a location, no items are added.

### Reserve Asset {#reserve}

Reserves the asset while the work is in progress, so nobody moves it or hands it out in the meantime. Choose it for work during which
the asset can't be used.

### Items Cost, Assignees Cost and Total Cost {#costs}

Shown in the header. **Items Cost** is the sum of the item templates, **Assignees Cost** the sum of the assignee templates, and
**Total Cost** both together. They are calculated.

## In detail: tasks {#tasks}

The steps of the job, copied to the work order as tasks. **Subject** is the step in a few words, and **Description** the explanation.
**Priority** is *Low*, *Normal* or *High*.

### Order and Mandatory {#task-order}

**Order** is the sequence of the steps. **Mandatory** marks the steps that must not be left out. What that means when the work order
is completed is in [Tasks](ai_workorder.md#tasks).

### Task Type {#task-type}

| Task Type | For |
|---|---|
| *Verification* | something to check |
| *Instruction* | something to do |
| *Custom Parameter* | a value to read or measure, saved in a parameter of the asset |
| *Text* | an answer in words |

### Parameter {#task-parameter}

Only for *Custom Parameter*, and required there: the [parameter](ai_parameter.md) whose value the task collects, for example the page
counter. It is set on the task only when the task's asset has that parameter.

### Associated Group {#task-group}

Sends the step to a part of the asset. For the service of a server rack, a step can be for the UPS inside it:

- When the work order's asset is itself of that group, the task is for that asset.
- Otherwise, the task goes to the asset's child asset of that group, when there is exactly one.
- When there is none, or more than one, the task gets no asset, and you choose it on the work order.

Without an associated group, the task is for the work order's asset.

## In detail: assignees {#assignees}

The people the job needs, by [role](ai_workordertype.md#roles) and not by name, because the template is for every site and every year.

### Role and Hourly Cost {#assignee-role}

**Role** is the trade that is needed. **Hourly Cost** is taken from the role and can be changed for this job. A later change of the
role's cost doesn't change the template.

### Number of Assignees and hours {#assignee-hours}

**Number of Assignees** is how many people of the role are needed. **Estimated Work Hours (per Assignee)** is the time each of them
works. The work order gets one assignee row per person; the planner then fills in the names.

**Estimated Total Cost** = hours × hourly cost × number of assignees. Two technicians for 3 hours at 40 an hour cost 240.

## In detail: items {#items}

The items the job consumes, for example filters or batteries. See [Items](ai_item.md).

### Group and Quantity {#item-group}

**Group** says what is needed, and **Quantity** how much. The work order gets an item movement for each group, from its execution
location, with the status *Created*. If the location doesn't have the item yet, it is added there with nothing in stock, so you see
that it has to be supplied.

### Unit Price {#item-price}

Taken from the group, and can be changed. **Estimated Total Cost** = quantity × unit price. It is the estimate of the template; the
work order uses the average price of the item at the location.

## In detail: pipeline templates {#pipeline-template}

**Settings → Templates → Pipeline Templates.** The pattern for the [pipelines](ai_workorderpipeline.md) a maintenance plan creates
on a location. A pipeline groups the work orders of one larger job, for example the yearly service of all equipment in a building.

- **Pipeline Template** – the name; it becomes the name of the pipeline.
- **Description** and **Pipeline Priority** – copied to the pipeline.
- **Expected Duration** – the time the whole job takes, as a length of time. The plan calculates the pipeline's start or due date
  from it.

A pipeline template lists no work orders. Which ones belong to the pipeline follows from the plan and the assets at the location.
See [Default Pipeline Template](maintenance-plan.md#default-pipeline-template).

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workordertemplate-work-orders-guide}
- [Maintenance plans guide](../guides/maintenance-plans/index.md){#ai-workordertemplate-maintenance-plans-guide}
