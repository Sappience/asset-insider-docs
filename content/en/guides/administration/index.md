---
title: Administration guide
area: administration
order: 10
---

This guide is for the administrator who sets up Asset Insider for the organisation: where the settings are, how to switch
optional features on and off with [modules](../../topics/ai_module.md), and how to adapt the help to your organisation on the
[Help administration](../../topics/help-admin.md) page.

## Before you start {#before}

- You need access to the **Settings** area. The **Help administration** page is for Asset Insider managers.
- Some modules need details from your IT team first: a map key for **Maps**, the SharePoint site or Azure Blob storage for
  **Image Gallery**, access to Intune for **Microsoft Intune Integration**.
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
   - *Image Gallery* – where asset pictures are stored.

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

On **Help administration** you add your organisation's own help and change Asset Insider's help topics. Everyone sees the
result in the Help pane and the Help Center.

1. Switch the area to **Help and Support** and open **Help administration**.
2. The **Links** tab lists your organisation's help rows next to the Asset Insider links. **Source** shows whose a row is:
   *Your organisation* or *Asset Insider*.

   ![The Links tab of Help administration](img/help-admin-links.png)

### Add a help link {#help-link}

1. On the **Links** tab, select **New**.
2. In **New help link**, choose the **Kind**:
   - *Link* – an extra link, for example your own procedure or a training video; **Link Type** sets its icon;
   - *Topic note* – your text above the Asset Insider topic;
   - *Topic replacement* – your text instead of the Asset Insider topic;
   - *Hide topic* – the Asset Insider topic is not shown.
3. Fill in the **Title**, the **URL** for a link, and the **Help Keys**: the tables or pages where the row shows, comma
   separated, for example `ai_workorder, maintenance-plan`.
4. Optionally narrow it down with **Language**, **Audience** and **Order**.
5. Select **Save**.

![The New help link panel](img/help-admin-new-link.png)

To replace an Asset Insider link with your own, select it and choose **Override**; tick **Also Show Standard** to show both.
**Deactivate** hides a row from users; rows are never deleted from this page.
More in [Help administration](../../topics/help-admin.md#links).

### Change a help topic {#help-topic}

1. Open the **Topics** tab. It lists every help key with its Asset Insider topic and what your organisation added to it.

   ![The Topics tab of Help administration](img/help-admin-topics.png)

2. Select a topic and choose **Edit a copy**. The editor opens with the topic's current text.
3. Change the text. **Preview** shows how users will see it; **Insert picture** adds a picture.
4. Select **Save**. Your copy is shown instead of the Asset Insider page.

**Reset** shows the standard page again. For a table that has no Asset Insider topic, choose **New topic** and write your own – see
[Write your own topic](../../topics/help-admin.md#new-topic). More in [Help administration](../../topics/help-admin.md#topics).

### Tell users about a version of your own solution {#help-release}

1. Open the **Release notes** tab and choose **New**.
2. Choose the **Solution**, check the **Version** and set the **Release date**.
3. Write a short **Summary**, then add each change with its **Type** and a text in the users' words.
4. Select **Save**. Users see the note in **Help Center → What's new** once the version is installed.

More in [Release notes](../../topics/help-admin.md#releases).

### Check the help after an upgrade {#help-warnings}

The **Warnings** tab lists what needs a look, for example **Copy out of date** when the Asset Insider page changed after your
copy was made, or **Field without help** when a form column has no description. Open a warning and follow its advice.
The **Docs** tab shows which docs site and release the help comes from.

![The Warnings tab of Help administration](img/help-admin-warnings.png)

To move your help to another environment, use **Export** and **Import** on the **Links** tab – see
[Move help to another environment](../../topics/help-admin.md#export-import).

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| A module can't be saved because one already exists | There is already a module of that type. Open it from **Modules**, or from **Inactive Modules** if it was deactivated, and activate it. |
| Users don't see the map | Check that the *Maps* module is active and that the users are in the *Azure Maps* team. |
| The fields of a module are missing on its form | The form shows only the fields of its **Module Type**. Check that the right type is chosen. |
| Everyone sees a licence warning | More users or assets are in use than the licence allows. Contact Asset Insider to extend the licence. |
| **Help administration** shows **No access** | Your security role can't read the help links. Ask for the *AI - Asset Insider Manager* role. |
| A help link doesn't show | Check its **Help Keys**, **Language** and **Audience**, and that it is active. |
