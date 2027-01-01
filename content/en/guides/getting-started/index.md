---
title: Getting started guide
area: getting-started
order: 1
---

This guide is a first-day tour of Asset Insider: you open the app, find your way in the site map, work with lists and views,
search, open a record, move through its stages and tabs, get help, and set your language and date format. The examples use
assets and a purchase order. When you know your way around, the other guides walk through each business process.

## Before you start {#before}

- You need a Microsoft work account with access to Asset Insider. Your administrator gives you a security role; it decides
  which areas, tables and buttons you see. More in [People](../../topics/contact.md#user).
- Use a current browser – Microsoft Edge or Google Chrome.
- Asset Insider speaks English, Bulgarian and Spanish. You choose your language in [Personal settings](#settings).

## Open the app {#open}

1. Open the link your administrator gave you, or your organisation's list of Dynamics 365 apps, and select **Asset Insider**.
2. Sign in with your work account if asked.

The app opens with the site map on the left and the current page on the right.

![Asset Insider with the site map on the left and the Assets list](img/app-overview.png)

## Find your way: the site map {#site-map}

The site map on the left lists the pages of the current area. At the top, **Home**, **Recent** and **Pinned** take you back to
your dashboard and to the records you opened or pinned. Below them, the pages are in groups:

| Group | Pages |
|---|---|
| **Overview** | **Dashboards**, **Timeline** ([asset timeline](../../topics/asset-timeline.md)), **Map** ([assets on a map](../../topics/asset-insider-map.md)) |
| **Supply** | **Asset Requests**, **Purchase Orders**, **Transfer Orders** |
| **Maintenance** | **Kanban Board**, **Pipelines**, **Work Orders**, **Maintenance Plans**, **PPM Schedule**, **Enrollments**, **Warranties** |
| **Actions** | **Quick Actions**, **Service Requests**, **Inventory Checks**, **Disposals** |
| **Assets** | **Assets**, **Groups**, **Categories** |
| **Stakeholders** | **Companies**, **Locations**, **People** |
| **Items** | **All Items**, **Item Movements** |

You see only the pages your security role allows.

The area switcher at the bottom of the site map changes the area:

- **Main Menu** – the daily work above;
- **Settings** – approval policies, parameters, budgets, maintenance set-up, templates, users and teams; mostly for
  administrators. See the [Administration guide](../administration/index.md);
- **Help and Support** – the **Help Center**, **About** and the **Customer Portal**. See [Get help](#help).

![The area switcher: Main Menu, Settings, Help and Support](img/area-switcher.png)

Select **≡** at the top of the site map to collapse it and give the page more room.

## Lists and views {#lists}

A page of the site map, for example **Assets**, opens a list of records. What the list shows is a **view**: a saved set of
columns, filters and sorting.

1. Select the view name above the list, for example **All Active Assets**, to open the view selector.
2. Pick another view, for example **My Active Assets** or **Faulty Assets**. The list shows that view's records and columns.

![The view selector of the Assets list](img/views.png)

In the list:

- select a column header to sort it (*A to Z*, *Z to A*) or filter by it;
- tick the check box of one or more rows to act on them with the buttons above the list;
- select a record's name to open it;
- select **New** to create a record;
- the footer shows the number of rows and the pages.

The views you pick are kept for the next time you open the list.
<!-- CHECK: whether the last chosen view is remembered per user in this environment, or only within the session -->

## Search {#search}

- **In a list:** type in the search box at the top right of the list (**Filter by keyword**) and press Enter. It searches the
  list's main columns – for assets the name, **Serial Number**, **Internal Number**, **Category**, **Group**, **Location** and
  **Assignee**. Start with part of a name or number.
- **Across the app:** the search box at the top of the app searches several tables at once and shows the records as you type.
  <!-- CHECK: that Dataverse search is on in customer environments, so the header search box shows -->

To find a record you opened recently, use **Recent** at the top of the site map.

## Open a record {#record}

Select a record in a list to open its form. The form has:

- the **header** with the record's name and a few key fields;
- the **command bar** with the buttons for this record – **Save**, **New**, **Deactivate**, **Help** and the buttons of the
  process;
- **tabs** that group the fields: on an asset, **General**, **Purchase Info**, **Warranty**, **Lifecycle**, **Parameters**,
  **Failure Reports**, **PPM**, **Maintenance**, **Budget**, **Costs**, **Timeline** and **Notes and Docs**. More in
  [Assets](../../topics/ai_asset.md#tabs).

![An asset form with its header, command bar and tabs](img/record-form.png)

1. Change a field.
2. Select **Save** (or press Ctrl+S). Required fields are marked with a red asterisk; the form doesn't save while one is empty.
3. Select **←** (back) at the top left to return to the list.

A lookup field – for example **Location** – links to another record: select the name to open it, or type to search for
another one.

## Stages and tabs of a process {#stages}

Transactions – asset requests, purchase orders, transfer orders, work orders, service requests, inventory checks and
lease/rent – show a **business process bar** under the header. It shows the stages of the process and which stage is active.

![The business process bar of a purchase order](img/process-bar.png)

1. Select a stage to see its fields in a flyout. Fill them in there.
2. Select **Next Stage** to move on when the stage is done. Some stages move on by themselves when an approval or a delivery is
   finished.
   <!-- CHECK: which stages move by themselves (approval, receiving) and which need Next Stage -->

A purchase order, for example, goes through **Create Purchase Order**, **Approval Stage** (only when an approval policy
applies), **Vendor Confirmation** and **Receiving Stage**. More in [Purchase orders](../../topics/ai_purchaseorder.md#stages).

The tabs of a transaction show its lines and what happened to it – for example the **Approvers** tab of a purchase order.

## Get help {#help}

**The Help button.** A question mark in a circle. You find it in two places:

- in the **blue header**, at the top right – on every screen;
- in the **command bar** of lists, forms and the tables on a form, with the text **Help**. Pages such as **Maintenance Plans** and
  **Criticality Matrix** have it at the right end of their command bar; where there is little room, only the icon shows.

Both open the **Help** panel on the right, at the topic of the screen you are on – for example *Assets* on an asset. The topic says
what the screen is for, when to use it and how it works; for the steps, open the guide.

- The **buttons under the search box** open the guides and videos about this screen. Blue buttons come from Asset Insider, white
  ones from your organisation.
- **Search help** searches all topics and guides.
- **←** goes back to the topic you came from, and the house icon opens the **Help Center**.
- The headset icon – **Open a ticket in the Customer Portal** – is for a question the help doesn't answer.

The panel stays open while you work; close it with **✕**.

![The Help panel next to an asset form](img/help-pane.png)

**The Help Center.** Switch the area to **Help and Support** and open **Help Center**. Search the help, begin with
**Getting started**, or pick a topic or guide from the areas. **What's new** lists what each version brought and fixed, and
**About** shows your version and where to get support. More in [Help Center](../../topics/ai-help.md).

![The start page of the Help Center](img/help-center.png)

**About** also has **Copy details for support**: it copies your version, environment, roles and browser, ready to paste into a request.

![The About page](img/about.png)

After an upgrade, a notice at the top of the app offers **What's new in** the new release once; select **Open** to read it.

## Personal settings {#settings}

Your language, date format and time zone are personal: they apply only to you.

1. Select **Settings** (the gear) at the top right, then **Personalization Settings**.
2. In **Set Personal Options**:
   - **General** – your time zone and the number of records per page in lists;
   - **Formats** – the **Current Format** (your region) sets how dates, times and numbers are shown; select **Customize** to
     change the date format only;
   - **Languages** – the **User Interface Language**: English, Bulgarian or Spanish.
3. Select **OK**. Reload the page to see the new language everywhere.

![Set Personal Options: the language of the app](img/personal-settings.png)

Every page of Asset Insider – lists, forms and pages such as **Maintenance Plans** – shows dates in your format: the short one in
lists, the long one in panels and messages.

## Where next {#next}

Each guide walks through one process from start to end:

- [Master data guide](../master-data/index.md) – locations, companies, groups and categories;
- [People and access guide](../people-access/index.md) – people, users and what they may do;
- [Asset requests guide](../asset-requests/index.md) – ask for new assets;
- [Purchase orders guide](../purchase-orders/index.md) – buy and receive assets and items;
- [Transfer orders guide](../transfer-orders/index.md) – move assets between locations;
- [Approvals guide](../approvals/index.md) – approval policies and answers;
- [Quick actions guide](../quick-actions/index.md) – change assets quickly, hand them over;
- [Service requests guide](../service-requests/index.md) – report a problem;
- [Work orders guide](../work-orders/index.md) – plan and do maintenance;
- [Maintenance plans guide](../maintenance-plans/index.md) – planned preventive maintenance;
- [Inventory checks guide](../inventory-checks/index.md) – count what you have;
- [Disposals guide](../disposals/index.md) – take assets out of use;
- [Criticality guide](../criticality/index.md) – rate how critical assets are;
- [Budgets guide](../budgets/index.md) and [Cost and revenue guide](../cost-revenue/index.md) – plan and follow money;
- [Analysis guide](../analysis/index.md) – dashboards, timeline and map;
- [Administration guide](../administration/index.md) – settings for administrators.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| Asset Insider isn't in your list of apps | You have no security role for it yet. Ask your administrator. |
| A page or button you expect is missing | Your security role doesn't include it. Ask your administrator. |
| The **Help** button is missing on a list or form | It may be under **⋮** (More commands) at the end of the command bar when the window is narrow. The **Help** button in the blue header is always there. |
| The **Help** panel says **No help for this screen yet** | Use **Search help** or open the **Help Center**, or ask in the Customer Portal. |
| The app is still in the old language after a change | Reload the page (F5). If parts stay in English, that text isn't translated yet. |
| The form doesn't save | Fill in the fields marked with a red asterisk; the message at the top of the form names them. |
| A record you just created isn't in the list | Check the view: it may show only active records or your own. Pick a wider view, for example **All Assets**, or select **Refresh**. |
