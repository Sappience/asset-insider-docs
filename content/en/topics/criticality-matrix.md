---
title: Criticality Matrix
keys: [criticality-matrix]
area: criticality
order: 30
---

The criticality matrix rates how critical each asset is. Open it from **Settings → Parameters → Criticality Matrix**.

## What it is for {#purpose}

Not every asset matters equally: a failed generator in a data centre can stop the business, a failed office printer can't. The
criticality matrix turns that judgement into one number per asset, worked out by the same rules for everyone, so you can see which
assets to look after first and explain why.

## When to use it {#use-cases}

- **Deciding what comes first** – you colour or filter the [Asset Insider Map](asset-insider-map.md) by criticality rating and see
  where your most critical assets are.
- **The same equipment, a different risk** – a cooling unit is far more critical in a data centre than in an office. An
  [override](#overrides) for the data centre rates it higher.
- **A value that differs per asset** – the repair time is known for each machine. A [parameter attribute](#source) uses each asset's
  own value instead of one for all.
- **The rules change** – after a safety review, Safety has to count more. You change the weights in a [draft](#draft) while the
  assets keep their rating, and publish when everyone agrees.

To keep a value on an asset without rating it, a [custom parameter](ai_parameter.md) is enough.

How to do it, step by step: [Criticality guide](../guides/criticality/index.md).

## How it works {#setup}

### What the criticality matrix does {#overview}

The criticality matrix gives every active asset a [criticality rating](#rating) from 1 to 10.

The setup has one General matrix and any number of [overrides](#overrides) for a location and/or a category. Each matrix is a list of [attributes](#attributes) (for example Safety, Environment, Operations) with a value and a weight.

An asset gets the rating of [the one matrix that matches it](#matching).

### Criticality rating {#rating}

Criticality rating = the sum of value × weight ÷ 100 over the matrix's attributes.

Example: 10 × 25 % + 8 × 25 % + 6 × 25 % + 6 × 20 % + 4 × 5 % = 7.4.

The rating is on the asset (Criticality Rating) and is audited. The asset's Parameters tab shows the breakdown and why it got that matrix.

### Which matrix an asset gets {#matching}

For each asset the overrides are checked in [match order](#match-order); the first that matches gives the asset its matrix:

- overrides with both a location and a category, the most specific first;
- then overrides with only a location or only a category – [Location or Category First](#first) decides which kind wins when both match;
- then [General, when it is used](#use-general).

An override matches when the asset's location (and category) is the override's, or under it when the override [includes child records](#applies-to).

No match and General not used: the asset gets no matrix and no rating.

### Setup status {#status}

The whole setup – General and every override – is Draft, Active or Inactive.

- Draft: never published; the assets have no rating. Edit freely, then [Activate](#activate).
- Active: published and read-only. [Edit active setup](#draft) opens a draft.
- Inactive: [deactivated](#deactivate); the assets have no rating. Edit freely, then Activate again.

The status and the time it was published are in the header.

## What it changes {#publish}

### Activate {#activate}

Activate publishes the setup and gives every active asset its matrix and rating, [in the background](#updating).

It checks the whole setup first: [every matrix totals 100 %](#weight), the scopes are valid and no two overrides have the same location and category.

### Edit active setup, Publish draft, Cancel draft {#draft}

An active setup is read-only.

- Edit active setup opens a draft: change General and the overrides. The assets keep the published setup meanwhile.
- Publish draft publishes the changes and [updates only the assets they affect](#updating).
- Cancel draft throws the changes away: overrides and attributes added in the draft are deleted, the rest goes back to the published version.

### Deactivate {#deactivate}

Deactivate makes the setup inactive and clears the matrix and rating of every asset, [in the background](#updating).

The published setup is kept: [Activate](#activate) brings it back. Not possible while a draft is open.

### Updating the assets {#updating}

Activate, Publish draft and Deactivate update the assets in the background. A bar shows while it runs; only Refresh works meanwhile.

It takes minutes for a few thousand assets, hours for hundreds of thousands.

Moving a location or category to another parent updates the assets under it too. An asset's Parameters tab has Recalculate for a single asset.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Master Data Manager**, **AI - Asset Manager**, **AI - Asset Insider Manager** | set up, change and publish the criticality matrix |
| Asset Insider | gives every active asset its matrix and rating, and updates them when the asset changes |

## In detail: General {#general}

### Attributes {#attributes}

The attributes are what an asset's criticality is judged on. Each has a code, a name, a description, a [source (Fixed or Parameter)](#source), a value from 1 to 10 and a [weight](#weight).

A new General setup starts with 10 standard attributes; Add attribute adds a fixed one, one from a parameter, or a standard one back (at weight 0 %).

An override starts as a copy of General's attributes. Later changes to General are not copied into overrides.

### Fixed value or parameter {#source}

- Fixed: the value (1 – 10) is the same for every asset on the matrix.
- Parameter: each asset's own value of a number parameter, rounded and kept within 1 – 10. Only static, active number parameters that are mandatory for the assets can be used.

A change of an asset's parameter value updates its rating at once. While the value is empty the asset has no rating.

### Weight and total weight {#weight}

The weight (0 – 100 %) is how much an attribute counts. 0 % means it doesn't count.

The weights of a matrix must total 100 %. [Activate](#activate) and [Publish draft](#draft) stay off until General and every override total 100 %; the tooltip names the ones that don't.

### Base rating and score {#base-rating}

Score = value × weight ÷ 100. Base rating = the sum of the scores: the rating an asset gets from this matrix.

With [Parameter attributes](#source) the rating depends on each asset, so it shows as a range: from all of them at 1 to all at 10.

### Location or Category First {#first}

When an asset matches both a location-only and a category-only override, this setting decides which one wins. Location is the default.

Overrides with both a location and a category [always come before both kinds](#match-order).

### Use General when no override matches {#use-general}

- Yes: an asset that no override matches gets General.
- No: such an asset gets no matrix and no rating.

[General's weights](#weight) must still total 100 %.

## In detail: overrides {#overrides-section}

### Overrides {#overrides}

An override is a matrix for the assets in a location, a category, or both. Use one where these assets should be rated differently from General.

New override starts one as a copy of General's attributes. The Overrides tab lists them in [match order](#match-order), with their rating and the number of assets on each.

### Applies to and child records {#applies-to}

Applies to sets the location and/or category of the override.

- Include Child Locations / Include Child Categories: the override also covers everything under that record. The "+ children" chip shows the records it covers.
- Assets in scope counts the active assets it covers now; Preview lists them. [A more specific override](#match-order) can take some of them.

Two overrides can't have the same location and category.

### Match order {#match-order}

The overrides are checked in this order:

- 1 – location and category;
- 2 – the kind [Location or Category First](#first) names;
- 3 – the other kind.

Within a group the deepest location wins, then the deepest category, then the oldest override. The Overrides grid is sorted in this order by default; Reset brings it back.

### Differences from General {#compare-general}

In the override panel the General column shows General's value and weight for each attribute; a difference is highlighted.

- Take over copies General's version of one attribute; Take over all copies all of them.
- In General only lists General's attributes the override doesn't have, each with Add.

Overrides never follow General on their own: this is a manual check.

### Remove and Undo remove {#remove}

Remove takes an override out of the setup; the record is kept (inactive), never deleted.

[In a draft](#draft) of an active setup the override stays in the list, struck through, until you publish – its assets keep it until then. Undo remove brings it back.

### Export to Excel and Import from Excel {#import-excel}

Export to Excel (Overrides tab) gives the whole setup in two sheets:

- Matrices: General first, then every override in [match order](#match-order), one row each – location, category, the Include child columns and Remove;
- Attributes: one row per matrix and attribute – Matrix, Code, Name, Description, Value, Weight (%) and Remove. A number in Value is a fixed value, a parameter's name makes it a Parameter attribute.

Drop-downs offer Yes / No, Remove and the matrices; Value takes a whole number from 1 to 10 or a parameter's name, Weight 0 to 100.

Import from Excel works while a draft is open (on an active setup: [Edit active setup](#draft) first). It reads both sheets back:

- a row with the hidden Id updates that matrix or attribute; a Matrices row without it is General when it's named General with no location and category, else the override with its location and category – no match creates a new override, starting as a copy of General;
- an Attributes row belongs to the matrix named in its Matrix column; a new code adds that attribute (its name from the Name column);
- Remove removes the override (as Remove in the page) or the attribute; an empty cell keeps the current value; nothing else is removed;
- locations, categories and parameters are found by their exact name; when a name matches more than one record (two categories called First Aid), the row shows Choose with a lookup of just those records (their parents are listed under it): pick the right one and the row is checked again. Each row has its own choice, and the lookup stays so you can change it. Import with rows still on Choose asks first – those rows are not imported.

Changes made in the page after the export are kept: the file carries the setup as exported, and only what you changed in the file is written. When the file and the page both changed the same value, that row shows an error – export again, or change it in the page. The copy of the export is in a hidden sheet: keep it. Without it (a .csv, or a file saved without it) the file's values win over the page's. Files exported before the two sheets (one sheet with Value / Weight columns per code) can't be imported – export again.

A preview lists every row as New, Changed, Remove, No change or Error before anything is written. Rows with errors are skipped. Weights are percentages (20 for 20 %). The import changes the draft only: Publish draft (or Activate) applies it.

## Guides {#guides}

- [Criticality guide](../guides/criticality/index.md){#criticality-matrix-criticality-guide}
