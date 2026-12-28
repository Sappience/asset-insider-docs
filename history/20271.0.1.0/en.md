---
title: Asset Insider 27.1 – version 20271.0.1.0
version: 20271.0.1.0
release: 27.1
hotfix: 1
date: 2026-12-04
---

This version adds the Missed status, eligible assets on event plans and a much extended Excel export and import of maintenance plans, plus five fixes.

## New {#new}

- (maintenance) **Missed status.** Work orders, pipelines and maintenance plan lines that were due and not done can be closed as Missed instead of Canceled. Missed work counts as closed, carries no cost and shows in red on the schedule pages. The **Reason** is required for Missed and Canceled work orders.
- (maintenance-plans) **Eligible assets.** On an activated event plan, the Enrollments tab lists the active assets the plan will enroll when its event comes. You can exclude an asset from there.

## Improved {#improved}

- (maintenance) **Pipelines** take their actual start and end dates from their work orders. A setting lets your organisation close pipelines by hand instead.
- (maintenance-plans) **Excel export and import of maintenance plans:** one file per plan kind, help on every column, filter buttons on every sheet, and a result that shows each plan's next step. The import refuses rows that are there already and never overwrites a plan someone changed in the meantime. One file holds up to 50 plans and 20,000 rows.

## Fixed {#fixed}

- (maintenance-plans) A maintenance plan still in setup can change its conditions and events without going back to the Trigger step, which removed its actions.
- (maintenance-plans) Maintenance managers can activate, publish and enroll without extra permissions.
- (maintenance-plans) The daily schedule run no longer stops on plans with branching asset lines.
- (maintenance-plans) Restrict Schedule Overlapping also applies to the lines added when an asset is enrolled.
- (criticality) When a criticality update cannot save an asset, it now stops and reports an error, instead of running for days and reporting success.
