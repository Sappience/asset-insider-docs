---
title: Work orders
keys: [ai_workorder, ai_task, ai_assignee, ai_failurereport, ai_workorderline, ai_bpf_workorder, work-orders, ai-dialogs]
area: maintenance
order: 10
---

A work order records work to be done on an asset: what, where, by whom, by when and at what cost. Open them from
**Maintenance → Work Orders**. Maintenance plans create work orders by themselves; you create the others by hand.

## Create a work order {#create}

1. Open **Work Orders** and select **New**.
2. Choose the **Asset** first.
3. Optionally choose a **Work Order Template** – it fills in most of the order (see [Templates](#template)).
4. Fill in what the first stage asks for: **Work Order Type**, **Expected Start Date**, **Expected Due Date** and **Expected
   Duration**, and if needed **Company**, **Execution Location** and **Primary Assignee**.
5. Select **Save**.

## The stages {#stages}

The process bar at the top leads the work order through its stages. Each stage asks for its own fields, and only the fields of the
current stage can be changed. Moving to the next stage sets the **Work Order Status**:

| Stage | Asks for | Status |
|---|---|---|
| Initiation | asset, type, expected dates and duration | Created |
| Scheduling | the dates, company, location, primary assignee, whether it needs approval | Planned |
| Approval | only when the order needs approval: approval policy, send for approval | Planned |
| Actual Start | **Actual Start Date** | Scheduled |
| In Progress | **Asset Condition**, **Actual End Date** | In Progress |
| Review | **Calculated Total Cost** (check, not required), **Confirmed Total Cost**, **Close Order As** | For Review |

Once the actual start date is filled in, only a System Administrator or an Asset Insider Manager can move the order back to an
earlier stage.

## What happens at each status {#status-effects}

- **Scheduled** – the order's item movements are confirmed for the start date, its assignees are scheduled, task due dates follow
  the order's due date, and the primary assignee is added to the assignees if missing.
- **In Progress** – with **Reserve Asset** on, the asset (and the assets of the tasks) are reserved, so no other transaction can use
  them.
- **Completed** – the asset is free again and takes the order's **Asset Condition**; item movements are completed; the values of
  custom-parameter tasks are written to the asset; time costs and any cost adjustment are booked (see [Costs](#costs)); a linked
  service request is completed.
- Moving back to **Created** or **Planned** sets item movements and assignees back as well.

## Complete a work order {#complete}

On the **Review** stage choose **Close Order As**:

- **Completed** – confirm, and the order is completed.
- **With New Follow-Up Order** – a new work order opens, filled in from this one (asset, location, company, assignee, template, type,
  priority, failure type and more). When you save it, this order is completed and the new one opens. If you cancel the new order,
  nothing is completed.

Only a System Administrator, an Asset Insider Manager or a Maintenance Manager can complete a work order. A completed order is
inactive and read-only.

## Cancel or mark as missed {#cancel}

**Cancel** and **Missed** on the ribbon ask for a reason, then close the order:

- Its open assignees and tasks are canceled, its open item movements are removed, and a reserved asset is released.
- **Cancel** also cancels a linked service request; **Missed** leaves it open.

The owner can do this while the order is Created, Planned or Scheduled; a System Administrator, Asset Insider Manager or
Maintenance Manager at any time before it is closed. A canceled or missed order is inactive and read-only.

## Templates {#template}

A **Work Order Template** fills in the order from a standard job. Choose the asset first; the template then replaces the current
values:

- on the form: type, priority, description, expected duration, reserve asset, and company, location and primary assignee – a fixed
  value, a parameter's value or the asset's own value, as the template says;
- when you save: the assignees (per role), the items to consume and the tasks.

Changing or removing the template later replaces only what has not started yet: tasks not started, assignees still planned, item
movements still created. See [Work order templates](ai_workordertemplate.md).

## Dates and duration {#dates}

**Expected Start Date**, **Expected Due Date** and **Expected Duration** fill each other in: enter two and the third is calculated.
**Expected Duration** is a length of time, not a number of days: type it as, for example, *30 minutes*, *4 hours* or *2 days*
(it is kept in minutes). The calculation counts days around the clock and skips weekends and the
[non-working days](ai_workordertype.md#non-working-days). When all three are filled in and the duration is longer than the time
between the dates, the duration shows a warning. **Actual Duration** is calculated the same way from the actual dates.

## Indicators {#indicators}

The **Indicators** section warns about problems; it doesn't stop you:

| Indicator | Warns when | Checked while |
|---|---|---|
| Location Check | the asset is at another location than the order | Planned, Scheduled |
| People Assigned | a role on the Resources tab has no person | Planned |
| Availability Check | the location doesn't have enough of an item | Planned |
| Reservation Check | the asset is reserved by another transaction | Scheduled |
| Mandatory Tasks | a mandatory task isn't completed | In Progress, For Review |

## Resources {#resources}

The **Resources** tab lists who does the work and what it uses:

- **Assignees** – one row per person needed, with a **Role**, the **Assignee** (person), estimated and actual work hours. The hourly
  cost comes from the role.
- **Items** – the items to consume, as item movements from the order's location. Changing the execution location moves the open
  item movements to the new location.

## Tasks {#tasks}

The **Tasks** tab holds the steps of the job. Each task has a type:

- **Verification** – pick a result;
- **Instruction** – confirm it was done (yes / no);
- **Text** – write a note;
- **Custom Parameter** – enter a value (a date, number, text, choice or record) that is written to the asset's parameter when the
  order is completed.

Select a task and **Complete**: enter its value and the **Asset Condition**. A **Mandatory** task shows a warning until it is
completed. **Cancel** cancels a task; its asset is released.

## Costs {#costs}

The **Cost Overview** tab compares expected and actual cost:

- **Expected** – items (requested quantity × price) + time (estimated hours × hourly cost) + expenses.
- **Actual** – items consumed + time (actual hours × hourly cost) + expenses (the cost records on the **Expenses** tab).
- **Confirmed Total Cost** – the cost you confirm on the Review stage.

When the order is completed, a cost record is booked for each assignee's work, and a **Cost Adjustment** for the difference
between the confirmed and the calculated total. The records for the assignees' work are marked **Labour**: that work is already
in the time cost, so the expenses leave them out and it is not counted twice.

## Approvals {#approvals}

When an approval policy applies, **Send for Approval** in the **Approval** stage sends the work order to the policy's approvers: first
those who approve in parallel, then the sequential approvers one by one. **Approval Status** shows where it stands: Submitted while
the approvers answer, then Approved (with the **Approval Date**), Rejected, Timed Out or No Approvers Found. The approval never
changes the work order's own status. When it ends, **Send for Approval** goes back to No, so the work order can be sent again.

## Origin and failure reports {#origin}

The **Origin** tab shows where an automatic order came from: the **Trigger**, and the **Maintenance Plan**, **Enrollment Line**,
**Failure Report** or **Service Request**. A failure report records the failure type, cause and action found; when the order is
completed, its failure reports are linked to the asset.

## Guides {#guides}

- [Work orders guide](../guides/work-orders/index.md){#workorder-guide}
- [Service requests guide](../guides/service-requests/index.md){#ai-workorder-service-requests-guide}
