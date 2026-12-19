---
title: Modules and settings
keys: [ai_module, ai_setting, ai_licenseinformation, environmentvariabledefinition, environmentvariablevalue, ai_flowrequest]
area: administration
order: 10
---

Administrators switch on optional features and integrations with **modules**, in **Settings → Application Settings → Modules**.

## Modules {#modules}

Create a module with **New** and choose its **Module Type**. Each type has its own settings:

| Module Type | What it does |
|---|---|
| **Maps** | shows assets and locations on a map: the map provider and its key, and the colours of the risk levels. Saving creates the *Azure Maps* team; users in it see the map tabs. |
| **Buttons - How To Guides** | links how-to guides to tables |
| **Microsoft Intune Integration** | brings managed devices from Intune into Asset Insider, with the fields to copy |
| **Budgeting** | the **Fiscal year first month** for [budgets](ai_budget.md) |
| **Image Gallery** | where asset pictures are stored: SharePoint or Azure Blob storage |

Only an active module is used; deactivate it to switch the feature off.

## Settings {#settings}

Some modules have **Settings** rows below them: for How To Guides, a table and its guide; for Intune, an Intune field and the
parameter it fills. Each setting's name must be unique.

## Licence information {#licence}

Asset Insider keeps one **License Information** record with the licence status, the number of users and assets allowed and in
use, and when the licence was last checked. It is created and updated automatically and can't be deleted. When more users or
assets are in use than the licence allows, everyone sees a warning.

## Environment variables {#environment-variables}

Some behaviour is set in environment variables, changed in the Power Platform solution by an administrator – for example the
default time zone, the security roles that can be used in approval policies, the stages of the work order and service request
processes, the rules of the maintenance plan engine and of the work order board, and the dialogs. Change them only when
Asset Insider support asks you to.

## Flow requests {#flow-requests}

**Flow Requests** are a technical queue: some pages hand longer work to a background flow through them. Each request shows its
**Operation**, **Status** (*Pending*, *Running*, *Succeeded* or *Failed*) and any error. Finished requests are removed after a
day.

## Guides {#guides}

- [Administration guide](../guides/administration/index.md){#ai-module-administration-guide}
