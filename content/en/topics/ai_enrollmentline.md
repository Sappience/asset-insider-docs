---
title: Enrollments
keys: [ai_enrollmentline, ai_enrollment, ai_enrollmentitem]
area: maintenance-plans
order: 45
---

**Enrollments** lists every planned maintenance action of every asset and location enrolled in a maintenance plan, across all
plans. Open it from **Maintenance → Enrollments**. For one asset or location, the [PPM Schedule](enrollments.md) tab on its
form shows the same actions with timeline, calendar and key figures.

## Where the actions come from {#origin}

An **enrollment** connects an asset or a location to a [maintenance plan](maintenance-plan.md). The plan engine then creates the
enrollment's **lines** – one per planned action, with its date – and, when an action is due, its work order or pipeline. You don't
create lines by hand; change the plan or the enrollment instead.

## Views {#views}

- **Maintenance Schedule** (default) – the planned actions.
- **Active Actions** – the actions that are still open.
- **Past Actions** – actions dated before today.
- **Overlapping Schedule** – lines that overlap another line (see [Overlaps](#overlaps)).
- **Inactive Enrollment Lines** – lines of plans or enrollments that were ended.

## An action line {#line}

The line form is mostly read-only – the plan engine fills it in.

- **Object** – the **Asset** or **Location** the action is for.
- **Schedule** – the **Date** of the action, its **Duration**, the **Span Start** and **Span End** of the period it covers, and the
  **Frequency Rank** (1 day, 2 week, 3 month, 4 quarter, 5 year, 100 custom).
- **Event** – for plans triggered by a parameter value or a failure report: the **Trigger Field**, **Trigger Value** and **Trigger
  Failure Report** that started the action.
- **Action** – what the line does when it is due: *Create Work Order*, *Create Pipeline*, *Handover To Another MP* (another plan
  takes over) or *No Action*; and **Action Origin** – how the action was set: *By Template*, *Copy Default Action*, *Copy Last
  Action* or *Manually Added*.
- **Outcome** – the **Action Status**, the **Generated Outcome** (the work order or pipeline created), the **Expected End Date** and
  your **Notes**. **Outcome Execution Date** may be changed to move the date the outcome is created.

## Action statuses {#statuses}

| Status | Meaning |
|---|---|
| Draft | planned, not yet due for creation |
| Waiting For Approval | the outcome waits for an approval |
| Queued | due; the work order or pipeline is about to be created |
| Created | the work order or pipeline exists |
| In Progress | its work has started |
| Completed | its work is done |
| Canceled | the action or its work order was canceled |
| Missed | the work was not done in time |

*Draft*, *Waiting For Approval* and *Queued* count as **not started**; a not-started action dated before today is **overdue** in the
PPM Schedule figures.

## Overlaps {#overlaps}

A plan can have actions with different intervals, for example a monthly check and a yearly service. When the plan uses the overlap
rule, a period that already has an action of a longer interval gets no action of a shorter one: in the month of the yearly service,
the monthly check is left out, because the service includes it. **Overlapping Parent Line** shows the line an action overlaps, and
**Parent Enrollment Line** the line a follow-up action came from.

## Guides {#guides}

- [Maintenance plans guide](../guides/maintenance-plans/index.md){#ai-enrollmentline-maintenance-plans-guide}
