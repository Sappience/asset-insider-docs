---
title: Quick actions
keys: [ai_quickaction, ai_quickactionline]
area: quick-actions
order: 10
---

A quick action changes one thing on one asset or on many assets at once: the availability, the assignee or the condition, or
records the same failure on all of them. Open quick actions from **Actions → Quick Actions**.

## What it is for {#purpose}

An asset's availability, assignee and condition say whether it can be used, who has it and whether it works. They change outside
big processes too: a laptop goes to a colleague, a printer breaks, ten vehicles are ready again. A quick action makes such a
change in a moment, without an order, approval or shipping – and still leaves a record of who changed what, on which assets, and
what the value was before.

## When to use it {#use-cases}

- **A new user of a laptop** – the laptop stays at the same office but gets another assignee.
- **A whole delivery is ready** – twenty vehicles have been prepared. One quick action makes them all *Ready for Use*.
- **A printer broke down** – its condition becomes *Broken*, so nobody counts on it.
- **One cause, many failures** – a power surge damaged several UPS units. One failure report is copied to each of them.
- **The change was wrong** – a completed quick action can't be undone; a new one with the right value corrects it.

Use something else when the asset also changes location ([quick move](ai_quickmove.md) or [transfer
order](ai_transferorder.md)), when someone has to repair it ([service request](ai_servicerequest.md) or [work
order](ai_workorder.md)), or when it leaves for good ([disposal](ai_disposal.md)).

How to do it, step by step: [Quick actions guide](../guides/quick-actions/index.md).

## How it works {#how-it-works}

A quick action has a type and one new value. The value is applied to its assets when the quick action is completed. There are two
ways to get there: from the asset itself, or with a list of assets.

### Quick action types {#types}

| Quick Action Type | What it changes |
|---|---|
| **Availability Status Change** | the asset's availability, for example *In Use*, *Ready for Use* or *For Warranty Repair* |
| **Assignee Change** | the assignee, and the company becomes the new assignee's company |
| **Condition Change** | the asset's condition |
| **Failure Report** | creates a failure report for each asset, with the same type, cause, action and details |

Only the field for the chosen type is shown. The type and the new value can't be changed after saving.

### One asset {#single}

On an asset, **Quick Action** in the command bar opens a panel with the type and the new value. When you save it, the change is
applied at once, and the quick action is completed and closed. Its line is added for you.

- Availability and assignee can only be changed for an asset that isn't reserved by a transfer, work order or other transaction.
  Otherwise you get *The Asset is reserved for another transaction.*
- The condition can be changed on a reserved asset too.
- The panel has no failure reports. Create the quick action from **Quick Actions** for that.

Step by step: [Change one asset](../guides/quick-actions/index.md#single).

### Many assets {#many}

A quick action from **Actions → Quick Actions** is saved first, with its type and new value. You then add the assets as lines,
and nothing changes on them yet. For availability and assignee changes only free assets can be added – for an assignee change,
only assets at locations of the new assignee.

When you set **Quick Action Status** to *Completed* and confirm, the change is applied to every asset and logged in its history.
Each line's **Previous Value** keeps the asset's value from before the change. *Canceled* closes the quick action without
changing anything.

Step by step: [Change many assets](../guides/quick-actions/index.md#many).

## What it changes {#effects}

When the quick action is completed:

- each asset gets the new value – or a new failure report;
- the asset's [timeline](asset-timeline.md#events) shows a *Quick Change* event with the value before and after, made by
  *Quick Action*. An asset that is reserved at that moment gets no event;
- the quick action and its lines are closed and read-only.

The asset's location and reservation don't change, no cost is booked and nobody is asked for approval. Work orders and
maintenance plans stay as they are, except when a condition becomes *Non-repairable*: Asset Insider then creates a
[disposal](ai_disposal.md#from-asset) for the asset.

With many assets the change runs in the background, so it can take a moment until all of them show the new value.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | create, complete and cancel quick actions |
| **AI - Supply Chain Manager** | the same, for quick actions of their own business unit |
| **AI - Read-only** | reads quick actions |
| Asset Insider | applies the change to the assets, keeps the previous values and writes the events |

## In detail: the new value {#details}

### New Availability Status {#availability}

Whether the asset can be used now. You can choose:

- *Available for Transfer* – nobody needs it here; it can go to another place;
- *In Use* – someone works with it;
- *Ready for Use* – it works and waits for a user;
- *For Warranty Repair* and *For Out Of Warranty Repair* – it has to go out for repair, at the warranty provider's cost or at
  yours.

Other availabilities, such as *In Transit*, *Reserved* or *Lost*, aren't offered: they come from orders and checks. See
[availability on the asset](ai_asset.md#status).

### New Assignee {#assignee}

The person who gets the asset. The asset's company becomes the company of that person, so costs and reports follow the new user.
The location stays the same – if the asset moves as well, use a [quick move](ai_quickmove.md).

In a list of assets, only free assets at the locations linked to the new assignee can be added. If nothing is offered, check
which [locations](ai_location.md) the person is linked to. For one asset, from its command bar, this limit doesn't apply.

### New Condition {#condition}

How well the asset works:

- *Operational* – it works;
- *Faulty* – it works, but not as it should;
- *Broken* – it doesn't work, but can be repaired;
- *Non-repairable* – it can't be repaired. A disposal is created for it, so choose this only when you are sure.

A condition says nothing about who repairs the asset. Raise a [service request](ai_servicerequest.md) when someone has to act.

### Failure Report {#failure-report}

One failure report serves as the pattern: choose an existing one or add a new one. When the quick action is completed, every
asset gets its own failure report with the same type, cause, action and details, and with the asset's own category. Once the
quick action has lines, only failure reports of those assets are offered.

Use it when several assets failed for the same reason, so the failure history is complete on each of them.

## In detail: lines and status {#line-details}

### Related Quick Action Lines {#lines}

The assets the quick action is for, one line each. Which assets you can choose depends on the type:

| Quick Action Type | Assets offered |
|---|---|
| **Availability Status Change** | free assets |
| **Assignee Change** | free assets at the new assignee's locations |
| **Condition Change** | all assets |
| **Failure Report** | all assets |

The asset of a line can't be changed after saving.

### Previous Value {#previous-value}

The availability, assignee or condition the asset had before. It is filled in when you choose the asset and set again when the
quick action is completed, so it always shows the value just before the change. Use it to put an asset back as it was. For
failure reports it stays empty, because nothing on the asset is replaced.

### Quick Action Status {#status}

| Status | Means |
|---|---|
| *Open* | being prepared; the assets haven't changed |
| *Completed* | the change is applied; the quick action is read-only |
| *Canceled* | closed without a change; read-only |

The field is shown once the quick action is saved, until it is completed or canceled. A quick action can only be completed when
it has at least one line. There is no way back from *Completed* or *Canceled*: create a new quick action instead.

### Views {#views}

- **Open Quick Actions** – what still waits to be completed. It is the first view you see; check it for forgotten ones.
- **Completed Quick Actions** – what was changed, including the changes made from an asset's command bar.
- **Canceled Quick Actions** and **All Quick Actions** – the rest.

## Guides {#guides}

- [Quick actions guide](../guides/quick-actions/index.md){#ai-quickaction-quick-actions-guide}
