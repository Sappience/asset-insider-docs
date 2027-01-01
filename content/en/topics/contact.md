---
title: People
keys: [contact]
area: master-data
order: 40
shape: setup
---

People are the persons who work with your assets: assignees, technicians, requesters, and the persons you deal with at vendors.
Open them from **Stakeholders → People**.

## What it is for {#purpose}

A person record gives a responsibility a name: who answers for an asset, who carries out a work order, who is in charge of a
warehouse, who has the drill. A person doesn't need to be a user of the app. This way you can assign a laptop to every employee,
also to those who never open Asset Insider.

Typical uses:

- **Employees with equipment** – each person has a laptop and a phone, and you see at once what must come back when they leave.
- **Technicians** – they have a role with an hourly cost, get work orders, and carry tools.
- **People responsible for a place** – every location has one.
- **People at vendors and service providers** – the person who takes your call when a repair is late.

A **person** and a **user** are two records. The person carries the responsibility; the [user](systemuser.md#users) signs in and
has the roles that give access. [Linking them](#user) brings the two together.

**AI - Asset Insider Manager** and **AI - Master Data Manager** create and change people. Step by step:
[Add the people](../guides/master-data/index.md#people).

## What it affects {#effects}

- **Assets** – the person can be **Assignee** (responsible) and **In Use By** (has it in hand). See [Assets](ai_asset.md#assignee).
- **The asset's company** – when a person becomes the assignee through a [quick move](ai_quickmove.md) or a
  [quick action](ai_quickaction.md), the asset gets the person's **Company**.
- **Who sees an asset** – the assignee's user owns the asset, and an asset in use is shared with the user of the person who has it.
- **Work orders** – people are found by their [roles](#roles), and the role brings the hourly cost.
- **Locations** – the **Primary Person** of a [location](ai_location.md#primary-person) becomes the assignee of the assets
  received there.

## In detail: the person {#details}

### Name, address, email and phone {#create}

**First Name** and **Last Name** identify the person. Fill in **Email** for everyone who will use the app: it is how
**Associate User** finds their user.

### Company {#company}

The [company](account.md) the person works for. It matters twice:

- a person of a company of the type *Internal* is listed among the internal people, everyone else among the external ones;
- an asset handed to the person gets this company. Without a company on the person, that can't be right, so fill it in for everyone
  who gets assets.

### Manager {#manager}

The person's manager, for information on who to turn to.

### Main Role and Roles {#roles}

**Main Role** is the person's main job, for example *Technician*. It is required. It is added to the person's **Roles**; add more
roles there. When the main role changes, the earlier one stays in the list; remove it if it no longer fits.

Work order templates ask for people by role, and a work order's assignees are chosen by role. The role also has an hourly cost, which goes into the [cost of the work](ai_workorder.md#hourly-cost).

These roles describe jobs. They give no access to the app: that comes from the user's [security roles](systemuser.md#roles).

## In detail: the user {#user-details}

### Link a person to a user {#user}

When the person uses the app, link them to their user in **System User**. A user can be linked to only one person.

- Assets the person is assignee of are then owned by their user.
- Assets the person has in use are shared with their user.

The link works from both sides: it can also be made on the user, and the other record follows. When the person or the user is
already linked to someone else, the app refuses the link and names the other record; remove that link first.

When you choose another user, the assets go to the new one and the former user's shares end. When you clear
**System User**, the shares end too, but the owner of the assets stays as it is.

### Associate User for many people {#associate-user}

An administrator or **AI - Asset Insider Manager** can link many people at once: select them in the list and choose
**Associate User**. A person is matched to the user whose sign-in name is the person's **Email**. The result tells you who was linked
and who wasn't, and why: the person has no email, no user has that sign-in name, or one of the two is already linked.

## In detail: what the person has {#form}

### Equipment List {#equipment}

Assets and items handed to the person, with the date and whether they are *Equipped* or *Returned*. Use it for what a person carries:
a measuring device, a drill, a phone.

- Only assets and items at the person's [locations](#locations) are offered. Of the items, only *Tools* that are in stock there
  can be handed out, up to the available quantity.
- A handed-out asset becomes *In Use*, with the person in **In Use By**. Tools leave the stock.
- An asset that someone else still has is taken off that person's list automatically.
- **Return** closes the line: the asset is *Ready for Use* again, and tools go back to stock.

**AI - Asset Insider Manager**, **AI - Asset Manager**, **AI - Maintenance Manager** and **AI - Maintenance Agent** hand out
equipment. **Return** is offered to the two maintenance roles and to system administrators.

To make the person *responsible* for an asset, change its assignee with a [quick move](ai_quickmove.md) or a
[quick action](ai_quickaction.md) instead.

### Locations {#locations}

The locations the person is linked to, usually where they work. Link a person to every location they take equipment from: without a
location, nothing can be handed out to them. A quick action that changes the assignee offers only assets at the new assignee's
locations, too.

### Parameters {#parameters}

The person's [custom parameter](ai_parameter.md) values, for example a licence class or a certificate number. A new person gets the
parameters that are set up to apply to new people.

### Views {#views}

The list shows all people. Other views show internal people, external people, or those who are users of Asset Insider. When someone
leaves, collect their equipment and change the assignee of their assets before you deactivate the person.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#contact-master-data-guide}
- [People and access guide](../guides/people-access/index.md){#contact-people-access-guide}
