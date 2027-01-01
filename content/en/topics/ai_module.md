---
title: Modules and settings
keys: [ai_module, ai_setting, ai_licenseinformation, environmentvariabledefinition, environmentvariablevalue, ai_flowrequest]
area: administration
order: 10
---

Administrators switch on optional features and integrations with **modules**, in **Settings → Application Settings → Modules**.

## What it is for {#purpose}

Not every company needs a map, devices from Microsoft Intune or budgets that start in July. Modules let you add only what you use, and
keep what a feature needs – a map key, a storage address, the first month of the year – in one place. This topic also covers what
belongs to the application as a whole: the licence, the environment variables and the queue of background work.

## When to use it {#use-cases}

- **Your buildings on a map** – you have a key for Azure Maps or Google Maps. The *Maps* module shows assets and locations on the map.
- **Laptops managed in Intune** – IT already manages the devices there. The *Microsoft Intune Integration* links them to your
  assets by serial number and keeps details such as the operating system up to date.
- **A year that starts in July** – the *Budgeting* module sets the first month, so a new budget runs from July to June.
- **A guide next to the work** – the *Buttons - How To Guides* module links your guide to the table it is about.

For who may do what, see [Users and access](systemuser.md). For your own help texts, see [Manage help](help-admin.md).

How to do it, step by step: [Administration guide](../guides/administration/index.md#modules).

## How it works {#how-it-works}

### One module per feature {#one-per-type}

There is one module per **Module Type**. The type gives the module its name and decides which fields it has, and it can't be changed
after saving.

### Active or not {#active}

Only an active module is used; deactivate it to switch the feature off. Its fields and settings are kept, so you can activate it again
later without filling them in. Steps: [Switch a module off](../guides/administration/index.md#deactivate).

### Settings below a module {#settings}

Some modules have **Settings** rows below them: for How To Guides, a table and its guide; for Intune, an Intune field and the
parameter it fills. Each setting's name must be unique, and it is filled in from the table or the Intune field. So a table has one
guide, and an Intune field fills one parameter. Steps:
[Change a module's settings](../guides/administration/index.md#module-settings).

## What it changes {#effects}

| Module | What changes in the app |
|---|---|
| *Maps* | the map tabs appear for the people who may see them, and the [Asset Insider Map](asset-insider-map.md) works |
| *Microsoft Intune Integration* | assets show their **Intune Managed Device** tab, and their [parameters](ai_parameter.md#other-sources) are filled from the device |
| *Budgeting* | new [budgets](ai_budget.md#create) start in the month you set; existing budgets keep their months |
| *Buttons - How To Guides* | a guide is linked to a table |
| *Image Gallery* | new pictures of the [gallery](images-gallery.md) are stored in the place you choose; without the module, in Dataverse |

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates and changes modules and their settings |
| System administrator | also sees, enters and changes the map keys; sets up, tests and prepares the [image storage](#image-gallery) |
| Members of the *Azure Maps* team | see the map tabs |
| Power Platform administrator | changes environment variables |
| Everyone else with an Asset Insider role | reads modules and the licence information |

## In detail: the modules {#modules}

### Maps {#maps}

Shows assets and locations on a map. It needs the map provider and its key:

| Map Provider | Also required |
|---|---|
| *Azure Maps* (also used when you choose none) | **Subscription Key** |
| *Google Maps* | **Google Maps API Key** and **Google Map Id** |

**Only system administrators can see, enter and change the two keys.** For everyone else who opens the module, also with the
**AI - Asset Insider Manager** role, the key is hidden; they can still change and save the other fields. The map works for its users
without them seeing the key on the module.

Saving creates the *Azure Maps* team, when it doesn't exist yet; users in it see the map tabs. The team carries the name also when you
use Google Maps. System administrators and people with the **AI - Asset Insider Manager** role see the map tabs without being in it.

The colours of the pins are not set here: they come from the [criticality rating](criticality-matrix.md#rating) or the other
choices on the [map](asset-insider-map.md#filter) itself.

### Buttons - How To Guides {#how-to}

Links how-to guides to tables. Each setting names a **Table** and the guide in **Value**; both are required. Use it for guides of
your own that belong to one kind of record. To add links and texts to the Help pane, use
[Manage help](help-admin.md#topics) instead.

### Microsoft Intune Integration {#intune}

Brings managed devices from Intune into Asset Insider, with the fields to copy. The devices are listed on the module's
**Managed Devices** tab. Two switches decide how much happens by itself:

- **Automatically Match Assets** (on unless you change it) – a device is linked to the asset with the same serial number. Switched
  off, you choose the asset on the device yourself; assets that already have a device are not offered.
- **Automatically Parameters Association** (off unless you change it) – when the asset doesn't have a parameter from the settings
  yet, it is added to the asset. Switched off, only parameters the asset already has are filled.

Each setting copies one **Intune Parameter**, such as the operating system or the free storage space, to one
**Asset Insider Parameter**. Only active static parameters of the same type are offered: text, number, yes/no or date.

<!-- CHECK: how often the devices are brought in from Intune, and that the matching by serial number follows the switch – the import is not in the solution export. -->

When the details of a device change, the values on the asset change with it. When a device is no longer linked to an asset, the asset loses
the link and the values that came from the device are emptied; the parameters themselves stay.

### Budgeting {#budgeting}

Holds the **Fiscal year first month** for [budgets](ai_budget.md). Set it before you create the first budget: it is read when a budget
is created, and a budget that exists doesn't change.

### Image Gallery {#image-gallery}

Where the pictures of the [Images Gallery](images-gallery.md) are stored. **Target Storage** says where new pictures go:

| Target Storage | Choose it when | Also required |
|---|---|---|
| *Dataverse* | you want nothing to set up; also used when there is no module | – |
| *SharePoint* | you have many pictures and want them in your own SharePoint site | **SharePoint Site Host**, **SharePoint List Id** |
| *Azure Blob Storage* | you have many pictures and use Azure | **Azure Blob Storage Account**, **Azure Blob Container** |
| *Amazon S3* | your company keeps its files in AWS; talk to Asset Insider support first | **Amazon S3 Bucket**, **Amazon S3 Region**, **AWS Role ARN** |

People don't notice the difference: they add and open pictures in the same way. Steps:
[Set up the image storage](../guides/administration/index.md#image-storage).

#### The picture app {#storage-app}

Outside Dataverse, Asset Insider opens the storage with an app registration of your own organisation, the picture app. **Storage App
ID** and **Storage Tenant ID** name it. Its client secret is entered with **Set app secret**, which checks it with Microsoft Entra. It
is stored protected and never shown again. **App Secret Expires** is the date you enter with it; the module warns you 30 days
before. After that date pictures in the storage can't be opened until there is a new secret.

**Test connection** uploads a small file to each storage that is filled in, reads it and deletes it. It works before you switch, so you can
be sure first.

#### Switch to another storage {#storage-switch}

You can change **Target Storage** at any time. New pictures go to the new storage. Existing ones stay where they are and can still be
opened, replaced and deleted; a replaced picture moves to the new storage. So keep the fields of the earlier storage as long as
pictures are in it: the module warns when you change them.

#### Pictures of the earlier gallery {#storage-existing}

Pictures added in SharePoint or Azure Blob Storage before the **Gallery** tab existed show without a preview and can't be replaced or
deleted at first. **Prepare existing pictures** makes the previews and marks the pictures as belonging to this environment. The files
don't change. It can be stopped and continued later.

#### Copies of an environment {#storage-copy}

Each environment needs its own site, container or bucket and its own secret. A copy shows the pictures of the original, but can't add,
replace or delete any outside Dataverse until the storage is set up there. **Storage Environment** holds the environment the storage
was set up in.

## In detail: licence information {#licence}

Asset Insider keeps one **License Information** record with the licence status, the number of users and assets allowed and in use, and
when the licence was last checked. It is created and updated automatically and can't be deleted.

### What is counted {#licence-counts}

| Count | Compared with |
|---|---|
| **Active Users Count** – users with **AI License** set to *Yes* | **Max Allowed Users** |
| **Active Assets Count** – active assets | **Max Allowed Assets** |

A user gets **AI License** the first time they open the app. To free a place, see [AI License](systemuser.md#ai-license).

### When the licence is checked {#licence-check}

Once a day, when somebody opens the app. **Last check date** shows when it was last done.

### What happens at the limit {#licence-limit}

- When more users or assets are in use than the licence allows, everyone sees a warning. You can go on working.
- When no user licence is free, a new user sees **License required** and can't use the app. Those who already have a licence are not
  affected.
- When the licence itself isn't valid, everyone sees the same message.

## In detail: environment variables {#environment-variables}

Some behaviour is set in environment variables, changed in the Power Platform solution by an administrator. Change them only when
Asset Insider support asks you to: they affect everyone.

| Setting | What it decides |
|---|---|
| **Default Time Zone** | the time zone of [maintenance plans](maintenance-plan.md) whose owner has none of their own |
| **Configurations** | the Asset Insider roles, and which of them can be used in [approval policies](ai_approvalpolicy.md#approvers) |
| **Work Order Stages**, **Service Request Stages** | the stages of the [work order](ai_workorder.md#stages) and [service request](ai_servicerequest.md) processes |
| **Pipeline status from work orders** | whether the status of its work orders moves a [pipeline](ai_workorderpipeline.md) along, or people do it by hand |
| **Plan Engine – Work Order Rules**, **Plan Engine – Pipeline Rules** | your own rules for the work orders and pipelines the maintenance plans create |
| **Work Order Board Rules** | which changes the work order board allows in each status |
| **Dialog definitions** | your own dialogs, next to the ones that come with the app |

## In detail: flow requests {#flow-requests}

**Flow Requests** are a technical queue: some pages hand longer work to a background flow through them, for example a new
criticality rating for thousands of assets. You don't create them yourself. Look here when such work doesn't seem to finish.

Each request shows its **Operation**, when it started and was completed, any error, and its **Status**:

| Status | Meaning |
|---|---|
| *Pending* | waiting to start |
| *Running* | being worked on; after more than an hour it is stopped as *Failed* with the error that it timed out |
| *Succeeded* | done |
| *Failed* | not done; the error says why |

Finished requests are removed after a day.

## Guides {#guides}

- [Administration guide](../guides/administration/index.md){#ai-module-administration-guide}
