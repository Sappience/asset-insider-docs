---
title: Service requests guide
area: service-requests
order: 10
---

This guide follows a service request from start to end: you report a problem on an asset, submit it, the maintenance team turns
it into a [work order](../../topics/ai_workorder.md), and the request closes when the work is done. Reference detail is in
[Service requests](../../topics/ai_servicerequest.md).

## Before you start {#before}

- Anyone who can open **Service Requests** can report a problem. Creating the work order needs the role
  **AI - Maintenance Agent** or **AI - Maintenance Manager**.
- The **Service Category**, **Service Sub-Category** and **Failure Type** lists are set up in the maintenance settings. See
  [Service categories](../../topics/ai_servicerequest.md#categories).
- Have the asset at hand: its name or number, and a photo of the problem if you can take one.

## Report a problem {#report}

1. In the site map, under **Actions**, open **Service Requests**.

   ![The Service Requests list](img/service-requests.png)

2. Select **New** and fill in:
   - **Asset** – the asset with the problem;
   - **Priority** – *Low*, *Medium*, *Important* or *High*; it helps the maintenance team decide what to handle first;
   - **Service Category**, then **Service Sub-Category** – what kind of service is needed. Only the sub-categories of the chosen
     category are offered;
   - **Failure Type** – for a failure, what went wrong. Only the failure types of the chosen sub-category are offered;
   - **Description** – what you see, where and since when;
   - **Photo**, if it helps.
3. Select **Save**. The request gets its number and **Service Request Status** *Created*.

![A saved service request, not submitted yet](img/new-request.png)

Changing the category clears the sub-category and failure type; changing the sub-category clears the failure type. Until you
submit, you can still change everything.

## Submit {#submit}

1. On the saved request, select **Submit**.
2. Confirm with **OK**.

![The Submit Service Request confirmation](img/submit-confirm.png)

The request is now *Submitted*: **Submitted on** shows when, and the business process bar moves to the **Assessment** stage. When
you filled in a **Failure Type**, a **Failure Report** is created for the asset at the same time and linked to the request.

After submitting, the details can't be changed. Only an empty **Asset** can still be filled in.

**Submit** is there only for the person who raised the request (and for administrators), and only while the request is *Created*.

## What happens next {#next}

A submitted request becomes a work order in one of two ways.

**By itself.** When the failure type and the asset's category match an active event
[maintenance plan](../../topics/maintenance-plan.md#plan-type) for reported failures, the plan creates the work order from the
failure report. The request goes *In Progress* with the work order filled in, without anyone selecting a button.

**By the maintenance team.** A maintenance agent or manager opens the submitted request and assesses it.

![A submitted service request with Create Work Order](img/submitted-request.png)

1. Select **Create Work Order**. A new work order opens with the request's **Asset**, its priority as
   **Work Order Priority**, its description as **Work Order Description**, its **Failure Type** and its **Failure Report**
   filled in. You can change them.
2. Fill in the work order: optionally a **Work Order Template**, then **Work Order Type**, **Work Order Priority**, **Expected
   Start Date**, **Expected Due Date** and the other fields you need. See
   [Create a work order](../../topics/ai_workorder.md#create).
3. Select **Save and Close**.

![The new work order, opened from a service request](img/create-work-order.png)

The request is linked to the work order and goes *In Progress*.

**Create Work Order** is there only for a request with an asset that is submitted, or whose work order was *Missed*, and only for
maintenance agents, maintenance managers and administrators.

## Follow the request {#follow}

**Service Request Status** in the header, and the stage of the business process bar, show where the request is:

| Service Request Status | Stage | Means |
|---|---|---|
| **Created** | Submission | saved, not submitted yet |
| **Submitted** | Assessment | waiting for the maintenance team |
| **In Progress** | In Progress | a work order exists; open it from **Work Order** |
| **Completed** | Completed | the work order is completed; **Completed On** shows when |
| **Canceled** | Canceled | canceled; **Reason for cancellation** says why |

![A service request in progress, with its work order](img/in-progress.png)

The stages move by themselves. They can't be moved by hand: use the buttons in the command bar.

To see the work itself, open the work order from **Work Order**. Its **Origin** tab shows the **Service Request** and the
**Failure Report** it came from. How the work is done is in the [Work orders guide](../work-orders/index.md).

## Close the request {#close}

You don't close a request by hand. It follows its work order:

- when the work order is [completed](../../topics/ai_workorder.md#complete), the request is *Completed* and **Completed On** is
  filled in;
- when the work order is [canceled](../../topics/ai_workorder.md#cancel), the request is *Canceled* with the work order's
  **Reason for cancellation**;
- when the work order is marked as [missed](../../topics/ai_workorder.md#cancel), the request stays *In Progress*. Select
  **Create Work Order** for a new one, or **Cancel** when the work is no longer needed.

![A completed service request](img/completed-request.png)

A completed or canceled request becomes inactive and moves out of the active views.

### Cancel a request {#cancel}

When the request is no longer needed – fixed by itself, raised twice, or on the wrong asset – cancel it while it is *Created* or
*Submitted*:

1. Select **Cancel**.
2. Enter the **Reason for cancellation**.
3. Select **Save and close**.

The person who raised the request, maintenance agents and maintenance managers can cancel it. Once a work order exists, cancel the
work order instead – unless it was *Missed*: then cancel the request.

## When the repair goes to a service provider {#service-order}

Some repairs are done by an outside company, for example under warranty. Then the asset goes out on a
[service order](../../topics/ai_serviceorder.md): it records the **Service Provider**, the **Repair Location**, when the asset leaves
and what came back (**Service Resolution**). Service orders are not linked to a service request; mention the service order in the
work order's description so the request's history stays complete.

<!-- CHECK: Service Orders has no entry in the Asset Insider site map, and dev-ai has no service orders. Confirm where users open
them (and whether they belong in this guide) before publishing. -->

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| No **Submit** button | The request is already submitted, or you didn't raise it. Only the person who raised it (or an administrator) can submit it. |
| **Service Sub-Category** or **Failure Type** offers nothing that fits | Check the **Service Category** first: only its sub-categories, and their failure types, are offered. Ask your administrator to add the missing one in the maintenance settings. |
| You need to change a submitted request | The details are locked after **Submit**. Cancel it with a reason and report the problem again. |
| No **Create Work Order** button | The request must have an **Asset** and be *Submitted*, or *In Progress* with a *Missed* work order, and you need the role AI - Maintenance Agent or AI - Maintenance Manager. |
| **Manual actions are not allowed.** | The stages of the business process bar can't be moved by hand. Use **Submit**, **Create Work Order** or **Cancel**. |
| The request stays *In Progress* | Its work order isn't finished yet, or it was *Missed*. Open it from **Work Order** and check its status. After a missed one, create a new work order or cancel the request. |
| The request was canceled, but nobody canceled it | Its work order was canceled. **Reason for cancellation** shows the work order's reason. |
