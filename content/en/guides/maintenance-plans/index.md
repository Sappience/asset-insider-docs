---
title: Maintenance plans guide
area: maintenance-plans
order: 10
---

This guide shows how to plan preventive maintenance: you create a maintenance plan, say when it runs and which assets it covers,
choose what it does for them, activate it, and follow the work orders it creates. It also shows how to change a plan that is
already running. The examples use a scheduled plan for assets: an outlet and breaker check of every rack PDU on the 1st and the
15th of each month. Every field is explained in [Maintenance Plans](../../topics/maintenance-plan.md).

## Watch it in two minutes {#video}

![Maintenance plans in two minutes: the plan list, a new plan, trigger, actions, enrollment setup and the enrolled assets](video/maintenance-plans.webm)

*Voice: computer-generated.*

## Before you start {#before}

- Plans are in **Maintenance → Maintenance Plans**. You need the right to create and change maintenance plans.
- Prepare the [work order template](../../topics/ai_workordertemplate.md#work-order-template) of the job in
  **Settings → Templates → Work Order Templates**: its type, tasks, people and items go onto every work order the plan creates.
- Every plan needs a **Maintenance Type** (**Settings → Maintenance → Maintenance Types**), for example *Preventive*.
- Decide what the plan covers – assets or locations – and what drives it:
  - *Scheduled* – recurring work on dates: one start date for all, or a date of each asset (for example its purchase date);
  - *Event* – work driven by reported data: every 10,000 km, a value that changes or a reported failure.

## Create a plan {#create}

1. Open **Maintenance → Maintenance Plans**. The list shows every plan with its status and setup.

   ![The Maintenance Plans list](img/plans-list.png)

2. Select **New**. The plan starts on its **General** tab, and the box at the top shows the steps ahead: **Create Plan**,
   **Trigger**, **Actions**, **Enrollment** and **Activate**, with a checklist of what the current step still needs.
3. Fill in **Name** and **Maintenance Type**, and optionally a **Description**.
4. Choose the **Object** – *Asset* or *Location* – and the **Type** – *Scheduled* or *Event*. Both are fixed once the plan is
   created. Location plans are always scheduled.
5. Select **Create Plan**.

![A new maintenance plan: General tab and the plan steps](img/new-plan.png)

The plan is saved in the status *Trigger*, and the next tabs open one by one as you confirm each step. Until it is
activated, **Delete Plan** removes it; **Save As** copies any plan as a new one.

## Set when the plan runs and what it covers {#trigger}

Open the **Trigger** tab.

1. Say when the plan runs. For a scheduled plan:
   - **Schedule Based On** – *Calendar Date (Static)*, then the **Date** all assets start from, or *Parameter Date (Dynamic)*,
     then the **Parameter**: each asset starts from its own date ([more](../../topics/maintenance-plan.md#schedule-based-on));
   - **Duration** – how far ahead the actions are planned, for example *18 Month(s)*;
   - **Sliding Window** – keep the duration planned ahead for as long as the plan is active, instead of a fixed end.

   An event plan has a **Trigger Type** instead: *Recurring Event* (a **Parameter**, an **Interval Step** and a **Max Value**) or
   *Non-recurring Event* (the events on the **Events** tab: a field that changes or a failure that is reported). See
   [Trigger](../../topics/maintenance-plan.md#event-trigger-type).
2. Under the filters, on the **Asset Filters** tab, add the conditions that pick the assets, for example **Group** *equals* the
   PDU model. Within a group the conditions match *All* or *Any*; **Add Group** adds another group. Lookups can also use
   *Under*, for example all assets under a location ([more](../../topics/maintenance-plan.md#conditions)).
3. Select **Save Filters**. The count shows how many assets match now; **Preview** lists them.
4. Keep **Exclude Disposed Assets** on unless the plan is meant for disposed assets too.
5. To give some assets different work – for example critical ones – turn on **Branching**. The plan then gets a **Branching**
   step ([Branching](../../topics/maintenance-plan.md#branching)).
6. When the checklist at the top is green, select **Confirm Trigger**. The trigger is checked and the next tab opens.

![The Trigger tab: the schedule and the asset filters](img/trigger.png)

On a branching plan, open the **Branching** tab, choose the parameter in **Branch assets by**, add a branch for each value that needs its own work – or **Auto-Generate**
one per value – and select **Confirm Branching**. Assets that match no branch follow the fallback branch
([Branches](../../topics/maintenance-plan.md#branches)).

## Choose what the plan does {#actions}

Open the **Actions** tab. A scheduled plan has **Action Frequencies** (an event plan has **Action Groups**).

1. Select **Add Action Frequency**.
2. Under **When**, set the **Action Frequency**, for example *1 Month(s)*, and – for weeks and months – the days it falls on,
   for example the 1st and the 15th. *Custom* has no repeating schedule: you add each date yourself.
3. Under **Timing**, set the **Schedule Offset Days** and **Default Action Offset Days** if the first action or the work
   orders must move, and **Execute All Actions at Plan Activation** if all work orders must be created at once
   ([Actions](../../topics/maintenance-plan.md#actions)).
4. Under **Then**, choose the **Default Asset Action Type** – *Create Work Order* – and the **Work Order Template**. Choose
   whether the action date is the work order's start or end (**Work Order Date Reference**) and whether delays move the next
   actions (**Automatic Reschedule**).
5. Select **Save and close**. The plan generates the action's **items** – its planned occurrences over the duration. The card shows how many; open it
   to see them in a grid or on a timeline, and change a single item when one occurrence needs other work
   ([Items](../../topics/maintenance-plan.md#items)).
6. Add more action frequencies if needed – for example a monthly check and a yearly service. **Restrict Schedule Overlapping**
   keeps only the less frequent action when two fall in the same period
   ([more](../../topics/maintenance-plan.md#restrict-schedule-overlapping)).
7. Select **Confirm Actions**.

![The Actions tab: an action frequency that creates a work order twice a month](img/actions.png)

## Set up enrollment {#enrollment-setup}

Open the **Enrollment Setup** tab. It decides how assets enter and leave the plan:

- **Enrollment** – **Allow Manual Enrollment**, **Enroll Existing** (enrol the matching assets at activation) and
  **Enroll New** (enrol assets that start matching later);
- **Re-Enrollment** – whether an asset can come back, by hand or automatically when its cycle ends;
- **Un-Enrollment** – **Allow Manual Un-Enrollment**, and whether an asset leaves when the **Trigger conditions are no longer
  met**.
  On an event plan, an asset that leaves this way also gets its plan work orders that are still *Created* canceled
  (for example, when its **Condition** goes back to *Operational*).

The **Exclusion List** next to the options holds the assets the plan never enrols by itself, even when they match
([Exclusion List](../../topics/maintenance-plan.md#exclusion-list)).

![The Enrollment Setup tab with the Exclusion List](img/enrollment-setup.png)

## Activate the plan {#activate}

1. Select **Activate**. The confirmation says how many assets will be enrolled.
2. Confirm. The plan shows *Activation In Progress* while the plan engine enrols the assets in the background, then
   *Activated*.

Each enrolled asset gets an **enrollment** with its own **lines** – one per planned action, with its date. A plan with
**Enroll New** checks every day for assets that start to match.

To go back to an earlier step before activation, use **Back to …** in the steps box. It unlocks that step again.
<!-- CHECK: should the guide name the security role or permission needed to activate a plan? -->

## Follow the enrolled assets {#enrollments}

Open the **Enrollments** tab of an activated plan.

![The Enrollments tab of an activated plan](img/enrollments.png)

- The status chips show the assets **Enrolled**, **Enrollment in progress**, **Un-Enrolled** and **Failed to Enroll**.
- Select an enrollment to open it: its lines with their dates, statuses and work orders.
- **New Enrollment** enrols an asset by hand (when the plan allows manual enrollment). **Un-Enroll** ends an enrollment: its
  lines that have not started are canceled; work orders already created stay. **Re-Enroll** enrols an asset again, or retries
  a failed enrollment.
- On an event plan, **Eligible assets** lists the assets the next event will enrol
  ([more](../../topics/maintenance-plan.md#eligible-assets)).

For one asset, its **PPM** tab shows all its plans, lines, timeline and costs
([PPM Schedule](../../topics/enrollments.md#about)).

## The work orders it creates {#work-orders}

Every line goes through these statuses ([Action statuses](../../topics/ai_enrollmentline.md#statuses)):

| Action Status | Means |
|---|---|
| **Draft**, **Queued** | planned; nothing is created yet |
| **Created** | the work order exists |
| **In Progress** | its work has started |
| **Completed** | its work is done |
| **Canceled** | the line or its work order was canceled |
| **Missed** | the work was not done in time |

When a queued line comes due – on its date, moved by the **Action Offset** – the plan engine creates its work order from the
template. The work order's **Origin** tab names the **Maintenance Plan** and the **Enrollment Line**
([Origin](../../topics/ai_workorder.md#origin)); from there it is handled like any other work order
([Work orders guide](../work-orders/index.md#plan)). Its status flows back to the line.

To see the planned actions of all plans, open **Maintenance → Enrollments**. The views **Maintenance Schedule**,
**Active Actions**, **Past Actions** and **Overlapping Schedule** show them across plans
([Enrollments](../../topics/ai_enrollmentline.md#views)). **Maintenance → PPM Schedule (Preview)** shows the key figures of every asset
and location: what is due, overdue and done ([The PPM workbench](../../topics/enrollments.md#sitemap)).

![Maintenance → Enrollments: the planned actions of all plans](img/enrollment-lines.png)

## Change a running plan {#change}

An activated plan keeps working while you prepare a change in a **draft version**.

1. Select **Edit Active Maintenance Plan**. A banner shows the draft, who started it and when. There is at most one draft per
   plan.
2. Change what you need: actions and items, branches, filters, events and the enrollment setup. The trigger type, schedule
   start, duration and sliding window stay as they are. **Name**, **Maintenance Type** and **Description** change directly,
   without a draft.
3. Select **Publish Draft** and choose whom the changes reach: *New enrollments only*, or *New and existing enrollments* –
   then only lines that have not started change. Or select **Cancel Draft** to throw the changes away.

**Versions** lists the published versions with what changed in each; open one to see its setup, read-only
([Draft versions](../../topics/maintenance-plan.md#draft-versions)).

![The Version history of a plan](img/versions.png)

To stop a plan, select **Deactivate**. You choose whether its assets are un-enrolled too; without that, their queued lines
still run ([Deactivate](../../topics/maintenance-plan.md#deactivate)). For a different trigger type or schedule start, copy the
plan with **Save As** and set up the copy.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Confirm Trigger** can't be selected | Read the checklist in the steps box: a field of the schedule is missing, the **Asset Filters** tab has no condition or an unfinished one, or the filters aren't saved. A line about the filters or events opens their tab. |
| No assets match, or activation says none will be enrolled | Check the filters with **Preview**. On a *Parameter Date (Dynamic)* plan, assets without that date are not enrolled until it is filled in. |
| An asset that matches isn't enrolled | It may be on the plan's **Exclusion List**, or **Enroll New** is off. Remove it from the list or enrol it with **New Enrollment**. |
| **Failed to Enroll** | Open the enrollment and read its message, fix the cause, then select **Re-Enroll**. <!-- CHECK: where the page shows the reason of a failed enrollment (History tab or message on the enrollment). --> |
| A line stays *Queued* and no work order appears | The line isn't due yet: its date, moved by the **Action Offset**, is still ahead. Check the action type and the **Work Order Template** of the action. |
| The plan can't be changed | A job is running for it (activation, publish, creating work orders) – try again when it has finished. An activated plan is changed through **Edit Active Maintenance Plan**. |
| Changes don't reach the assets | The draft isn't published yet, or it was published for *New enrollments only*. Publish again with *New and existing enrollments*. |
