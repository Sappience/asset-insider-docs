---
title: Work order templates
keys: [ai_workordertemplate, ai_tasktemplate, ai_assigneetemplate, ai_itemtemplate, ai_pipelinetemplate]
area: maintenance
order: 40
---

A template describes a standard job once, so every work order for it starts the same: the type, the people, the items and the steps.
Templates are under **Settings → Templates**. Maintenance plans use them to create their work orders, and users pick one on a new
work order.

## Work order templates {#work-order-template}

**Settings → Templates → Work Order Templates.**

- **Template** – the name.
- **Details** – **Work Order Type**, **Work Order Priority** and **Work Order Description**.
- **Timelines** – **Expected Duration** in working days.
- **Assignment** – how the work order gets its **Company**, **Location** and **Primary Assignee**. For each choose:
  - *Select Manually* – the value you pick here;
  - *Select Parameter* – the value of a parameter;
  - *Current Asset Property* – the asset's own company, location or assignee.
- **Execution** – **Reserve Asset**: reserve the asset while the work is in progress.

Below, the template lists its tasks, assignees and items. The header shows the items cost, assignees cost and total cost.

## Task templates {#tasks}

The steps of the job, copied to the work order as tasks: **Subject**, **Description**, **Task Type** (*Verification*,
*Instruction*, *Custom Parameter* or *Text*), **Priority**, **Order** and **Mandatory**. A custom-parameter task names the
**Parameter** whose value it collects. With an **Associated Group**, the task goes to the asset's child asset of that group.

## Assignee templates {#assignees}

The people the job needs, by **Role**: **Number of Assignees**, **Estimated Work Hours (per Assignee)** and **Hourly Cost**.
**Estimated Total Cost** = hours × hourly cost × number of assignees. The work order gets one assignee row per person.

## Item templates {#items}

The items the job consumes: **Group**, **Quantity** and **Unit Price** (taken from the group, can be changed). **Estimated Total
Cost** = quantity × unit price. The work order gets an item movement for each, from its execution location.

## Pipeline templates {#pipeline-template}

**Settings → Templates → Pipeline Templates.** The pattern for the [pipelines](ai_workorderpipeline.md) a maintenance plan creates
on a location: **Pipeline Template** (name), **Description**, **Pipeline Priority** and **Expected Duration**.

## Changing a template {#changes}

A changed template applies to work orders that choose it afterwards. On an existing work order, choosing the template again
replaces only the tasks, assignees and items that have not started yet.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workordertemplate-work-orders-guide}
- [Maintenance plans guide](../guides/maintenance-plans/index.md){#ai-workordertemplate-maintenance-plans-guide}
