---
title: People and access guide
area: people-access
order: 10
---

This guide is for the administrator who lets people into Asset Insider: you add a user, link the user to their person record,
put them in the right business unit and teams, and give them security roles with the Access Manager. Then you check what a
person can see and do. The reference is in [Users and access](../../topics/systemuser.md).

## Before you start {#before}

- You need the **System Administrator** or **AI - Asset Insider Manager** role to open the Access Manager. Changing roles also
  needs the right to assign roles, which no Asset Insider role includes: with **AI - Asset Insider Manager** alone you see the
  access but can't change it. You can't give a role with more access than your own.
- Users, business units and teams are in the **Settings** area, group **System**.
- Decide for each person: which business unit they work in, which roles they need there (see
  [Security roles](../../topics/systemuser.md#roles)), and whether they approve transactions.

## Add a user {#add-user}

A user is a person who signs in to Asset Insider. Users come from your organisation's Microsoft 365 accounts.

1. Your Microsoft 365 administrator creates the account (or uses an existing one) and gives it a licence for Power Apps or
   Dynamics 365.
2. A Power Platform administrator adds the account to the Asset Insider environment.
   <!-- CHECK: exact path (Power Platform admin center → Environments → <env> → Settings → Users → Add user) and whether the environment uses a security group. -->
3. Switch the area to **Settings** and open **System → Users**. The new user appears in the list.

   ![The Users list in Settings](img/users.png)

4. Give the user at least one Asset Insider role (see [Give access](#give-access)). Without one, the user can't open the app.

When the user opens Asset Insider the first time, **AI License** is set to *Yes* and the user takes up one of your Asset
Insider licences. More in [Users](../../topics/systemuser.md#users).

## Link the user to their person {#link-person}

Assignees, technicians and requesters are people. A user who works with assets needs their own person record.

1. Open the user from **Users**.
2. Under **Asset Insider Settings**, fill in **Contact** with the user's person. The person's details show next to it.
3. Select **Save**.

![A user: Asset Insider settings, teams and security roles](img/user.png)

You can also link many people at once from the **People** list: see
[Link a person to a user](../../topics/contact.md#user).

## Put the user in a business unit and teams {#business-unit}

Business units split your organisation, for example into regions. Every location belongs to a business unit, and the records at
a location belong to that business unit. More in [Business units](../../topics/systemuser.md#business-units).

![A business unit with its P&L center, locations and asset count](img/business-unit.png)

- The user's own business unit is their **home business unit**. Change it on the user with **Change Business Unit**.
  <!-- CHECK: the Change Business Unit command shows on the Users list / user form in the Asset Insider app (standard command, not in the ribbon customisations). -->
- A team gives its roles to every member. Each business unit has a team with its own name. Open **System → Teams**, open the
  team and add the user to its members.
  <!-- CHECK: the standard team form's member command label ("Add Existing User" / "Manage members"). -->

## Give access {#give-access}

The Access Manager shows and changes who holds which role in which business unit.

1. Open the **Access Manager**.
   <!-- CHECK: how users open it. There is no site map entry any more, and the user form tab "Access (new)" is hidden (visible = false). -->
2. Select **By user** and pick the **User**. The grid shows your business units against the Asset Insider roles. A tick is a
   role the user holds in that business unit; **Team** is a role held through a team.

   ![The Access Manager, By user: the roles of one user in each business unit](img/access-by-user.png)

3. Click a cell to give or take away that role in that business unit. Or select **Assign role** (or **Remove role**) in the
   ribbon, pick the **Users** and **Roles**, the **Business unit**, and – when needed – **Also assign to child business units**.
   Then select **Add to changes**.

   ![The Assign role panel](img/assign-role.png)

4. To give a new user the same access as a colleague, select **Copy access**, pick **Copy from** and **Copy to**, and select
   **Add to changes**.
5. Select **Review changes**. Read the list and the warnings, for example when nobody would hold an approval role in a
   business unit any more, or when you would lose your own access to the page. Remove a change you don't want, or select **Discard all**.
6. Select **Apply**. Each change shows whether it was **Done** or **Failed**.

A role gives access to the records of the business unit it is held in. To see the records of a region and the business units
below it, give the role there with **Also assign to child business units**. Roles held through teams are changed on the team,
not here.

## Check what a person can do {#check}

- **By user** – every role the user holds, directly or through a team, in every business unit. **Partial** means the user holds
  the role in a business unit but not in all its child business units; click it to add the missing ones.
- **By business unit** – the users of one business unit and their roles. Turn on **Include child business units** to see the
  whole region.

  ![The Access Manager, By business unit](img/access-by-bu.png)

- **By role** – for one role, how many users hold it in each business unit. **No holder** on an approval role means that
  approvals of that business unit's records find no approver: see [Approvals](../approvals/index.md#approvers).

  ![The Access Manager, By role: holders of an approval role per business unit](img/access-by-role.png)

- **Matrix** – users against business units for the roles you pick, read-only.
- **Show all roles** adds the roles that aren't Asset Insider roles, read-only. **Export to CSV** saves the current view.

## When something goes wrong {#troubleshooting}

| You see | What to do |
|---|---|
| **License required** when the user opens Asset Insider, and the message keeps coming back | All your Asset Insider licences are in use. Free one (a user who no longer needs the app) or buy more, then ask the user to open the app again. |
| The user can't find Asset Insider in their apps | The user has no Asset Insider role. Give one with the Access Manager. |
| The user doesn't see records of a location | The location's business unit isn't covered by the user's roles. Check **By user**, and give the role there or in a business unit above it with **Also assign to child business units**. |
| *You need the System Administrator or AI - Asset Insider Manager role to use the Access Manager.* | Ask an administrator to give you one of these roles. |
| *Dataverse refused the change* | You tried to give a role with more access than your own, or you can't assign roles. Ask a System Administrator. |
| A role can't be removed on the Access Manager | The user holds it through a team (**Team**). Remove the user from the team, or the role from the team. |
| **No Approvers Found** on a transaction | Open **By role** for the approval role and look for **No holder** in the location's business unit. |
