---
title: Approvals guide
area: approvals
order: 10
---

This guide shows how to set up approvals and how a transaction goes through them: you create an approval policy, add the
approvers, send a transaction for approval and follow its answer. Approvals are used by
[asset requests](../../topics/ai_assetrequest.md), [purchase orders](../../topics/ai_purchaseorder.md),
[transfer orders](../../topics/ai_transferorder.md), [lease/rent](../../topics/ai_leaserent.md) and
[disposals](../../topics/ai_disposal.md). The examples use a purchase order.

## Watch it in two minutes {#video}

![Approvals in two minutes: policies, approvers, sending a purchase order for approval and following the answer](video/approvals.webm)

## Before you start {#before}

- Setting up policies needs access to the **Settings** area.
- Decide who approves what: which process (for example *Purchasing*), for which locations, and whether everyone must approve or
  the first answer is enough.
- Approvers answer in Power Automate Approvals – in Teams, Outlook or the Approvals app – so they need access to one of them.

## Create an approval policy {#policy}

1. Switch the area to **Settings** and open **General → Approval Policies**.

   ![The Approval Policies list in Settings](img/approval-policies.png)

2. Select **New** and fill in the **Policy Details**:
   - **Approval Policy Name** and **Description**;
   - **Process** – *Purchasing*, *Transferring*, *Disposal*, *Leasing/Renting* or *Asset Requesting*;
   - **Policy Type** – which location the policy is for, for example *Receiving Location*; transfers have a shipping and a
     receiving policy;
   - **Policy Apply** – *Global* (every location) or *Local* (one **Location**);
   - optionally a **Category** – the policy then applies only to that category.
3. Under **Approval Details**, choose the **Approval Type**: *Approve/Reject - Everyone must approve* or
   *Approve/Reject - First to respond*. It decides how the parallel approvers answer.
4. Select **Save**. Process, type, apply, location and category can't be changed afterwards.

The most specific policy is used: a local policy for the category, then a local policy, then a global policy for the category,
then a global policy. The category counts once the lines are known, and only when all lines are in one category. More in [Approval policies](../../topics/ai_approvalpolicy.md#matching).

## Add the approvers {#approvers}

The saved policy shows **Approval Users**: the approvers, with a **Status** chip to show the active or inactive ones.

![An approval policy with its policy details, approval type and approval users](img/approval-policy.png)

1. In **Approval Users**, select **+** (New).
2. In **New approval user**, choose the **Approver Type**:
   - *User* – then pick the **User**;
   - *Role* – then pick the **Role**: everyone with that security role in the business unit of the transaction's location.
3. Choose the **Chain Type**:
   - *Parallel* – asked at the same time as the other parallel approvers;
   - *Sequential* – asked one after the other, in the order of the **Approval Sequence**.
4. For a sequential approver, check the **Approval Sequence**. The next free number is filled in; sequential approvers are
   numbered 1, 2, 3 … without gaps, and the others move up or down to make room.
5. Select **Save**.

![The New approval user panel: a role as a sequential approver](img/new-approval-user.png)

Parallel approvers are asked first, then the sequential approvers one by one. A person who created the transaction and sends it for approval doesn't approve
it themselves.

A saved approver can't be changed, except its **Approval Sequence**. To replace one, select it, deactivate it and add a new one.
Select a row to edit, deactivate, activate or delete it.

## Send a transaction for approval {#send}

1. Open the transaction, for example a purchase order, and fill in its location (and category, when the policy uses one).
   The matching policy appears in **Approval Policy**, in the **Approval Stage** of the business process bar.
2. Set **Send for Approval** to *Yes* and save.

![The Approval Stage of a purchase order: approval policy, Send for Approval, approval status and date](img/approval-stage.png)

The approvers are asked at once.

## Follow the approval {#follow}

**Approval Status** on the transaction shows where the approval is:

| Approval Status | Means |
|---|---|
| **Not Submitted** | not sent for approval yet |
| **Submitted** | the approvers have been asked |
| **Approved** | everyone needed approved; **Approval Date** shows when, and the transaction goes on |
| **Rejected** | an approver rejected; the transaction is canceled |
| **Timed Out** | no answer within 28 days; the transaction is usually canceled |
| **No Approvers Found** | the policy found nobody to ask |

The **Approvers** tab lists who was asked, in which order, and their answer. After you send the transaction again, it lists only the
approvers of the latest send.

![The Approvers tab of a purchase order](img/approvers-tab.png)

## Answer an approval {#answer}

Approvers get the request in Power Automate Approvals – in Teams, Outlook or the Approvals app. There they open it, read the
details, and select **Approve** or **Reject**, with a comment when needed. The answer reaches the transaction by itself.

To hand an open request to someone else – for example during a holiday – open the approver from the **Approvers** tab and fill in
**Reassign To**. Only an **AI - Asset Insider Manager** can do that.

![An approver with Reassign To](img/approver.png)

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **No Approvers Found** | The policy has no active approvers, or the role has nobody in the location's business unit. Add or fix the approvers in **Approval Users**, then send the transaction again. |
| No **Approval Policy** on the transaction | No policy matches the process, location and category. Check the policy's **Process**, **Policy Type**, **Policy Apply** and **Category**, and that it is active. |
| **Timed Out** | Nobody answered within 28 days. Check that the approvers can see Power Automate Approvals, then create the transaction again. A lease/rent that is still open can be sent again. |
| **Rejected** | Read the approver's comment on the **Approvers** tab. Fix what was asked and create a new transaction. |
