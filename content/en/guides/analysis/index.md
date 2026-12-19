---
title: Analysis guide
area: analysis
order: 10
---

This guide shows how to look at your assets as a whole: dashboards with charts and lists, the timeline of what happened to
your assets, the map of where they are, and charts and Excel exports of any list. You find the first three under
**Overview** in the site map: **Dashboards**, **Timeline** and **Map**. Nothing here changes your data.

## Before you start {#before}

- You see only the records your security role lets you read. Dashboards, the timeline and the map leave out the rest.
- The **Map** needs the Maps module (Azure Maps or Google Maps), set up by your administrator, and a security role with
  access to the map. Without that access, **Map** isn't in the site map.
- Assets appear on the map only when they, or their location, have coordinates. See [Map](../../topics/asset-insider-map.md#positions).

## Open a dashboard {#dashboards}

1. In the site map, under **Overview**, select **Dashboards**. The *General* dashboard opens: charts of your assets, tiles that
   count assets by status, and the list of all assets.

   ![The General dashboard: charts, tiles and the asset list](img/dashboard-general.png)

2. Select a part of a chart, for example one availability in **Assets by Availability**. The list and the tiles show only those
   assets. Select it again to clear the filter.
   <!-- CHECK: on the General dashboard, does selecting a chart segment filter the stream and the tiles, and how is the filter cleared (select again / Clear all filters)? -->
3. Select a tile, for example **Broken Assets**, to see the assets it counts.
4. Select a record in the list to open it.

## Choose another dashboard {#choose-dashboard}

1. Select the dashboard's name at the top, for example **General**.
2. Choose another dashboard from the list.

![The list of dashboards](img/dashboard-list.png)

The app has a dashboard for each main process, for example:

| Dashboard | Shows |
|---|---|
| **General** | assets by availability; top companies, locations, categories and groups; assets by status |
| **Work Orders - General** and **Work Orders - KPIs** | work orders and maintenance key figures |
| **Maintenance - Scheduled Plans About to Expire** | maintenance plans that run out soon |
| **Asset Requests - Waiting For Fulfillment** | asset requests still to be fulfilled |
| **Purchase Orders - Waiting For Serial Number** | purchase orders whose assets have no serial number yet |
| **Disposals - General**, **Warranties - General**, **Item Movements - General** | disposals, warranties and item movements |

To open a dashboard every time you select **Dashboards**, open it and select **Set As Default**.
<!-- CHECK: label of the model-driven "Set As Default" command on the dashboard command bar in this app version. -->

## Follow the history on the timeline {#timeline}

1. In the site map, under **Overview**, select **Timeline**. **Asset Timeline** shows the events of all assets, newest first.
   By default it shows the **Period** *Last 90 days*.

   ![The Asset Timeline: events of all assets with their changes](img/timeline.png)

2. Each event shows what changed – for example **Location** or **Availability** – with the value before and after, and the order
   that made the change. Select **Show details** to see the description, a photo and who made it.
3. Select **Load older events** at the end of the list to see more.

What is recorded, and when: [Timeline](../../topics/asset-timeline.md#events). To see one asset only, open the asset and its
**Timeline** tab.

## Filter and group the timeline {#timeline-filter}

1. Select the **Period** chip and choose a period, or *Custom…* for your own dates.
2. Select the **Event type** chip to show only some event types.
3. Select **Edit filters** for any other condition – on the events, or on the assets (for example their **Category** or
   **Location**).
4. Type in **Filter by keyword** to find events by text.
5. Select **Group by** and choose *Day*, *Week*, *Month* or *Year*. Each group shows its number of events.

![The timeline grouped by month](img/timeline-grouped.png)

**Smart grouping** is on by default: events of the same kind from the same order, less than 10 minutes apart, show as one card.
Select **Smart grouping: on** to turn it off. **Expand all** opens every card. The active filters appear as chips in the header;
select ✕ on a chip to remove it, or **Reset filters** to go back to the start. More in
[Timeline](../../topics/asset-timeline.md#filter).

## See your assets on the map {#map}

1. In the site map, under **Overview**, select **Map**. **Asset Insider Map** shows your assets and locations. The header counts
   what the map shows: assets, locations, assets **With work order**, assets **On location position** (they have no
   coordinates of their own) and assets **Without position**.

   ![The Asset Insider Map with the legend](img/map.png)

2. Zoom and move the map as usual. Nearby pins are grouped into clusters; zoom in to split them.
3. Use the ribbon:
   - the first button (**Assets and locations** while both are shown) – show assets, locations or both;
   - **Colour by** – colour the asset pins by **Availability**, **Condition** or **Criticality rating**;
   - **Legend** – show or hide what the colours mean.
4. Type a serial number, an internal number or an address in the search box and press Enter. The map goes to that asset or
   place.

The **Map** tab of a location, company, business unit, group, category or asset shows only their assets.
See [Map](../../topics/asset-insider-map.md).

## Work with the map list {#map-list}

1. Select **Show list**. The list beside the map shows the assets – and, on its second tab, the locations – in the part of the
   map you see.

   ![The map with its asset list](img/map-list.png)

2. Filter the list as any list: the column headers' **Filter by**, or **Edit filters** for more conditions. The map follows the
   filters and shows only those assets. The active filters appear as chips in the header.
3. Select a row to go to that asset on the map. Double-click it to open the asset.
4. Drag the list's edge to make it wider or narrower.

Select a pin on the map to **Open** the asset or location, to **Create work order** for the asset (if you may create work orders)
or to get **Directions**. See [Work orders](../../topics/ai_workorder.md#create).

## Charts and Excel from any list {#views}

Every list in the app – assets, work orders, purchase orders and more – can show charts and go to Excel.

1. Open a list, for example **Assets**, and choose a view.
2. Select **Show chart**. The chart pane opens beside the list; choose a chart, for example **Assets by Availability** or
   **Mean Time Between Failure by Category [hours]**. Select a bar or a slice to filter the list to those records.

   ![The asset list with a chart of the assets](img/asset-chart.png)

3. Select **Export to Excel** to download the view's rows and columns as an Excel file, or open them in Excel Online.

The export takes the view's columns and filters. Change them first with **Edit columns** and **Edit filters** to get the
data you need.
<!-- CHECK: "Show chart" / "Export to Excel" labels and the Excel Online option in this app version. -->

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A dashboard, chart or tile is empty | It shows only records you may read, and only those that match it. Check the filters, or ask your administrator for access. |
| **Map** isn't in the site map | Your security role has no access to the map. Ask your administrator. |
| *The map is not set up.* | The Maps module isn't active, or its key is missing or wrong. An administrator fixes it on the Maps module. |
| An asset isn't on the map | It has no coordinates, and its location has none either. It is counted under **Without position**. Add **Latitude** and **Longitude** to the [location](../../topics/ai_location.md#coordinates). |
| *No events match the filters.* on the timeline | Choose a longer **Period**, or select **Reset filters**. |
| A change isn't on the timeline | Only some changes are recorded, and not while the asset is reserved by an order. See [Timeline](../../topics/asset-timeline.md#events). |
