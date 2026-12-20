---
title: Quick actions
keys: [ai_quickaction, ai_quickactionline]
area: quick-actions
order: 10
---

A quick action changes one thing on one asset or on many assets at once: the availability, the assignee or the condition, or
records the same failure on all of them. Open quick actions from **Actions → Quick Actions**.

## Quick action types {#types}

| Quick Action Type | What it changes |
|---|---|
| **Availability Status Change** | the asset's availability, for example *In Use*, *Ready for Use* or *For Warranty Repair* |
| **Assignee Change** | the assignee, and the company becomes the new assignee's company |
| **Condition Change** | the asset's condition |
| **Failure Report** | creates a failure report for each asset, with the same type, cause, action and details |

Only the field for the chosen type is shown. The type and the new value can't be changed after saving.

## One asset {#single}

On an asset, select **Quick Action** in the command bar. Choose the type and the new value and save: the change is applied at
once, and the quick action is completed and closed. Availability and assignee can only be changed for an asset that isn't reserved by a transfer, work order or other
transaction.

## Many assets {#many}

1. Open **Quick Actions** and select **New**.
2. Choose the **Quick Action Type** and the new value, then **Save**.
3. Add the assets as lines. For availability and assignee changes only free assets can be added – for an assignee change, only
   assets at locations of the new assignee.
4. In **Quick Action Status**, select **Completed** and confirm. **Quick Action Status** is shown once the quick action is saved.
   The change is applied to every asset and logged in its history, and each line's **Previous Value** keeps the asset's value
   from before the change.

Select **Canceled** to close the quick action without changing anything. A completed or canceled quick action becomes
read-only.

## Guides {#guides}

- [Quick actions guide](../guides/quick-actions/index.md){#ai-quickaction-quick-actions-guide}
