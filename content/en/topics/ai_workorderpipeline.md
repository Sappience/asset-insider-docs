---
title: Pipelines
keys: [ai_workorderpipeline]
area: maintenance
order: 20
---

A pipeline groups the work orders of one larger job – for example all the checks of one location's yearly service – so you can
follow them as one. Open pipelines from **Maintenance → Pipelines**. Maintenance plans on locations create pipelines from a
**pipeline template**; you can also create one by hand.

## The pipeline form {#form}

- **General** – **Pipeline Name**, **Description**, **Primary Assignee** and **Priority**.
- **Timelines** – **Expected Start Date**, **Expected Duration** and **Expected Due Date**.
- **Execution** – **Actual Start Date** and **Actual End Date**.
- **Reporting** and **Work Orders** – a chart and the list of the pipeline's work orders.
- **Origin** – the **Maintenance Plan**, **Enrollment Line** and **Pipeline Template** a pipeline came from.

The header shows the number of work orders, the actual total cost and the status.

## Status from the work orders {#status}

The pipeline's status follows its work orders:

- while any work order is open – **In Progress** once one has started, else **Created**;
- when none is open – **Completed** if at least one was completed, else **Missed** if one was missed, else **Canceled**.

A closed pipeline opens again when one of its work orders is reopened. **Actual Start Date** is the earliest actual start of its
work orders; when the pipeline is completed, **Actual End Date** is the latest actual end.

An administrator can turn this off with the environment variable *Pipeline status from work orders*; the status is then set by hand.

## Close a pipeline by hand {#close}

You can't set a pipeline to **Completed** or **Missed** while it still has open work orders: complete, cancel or close them first.
When you complete a pipeline, empty actual dates are filled in.

Every day, pipelines that were created but never got a work order are canceled once their expected due date has passed.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#ai-workorderpipeline-work-orders-guide}
