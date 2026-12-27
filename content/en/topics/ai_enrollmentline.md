---
title: Enrollments
keys: [ai_enrollmentline, ai_enrollment, ai_enrollmentitem]
area: maintenance-plans
order: 45
---

**Enrollments** lists every planned maintenance action of every asset and location enrolled in a maintenance plan, across all
plans. Open it from **Maintenance → Enrollments**.

## What it is for {#purpose}

A maintenance plan says what should happen. The enrollments say what will happen, to which asset, on which day – and what became of
it. Each line is one promise: *this UPS is serviced on 14 May*. When the day comes, the line becomes a work order, and it keeps the
result.

So the list is both the maintenance calendar of the whole organization and the proof of what was done, missed or canceled.

## When to use it {#use-cases}

- **Planning the coming month** – the maintenance manager filters the list by date and sees all planned actions, of all plans and
  locations together.
- **Finding out why there is no work order** – a printer should have been serviced last week. Its line shows whether the action is
  still waiting, was canceled, or was never planned.
- **Proof for an audit** – the auditor asks for the yearly inspections of the fire extinguishers. The past actions show each one, with
  its date and its work order.
- **A note for the person who plans** – the building is closed that week. You write it in the notes of the action.

Use something else for one asset or location: the [PPM Schedule](enrollments.md) tab on its form shows the same actions with timeline,
calendar and key figures. To change what is done and how often, change the [maintenance plan](maintenance-plan.md).

