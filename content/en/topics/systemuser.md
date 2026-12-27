---
title: Users and access
keys: [systemuser, businessunit, team, role, access-manager]
area: people-access
order: 10
---

Who can see and do what in Asset Insider depends on the user's **business unit** and **security roles**. Manage users, business
units and teams in the **Settings** area, group **System**, and roles with the **Access Manager**.

## What it is for {#purpose}

People should see the assets and orders they work with, and not those of another region or company. They should be able to do their
own job, and not approve their own purchase or change a budget by mistake. Asset Insider handles this with two questions:
*what* may this person do – the role – and *where* – the business unit. Change either one and nothing else has to be set up
again.

## When to use it {#use-cases}

- **A new colleague** – a technician starts in the Plovdiv workshop. You give them the same access as a colleague with
  **Copy access**.
- **Two regions, one manager** – the maintenance manager looks after North and South. They get the role in both business units.
- **Somebody leaves** – their roles go to the successor, and their licence becomes free.
- **An approval finds nobody** – you check in the Access Manager who can approve in that business unit.
- **An access review** – the auditor asks who can see what. You export the matrix.

A technician or requester who never signs in doesn't need a user: a [person](contact.md) is enough.

How to do it, step by step: [People and access guide](../guides/people-access/index.md).

## How it works {#how-it-works}

### A role in a business unit {#role-in-unit}

Roles work per business unit: a user has a role in a business unit, and sees and changes that business unit's records. The same person
can be maintenance manager in one business unit and have read-only access in another. A role in a business unit doesn't cover the business units
below it; they need the role too. A few roles reach further:

- **AI - Asset Insider Manager** works with the records of every business unit;
- **AI - Master Data Manager** maintains the master data of the whole company;
- **AI - Asset Manager** also covers the assets of the business units below;
- **AI - Asset Insider Baseline User** covers the user's own assets, not everybody's.

### Where a record belongs {#record-unit}

You don't choose the business unit of an asset or an order. [The location decides](#business-units). When an asset moves to a
location of another business unit, the people there see it from then on.

### User and person {#user-person}

A user signs in; a [person](contact.md) appears in the work: as assignee, technician, holder of an asset. They are linked, so
that someone who signs in finds their own work.

## What it changes {#effects}

- **What people see** – lists, the map and dashboards show only the records their roles reach.
- **What people can do** – buttons and fields follow the role.
- **Approvals** – an approver is found by role in the business unit of the transaction's location. Take away the last role there, and
  the approval finds nobody.
- **The licence** – everyone who opens the app takes a user licence.

A role you give or take away in the Access Manager counts from the moment you apply it; the user may have to open the app again
to see it.

## Who does what {#roles}

Asset Insider comes with these roles:

| Role | For |
|---|---|
| **AI - Asset Insider Manager** | the functional administrator of Asset Insider; can open the Access Manager |
| **AI - Master Data Manager** | master data: categories, groups, locations and parameters |
| **AI - Asset Manager** | the asset lifecycle; can approve |
| **AI - Supply Chain Manager** | purchase and transfer orders; can approve |
| **AI - Warehouse Manager** | warehouse work; can approve |
| **AI - Inventory Manager** | inventory checks and items; can approve |
| **AI - Maintenance Manager** | work orders and maintenance plans; can approve |
| **AI - Financial Manager** | costs and budgets; can approve |
| **AI - Purchasing Agent** | works on existing purchase orders, for example confirms and receives them |
| **AI - Warehouse Agent** | moves, receipts and transfers |
| **AI - Maintenance Agent** | carries out work orders and tasks |
| **AI - Asset Insider Baseline User** | the user's own assets and service requests |
| **AI - Read-only** | reading only |
| **AI - Azure Maps** | the map; given to the Azure Maps team |

A user can have several roles; they add up. Start with the smallest role that covers the job.

