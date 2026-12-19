---
title: Approval policies
keys: [ai_approvalpolicy, ai_approvaluser, ai_approver, approvals]
area: approvals
order: 10
---

An approval policy says who must approve a transaction before it goes ahead. Set policies up in
**Settings → General → Approval Policies**. Approvals are used by asset requests, purchase orders, transfer orders, lease/rent,
disposals and work orders.

## Create a policy {#create}

1. Open **Approval Policies** and select **New**.
2. Fill in:
   - **Approval Policy Name** and **Description**;
   - **Process** – *Purchasing*, *Transferring*, *Disposal*, *Leasing/Renting* or *Asset Requesting*;
   - **Policy Type** – which location the policy is for, for example the receiving location; transfers have a shipping and a
     receiving policy;
   - **Policy Apply** – *Global* (everywhere) or *Local* (one **Location**);
   - optionally a **Category** – the policy then applies only to that category;
   - **Approval Type** – *Everyone must approve* or *First to respond*.
3. Select **Save**. Process, type, apply, location and category can't be changed afterwards.
4. Add the approvers under **Approval Users**.

## Which policy applies {#matching}

When you fill in a transaction's location, the most specific policy is picked: a local policy for the category, then a local
policy, then a global policy for the category, then a global policy. A transaction with a policy shows **Subject of Approval**.

## Approvers {#approvers}

In **Approval Users**, add each approver:

- **Approver Type** – a *User*, or a *Role*: everyone with that security role in the business unit of the location;
- **Chain Type** – *Parallel* (all at once) or *Sequential* (one after the other, in the order of their sequence number).

Parallel approvers are asked first, then sequential approvers one by one. The person who asks for the approval doesn't approve
their own request. A saved approver can't be changed, except the order of sequential approvers; deactivate it and add another
instead.

## Send for approval {#send}

On the transaction, set **Send for Approval**. **Approval Status** then shows:

| Approval Status | Means |
|---|---|
| **Submitted** | the approvers have been asked |
| **Approved** | everyone needed approved; the transaction goes on |
| **Rejected** | an approver rejected; the transaction is canceled |
| **Timed Out** | no answer in time; the transaction is usually canceled |
| **No Approvers Found** | the policy found nobody to ask; fix the policy and send again |

The **Approvers** tab of the transaction lists who was asked and their answer.

## Answer an approval {#respond}

Approvers get the request in Power Automate Approvals – in Teams, Outlook or the Approvals app – where they approve or reject it
with a comment. To hand an open request to someone else, fill in **Reassign To** on the approver record.

## Guides {#guides}

- [Approvals guide](../guides/approvals/index.md){#approvals-guide}