How to do it, step by step: [Enrollments in the maintenance plans guide](../guides/maintenance-plans/index.md#enrollments).

## How it works {#how-it-works}

### Where the actions come from {#origin}

An **enrollment** connects an asset or a location to a [maintenance plan](maintenance-plan.md). The plan engine then creates the
enrollment's **lines** – one per planned action, with its date – and, when an action is due, its work order or pipeline. You
usually don't create lines by hand; change the plan or the enrollment instead. Only a plan with a custom action frequency lets you
add a line, and it is marked **Manually Added**.

| | Is | Example |
|---|---|---|
| Maintenance plan | the rule | UPS: check every month, service every year |
| Enrollment | one asset or location that follows the rule | the UPS in server room 2 |
| Enrollment line | one action on one date | service on 14 May |

Only actions from today on get a line. An asset that is enrolled in June gets no lines for January to May.

### The life of an enrollment {#enrollment-life}

An asset or location has one open enrollment per plan at a time. The enrollment is:

- *Created* – new; its lines aren't there yet;
- *Enrolled* – following the plan;
- *Failed* – it couldn't be planned, because the date the plan starts from is empty on the asset or location. Fill in the date. The
  daily run then tries again, when the plan enrolls new objects by itself. See [Failed](enrollments.md#failed);
- *Un-Enrolled* – ended. The **Un-enrollment Reason** says why.

It ends when someone un-enrolls the asset, when it no longer meets the conditions of the plan, when the plan is deactivated, or when
the last action is closed. Actions that haven't started are canceled. Work orders that exist stay, and are finished as usual.

An asset can be enrolled through its location. Its enrollment then has a **Parent Enrollment**, the one of the location, and ends
with it.

### From a planned action to a work order {#outcome}

Every night, Asset Insider looks for actions whose execution date has come, and does what each one says. That is usually a work order
from the plan's [template](ai_workordertemplate.md), or a [pipeline](ai_workorderpipeline.md) for a location. From then on, the line
follows it: work started, completed, canceled or missed. An action never gets two work orders.

The same daily run enrolls new assets, un-enrolls those that no longer fit, and adds lines to plans that look a fixed time ahead.

### Overlaps {#overlaps}

A plan can have actions with different intervals, for example a monthly check and a yearly service. When the plan uses the overlap
rule, a period that already has an action of a longer interval gets no action of a shorter one: in the month of the yearly service,
the monthly check is left out, because the service includes it.

The action that is left out gets no line at all. Actions with the same interval never leave each other out, and actions with a custom
interval aren't affected. See [Restrict Schedule Overlapping](maintenance-plan.md#restrict-schedule-overlapping).

## What it changes {#effects}

| When | What happens |
|---|---|
| The execution date comes | the work order or pipeline is created, or the asset is handed over to another plan |
| The work order starts, or is completed, canceled or missed | the action gets the same status |
| Work is completed late, and the plan has [Automatic Reschedule](maintenance-plan.md#automatic-reschedule) | the next open actions move by the days it was late |
| The last open action is closed | the enrollment ends; with [automatic re-enrollment](maintenance-plan.md#re-enrollment), a new round of actions starts |
| The enrollment ends | actions that haven't started are canceled |

The lines also feed the figures on the [PPM Schedule](enrollments.md): overdue, compliance, planned work and the cost forecast.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, **AI - Master Data Manager** | create and change enrollments and their actions |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | see the enrollments and their actions |
| Asset Insider | creates the lines, creates the work orders and pipelines, keeps the statuses |

## In detail: an action line {#line}

The line form is mostly read-only – the plan engine fills it in. Only **Notes** are yours to write.

### Object {#object}

The **Asset** or **Location** the action is for. A location's own action is usually a pipeline for everything in it.

### Date {#date}

The day the plan has the action for. The work order can be created earlier or later, see
[Outcome Execution Date](#execution-date).

### Duration and Expected End Date {#duration}

**Duration** is how long the work takes, from the work order template or pipeline template. **Expected End Date** is the due date of
the work order or pipeline, once there is one. After that day, an unfinished action is overdue.

### Span Start, Span End and Frequency Rank {#span}

The period the action stands for, and its interval. A monthly check on 14 May stands for the whole of May: **Span Start** is 1 May,
**Span End** 31 May. Weeks run from Monday to Sunday.

**Frequency Rank** puts the intervals in order: 1 day, 2 week, 3 month, 4 quarter, 5 year, 100 custom. The
[overlap rule](#overlaps) compares them.

### Event {#event}

For plans triggered by a parameter value or a failure report: the **Trigger Field**, **Trigger Value** and **Trigger Failure Report**
that started the action. **Value** is the reading the action is planned for, for example 50,000 km; when the work is completed, it
takes the actual reading.

### Action {#action}

What the line does on its execution date:

| Action | On its date |
|---|---|
| *Create Work Order* | a work order is created from the template |
| *Create Pipeline* | a pipeline is created; only for a location |
| *Handover To Another MP* | another plan takes over: the asset is enrolled there, and the line is completed |
| *No Action* | nothing is created; the line is completed |

*Handover To Another MP* suits a change in the asset's life, for example from the plan for the warranty years to the one for
afterwards. When the plan has [branches](maintenance-plan.md#branching), the asset's branch decides the action and the template.

### Action Origin {#action-origin}

How the action was set: *By Template*, *Copy Default Action*, *Copy Last Action* or *Manually Added*. The two copies come from
the plan's rule for actions beyond the ones you entered, see [Expansion Behavior](maintenance-plan.md#expansion-behavior).

### Outcome Execution Date {#execution-date}

The day the work order or pipeline is created. **Outcome Execution Date** is calculated from the action date and its offset: to move
it, change the offset. An **Action Outcome Offset** of −14 creates the work order 14 days before the action, so there is time to plan
people and order parts. When the plan counts the date as the end of the work, the duration is subtracted as well.

The offset can't be changed on this form. Change it in the plan, or for one action on the [PPM Schedule](enrollments.md). With
**Outcome Act Instantly**, the outcome is created at once, without waiting for a date.

### Outcome and Generated Outcome {#generated}

**Outcome** is what is used: the work order template, the pipeline template or the other plan. **Generated Outcome** is what came of
it: the work order or pipeline. Open it from here to see the work itself.

### Parent Enrollment Line {#parent-line}

For an asset that is enrolled through its location: the location's action this one belongs to. It runs right after it, and its work
order joins the location's pipeline.

### Notes {#notes}

Your own remarks on this one action, for example *building closed until noon*. They also show on the timeline and calendar of the PPM
Schedule. They aren't copied to the work order.

## In detail: statuses and views {#status-views}

### Action statuses {#statuses}

| Status | Meaning |
|---|---|
| Draft | planned, not started |
| Waiting For Approval | not started; the outcome waits for an approval |
| Queued | planned, and waiting for its execution date; every new action starts here |
| Created | the work order or pipeline exists |
| In Progress | its work has started |
| Completed | its work is done |
| Canceled | the action or its work order was canceled |
| Missed | the work was not done in time |

*Draft*, *Waiting For Approval* and *Queued* count as **not started**; a not-started action dated before today is **overdue** in the
PPM Schedule figures. An action whose work order isn't finished by its expected end date is overdue too.

*Queued* is therefore the normal status of an action next year. It is only a reason to look closer when its execution date has passed.

A *Missed* action is closed: it isn't overdue any more, but counts as not done on time in the
[compliance](enrollments.md#compliance). A canceled one was not needed.

### Views {#views}

- **Maintenance Schedule** (default) – all actions, sorted by date.
- **Active Actions** – the actions that are still open: not completed, canceled or missed.
- **Past Actions** – the closed ones: completed, canceled or missed. An overdue action isn't here, but in **Active Actions**.
- **Overlapping Schedule** – lines that overlap another line (see [Overlaps](#overlaps)). It is normally empty, because actions that
  would overlap get no line.
- **Inactive Enrollment Lines** – lines of plans or enrollments that were ended.

## Guides {#guides}

- [Maintenance plans guide](../guides/maintenance-plans/index.md){#ai-enrollmentline-maintenance-plans-guide}
