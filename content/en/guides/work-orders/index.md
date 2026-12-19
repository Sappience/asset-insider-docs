---
title: Work orders guide
area: maintenance
order: 10
---

This guide follows a work order from start to finish: you create it, plan it and assign the people, do the work and record it,
complete it, and follow all open work on the board. The examples use a quarterly UPS test and a printer service at one branch.
Every field is explained in [Work orders](../../topics/ai_workorder.md).

## Before you start {#before}

- Work orders are in **Maintenance → Work Orders**. You need the right to create and change work orders.
- Prepare the [work order template](../../topics/ai_workordertemplate.md#work-order-template) of each standard job in
  **Settings → Templates → Work Order Templates**: its type, tasks, people and items go onto every work order that uses it.
- The lists a work order picks from are set up in **Settings → Maintenance**: [work order types](../../topics/ai_workordertype.md#work-order-types)
  and [roles](../../topics/ai_workordertype.md#roles) with their hourly cost. Dates and durations skip weekends and the
  [non-working days](../../topics/ai_workordertype.md#non-working-days).
- Only a System Administrator, an Asset Insider Manager or a Maintenance Manager can complete a work order.

## Create a work order {#create}

A work order comes from one of three places:

- **By hand** – for one-off work, as below.
- **From a service request** – someone reports a problem, and **Create Work Order** on the request opens a new work order for
  its asset ([Service requests guide](../service-requests/index.md#next)).
- **From a maintenance plan** – the plan creates its work orders by itself when they come due
  ([Maintenance plans guide](../maintenance-plans/index.md#work-orders)). Its **Origin** tab names the plan.

Whichever way it starts, you handle it the same way from then on.

1. Open **Maintenance → Work Orders** and select **New**. The process bar at the top starts at the **Initiation** stage.

   ![A new work order: the Initiation stage of the process bar](img/new-work-order.png)

2. Choose the **Asset** first.
3. Choose a **Work Order Template**, if the job has one. It fills in the type, priority, description, expected duration and
   reserve asset, and the company, location and primary assignee as the template says. When you save, it adds the template's
   tasks, people and items. A template replaces the values already there, so you are asked to confirm.
4. Fill in what the stage asks for: **Work Order Type**, **Expected Start Date**, **Expected Due Date** and
   **Expected Duration**. Enter two of the three and the third is calculated
   ([Dates and duration](../../topics/ai_workorder.md#dates)).
5. Optionally give it a **Work Order Name** and check **Priority**, **Failure Type** and **Work Order Description**.
6. Select **Save**. The work order gets its number and the status *Created*.

## Plan and assign the work {#plan}

1. Select **Next Stage**. The work order moves to **Scheduling** and its status to *Planned*.
2. Check the dates and fill in **Company**, **Execution Location** and **Primary Assignee** – the person in charge.

   ![A planned work order: the Scheduling stage, assignment and timelines](img/work-order-planned.png)

3. Open the **Resources** tab. **Assignees** has a row for each person the job needs, with a **Role** and the
   **Estimated Work Hours**. Open each row without a person and choose the **Assignee**. **Items** lists the items the job
   consumes, taken from the execution location.

   ![The Resources tab: the assignee and the item of a printer service](img/resources.png)

4. Look at the **Indicators** section. It warns when the asset is at another location, a role has no person, or the location
   lacks an item ([Indicators](../../topics/ai_workorder.md#indicators)). It doesn't stop you.
5. Select **Next Stage**. When an approval policy applies, the work order first goes through the **Approval** stage
   ([Approvals guide](../approvals/index.md#send)). Then it reaches **Actual Start** and its status becomes *Scheduled*: the
   people and items are booked for the start date, and the primary assignee is added to **Assignees** if missing.

## Do the work {#do}

1. When the work starts, fill in **Actual Start Date** on the **Actual Start** stage and select **Next Stage**. The work order is
   *In Progress*. With **Reserve Asset** on, the asset is reserved until the work order is closed.
2. Open the **Tasks** tab. It lists the steps of the job in order, each with its type, **Mandatory** flag and status.

   ![The Tasks tab of a work order in progress: two tasks completed](img/tasks.png)

3. For each task, select it and then **Complete**. In the panel, enter the result – *Pass*, *Flag* or *Fail* for a
   verification, yes or no for an instruction, a note for a text task, or a value for a custom parameter – and the
   **Asset Condition**, then select **Save** ([Tasks](../../topics/ai_workorder.md#tasks)).

   ![Completing a task: the result and the asset condition](img/complete-task.png)

4. On the **Resources** tab, enter each person's **Actual Work Hours**. Add other costs, such as a contractor's invoice, on the
   **Expenses** tab.

A mandatory task that isn't completed shows a warning in **Mandatory Tasks** under **Indicators**. A task that isn't needed can be
canceled with **Cancel** instead.

## Complete the work order {#close}

1. On the **In Progress** stage, fill in **Asset Condition** – the condition the asset is left in – and **Actual End Date**.
   Then select **Next Stage**. The work order is *For Review*.
2. On the **Review** stage, check the **Calculated Total Cost** and enter the **Confirmed Total Cost**. The **Cost Overview** tab
   sets the expected and actual cost of items, time and expenses side by side ([Costs](../../topics/ai_workorder.md#costs)).

   ![The Cost Overview tab of a completed work order](img/cost-overview.png)

3. Choose **Close Order As**:
   - *Completed* – confirm, and the work order is completed.
   - *With New Follow-Up Order* – a new work order opens, filled in from this one. When you save it, this one is completed. Use it
     when the work found a problem that needs another job.

   ![The Review stage of a completed work order: confirmed cost and Close Order As](img/review-stage.png)

A completed work order is read-only. The asset takes the work order's **Asset Condition** and is free again, the items are
consumed, the values of custom-parameter tasks are written to the asset, and the time of each person is booked as a cost
([What happens at each status](../../topics/ai_workorder.md#status-effects)). A service request linked to the work order is
completed too. When the work order came from a maintenance plan, its status flows back to the plan's line.

<!-- CHECK: in dev-ai the Review stage of a work order completed with Close Order As stayed active (not finished): the stage
requires Calculated Total Cost, which stays empty until its rollup columns are calculated. Confirm what users see. -->

## Cancel or mark as missed {#cancel}

When the work won't be done, select **Cancel** or **Missed** on the ribbon and give the **Reason**:

- **Cancel** – the work is no longer needed. A linked service request is canceled too.
- **Missed** – the work was due but not done. A linked service request stays open.

Either way the open tasks and people are canceled, the open item movements are removed, and a reserved asset is free again
([Cancel or mark as missed](../../topics/ai_workorder.md#cancel)).

<!-- CHECK: the Service requests guide saw a request canceled after its work order was marked Missed (AISR-00001022 in dev-ai);
the WO - Status Change flow cancels the request only for Canceled. Confirm which is right. -->

## Follow the work on the board {#board}

**Maintenance → Kanban Board** shows the open work orders as cards in columns, by default one column per **Work Order Status**,
for the expected start dates around today.

- Group the columns by something else, such as priority, type, location or primary assignee, or by start or due date per day
  of the week.
- Narrow the board with the filters, for example to one location or maintenance plan, or search the cards.
- Drag a card to another column to change it. A status that needs more, such as an actual start date, asks for it in a side
  panel first. A started work order can only move back for a System Administrator or an Asset Insider Manager.
- Select a card's title to open the work order.

<!-- CHECK: the Kanban Board labels (group by, filters, card fields) come from the canvas page; check them in the app, and
whether the board is to be replaced by the Work Orders page (genpages/work-orders, taken out of the site map on 2026-10-16). -->

Work orders that belong together – for example all the checks of one location's yearly service – are grouped in a
[pipeline](../../topics/ai_workorderpipeline.md) (**Maintenance → Pipelines**), whose status follows its work orders.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Please select an Asset before using a template.** | Choose the **Asset** first, then the **Work Order Template**. |
| No tasks, people or items after choosing a template | They are added when you save. Save the work order, then open the **Tasks** and **Resources** tabs again. |
| **The Work Order has already started.** when you go back a stage | Once **Actual Start Date** is filled in, only a System Administrator or an Asset Insider Manager can move the work order back. |
| **Only System Administrators, Asset Insider Managers, and Maintenance Managers are allowed to complete the Work Order.** | Ask a maintenance manager to choose **Close Order As**. |
| **Next Stage** can't be selected | A field of the current stage is still empty. Fill in every field the stage shows. |
| **Mandatory Tasks** shows a warning | Complete the mandatory tasks on the **Tasks** tab before you close the work order. |
| A warning in **Location Check**, **People Assigned**, **Availability Check** or **Reservation Check** | Fix what it names – the location, a missing person, a missing item or a reserved asset – or go on knowingly. See [Indicators](../../topics/ai_workorder.md#indicators). |
| A card can't be moved on the board | Completed and canceled work orders can't move, and some fields can't change once the work is planned or started. Open the work order instead. |
