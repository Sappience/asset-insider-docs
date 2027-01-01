---
title: Administration guide
area: administration
order: 10
---

This guide is for the administrator who sets up Asset Insider for the organisation: where the settings are, how to switch
optional features on and off with [modules](../../topics/ai_module.md), and how to adapt
[the help](../../topics/help-admin.md) to your organisation.

## Before you start {#before}

- You need access to the **Settings** area. Changing the help is for Asset Insider managers.
- Some modules need details from your IT team first: a map key for **Maps**, the SharePoint site or Azure Blob storage and the
  picture app for **Image Gallery**, access to Intune for **Microsoft Intune Integration**.
- Users, business units, teams and security roles are covered in [Users and access](../../topics/systemuser.md).

## Find the settings {#settings-area}

1. Select the area switcher at the bottom of the left menu and choose **Settings**.
2. The left menu now lists the set-up tables of Asset Insider.

| In the Settings area | What you set up there |
|---|---|
| **Approval Policies**, **Non Working Days** | who approves what – see the [Approvals guide](../approvals/index.md) – and the days nobody works |
| **Parameters**, **Unit Of Measures**, **Criticality Matrix** | the [parameters](../../topics/ai_parameter.md) of assets and the [criticality matrix](../../topics/criticality-matrix.md) |
| **Budgets**, **Budget Lines** | [budgets](../../topics/ai_budget.md) |
| **Maintenance Types**, **Roles**, **Work Order Types**, **Service Categories**, **Service Sub-Categories**, **Failure Types**, **Resolutions**, **Root Causes** | the lists used by work orders and service requests |
| **Pipeline Templates**, **Work Order Templates**, **Task Templates** | [templates](../../topics/ai_workordertemplate.md) for work orders |
| **Transactions**, **P&L Centers**, **Transaction Types** | [costs and revenue](../../topics/ai_cost.md) |
| **Users**, **Business Units**, **Teams** | [users and access](../../topics/systemuser.md) |
| **Modules** | the optional features of Asset Insider, below |

## Switch a module on {#modules}

A module switches on an optional feature or integration. There is one module per **Module Type**.

1. In the **Settings** area, open **Modules** under **Application Settings**. The list shows the active modules.

   ![The Modules list in the Settings area](img/modules.png)

