---
title: Users and access
keys: [systemuser, businessunit, team, role, access-manager]
area: people-access
order: 10
---

Who can see and do what in Asset Insider depends on the user's **business unit** and **security roles**. Manage users, business
units and teams in the **Settings** area, group **System**, and roles with the **Access Manager**.

## Users {#users}

A user is a person who signs in to Asset Insider. Besides the standard user details, the user form shows:

- **AI License** – set when the user opens Asset Insider; licensed users count towards the licence limit;
- **Contact** – the person record of this user, used where the user appears as an assignee;
- the user's **Teams** and **Security Roles**.

## Business units {#business-units}

Business units split the organisation, for example into regions or companies. Every location belongs to a business unit, and
the location decides: the assets, work orders and other records at a location belong to the location's business unit. Changing
a location's business unit moves its records along after about a minute.

The business unit form shows its **P&L Center** and **Locations**, the **Asset Count**, and its assets on a **Map**.

## Teams {#teams}

Teams group users. A role given to a team applies to every member of the team.

## Security roles {#roles}

Asset Insider comes with these roles:

| Role | For |
|---|---|
| **AI - Asset Insider Manager** | the functional administrator of Asset Insider; can use the Access Manager |
| **AI - Master Data Manager** | master data: categories, groups, locations, parameters and settings |
| **AI - Asset Manager** | the asset lifecycle; can approve |
| **AI - Supply Chain Manager** | purchase and transfer orders; can approve |
| **AI - Warehouse Manager** | warehouse work; can approve |
| **AI - Inventory Manager** | inventory checks and items; can approve |
| **AI - Maintenance Manager** | work orders and maintenance plans; can approve |
| **AI - Financial Manager** | costs and budgets; can approve |
| **AI - Purchasing Agent** | creates purchase orders |
| **AI - Warehouse Agent** | moves, receipts and transfers |
| **AI - Maintenance Agent** | carries out work orders and tasks |
| **AI - Asset Insider Baseline User** | the user's own assets and service requests |
| **AI - Read-only** | reading only |
| **AI - Azure Maps** | the map; given to the Azure Maps team |

Roles work per business unit: a user has a role in a business unit, and sees and changes that business unit's records. Roles
that can approve are used in [approval policies](ai_approvalpolicy.md#approvers): an approver must hold the role in the business
unit of the transaction's location.

## Access Manager {#access-manager}

The Access Manager shows and changes who has which role in which business unit. System administrators and Asset Insider
managers can open it; changing roles also needs the right to assign roles.

| View | Shows |
|---|---|
| **By user** | one user's roles in every business unit, including roles they get through a team |
| **By business unit** | who has which role in a business unit, optionally with its child business units |
| **By role** | how many users hold a role in each business unit; a warning where nobody can approve |
| **Matrix** | everything at a glance, read-only |

To change access:

1. Click a cell in the grid to give or take away that role in that business unit – or use **Assign role** / **Remove role**,
   optionally for the child business units too, or **Copy access** to give a user the same access as another user. The changes
   collect in a list of pending changes.
2. Select **Review changes**, check the list and the warnings – for example removing the last approver of a business unit, or your own
   access to the page.
3. Select **Apply** (or **Discard all**). Each change shows whether it succeeded.

**Partial** marks a role held in a business unit but not in all its child business units: click it to fill the gaps. **Export to
CSV** saves the current view as a CSV file. Roles other than the Asset Insider roles are shown read-only under **Show all roles**.

## Guides {#guides}

- [People and access guide](../guides/people-access/index.md){#systemuser-people-access-guide}
- [Administration guide](../guides/administration/index.md){#systemuser-administration-guide}
