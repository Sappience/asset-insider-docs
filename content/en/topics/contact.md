---
title: People
keys: [contact]
area: master-data
order: 40
---

People are the persons who work with your assets: assignees, technicians, requesters, contacts at vendors. Open them from
**Stakeholders → People**. A person doesn't need to be a user of the app.

## Add a person {#create}

1. Open **People** and select **New**.
2. Fill in **First Name**, **Last Name** and **Main Role**.
3. Optionally add **Company**, **Email**, **Phone**, the address and **Manager**.
4. Select **Save**.

## Roles {#roles}

**Main Role** is the person's main job, for example *Technician*. It is added to the person's **Roles**; add more roles there.
Work order templates ask for people by role, and a work order's assignees are chosen by role.

## Link a person to a user {#user}

When the person uses the app, link them to their user in **System User**. A user can be linked to only one person.

- Assets the person is assignee of are then owned by their user.
- Assets the person has in use are shared with their user.

An administrator can link many people at once: select them in the list and choose **Associate User**. People are matched to
users by their email address.

## On the person form {#form}

- **Equipment List** – assets and items handed to the person.
- **Locations** – the locations the person is linked to.
- **Parameters** – the person's [custom parameter](ai_parameter.md) values.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#contact-master-data-guide}
- [People and access guide](../guides/people-access/index.md){#contact-people-access-guide}
