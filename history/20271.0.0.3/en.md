---
title: Asset Insider 27.1 – version 20271.0.0.3
version: 20271.0.0.3
release: 27.1
date: 2026-11-23
---

Maintenance plans run on a new built-in scheduling engine and are set up on a new Maintenance Plans page. Every asset and location has a PPM Schedule tab, assets get a weighted criticality rating, and new pages for hierarchies, the map, the asset timeline and parameter values replace older screens. The app has a new look in Asset Insider blue.

## New {#new}

- (maintenance-plans) **Maintenance Plans page.** Create a plan step by step (trigger, branching, actions, enrollment setup) and activate it from the page. Changes to an activated plan go into a draft that you publish; the dialogs say how many enrollments the change affects.
- (maintenance-plans) **Excel export and import** of plans, triggers, filters, events, actions, items and branches, with a preview of every change before it is saved.
- (maintenance-plans) **Exclusion list** in Enrollment Setup: objects that must never be enrolled in the plan.
- (maintenance-plans) **PPM Schedule tab on assets and locations.** Summary cards, a timeline and a calendar of the planned work, the enrollments with their lines and, on assets, the event plans the asset could join.
- (maintenance-plans) **PPM Schedule in the menu.** One workbench over everything your role can read: enrolled, due and overdue work, backlog, compliance, coverage and cost, with the tabs Plans, Actions, Timeline, Calendar, Costs and Exceptions.
- (assets) **Asset Timeline** shows an asset's event history on the asset form, and every asset's events from the menu.
- (assets) **Asset Insider Map** shows assets and locations with coordinates on Azure Maps or Google Maps. It replaces the old map on the menu and on the forms.
- (master-data) **Hierarchy Explorer** shows the category, company, location and business unit hierarchies as a tree or a chart. Asset Hierarchy Explorer does the same for assets.
- (criticality) **Criticality Matrix.** Define criticality attributes with a score and a weight; each asset gets a Criticality Rating when it is created or moved.
- (custom-parameters) **Parameters for locations, People and companies**, not only for assets. A parameter can be mandatory and added automatically, and has an icon, a unit of measure and calculated values.

## Improved {#improved}

- (maintenance-plans) **Built-in plan engine.** Activation, the daily check, publishing and work order creation run as background jobs with progress in percent, also for tens of thousands of assets.
- (maintenance-plans) **Maintenance type is required.** Its work kind decides whether a plan counts as preventive or corrective.
- (maintenance-plans) Branching can use only the values of the filtered assets, and filters can name a specific asset or location.
- (maintenance-plans) Restrict Schedule Overlapping can be changed in a draft, and canceled schedule lines can be reactivated.
- (maintenance-plans) There is one open enrollment per plan and object. A failed enrollment is enrolled again on the same row once its date is filled in.
- (maintenance-plans) Schedule lines record their actual end date, and un-enrolled enrollments show the reason.
- (maintenance) Work order templates show their estimated cost, and item templates their unit price.
- (maintenance) Work orders and pipelines from maintenance plans are created much faster than before.
- (custom-parameters) **Parameter values** are listed and edited in a tab on the record. Missing mandatory values are flagged.
- (assets) Assets have a photo, installation and disposal dates and a criticality rating.
- (master-data) Locations have warranty details. Companies, locations and business units show their number of assets.
- (service-requests) Service requests take a photo.
- (inventory-checks) Inventory check lines show the photo of the asset.
- (items) Groups, parameters and items use one list of units of measure.
- (administration) **New look:** the app theme in Asset Insider blue, the logo in the header and icons in the theme colour.
- (administration) Grids on the new pages work like the other views of the app: Edit filters, Edit columns, column menus and resizing. They remember your settings.
- (administration) Dates follow your personal date format. The new pages are available in English, Bulgarian and Spanish.

## Fixed {#fixed}

- (maintenance-plans) In Bulgarian and Spanish, a plan's match count and preview failed for trigger conditions combined with AND / OR.
- (maintenance-plans) Publishing a draft failed when a filter group had been deleted in it.
- (maintenance-plans) Objects without a value in a dynamic schedule's date were enrolled and un-enrolled again every day.
- (maintenance-plans) A failed enrollment could not be enrolled again, even after its date was filled in.
- (maintenance-plans) Offset-day boxes in maintenance plans did not accept a minus sign.
- (maintenance) Changing a work order's template deleted all its tasks, assignees and item movements, completed ones too.
- (maintenance) Changing a work order's asset cleared the group on its tasks.
- (maintenance) Canceling or deleting a task did not free the reserved asset, and a pipeline stayed open when its last open work order was canceled.
- (maintenance) Clearing the start or end date of a work order made the duration calculation fail.
- (assets) The duplicate serial number check flagged the asset itself when it was saved again.
- (assets) Saving the same location as an asset's partner again cleared the link.
- (custom-parameters) Clearing a number or Yes / No parameter value stored 0 or No, and clearing a choice value did not clear it.
- (people-access) Creating a Person linked to a user failed.

## Removed or replaced {#removed}

- (maintenance-plans) Enrollments no longer change instantly. The built-in plan engine changes them in the daily check and when you publish.
- (maintenance-plans) The earlier pages for maintenance plans and the timeline are replaced by the Maintenance Plans page and Asset Timeline.
- (purchase-orders) The earlier purchase order page is removed. Use the purchase order form.
- (administration) The custom header colour is replaced by the Asset Insider app theme.
- (people-access) Several standard Microsoft forms for People, users and teams are back to their standard version. Nothing is deleted.
