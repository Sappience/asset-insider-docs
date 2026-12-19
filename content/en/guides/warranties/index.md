---
title: Warranties guide
area: warranties
order: 10
---

This guide shows how warranties work in Asset Insider: how a warranty is made – when you receive a purchase order or by hand –,
which assets and locations it covers, how to see which warranties end soon, and how an asset goes back to the supplier for a
warranty repair. Reference details are in [Warranties](../../topics/ai_warranty.md) and
[Service orders](../../topics/ai_serviceorder.md).

## Before you start {#before}

- Warranties open from **Maintenance → Warranties**.
- The company that gives the warranty and repairs under it – the **Warranty Service Provider** – must exist as a company. The
  lookup shows the **Service Providers** view first: companies whose type makes them a service provider.
- A warranty counts on an asset through the asset's own warranty dates, on its **Warranty** tab: **Warranty Start** and
  **Warranty Duration (in months)**. The lists of assets in and out of warranty, and warranty repairs, use these dates.

## A warranty from a purchase order {#from-purchase-order}

Most warranties are made for you. When you buy assets on a [purchase order](../purchase-orders/index.md#lines), the asset line
says whether they have a warranty: **Has Warranty**, **Warranty Duration (in months)** and **Warranty Service Provider**,
filled in from the group's default warranty. A warranty document or its link on the line goes with it.

When the first asset of that line is [received](../purchase-orders/index.md#receive-assets), Asset Insider creates one *Main*
warranty for the line and links every asset received from it. See
[Warranties from purchase orders](../../topics/ai_warranty.md#from-purchase-orders).

<!-- CHECK: in dev-ai the purchase order flow (PO - Create Asset) links the received assets to the warranty only through the
Warranty to Asset table. The warranty's Assets grid and the asset's Warranty Agreements grid use another relationship and stay
empty, and the asset's Warranty Start, Warranty Duration (in months) and Warranty Service Provider are not filled in. Confirm
what users should see before publishing; until it is fixed, users must fill in the asset's warranty dates themselves. -->

## Create a warranty by hand {#create}

Create a warranty yourself for assets you didn't buy through a purchase order, or for an extension you buy later.

1. Open **Maintenance → Warranties** and select **New**.

   ![The Warranties list](img/warranties-list.png)

2. In **Warranty Summary**, fill in:
   - **Warranty Service Provider** – who gives the warranty and repairs under it;
   - **Warranty Type** – *Main* for the original warranty, *Extension* for an extended one;
   - for an extension, **Duration** – *Yes* when it has its own length, then **Warranty Duration (in months)**; and
     **Coverage** – *Yes* when it has its own terms, then **Description**;
   - for a main warranty, **Warranty Duration (in months)** and **Description**.
3. Under **Documents**, upload the certificate to **Warranty Document**, or put its link in **Warranty Document URL**.
4. Select **Save**. The warranty gets its number (*AIWD-…*). Provider, type and duration can't be changed afterwards.

**Description** holds up to 100 characters: say in a few words what is covered, and keep the full terms in the document.

## Link assets and locations {#coverage}

After saving, add what the warranty covers:

1. In **Associated Assets**, add the assets under this warranty to **Assets**.
   <!-- CHECK: exact label of the sub-grid's add button (Add Existing Asset) in en / bg / es -->
2. For a warranty on a whole site or building, add the locations to **Locations**.

![A warranty by hand: an extension with its assets and location](img/warranty-extension.png)

An asset can have more than one warranty, for example a main warranty and an extension. They are listed on the asset's
**Warranty** tab under **Warranty Agreements**.

## Fill in the asset's warranty dates {#asset-dates}

Open the asset and its **Warranty** tab. In **Warranty Summary**:

1. Pick the **Warranty Service Provider**.
2. Enter the **Warranty Start** – the day the warranty begins, usually the delivery date.
3. Enter the **Warranty Duration (in months)** and save.

Asset Insider works out the rest: **Warranty End** is the start plus the duration, **Warranty Days Left** counts down to it, and
**Has Warranty** is *Yes* while the warranty runs.

![The Warranty tab of an asset: the warranty dates and the warranty agreements](img/asset-warranty-tab.png)

## See which warranties end soon {#expiry}

Open **Assets** and choose one of the warranty views:

| View | Shows |
|---|---|
| **In Warranty** | active assets with warranty days left |
| **Warranty expiring next 30 days** | active assets whose **Warranty End** is in the next 30 days |
| **Out of Warranty** | active assets whose warranty has ended or that have none |

![Assets whose warranty ends in the next 30 days](img/warranty-expiring.png)

Check the expiring list regularly: it is the time to buy an extension or to send a faulty asset for repair while it is still
covered. The **Warranties - General** dashboard gives the overview; see
[Choose another dashboard](../analysis/index.md#choose-dashboard).

<!-- CHECK: dev-ai has no flow or notification on warranty expiry – only these views and the dashboard. Confirm nothing else
(for example a reminder mail) is expected. -->

When a warranty has ended and you no longer need it in the active lists, open it and select **Deactivate**. It moves to
**Inactive Warranties** and keeps its history.

## Send an asset for warranty repair {#repair}

A faulty asset under warranty goes back to its warranty service provider on a
[service order](../../topics/ai_serviceorder.md).

1. Set the asset's availability to *For Warranty Repair*, with its **Quick Action** button: **Quick Action Type**
   *Availability Status Change*, **New Availability Status** *For Warranty Repair*. See
   [Change one asset](../quick-actions/index.md#single). For many assets at once, use one quick action for all of them.
2. Open **Service Orders** and select **New**.
   <!-- CHECK: Service Orders has no entry in the Asset Insider site map. Confirm where users open them before publishing. -->
3. Fill in:
   - **Service Order Type** – *Warranty repair*;
   - **Location From** – where the assets are now; **Repair Location** takes the same location, change it when the repair is
     done somewhere else;
   - **Service Provider** – the warranty service provider;
   - optionally **Transport Company** and **Expected Return Date**.
4. Select **Save**. These fields can't be changed afterwards.
5. In **Assets**, select **New** and pick the **Asset**, then save. The lookup offers only assets that are free, *For Warranty
   Repair* and still have warranty days left. The asset is reserved for the service order.

   ![A warranty repair service order with its assets](img/service-order.png)

6. When the asset leaves, open its line and tick **Send**. The asset goes *In Transit* to the repair location, with the
   service provider as its company.

<!-- CHECK: the line quick create's script (ai_JS_ServiceOrderLine, Sdk.SetFilter) should limit the assets to those of the
order's service provider, but builds its filter from undefined values. Confirm which assets the lookup offers. -->

## Record what came back {#return}

1. Open the asset's line and choose the **Service Resolution**: *Repaired*, *Not Repaired*, *Warranty Rejected* or *Replaced*.
   For *Replaced*, enter the **Serial Number (Replacement)**.
2. Tick **Returned** and save. The line is *Completed*.

![A returned service order line: repaired under warranty](img/service-order-line.png)

The asset is back at **Location From** and free again: *Ready for Use* after a repair. With *Warranty Rejected* its warranty is
removed and it becomes *For Out Of Warranty Repair*; with *Replaced* a new asset takes over its warranties. The full list is in
[Service orders](../../topics/ai_serviceorder.md#return). When every line is returned, the service order is *Completed*. Costs
of the repair go on its **Costs** tab.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| The asset isn't offered on the service order line | It must be free (not reserved by another order), *For Warranty Repair*, and have **Warranty Days Left**. Check its availability and the warranty dates on its **Warranty** tab. |
| An asset with a warranty shows no **Warranty End** or **Warranty Days Left** | Its **Warranty Start** or **Warranty Duration (in months)** is empty. Fill them in on the asset's **Warranty** tab. |
| The warranty has the wrong provider, type or duration | They can't be changed after saving. Create a new warranty with the right values, link the assets, and deactivate the wrong one. |
| **Description** doesn't take the full terms | It holds 100 characters. Put the terms in **Warranty Document** or **Warranty Document URL**. |
| The provider rejected the warranty | The line's **Service Resolution** *Warranty Rejected* makes the asset *For Out Of Warranty Repair*. Send it on a service order of type *Out Of Warranty Repair*. |
