---
title: Quick actions guide
area: quick-actions
order: 10
---

This guide shows how to make simple changes to assets without an order. A **quick action** changes one thing on one asset or
on many assets at once: the availability, the assignee or the condition, or it records the same failure on all of them. A
**quick move** hands assets and stock from one person and location to another in one step. Neither needs approval or
shipping. Reference details are in [Quick actions](../../topics/ai_quickaction.md) and
[Quick moves](../../topics/ai_quickmove.md).

## Watch it in two minutes {#video}

![Quick actions in two minutes: change one asset, change many assets at once, hand over with a quick move, follow the changes on the Timeline](video/quick-actions.webm)

## Before you start {#before}

- Pick the right tool:
  - one asset, one change → the **Quick Action** button on the asset;
  - many assets, the same change → a quick action with lines;
  - assets and items to another person or location, handed over in person → a quick move;
  - goods shipped between locations, or a move that needs approval → a [transfer order](../transfer-orders/index.md).
- Availability and assignee changes, and quick moves, only work on **free** assets – assets that no transfer order, work
  order or other transaction holds. See [Availability, condition and reservation](../../topics/ai_asset.md#status).
- For an assignee change, the new assignee must be linked to the assets' locations.

## Change one asset {#single}

1. Open the asset and select **Quick Action** in the command bar.
2. In the panel, choose the **Quick Action Type**: *Availability Status Change*, *Assignee Change* or *Condition Change*.
   Only the field for that type is shown.
3. Fill in the new value: **New Availability Status**, **New Assignee** or **New Condition**.
4. Select **Save and Close**. The change is applied at once.

![The Quick Action panel on an asset: a condition change](img/quick-action-asset.png)

If the asset is reserved, an availability or assignee change is refused with the message *The Asset is reserved for another
transaction.* A failure report for one asset is made with a [service request](../service-requests/index.md) instead.

## Change many assets at once {#many}

### Create the quick action {#create}

1. Open **Actions → Quick Actions** and select **New**.

   ![The Quick Actions list](img/quick-actions-list.png)

2. Choose the **Quick Action Type** and fill in the field it shows:

   | Quick Action Type | Fill in |
   |---|---|
   | *Availability Status Change* | **New Availability Status** – *Available for Transfer*, *In Use*, *Ready for Use*, *For Warranty Repair* or *For Out Of Warranty Repair* |
   | *Assignee Change* | **New Assignee** – the person who gets the assets |
   | *Condition Change* | **New Condition** – *Operational*, *Faulty*, *Broken* or *Non-repairable* |
   | *Failure Report* | **Failure Report** – select **+ New** and describe the failure: type, cause, action and details |

   <!-- CHECK: the Failure Report lookup is filtered to show no existing records (Sdk.FRPresearch: createdon null), so only
   "+ New" works – confirm this is how users create it. -->

3. Select **Save**. The type and the new value can't be changed afterwards.

### Add the assets {#lines}

1. In **Related Quick Action Lines**, select **New Quick Action Line**.
2. Choose the **Asset** and save. **Previous Value** keeps the asset's current value, so you can see what changed.
3. Repeat for every asset.

For an availability change only free assets can be chosen. For an assignee change, only free assets at the new assignee's
locations.

![A quick action with its type, new assignee and lines](img/quick-action.png)

### Complete or cancel {#complete}

1. Set **Quick Action Status** to *Completed*.
2. Confirm *Do you want to complete this Quick Action?* with **Yes**.

<!-- CHECK: Quick Action Status is hidden on the main form (cell visible=false in Git and in dev-ai, 2026-12-19), so the form
may give no way to complete or cancel. Confirm in the app how a user completes a quick action, then fix these steps. -->

The change is applied to every asset in the lines, and the quick action and its lines become read-only. Without lines you get
*To complete the Quick Action, please add lines first.*

To stop without changing anything, set **Quick Action Status** to *Canceled* and confirm.

## What a quick action changes {#changes}

| Quick Action Type | On each asset |
|---|---|
| *Availability Status Change* | **Availability** becomes the new status |
| *Assignee Change* | **Assignee** becomes the new assignee and **Company** the assignee's company |
| *Condition Change* | **Condition** becomes the new condition |
| *Failure Report* | a new failure report with the same type, cause, action and details |

Location and reservation don't change. Each change is written to the asset's **Timeline** as a *Quick Change* event made by
*Quick Action*, with the value before and after. See [Timeline](../../topics/asset-timeline.md#events).

![The Timeline of an asset after a quick action](img/asset-timeline.png)

## Hand over assets and stock: quick moves {#quick-move}

<!-- CHECK: Quick Moves have no entry in the Asset Insider site map (appmodulesitemap.yml, 2026-12-19). Say where users open
and create them once that is decided; until then the steps below start from an open quick move list. -->

### Create the quick move {#qm-create}

1. Open **Quick Moves** and select **New**.
2. Choose **Assignee From**, then **Location From** – who has the assets now and where. Only that person's locations can be
   chosen.
3. Choose **Assignee To**, then **Location To** – who gets them and where.
4. Select **Save**. **Quick Move Status** is *In Progress*.

Changing an assignee clears its location, so choose the person first.

### Add assets and items {#qm-lines}

1. Under **Assets**, select **New Quick Move Line**, choose the **Asset** and save. Only free assets of **Assignee From**
   can be chosen. Each asset is reserved for the quick move at once: **Availability** *Reserved*, **Reservation Status**
   *Quick Move*.
2. Under **Items**, add the stock to hand over: choose the **Item** at **Location From** and the **Quantity**. If you
   ask for more than is available, the form warns you. The quantity leaves the available stock at once.

<!-- CHECK: how Location From, Location To and Transaction (Quick Move) are filled on the item line – the item movement quick
create sets type Outbound and status Confirmed; the mapping from the quick move isn't in Git. -->

![A quick move in progress, with its assets and items](img/quick-move.png)

### Complete or cancel {#qm-complete}

Set **Quick Move Status** and save:

- *Completed* – each asset gets **Assignee To** as assignee, **Location To** as location and the assignee's company. It is
  *Ready for Use* and free again. The items arrive at **Location To**: the outbound movement is completed and an inbound
  movement there is received at once.
- *Canceled* – the assets are *Ready for Use* and free again, and the item movements are canceled.
  <!-- CHECK: the item flow has no branch for a canceled outbound movement – confirm that cancelling returns the stock. -->

The quick move then becomes inactive and read-only.

![A completed quick move](img/quick-move-completed.png)

Each moved asset gets a *Quick Ownership Change* event made by *Quick Move* on its **Timeline**. The item movements are in
**Items → Item Movements**; see [Send stock](../../topics/ai_itemmovement.md#send).

## Follow your changes {#follow}

- **Quick Actions** has the views **Open Quick Actions** (default), **Completed Quick Actions**, **Canceled Quick Actions** and
  **All Quick Actions**.
- A one-asset quick action shows *Completed* straight away; it adds its own line.
- An asset's **Timeline** tab shows every change, with the quick action or quick move that made it.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| *The Asset is reserved for another transaction.* | The asset is held by an order. Finish or cancel that order first, or use a condition change, which also works on reserved assets. |
| The asset isn't offered in the line | For availability and assignee changes, and quick moves, only free assets can be chosen; for an assignee change also only assets at the new assignee's locations; for a quick move only assets of **Assignee From**. Check the asset's **Reservation Status**, **Assignee** and **Location**. |
| *To complete the Quick Action, please add lines first.* | Add at least one asset in **Related Quick Action Lines**, then complete it. |
| The wrong value was set | A completed quick action can't be changed. Create a new quick action with the right value. |
| **Location To** can't be chosen | Only the locations of **Assignee To** are offered. Link the person to the location first. |
| The item quantity shows a warning | You asked for more than the **Available Quantity** at **Location From**. Lower the quantity or move the rest later. |
| The assets didn't change after completing | The change runs in the background. Refresh the asset after a minute; if nothing changed, ask your administrator to check the quick action flows. |
