---
title: Criticality guide
area: criticality
order: 10
---

This guide shows how to rate how critical your assets are: you set up the General matrix and its attributes, add overrides
for the locations and categories that need their own rating, activate the setup, and read the rating each asset gets. It also
shows how to change a setup that is already active. Every field is explained in
[Criticality Matrix](../../topics/criticality-matrix.md).

## Before you start {#before}

- The setup is in **Settings → Parameters → Criticality Matrix**. You need the right to change criticality matrices.
  <!-- CHECK: which security role(s) give create/write on Criticality Matrix and on the flow request table the page uses for Activate / Publish draft / Recalculate. -->
- Decide what an asset's criticality is judged on. The page offers 10 standard attributes – *Safety*, *Environment*,
  *Operational Impact*, *Financial Impact*, *Regulatory Compliance*, *Reputation*, *Redundancy*, *Repair Time*,
  *Failure Likelihood* and *Spare Parts* – and you can add your own.
- Decide which locations or categories should be rated differently from the rest, for example data centre equipment or
  vehicles. Each of them becomes an override.
- To rate assets one by one instead of with one value for all, prepare a number parameter that is static, active and
  mandatory for those assets (**Settings → Parameters → Parameters**).

## Open the criticality matrix {#open}

1. Switch the area to **Settings** and open **Parameters → Criticality Matrix**.
2. The header shows the **Setup status**, the **Total weight** and **Base rating** of General, and the number of
   **Overrides**. The page has two tabs: **General** and **Overrides**.

   ![The Criticality Matrix page: General's attributes, the settings and the asset coverage](img/general.png)

The setup – General and every override – is *Draft*, *Active* or *Inactive* as a whole. Only an active setup gives the assets
a rating. More in [Setup status](../../topics/criticality-matrix.md#status).

## Set up General {#general}

General is the matrix for every asset that no override matches.

1. If there is no setup yet, select **Create the General setup**. It starts with the 10 standard attributes.
2. Under **Attributes**, check each attribute's **Code**, **Name** and **Description**, and choose its **Source**:
   - *Fixed* – type the **Value / parameter**, a whole number from 1 to 10, the same for every asset;
   - *Parameter* – pick the parameter: each asset gets its own value of it. More in
     [Fixed value or parameter](../../topics/criticality-matrix.md#source).
3. Give each attribute its **Weight (%)** – how much it counts. 0 % means it doesn't count.
4. To add an attribute, select **Add attribute**, then **Fixed value** (a blank row) or **From a parameter** (pick the
   parameter; the row is filled from it). **Add from the list** brings back a standard attribute, at weight 0 %. To take one
   out, select **Remove attribute** on its row.
5. Watch the weight bar: the weights must total 100 %. **Score** shows what each attribute adds, and **Base rating** the
   rating General gives an asset. With parameter attributes the rating shows as a range.
6. Under **Settings**, choose:
   - **Location or Category First** – which kind of override wins when an asset matches a location override and a category
     override;
   - **Use General When No Override Matches** – *No* leaves such assets without a rating.
7. Select **Save**.

Each attribute scores value × weight ÷ 100, and the rating is the sum of the scores: Safety 8 at 20 % scores 1.6. More in
[Criticality rating](../../topics/criticality-matrix.md#rating).

## Add overrides {#overrides}

An override is a matrix of its own for the assets in a location, a category, or both.

1. Open the **Overrides** tab. It lists the overrides in match order, grouped as **Location and category**, **Location only**
   and **Category only**, with their **Total weight**, **Base rating** and number of **Assets**.

   ![The Overrides tab: the overrides in match order, with their rating and assets](img/overrides.png)

2. Select **New override**. It starts as a copy of General's attributes.
3. Under **Applies to**, pick a **Location**, a **Category** or both. Turn on **Include Child Locations** or
   **Include Child Categories** to cover everything under it; the **+ children** chip lists what that covers.
4. **Assets in scope** counts the active assets it covers now. Select **Preview** to see them.
5. Change the attributes' values and weights for these assets. The **General** column shows General's value and weight for
   each attribute, and highlights what differs. **Take over** copies General's version of one attribute, **Take over all** of
   all of them; **In General only** lists General's attributes this override doesn't have.
6. Select **Save**. Two overrides can't have the same location and category.

   ![An override: Applies to, the assets in scope, and the attributes next to General's](img/override-panel.png)

   ![Preview: the assets an override covers](img/scope-preview.png)

To open an override, select its name. To take one out, select it and choose **Remove**; **Undo remove** brings it back.
Which override an asset gets is explained in [Which matrix an asset gets](../../topics/criticality-matrix.md#matching).

## Activate the setup {#activate}

1. Check that General and every override total 100 %. **Activate** stays off until they do; its tooltip names the ones that
   don't.
2. Select **Activate** and confirm. The setup is published and every active asset gets its matrix and rating in the
   background. A bar shows while it runs – minutes for a few thousand assets, hours for hundreds of thousands.
3. When it is done, **Asset coverage** on the **General** tab shows how many assets are **Assets on General**,
   **Assets on overrides**, **Unrated** (a parameter value is missing) and **Assets without a matrix**, and when the assets
   were last updated.

## Change an active setup {#change}

An active setup is read-only. You change it in a draft; the assets keep the published setup until you publish.

1. Select **Edit active setup** and confirm. A **Draft** banner shows at the top.

   ![Edit active setup: the draft keeps the assets on the published setup](img/edit-active.png)

2. Change General and the overrides as above, and save each change.
3. Select **Publish draft**. Only the assets the changes affect are updated, in the background.

**Cancel draft** throws the changes away. **Deactivate** makes the whole setup inactive and clears every asset's rating;
**Activate** brings it back. More in [Edit active setup, Publish draft, Cancel draft](../../topics/criticality-matrix.md#draft).

For many changes at once, use **Export to Excel** on the **Overrides** tab, change the file and bring it back with
**Import from Excel** while a draft is open. A preview lists every row before anything is written. See
[Export to Excel and Import from Excel](../../topics/criticality-matrix.md#import-excel).

## Read an asset's rating {#asset}

1. Open the asset and its **Parameters** tab. The **Criticality** section shows the **Criticality Rating** on a 1 – 10
   scale (green, amber, red), the matrix it comes from and when the setup was published.
2. **Breakdown** lists each attribute's value, weight and score; a parameter attribute shows the asset's own value.
3. **Why this matrix** shows the asset's location and category with their parents, then every override that matches, in
   match order, with how far up it matched and the rating it would give. The one the asset got is ticked; General is last.

   ![An asset's criticality: the rating, the breakdown and why it got this matrix](img/asset-criticality.png)

4. After a change to the asset – a new location, category or parameter value – select **Recalculate** to work out its
   matrix and rating again from the published setup.

The [Asset Insider Map](../../topics/asset-insider-map.md) colours and filters assets by their criticality rating: low below
4, medium from 4, high from 7.
<!-- CHECK: the Map's criticality bands (0 / 4 / 7, CRITICALITY_BANDS) and their labels as the user sees them in the Map filter. -->

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **Activate** or **Publish draft** is off | A matrix's weights don't total 100 %. The tooltip names it: fix its weights and save. Unsaved changes on General also block it – save or discard them first. |
| An asset has no rating, counted as **Unrated** | It has no value for a parameter the matrix uses. Fill in the parameter on the asset; the rating updates at once. |
| Assets counted as **Assets without a matrix** | No override matches them and **Use General When No Override Matches** is *No*. Add an override for them, or set it to *Yes*. |
| An asset got the wrong matrix | Open its **Why this matrix**. Check the overrides' **Location**, **Category** and **Include Child** switches, and **Location or Category First**. |
| The asset shows a different rating from what the setup gives | The asset hasn't been updated yet. Select **Recalculate** on the asset. |
| A change in the draft doesn't reach the assets | Nothing applies until you select **Publish draft**. |
| The buttons on the page are greyed out | The assets are being updated in the background. Wait until the bar is gone. |
