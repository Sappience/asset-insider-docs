---
title: Asset Insider 27.1 – version 20271.0.2.0
version: 20271.0.2.0
release: 27.1
hotfix: 2
date: 2026-12-13
---

This version brings new dialogs for work orders and tasks, approvers managed right on the approval policy, an easier Excel export and import of maintenance plans, and nine fixes.

## New {#new}

- (maintenance) **Complete a task** from the task list: select one task and choose **Complete**.
- (maintenance) **Missed button on the work order**, next to Cancel. It asks for the Reason and sets the work order to Missed.
- (approvals) **Approvers on the approval policy.** Add, change, deactivate and remove approvers right on the policy, in a side panel. Only the roles meant for approvals are offered, and sequential approvers keep their order automatically.

## Improved {#improved}

- (maintenance) **New dialogs.** Return equipment, Detach attachment, Cancel work order or service request and Complete a task open in a new dialog with clear labels and buttons.
- (maintenance-plans) **Excel export and import of maintenance plans** is easier to work with: one Triggers row per plan, new actions named by their frequency, **Publish all** for the imported drafts, and an import result you can open again.
- (maintenance) **Pipelines closed by hand.** When your organisation closes pipelines by hand, open work orders no longer block closing a pipeline as Completed or Missed.

## Fixed {#fixed}

- (maintenance) The old dialogs showed blank labels and buttons.
- (approvals) Deactivated approvers no longer receive approval requests.
- (approvals) Work order approvals now reach approvers set by role.
- (maintenance-plans) Users who may change an enrollment can execute its actions, add lines and un-enroll all without extra rights on work orders and pipelines.
- (administration) Space works again in the search box of the views on the Asset Insider pages.
- (assets) The Asset Timeline no longer shows the Planned maintenance button.
- (maintenance-plans) Excel import refuses a filter row with an Object the plan doesn't have, and reports a cleared Operator or Value as required.
- (maintenance-plans) Excel import messages for a wrong choice or operator say to pick it from the cell's list.
- (maintenance) Pipelines that are Completed, Canceled or Missed become inactive again.
