---
title: Hierarchy Explorer
keys: [hierarchy-explorer, asset-hierarchy-explorer]
area: assets
order: 40
---

The Hierarchy Explorer shows a record with everything above and below it as a tree or a chart. Select **Hierarchy** on an
asset, company, location, category, group or business unit – on the form, or in a list with one row (or none) selected.

| Opened from | Shows |
|---|---|
| Asset | the asset tree by **Parental Asset** |
| Category or group | categories, with their groups |
| Company | companies by parent company |
| Location | locations by parent location, per company |
| Business unit | business units |

## Find your way {#navigate}

- Switch between the **tree** and the **chart** view.
- Select a record to see its details and counts in the side panel.
- The tabs list what belongs to the selected record – **Assets**, **Tools**, **Transactions**, **Costs**, **Items**,
  **People** or **Locations**, depending on the hierarchy. Export a tab to Excel.
- **History** opens the asset's [timeline](asset-timeline.md).

A record that is its own ancestor is marked **Loop**; fix its parent.

## Change the parent {#change-parent}

Select **Change parent…**, or drag a record onto another in the chart. You need the right to change both records.

- For assets, **Same company only** and **Same location only** narrow the search for the new parent. The asset keeps its own
  location and company.
- Moving a business unit asks you to confirm.

Records can't be created or deleted here.

## Guides {#guides}

- [Assets guide](../guides/assets/index.md){#hierarchy-explorer-assets-guide}
- [Master data guide](../guides/master-data/index.md){#hierarchy-explorer-master-data-guide}
