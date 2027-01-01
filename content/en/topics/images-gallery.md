---
title: Images Gallery
keys: [images-gallery, ai_image]
area: assets
order: 25
---

The gallery keeps the pictures of an asset and of the work done on it. Open it from the **Gallery** tab of an
[asset](ai_asset.md), [work order](ai_workorder.md), [pipeline](ai_workorderpipeline.md), [inventory check](ai_inventorycheck.md),
inventory line, [service request](ai_servicerequest.md), [disposal](ai_disposal.md) or [failure report](ai_workorder.md#failure-reports).

## What it is for {#purpose}

A picture says more than a description: where the dent is, what the type plate says, how the machine looked before the repair.
When such pictures stay in phones and e-mails, nobody finds them later. The gallery keeps them with the record they belong to, and
brings them together on the asset, so that its whole history in pictures is in one place.

## When to use it {#use-cases}

- **Before and after** – a technician photographs a pump before and after the repair. The pictures are on the work order and in the
  pump's gallery.
- **Damage on return** – a vehicle comes back with a dent. The pictures show when it was seen and who added them.
- **The type plate** – the serial number and the technical data of a UPS, readable without going to the server room.
- **Proof of a count** – during an inventory check, a picture on the line shows that the asset was really there.
- **The state at disposal** – pictures on the disposal show in what condition a laptop was sold.

For manuals, certificates and other files, use the [notes and documents](ai_asset.md#documents) of the asset.

How to do it, step by step: [Assets guide](../guides/assets/index.md#gallery).

## How it works {#how-it-works}

### One picture, several galleries {#where-shown}

A picture belongs to the record it was added on. It also shows in the gallery of the asset of that record. You add it once.

| The gallery of | Shows |
|---|---|
| an asset | its own pictures and those of all its work orders, pipelines, inventory lines, service requests, disposals and failure reports |
| a work order, an inventory line, a service request or a disposal | the pictures added on it |
| a pipeline | its own pictures and those of all its work orders |
| an inventory check | the pictures of all its lines |
| a failure report | its own pictures and those of its service request |

### Records without an asset {#no-asset}

A work order, service request, disposal or failure report shows the **Gallery** tab only when it has an asset. Choose the asset
and the tab appears. A pipeline always has the tab, because it can cover several assets.

### When pictures can be added and changed {#when}

The record must be saved. Once it is closed, its pictures stay as they are: they can be opened, but not added, replaced or deleted.

| Record | Pictures can't be changed any more when it is |
|---|---|
| Asset, failure report | inactive |
| Work order, pipeline, service request, disposal | completed or canceled |
| Inventory line | on a check that isn't *In Progress* |

This holds wherever you see the picture: one from a completed work order can't be deleted in the asset's gallery either.

## What it changes {#effects}

- **The asset's photo** – only with **Set as asset photo**. The [photo](ai_asset.md#name) is a copy: deleting the picture later
  doesn't change it.
- **The earlier asset photo** – is kept. When the photo of an asset is replaced or removed, here, on the asset form or by an inventory
  check, the earlier one is added to the asset's gallery with the description *Previous asset photo*. The photo of the group isn't kept
  again, nor is one that is already in the gallery.
- **Nothing else** – adding or deleting pictures changes no status, date or cost.

## Who does what {#roles}

To add or change pictures you also need the right to change the record they belong to.

| Who | Does |
|---|---|
| **AI - Read-only** | opens and downloads pictures |
| **AI - Asset Insider Baseline User** | also adds and replaces pictures and changes descriptions |
| Everyone with another Asset Insider role for daily work | also deletes pictures |
| System Administrator | sets up [where pictures are stored](ai_module.md#image-gallery) |
| Asset Insider | keeps the earlier asset photo |

## In detail: the gallery {#gallery}

### Groups {#group-by}

**Group by** arranges the pictures. Your choice is remembered.

- *Source* – by the record they come from, the newest first. The heading names the record and opens it. On an inventory check there is
  one group per line.
- *Month* – by the month they were added.
- *None* – all together, the newest first.

The gallery shows the newest 5,000 pictures.

Records whose pictures all come from one place, such as a work order, have no groups.

### Source and search {#find}

**Source** limits the gallery to one kind of record, for example *Work order* or *Inventory*. *Manual entry* means added on the asset
itself. The search finds pictures by file name and description. Neither is remembered, so you always start with every picture.

### Tiles {#tiles}

A tile shows a small version of the picture with its description, or its file name when it has none. Point at it to see who added it and
when. The tile marked **Asset photo** is the picture used as the asset's photo. The mark is missing when the photo was chosen
elsewhere and isn't among the pictures.

### The opened picture {#opened}

Select a tile to open the picture in full size, with its description, its source, and who added it and when. The arrows go to the
previous and next picture. **Download** saves the file to your device; **Open in new tab** opens it on its own.

## In detail: adding and changing {#changes}

### Add images {#add}

Choose one or more files, or drop them on the gallery. JPG, PNG, GIF and BMP pictures of up to 10 MB can be added. Files that can't be
added are named, and the others go on.

Before they are saved, you can write a **Description** for each. **Description for all images** is used for those you leave without one.

On an inventory check, pictures are added on the line of the asset, not on the check.

### Edit description {#description}

What the picture shows, for example the side of the asset or the kind of damage. It is what people search for later, so a few words help.

### Replace {#replace}

Puts another file in the place of the picture. The description, the source and the date stay. The earlier file is deleted.

### Set as asset photo {#set-photo}

Makes the picture the **Asset Photo**, shown on the form, on the [map](asset-insider-map.md) and in the hierarchy. It is offered in the
gallery of the asset, for pictures from any source, to people who may change the asset. If the asset has a photo already, you are
asked first.

### Delete {#delete}

Deletes the picture for good, in every gallery where it shows. To delete several, select them: point at a tile and mark its check box, or
use **Select all**, which takes the pictures shown. The confirmation says how many will be deleted, and how many can't be and why.

## In detail: messages {#messages}

| You see | It means |
|---|---|
| **Save the record first** | the record is new; save it, then add pictures |
| The command is grey | point at it: it says whether the record is closed, or you may not change it, or the picture belongs to the service request and is changed there |
| *The image storage is not set up* | pictures are kept outside Dataverse and the set-up isn't finished; ask your system administrator |
| *This picture belongs to another environment* | you are in a copy of the environment; the picture can be changed only in the original |
| *The image storage did not answer* | the storage can't be reached at the moment; try again later |
| A tile without a preview | the picture is in SharePoint or Azure Blob Storage and comes from the earlier gallery; it opens, and an administrator can [prepare it](ai_module.md#storage-existing) |

## Guides {#guides}

- [Assets guide](../guides/assets/index.md#gallery){#images-gallery-assets-guide}
- [Administration guide](../guides/administration/index.md#image-storage){#images-gallery-administration-guide}