Roles that can approve are used in [approval policies](ai_approvalpolicy.md#approvers): an approver must hold the role in the business
unit of the transaction's location.

### Who manages access {#access-rights}

| Who | Does |
|---|---|
| System Administrator | gives and takes away roles |
| **AI - Asset Insider Manager** | adds and changes users, teams and business units; opens the Access Manager to check who has which role |
| **AI - Master Data Manager** | adds and changes users, teams and business units |

Changing roles also needs the right to assign roles. The Asset Insider roles don't include it, so without a further role an Asset
Insider manager sees the Access Manager read-only.

## In detail: users {#users}

A user is a person who signs in to Asset Insider. Your IT team adds the account to the environment; then the user shows in the list.
Steps: [Add a user](../guides/people-access/index.md#add-user). Besides the standard user details, the user form shows the fields below.

### AI License {#ai-license}

*Yes* means the user has an Asset Insider licence. It is set when the user opens Asset Insider the first time, if a licence is free;
licensed users count towards the [licence limit](ai_module.md#licence). When none is free, the user sees **License required** and can't
use the app.

Set it to *No* for someone who no longer uses Asset Insider, to free the licence. If they open the app again, they take one again.

### Person {#contact}

The person record of this user, used where the user appears as an assignee. A person can belong to only one user, and a user to only one
person: when one of them is already linked, you see to whom, and you remove that link first. You can set the link on the user or on
the [person](contact.md#user); the other side follows.

### Teams and Security Roles {#user-teams-roles}

The user's **Teams** and **Security Roles**. The list of roles doesn't tell you at a glance in which business unit each role
counts. The [Access Manager](#access-manager) does, and it shows the roles from teams as well.

### Home business unit {#home-unit}

The business unit the user belongs to. It doesn't limit them: a user can hold roles in other business units too, unless your
administrator has switched that off for the environment. Then only roles in the home business unit are possible.

## In detail: business units and teams {#units-teams}

### Business units {#business-units}

Business units split the organisation, for example into regions or companies. Every location belongs to a business unit, and the
location decides: the assets, work orders and other records at a location belong to the location's business unit. Changing a location's
business unit moves its records along after about a minute.

The business unit form shows its **P&L Center** and **Locations**, the **Asset Count**, and its assets on a **Map**. The asset count is
refreshed about every hour.

### How to split {#split}

Make a business unit where people should not see each other's assets, or where somebody else approves. Don't make one for
every site: a [location](ai_location.md#hierarchy) tree shows sites without splitting the access. Each business unit you add needs its
roles, approvers and [P&L centers](ai_cost.md#setup).

### Teams {#teams}

Teams group users. A role given to a team applies to every member of the team. That saves work when many people need the same access: you
add or remove the member, not the roles. The *Azure Maps* team is an example: it gives its members the map.

Steps: [Put the user in a business unit and teams](../guides/people-access/index.md#business-unit).

## In detail: Access Manager {#access-manager}

The Access Manager shows and changes who has which role in which business unit. System administrators and Asset Insider managers can
open it; changing roles also needs the right to assign roles.
<!-- CHECK: how users open the Access Manager. The site map has no entry for it, and its tab on the user form is hidden. -->

### The four views {#access-views}

| View | Shows |
|---|---|
| **By user** | one user's roles in every business unit, including roles they get through a team |
| **By business unit** | who has which role in a business unit, optionally with its child business units |
| **By role** | how many users hold a role in each business unit; a warning where nobody can approve |
| **Matrix** | everything at a glance, read-only |

Start with **By user** when someone can't see something, with **By business unit** when a site gets new staff, with **By role** when an
approval finds nobody, and with **Matrix** for a review. You can filter by status, licence and home business unit; at first only
enabled users show.

### Changing access {#access-change}

A change is a click on a cell, which gives or takes away that role in that business unit. For more at once there are:

- **Assign role** and **Remove role** – several users and roles, optionally for the child business units too;
- **Copy access** – gives a user the same access as another user. You choose whether roles the first user doesn't have are taken away.

Nothing happens at once. The changes collect in a list of pending changes, and **Review changes** shows them together with the warnings.
**Apply** carries them out, **Discard all** drops them. Each change shows whether it succeeded; those that failed stay in the list.
Steps: [Give access](../guides/people-access/index.md#give-access).

### Warnings before you apply {#access-warnings}

| Warning | What it means |
|---|---|
| somebody becomes an approver | the role can approve, so approval requests of those business units go to this user |
| nobody holds an approval role any more | approvals of that business unit's records find no approver; give the role to someone else first |
| you would lose access to the page | you take away your own last role that opens it; you can't apply until you remove that change |
| nobody could manage access any more | the last **AI - Asset Insider Manager** would go; you can't apply |

### Partial {#partial}

**Partial** marks a role held in a business unit but not in all its child business units: click it to fill the gaps. It isn't an error –
sometimes the gap is intended. It often appears when a new business unit was added after the roles were given.

### No holder {#no-holder}

In **By role**, this marks an active business unit where nobody holds a role that can approve. When an
[approval policy](ai_approvalpolicy.md#matching) asks for that role, the approval there finds no approver.

### What can't be changed here {#access-limits}

- Roles held through a team are marked **Team**. Change them on the team.
- Roles other than the Asset Insider roles are shown read-only under **Show all roles**.
- You can't give a role with more access than your own.

### Export {#access-export}

**Export to CSV** saves the current view as a CSV file, for example for an access review.

## Guides {#guides}

- [People and access guide](../guides/people-access/index.md){#systemuser-people-access-guide}
- [Administration guide](../guides/administration/index.md){#systemuser-administration-guide}
