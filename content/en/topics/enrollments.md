---
title: PPM Schedule
keys: [enrollments, ai_systemlog]
area: maintenance-plans
order: 40
---

The PPM Schedule shows the planned maintenance of an asset or a location: its plans, dates, results and costs. Open it from the
**PPM** tab of the asset or location, or for all of them together from **Maintenance → PPM Schedule (Preview)**.

## What it is for {#purpose}

A [maintenance plan](maintenance-plan.md) covers many assets at once. The question on site is usually about one of them: when is
this generator serviced next, was the last service done, what does its maintenance cost? The PPM Schedule turns the plans around
and answers from the side of the asset or location.

It also shows what is going wrong. Overdue work, a falling compliance and an asset that is in no plan are visible here before they
turn into a failure. Without it you would have to look the asset up in every plan.

## When to use it {#use-cases}

- **Before a visit** – a technician goes to a building. The [Calendar](#calendar) of the location's assets shows what else is due
  that week, so the work can be done in one visit.
- **A backlog review** – you open [Overdue](#overdue) to see which work has not started or not finished in time, and what to do
  first.
- **An asset nobody maintains** – a new cooling unit has no active plan. You see it at a glance and
  [enroll it](#new-enrollment) by hand.
- **Moving work** – a server room is closed next week. You drag the affected actions to another day on the
  [Timeline](#timeline).
- **Repair or replace** – the [costs](#cost-kinds) of the last months and the ones expected next help you decide about an old UPS.

To change what a plan does, for all its assets, open the [maintenance plan](maintenance-plan.md). For one list of planned actions
across all plans, use [Enrollments](ai_enrollmentline.md). For everything that happened to an asset, not only planned maintenance,
use the [Asset Timeline](asset-timeline.md).

How to do it, step by step: [Maintenance plans guide – enrollments](../guides/maintenance-plans/index.md#enrollments).

## How it works {#page}

### What the page shows {#about}

PPM – planned preventive maintenance. An enrollment connects an asset or a location to a maintenance plan. The plan engine creates the enrollment's lines – the planned actions with their dates – and the work orders from them.

The page shows the record's enrollments, their lines, the schedule, the key figures and the costs, one view per tab.

The page reads the lines 24 months back and 24 months ahead; the Timeline and the Calendar stop there.

On a location, Show switches between the location's own enrollments and lines and those of its assets – never both together. See [Location: this location or its assets](#location-show).

Inactive records are left out: inactive assets, inactive plans and their enrollments and lines. On an inactive asset or location the page is read-only.

### Location: this location or its assets {#location-show}

On a location the page shows one of two sets, never both together. Choose with Show in the ribbon; the choice is remembered.

- This location: the location's own enrollments and lines – its location plans.
- Its assets: the enrollments and lines of the active assets at the location, with the asset's name next to each plan.

Every tab, figure and cost follows the choice. New enrollment enrolls the location, so it is available with This location only.

### Summary on the left {#summary}

The record's key figures at a glance, in four groups: Plans, Schedule, Performance and Cost. Each figure is explained under [Schedule and performance KPIs](#active-plans) and [Costs](#cost-kinds).

- Point at the ⓘ icon for a short explanation; click it to open the full one here.
- Click a figure to open the tab with the matching enrollments, lines or costs.

## What it changes {#effects}

Looking at the page changes nothing: the figures are worked out from the enrollments, their lines and their work orders. These
actions do change the schedule:

| Action | What it does |
|---|---|
| [New enrollment](#new-enrollment) | puts the asset or location in a plan; its lines are planned |
| [Un-enroll](#unenroll) | ends the enrollment; its open lines are canceled, done work stays |
| [Re-enroll](#reenroll) | starts a new enrollment in the same plan |
| [Remove from list](#excluded) | takes the asset or location off a plan's exclusion list, so that the plan may enroll it again |
| Moving a line on the [Timeline](#timeline) or in the [Calendar](#calendar) | gives that one action another date, after you save |

They concern only this asset or location. The plan itself and the others in it stay as they are.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Maintenance Manager**, **AI - Master Data Manager**, **AI - Asset Insider Manager** | enroll, un-enroll and re-enroll; move, edit and cancel planned actions |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | see the schedule, the figures and the costs |
| Asset Insider | plans the lines, creates the work orders, updates the figures |

## In detail: Plans {#enrollments-section}

### The enrollments grid {#enrollments}

One row per enrollment of the record. The Status chip shows Enrolled by default; choose All or another status to see un-enrolled and failed ones.

Double-click a row or click the plan name to open the plan.

### Next due, Health, 12 months back · ahead, Last 12 mo {#row-details}

Figures per enrollment, worked out from the enrollment's lines and their work orders:

- Next due: the date of the enrollment's first open line from today on. Open = not completed, canceled or otherwise closed; a line whose work order exists but is not finished is still open. An event plan without a planned line shows "on event".
- Health: Overdue (red, with the count) when lines are past their date without a work order yet; On time (green) when it has open lines and none is overdue; Waiting (grey) for an event plan with nothing planned.
- 12 months back · ahead: two bars on either side of the red today line – the last 12 months on the left, the next 12 on the right – each split by status in the Timeline's colours: done, open, overdue, canceled. Point at a part for its count of lines; click it to see those lines in Actions.
- Last 12 mo: the actual cost of the enrollment's lines whose cost falls in the last 12 months ([which day a cost counts on](#cost-day)). Expected and estimated costs are not included.

### Plan setup {#plan-setup}

How the plan chooses what it maintains: a static list of records or a dynamic filter, on assets or on locations. The Plan setup chip filters the grid by it.

### New enrollment {#new-enrollment}

Enrolls the record in one or more plans by hand. The panel lists the plans that allow manual enrollment and that the record is not in yet, with any status.

A plan whose exclusion list holds the record shows it in the Exclusion list column; the engine does not enroll it there.

If the engine refuses an enrollment, the message gives its reason.

### Un-enroll {#unenroll}

Ends the selected enrollment, if the plan allows it. Its open lines are canceled by the engine; done work stays.

### Re-enroll {#reenroll}

Enrolls the record again in the selected enrollment's plan: an un-enrolled one gets a new enrollment (if the plan allows re-enrollment), a failed one is tried again.

### Excluded from {#excluded}

What it means: the plans whose exclusion list holds the record. Their enrollment rules skip it, so it is not enrolled automatically, even when it meets the plan's filter.

How it is counted: the exclusion entries (Plan exclusions) that point to this asset or location.

Remove from list takes the record off the selected lists; you need the right to delete exclusion entries, and the change is checked again on the server. Shown in orange when there is at least one.

## In detail: Actions {#actions-section}

### The actions {#actions}

Every line of the record's enrollments: the planned action, its date, its status and its work order.

- Not started: draft, waiting for approval or queued – no work order yet.
- Overdue: not started and dated before today.
- Closed: completed, canceled or otherwise finished.

Double-click a line to open it in the side panel. Export to Excel saves the lines shown, with the search, filters and sort.

## In detail: Timeline {#timeline-section}

### The timeline {#timeline}

The lines on a time axis, one row per plan: done, open and overdue work at a glance. Scroll or zoom (mouse wheel) to move through the months, up to 24 months back and ahead.

- The plans come in this order, each marked in its head: From location (an asset's plan that came with its location), Own, Event and, on a location showing its assets, From asset.
- A collapsed plan shows its lines on one row; where several fall on one day, the dot of the longest frequency is shown. Expand a plan for a row per action.
- Point at a dot for its date, status and note; click it for its card. A dot with a small mark at its top right has a note.
- Drag a dot to another day to move the line, when it can still move (the tip says why not); the moves wait in the save bar until you save or discard them.

## In detail: Calendar {#calendar-section}

### The calendar {#calendar}

The lines by day, in a year, month or week view, up to 24 months back and ahead.

- Each day, month or week shows its counts by kind: the asset, location and event icons with a number (point at an icon for what it counts).
- Year: a card per month; click a month to open it. Month: click a day's label, e.g. Dec 1 (2), to open its week. Week: click the title to go back to the month.
- Click a day to see its lines, with their notes. A line with a note ends with a note icon.
- Drag a line to another day to move it; the moves wait in the save bar until you save or discard them.

## In detail: schedule and performance KPIs {#kpi}

### Active plans {#active-plans}

What it means: how many maintenance plans the record is enrolled in right now.

How it is counted: the record's enrollments with the status Enrolled, split into scheduled plans (calendar or meter based) and event plans (enrolled when an event happens). Un-enrolled and failed enrollments are not counted.

On a location the figure follows Show: the location's own enrollments, or its assets' ([more](#location-show)).

### Eligible event plans {#eligible}

What it means: event plans that would enroll this asset when their event happens, but that it is not in yet.

How it is counted: activated event plans whose asset filter the asset meets, that it has no enrollment in and whose exclusion list doesn't have it. Assets only.

### Next due {#next-due}

What it means: when the next maintenance is planned for the record.

How it is measured: the earliest date, from today on, of the record's open lines (not completed, canceled or otherwise closed). The line below shows its plan (and the asset, when a location shows its assets).

"Nothing planned" means no open line has a future date.

### Overdue {#overdue}

What it means: planned maintenance that should have started but has not – a backlog indicator.

How it is counted: lines not started (draft, waiting for approval or queued – no work order yet) whose date is before today, and lines whose work order is created or in progress but not finished by its due date (the expected end, else the date). The line below gives the oldest one's date.

Good: 0. On the page from the menu the figure covers every asset and location.

### Compliance (PM compliance) {#compliance}

What it means: how much of the planned preventive work was done on time – the preventive maintenance compliance KPI (SMRP PM compliance; EN 15341 keeps preventive and corrective work apart).

How it is measured, over the last 12 months:

- Counted: work-order and pipeline lines due in the period (due date = the line's expected end date, else its date), not canceled, from plans whose maintenance type is preventive (its Work Kind).
- Not counted: lines of corrective plans – their maintenance type's Work Kind is Corrective (e.g. a Failure Report, or a temperature alarm) – their date is set by the fault, not by a plan; repairs are measured by response time and repair time instead.
- On time: every work order of the line is Completed and its actual end is on or before the due date.
- Not on time: no work order yet, a work order still open, or finished after the due date.

Compliance = on time ÷ counted × 100 %.

Reading it: green from 90 %, orange from 70 %, red below. "No work due" when no line was due.

### Planned work {#planned-work}

What it means: how much of the record's work is planned preventive work rather than reactive (EN 15341: share of preventive work orders).

How it is measured: the record's work orders created in the last 12 months.

- Planned: from a plan whose maintenance type is preventive (its Work Kind).
- Unplanned: work orders with no plan (repairs, requests), and work from corrective plans – their maintenance type's Work Kind is Corrective (e.g. a Failure Report, or a temperature alarm).

Planned work = planned ÷ all × 100 %. A higher share usually means fewer breakdowns; good practice aims at 80 % or more.

This share counts work orders; the Costs tab's Preventive share weighs them by cost.

## In detail: Costs {#costs}

### Actual, expected and estimate {#cost-kinds}

Every cost on the page is one of three kinds, from the most to the least certain:

- Actual: the cost of a Completed work order – its Confirmed Total Cost, else its Calculated Total Cost (from logged time, items and expenses).
- Expected: a work order that is not completed yet – its Expected Calculated Cost (planned time and items), else what is recorded on it so far. A Completed work order with no recorded cost also stays expected.
- Estimate: a line without a work order yet – the Total Cost of the line's work order template. A pipeline line before its pipeline exists: the sum of its assets' lines.

A sum is as uncertain as its weakest part: one estimate makes it an estimate. Lines without any of these are counted as "without an estimate". Amounts are in the base currency.

Each cost counts on its own day – see [Which day a cost counts on](#cost-day).

### Which day a cost counts on {#cost-day}

Every cost figure, chart and grid puts a cost on one day, by its kind ([Actual, expected and estimate](#cost-kinds)):

- Actual: the line's Actual End Date – when its work order or pipeline was finished; else its Expected End Date, else its Date.
- Expected: the line's Expected End Date – when its open work order or pipeline is due to end; else its Date.
- Estimate: the line's Date.
- Unplanned work orders: actual – their actual end; expected – their scheduled due date, else the day they were created.

A pipeline line counts once, its work orders added up, on the line's dates. The days are in your time zone. The figures the plan engine stores for the Maintenance Plans pages follow the same rule.

### Cost, last 12 months {#cost-past}

What it means: what maintaining the record has cost in the last 12 months.

How it is measured: the actual cost of the record's work orders finished in the period ([which day](#cost-day)) – both plan work and unplanned work. Work orders without a recorded cost are left out; their expected cost is shown below the figure ("+ … expected on open work orders").

The line below splits off the unplanned part.

### Forecast, next 12 months {#forecast}

What it means: what the planned maintenance is likely to cost in the next 12 months – the maintenance budget need.

How it is measured: the record's lines whose cost falls from tomorrow to 12 months ahead ([which day](#cost-day)), not canceled and with a work action. Each line counts with its work order's cost (actual, else expected) or, without a work order, with its template's estimate.

Lines without any cost are counted separately ("n lines without an estimate"); give their work order templates a Total Cost to complete the forecast. Unplanned work is not forecast.

### Preventive share {#preventive}

What it means: the share of the maintenance cost that went into preventive work rather than corrective work – EN 15341 indicator of preventive maintenance cost.

How it is measured: of the actual cost of the last 12 months, the part on preventive work ÷ the whole × 100 %. Preventive: plans whose maintenance type is preventive (its Work Kind). Corrective: unplanned work orders and plans whose maintenance type is corrective.

Reading it: green from 60 %, orange from 40 %, red below. A low share means the money goes into breakdowns.

### Cost / value {#cost-value}

What it means: the maintenance cost against the asset's value – EN 15341 economic indicator E1 (total maintenance cost ÷ asset replacement value).

How it is measured: the actual cost of the last 12 months ÷ the purchase price × 100 %. Asset Insider keeps the purchase price, which stands in for the replacement value. For a location: its assets' purchase prices added up (the count is shown below).

Reading it: a few per cent a year is common; a ratio that keeps rising is a sign the asset is due for replacement. "–" when no purchase price is filled in.

### By plan and the cost chart {#cost-chart}

By plan and the chart cover 12 months back and 12 ahead. The chart shows the cost month by month or quarter by quarter (Monthly / Quarterly) with the cumulative line; By plan shows each plan's total, unplanned work last. Click a plan's bar to see its items.

The switcher above both chooses how the bars are split; one legend serves both:

- Cost type: actual, expected and estimate ([Actual, expected and estimate](#cost-kinds)).
- Preventive · corrective: EN 15341's split ([Preventive share](#preventive)); unplanned work is corrective.
- Category: labour, material, other and not split ([Labour, material and other](#cost-split)).

Point at a bar for its amounts. Your choices are remembered.

### Labour, material and other {#cost-split}

Each cost is split into categories:

- Labour: the cost of logged time (expected: the planned time; estimate: the work order template's Assignees Cost).
- Material: the cost of items used (expected: the planned items; estimate: the template's Items Cost).
- Other: expenses. Actual costs only.
- Not split: the part of an amount that is not in the categories above, e.g. a confirmed total cost.

A pipeline line adds up its work orders (before the pipeline exists: its templates).

### The items grid {#cost-items}

Every work order and estimated line with its cost:

- Date: the day the cost counts on ([which day](#cost-day)).
- Maintenance Plan; Outcome – expected: the work order or pipeline template; actual and estimate: the work order or pipeline (else the template).
- Cost type, Amount, and Labour, Material and Other ([categories](#cost-split)) – empty when 0.

The grid's ribbon: Export to Excel (the rows shown, with the filters and sort), the filter chips with Reset, Edit columns and Edit filters. Its filters apply to this grid only. The plan and outcome links open their records; a double-click opens nothing.

## In detail: all enrollments (from the menu) {#sitemap-section}

### The PPM workbench {#sitemap}

From the menu the page is the PPM workbench – the planned maintenance of an area, in one place:

- The scope bar on top: business unit (with or without its sub-units; All = what your role can read), location (with its sub-locations), Locations or Assets (location enrollments and lines, or asset ones – event plans and a location plan's assets included; one at a time), plan, maintenance type, and for assets category and criticality. It opens on your own business unit and its sub-units; Reset goes back to that. Save a scope as a view (View) to come back to it. Everything below follows the scope.
- The summary on the left: Plans (enrolled, failed), Schedule (due in 30 days, overdue, backlog in weeks), Performance over 12 months (PM compliance, done in the planned week, planned work), Coverage (assets in no plan), Cost (last 12 months, forecast, preventive share, cost / purchase price, cost per asset), In scope (assets, locations) and the plans with the most overdue lines.
- Plans: By plan and By location (the enrollments' stored figures – enrolled, failed, overdue, next due, compliance, cost); a double-click drills down – a plan to its locations, a location to its enrollments. Enrollments: every enrollment.
- Actions: the lines, grouped by due week while sorted by date. A location plan's line shows once, at its location, with its assets' count.
- Timeline: a row per plan or per location, a dot per day with its count. Calendar: the lines per day, or Workload – open lines per location and week; a click opens them in Actions. Both follow the Actions tab's filters, not its date.
- Costs: 12 months back and 12 ahead – by cost type or preventive / corrective, monthly or quarterly, and the cost by business unit, location or plan (a bar's click narrows the scope).
- Exceptions: what needs a fix in the scope, one group at a time with its count and how to fix it – work orders past due, failed enrollments, assets in no plan, templates without a cost, scheduled enrollments with no future line, un-enrolled but still eligible, event plans with a filter not set up, plans whose events or schedule disagree with their type, critical assets with no preventive plan, overdue work on critical assets, repeat failures (3 or more corrective work orders in 12 months), backlog aging (open work more than 4 weeks late), work orders closed without actuals (90 days), plans that enroll nothing, assets missing planning data, inactive assets with open lines and plans costing more than their template estimate (actual 12 months more than 25 % above the next 12 months' estimate).

### Enrolled {#enrolled}

What it means: how many asset and location enrollments are live.

How it is counted: active enrollments with the status Enrolled, in every plan. A record in three plans counts three times.

### Due in 30 days {#due30}

What it means: the near-term workload – work that has to start soon.

How it is counted: lines not started yet (draft, waiting for approval or queued) dated in the next 30 days.

### Overdue {#sitemap-overdue}

What it means: planned maintenance that should have started but has not – a backlog indicator.

How it is counted: lines not started (draft, waiting for approval or queued – no work order yet) whose date is before today, and lines whose work order is created or in progress but not finished by its due date (the expected end, else the date). The line below gives the oldest one's date.

Good: 0. On the page from the menu the figure covers every asset and location.

### Completed, 3 months {#done3}

What it means: how much of the recent planned work is finished.

How it is measured: work-order and pipeline lines dated in the last 3 months and not canceled; completed ones ÷ all × 100 %.

This counts completion, not timeliness; whether the work was on time is the Compliance figure on each asset or location.

### Failed enrollments {#failed}

What it means: enrollments the plan engine could not complete – the records are not maintained by those plans.

How it is counted: enrollments with the status Failed. Open an enrollment to see the reason; Re-enroll tries again.

## Guides {#guides}

- [Maintenance plans guide](../guides/maintenance-plans/index.md){#enrollments-maintenance-plans-guide}