2. Select **New**.
3. Choose the **Module Type**:
   - *Maps* – assets and locations on a map;
   - *Buttons - How To Guides* – how-to guides linked to tables;
   - *Microsoft Intune Integration* – managed devices from Intune;
   - *Budgeting* – the fiscal year of budgets;
   - *Image Gallery* – where asset pictures are stored, see [below](#image-storage).

   ![A new module: the Module Type choices](img/new-module.png)

4. The name is filled in from the type, and the form shows the fields of that type. Fill them in – what each type needs is in
   [Modules and settings](../../topics/ai_module.md#modules).
5. Select **Save**. The type can't be changed afterwards.

Saving a *Maps* module creates the *Azure Maps* team: add the users who should see the map tabs to it.

## Change a module's settings {#module-settings}

Open the module from **Modules** and change its fields, then save. For example, the *Budgeting* module holds the
**Fiscal year first month**: a new budget adds its 12 months from that month.

![The Budgeting module with the Fiscal year first month](img/budgeting-module.png)

Two modules have **Module Settings** rows below their fields:

- *Buttons - How To Guides* – a table and the guide shown for it;
- *Microsoft Intune Integration* – an Intune field and the Asset Insider parameter it fills.

Select **+** (New) in **Module Settings** to add a row. Each setting's name must be unique. More in
[Modules and settings](../../topics/ai_module.md#settings).

## Set up the image storage {#image-storage}

The pictures of the [Images Gallery](../../topics/images-gallery.md) are stored in Dataverse, and you don't have to do anything for it.
Follow this chapter to store new pictures in SharePoint or Azure Blob Storage instead. You need the **System Administrator** role, and
an administrator of Microsoft Entra and of the storage. What each field means is in
[Modules and settings](../../topics/ai_module.md#image-gallery).

### Create the picture app {#picture-app}

Once for your organisation. One app serves all your environments.

1. In the Microsoft Entra admin center, open **App registrations** and select **New registration**. Give it a name, for example
   *Asset Insider Image Storage*, for this organisation only and without a redirect address.
2. Note the **Application (client) ID** and the **Directory (tenant) ID**.
3. For SharePoint, add the Microsoft Graph application permission **Sites.Selected** and grant admin consent. It needs no other
   permission.

### Prepare the storage {#prepare-storage}

Once for each environment. Never let a test environment use the storage of production.

**SharePoint**

1. Create a site for the pictures with a document library. Note the address of the site and the list ID of the library.
2. Give the picture app the *write* role on this one site, with Microsoft Graph.

**Azure Blob Storage**

1. Create a storage account with a private container.
2. Give the picture app the role *Storage Blob Data Contributor* on the container and *Storage Blob Delegator* on the account. New roles
   can need a few minutes.
3. Add a CORS rule to the Blob service: the address of your environment as origin, the methods GET, HEAD, PUT and OPTIONS, and the headers
   `content-type` and `x-ms-*`.

### Connect and switch {#connect-storage}

1. In **Settings → Modules**, open the **Image Gallery** module. If there is none, [create it](#modules) with **Target Storage**
   *Dataverse*.
2. Fill in the fields of the new storage and select **Save**. Leave **Target Storage** as it is for now.

3. In the picture app, create a client secret for this environment and copy its **Value**.
4. On the module, select **Set app secret**. Enter the app ID, the tenant ID, the secret and the date it expires, then save.
5. Select **Test connection**. All four steps must pass. If one doesn't, the message says what to check.
6. Change **Target Storage** to the new storage and select **Save**. New pictures go there from now on.
7. Add, open, replace and delete a picture on an asset to see that it works.

### Prepare existing pictures {#prepare-pictures}

Only when your organisation already had pictures in SharePoint or Azure Blob Storage before the **Gallery** tab existed.

1. Do the steps above with the same site or container as before.
2. Open the module in the environment where the pictures were added, never in a copy of it, and select **Prepare existing pictures**.
3. Confirm that this is the original environment, and start. Keep the window open. You can stop and continue later.
4. Check the pictures named as not prepared. Their file was deleted, or the module names another site or container than before.

### Renew the secret {#renew-secret}

The module warns you 30 days before the secret expires. Create a new one in the picture app, enter it with **Set app secret**, and select
**Test connection**. Then delete the old one in Microsoft Entra.

### After copying an environment {#copied-environment}

The copy also holds the secret of the original, so people with access to the copy can open the original's pictures.

1. Give the copy its own site or container. For Azure Blob Storage, also add the CORS rule with the address of the copy.
2. On the module in the copy, enter it for every storage that is filled in.
3. Select **Set app secret** with a secret of its own, then **Test connection**.

## Switch a module off {#deactivate}

Only an active module is used. To switch a feature off, open its module and select **Deactivate**. To switch it on again,
open the **Inactive Modules** view, select the module and **Activate** it. Deactivating keeps the module's settings.

<!-- CHECK: confirm that the feature stops at once for open sessions (maps tab, how-to buttons) or only after users reload. -->

## Licence and environment variables {#licence}

- The **License Information** record is kept by Asset Insider itself: it counts users and assets against the licence. When
  more are in use than allowed, everyone sees a warning. See [Licence information](../../topics/ai_module.md#licence).
- Some behaviour – the default time zone, the roles allowed in approval policies, the stages of work orders and service
  requests – is set in environment variables in the Power Platform solution. Change them only when Asset Insider support asks
  you to. See [Environment variables](../../topics/ai_module.md#environment-variables).

## Adapt the help {#help}

You add your organisation's own help and change Asset Insider's help pages in the Help Center, on the page itself. Everyone
sees the result there and in the Help panel, with a building icon and the name of your organisation.

1. Switch the area to **Help and Support** and open **Help Center**.
2. Open the page you want to change, for example **Work orders**.
3. At the top right, switch from **Read** to **Edit**. The card **Edit this page** shows what you can do.

   ![A page of the Help Center with Edit on](img/help-edit.png)

To change the help of the screen you are on, choose **Help** there and then the pencil **Edit help** in the panel.

### Add a note {#help-note}

A note stands above the page, and the page keeps getting updates. Use it for a short rule of your own.

1. In **Edit this page**, choose **Add a note**.
2. Write the **Title** and the **Text**. The toolbar has styles, lists, links, pictures and tables.

   ![The editor of a note](img/help-note.png)

3. Select **Save**.

### Add a help link {#help-link}

1. In **Edit this page**, choose **Add a link**.
2. Fill in the **Title** and the **Web address**, and choose under **Shown as** what it is, for example a video or a document.
3. To narrow it down, choose a **Language**, or open **More options** and choose **Who sees it**.
4. Select **Save**. The link is a button in the Help panel.

To put your own link in place of a standard guide, choose the pencil beside the guide under **Links**. Tick
**Also show the standard link** to show both. More in [Add a link](../../topics/help-admin.md#add-link).

### Change a help topic {#help-topic}

1. In **Edit this page**, choose **Change the text**. The editor opens with the current text of the page.
2. Change the text.
3. Select **Save**. People see your text instead of the Asset Insider page, and can still open the standard one.

Changes that Asset Insider makes later don't appear in your text. For a short addition, add a note instead.

**Back to standard** removes your changes from the page. **Hide this page** takes a standard page out of the help.
More in [Changing a page](../../topics/help-admin.md#topics).

### Write a page of your own {#help-page}

1. With **Edit** on, choose **New page** above the contents.
2. Write the **Title** and the **Text**.
3. Choose the **Area**. The page is then listed there, and the Help panel offers it on every page of that area. Without an area
   it is listed under the name of your organisation.
4. If the page is the help of a table of your own, choose the table in **Help of the table**.
5. Select **Save**.

The areas come with Asset Insider; you can't add your own. More in [Areas](../../topics/help-admin.md#areas).

### Tell users about a version of your own solution {#help-release}

1. In the Help Center open **What's new**, switch to **Edit** and choose **New release note**.
2. Choose the **Solution**, check the **Version** and set the **Release date**.
3. Write a short **Summary**, then add each change with its **Type** and a text in the users' words.
4. Select **Save**. Users see the note in **Help Center → What's new** once the version is installed.

More in [Release notes](../../topics/help-admin.md#releases).

### Check the help after an upgrade {#help-warnings}

1. In the Help Center, choose **Manage help**. The number beside it says how many changes need attention.
2. Go through the **Needs attention** tab. **Compare** shows your text beside the standard page that has changed; **Decide** asks
   whether to keep a change whose standard page is gone.

   ![The Needs attention tab of Manage help](img/help-manage-attention.png)

3. The **Your changes** tab lists everything your organisation added or changed. **Remove** takes a change out of the help,
   **Bring back** shows it again.

   ![The Your changes tab of Manage help](img/help-manage-changes.png)

To move your help to another environment, use **Export** and **Import** on **Manage help** – see
[Move help to another environment](../../topics/help-admin.md#export-import).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A module can't be saved because one already exists | There is already a module of that type. Open it from **Modules**, or from **Inactive Modules** if it was deactivated, and activate it. |
| Users don't see the map | Check that the *Maps* module is active and that the users are in the *Azure Maps* team. |
| The fields of a module are missing on its form | The form shows only the fields of its **Module Type**. Check that the right type is chosen. |
| Everyone sees a licence warning | More users or assets are in use than the licence allows. Contact Asset Insider to extend the licence. |
| **Manage help** shows **No access** | Your security role can't read the help links. Ask for the *AI - Asset Insider Manager* role. |
| A help link doesn't show | Check its **Language** and **Who sees it**, and on **Manage help → Your changes** that it is *Shown*. |
