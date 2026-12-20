---
title: Maintenance Plans
keys: [maintenance-plan, ai_maintenanceplanv2, ai_maintenanceplan, ai_maintenanceplanversion, ai_maintenanceplanevent, ai_trigger, ai_filtergroup, ai_filter, ai_action, ai_branch]
area: maintenance-plans
order: 20
---

## General {#general}

### Name {#plan-name}

Free-text entry - you can update it whenever needed.

### Maintenance Type {#maintenance-type}

An optional classification of the Maintenance Plan, defined by your organization. It is used for grouping, filtering and reporting only - it has no effect on the trigger, the schedule or the generated Actions.

The available values come from the Maintenance Types table, where they can be added, renamed or deactivated at any time. Only active types are offered here.

### Object {#plan-object}

Select whether this Maintenance Plan applies to assets or to locations. The choice determines which records are enrolled, which fields are available in the trigger conditions and filters, and what the Actions are created for.

The object can only be chosen while the plan is being created and cannot be changed afterwards. Location-based plans are always Scheduled, and next to the locations themselves you can define conditions for the assets located there.

### Type {#plan-type}

Choose how this Maintenance Plan is triggered:

- Scheduled - for preventive, recurring work driven by a defined schedule, either one fixed calendar date or a date parameter of each object.
- Event - for reactive work driven by reported data: a recurring event at defined numeric intervals (for example every 10 000 km), or a non-recurring event such as a parameter change or a reported failure.

The type can only be chosen while the plan is being created and cannot be changed afterwards. Location-based plans support Scheduled only.

### Draft versions {#draft-versions}

An activated plan is changed through a draft version, so the live setup keeps working until the changes are ready.

- Edit Active Maintenance Plan opens the draft (there is at most one per plan; anyone with access can continue it). A banner shows who started it and when.
- A draft can change items, add or cancel action frequencies, [branches](#branches), the [trigger conditions](#conditions), events and the Enrollment Setup. Trigger type, Schedule Based On, duration, sliding window and branching on / off stay locked.
- Publish applies all changes at once. Apply updates on: New enrollments only (existing lines stay) or New and existing (only lines not started yet are changed).
- Discard throws the draft away; the live plan is not touched.
- Versions lists the published versions - each one can be opened read-only.

Name, description and documents are not versioned.

### Deactivate {#deactivate}

Deactivate stops the plan from enrolling objects: the daily checks look only at activated plans.

- When objects are enrolled, you are asked whether to un-enroll them too. Deactivate and un-enroll ends every enrollment in the background: their open lines are canceled; Work Orders and pipelines already created stay.
- Deactivate only leaves the enrollments as they are: their queued lines still run when they come due.
- Reactivate makes the plan active again. Un-enrolled objects are not enrolled again by it: enroll them by hand, or let Enroll New Objects pick them up.

### Export / Import from Excel {#excel}

Export to Excel saves the plans the list shows (search, filters and chips apply) – one file per plan kind: Scheduled plans or Event plans, each with only its own columns (a list with both kinds asks which). Sheets: How to, Plans, Triggers, Filters, Events (event plans), Action Frequencies / Action Groups, Items and [Branches](#branches). Every sheet has filter buttons on its header row; hidden Id columns bring each row back to its record. One file takes at most 50 plans and 20,000 rows – narrow the list for more.

Import from Excel reads such a file and shows a preview first – new, changed, to remove, to choose, with errors and unchanged rows, plan by plan. Nothing is saved until you choose Import.

- A blank Id is a new row; Remove removes a row. Rows that are not in the file are left alone. A new row that is there already (or twice in the file) is refused – a file is never imported twice by mistake.
- Scheduled files have one Triggers row per plan: on a location plan its Assets – … columns hold the settings of the assets at its locations (the Asset Filters' Operator, enrollment). A Filters row says its Object (Location or Asset; required). Triggers have no Remove column: a plan's triggers come and go with the plan. Operator and Group Operator are required.
- A new scheduled action is named by its frequency (e.g. Every 6 months): new Items and Branches rows name it so in their Action column.
- Changes made on the page after the export stay: a cell you didn't change keeps the page's value; a value changed in both places is an error. A plan changed on the page between the preview and Import is not saved – check the file again.
- The import keeps the page's rules: the trigger is checked as Confirm Trigger checks it (a warning on a plan in setup, an error in a Draft), every trigger keeps a condition, a new group needs a condition, read-only fields stay as they are, and the Criteria Not Meet branch stays (only its action changes).
- A name that matches more than one record shows Choose: pick the right one for each row.
- Activated plans are changed in their [draft](#draft-versions); name, description and maintenance type go straight onto the plan. A plan with an error row is left out whole; the others are imported. At most 1,000 changes per plan and 5,000 per import.
- After the import the result shows each plan's next step on the page – and a button for it when nothing blocks it (Confirm Trigger, Confirm Actions, Activate, Publish): the plan opens with that step's own dialog. Download the updated file gives the imported plans again, with the new rows' ids.
- While the file is read and while the import or a publish runs, the page is blocked. Publish all (n) at the bottom of the result, next to Import and Cancel, publishes the Drafts of every imported plan that is ready, with one confirmation (new enrollments only, or existing enrollments too). Closing the result after Import keeps it: Last import … Show result above the list opens it again; Clear hides it.

## Trigger {#trigger}

### Trigger Type {#event-trigger-type}

The trigger type can be:

- Recurring event: Triggered at defined numeric intervals (system or custom parameter, e.g., every 10,000 km). The action runs once per interval when the threshold value is reported.
- Non-recurring event: Triggered by any parameter value change or by a specific event/failure report for eligible assets.

### Parameter {#parameter-rucuring-event}

Select the parameter on which the intervals will be calculated.

### Interval Step {#interval-step}

Specifies the interval increment used for calculations.

### Max Value {#max-value}

Sets the maximum value for interval creation.

### Sliding Window {#sliding-window-recurring}

When enabled, maintains a fixed number of planned intervals. After an action is completed, a new interval is automatically generated.

### Number Of Actions {#action-number}

The number of planned actions (intervals) maintained by the sliding window.

### Schedule Based On (Assets) {#schedule-based-on}

Choose how the schedule start is determined:

- Calendar Date (Static) - all assets in the plan share the same selected date.
- Parameter Date (Dynamic) - the schedule is based on a date parameter of the asset, system or custom, so each asset follows its own individual schedule.

### Schedule Based On (Locations) {#schedule-based-on-location}

Choose how the schedule start is determined:

- Calendar Date (Static) - all locations in the plan share the same selected date.
- Parameter Date (Dynamic) - the schedule is based on a date parameter of the location, system or custom, so each location follows its own individual schedule.

### Date (Assets) {#date}

Select a calendar date. This date is applied to all assets included in the plan and is the starting point from which the Action schedule is calculated.

### Date (Locations) {#date-location}

Select a calendar date. This date is applied to all locations included in the plan and is the starting point from which the Action schedule is calculated.

### Parameter (Assets) {#parameter}

Select a date-type parameter of the asset, system or custom. Each asset follows its own schedule, calculated from the date stored in that parameter, so assets enrolled in the same plan can be scheduled on different dates.

### Parameter (Locations) {#parameter-location}

Select a date-type parameter of the location, system or custom. Each location follows its own schedule, calculated from the date stored in that parameter, so locations enrolled in the same plan can be scheduled on different dates.

### Duration {#duration}

Enter how far ahead the plan is planned, as a value and a unit - for example 12 Month(s). Together with the frequency of each Action Frequency, this determines how many occurrences are generated: a monthly Action Frequency over 12 Month(s) produces 12 occurrences, a weekly one produces 52.

If Sliding Window is enabled, the duration is not a fixed end but the horizon that is kept ahead - each Action Frequency keeps extending its own schedule at its own frequency for as long as the plan stays active.

In a Location-based plan the same duration applies to the assets setup as well.

### Sliding Window {#sliding-window}

Turns the plan into a sliding schedule instead of one with a fixed end. Each Action extends its own schedule at its own frequency: an Action planned every week gains one more weekly occurrence each week, an Action planned every month gains one more monthly occurrence each month. The Duration determines how far ahead the schedule is maintained, and that window keeps sliding forward for as long as the plan stays active.

When it is enabled, every Action must also define a Sliding Window Expansion Mode, which determines how each newly added occurrence is built. Actions with a Custom frequency are not expanded and keep their manually defined schedule.

### Branching {#branching}

One Maintenance Plan can serve assets that need slightly different treatment. The branching parameter is the asset characteristic you want to differentiate by - for example criticality, manufacturer, or location type.

Once it is selected, you define a branch for each value that matters. When an asset is enrolled, the plan looks at that characteristic and applies the matching branch, so a critical pump can get a different Work Order template than a standard one without building a second plan.

- Assets whose value matches no branch follow the fallback branch, so nothing is left unhandled. The same applies when the characteristic is empty on the asset, so pick one that is reliably filled in.
- For choice and lookup characteristics all branches can be generated automatically, one per available value.

### Exclude Disposed Assets {#exclude-disposed-assets}

Determines whether disposed assets are included in the conditions below.

### Trigger conditions {#conditions}

The conditions decide which objects (assets or locations) the plan enrolls. They are built from groups of conditions:

- Each condition compares a column of the table with a value. Lookups can also use the hierarchy operators: Under, Under or equal, Above, Above or equal and Not under - for example all assets under a location.
- A condition on the asset or location itself picks records directly.
- All / Any: within a group, All means every condition must be met, Any means one is enough. The groups are combined the same way.
- [Exclude Disposed Assets](#exclude-disposed-assets) leaves disposed assets out, whatever the conditions say.

Preview shows the objects that match the conditions now, with search and column filters, before anything is enrolled. On a location plan the asset conditions narrow down the assets at the matching locations.

## Branching {#branching-section}

### Parameter {#branching-parameter}

Select the parameter whose value decides which branch each enrolled asset follows. It can be a system or custom field of any type - number, text, choice, date or yes/no.

Branches are evaluated in the order they are listed, and the first branch whose condition on this parameter is met determines what the Action does for that asset: keep the default action outcome, run a custom outcome, or do nothing. Assets whose value does not meet any branch condition are handled by the branch for objects that do not meet the criteria.

Once branches have been created, the parameter can no longer be changed - delete the branches first.

### Branches {#branches}

A branch decides what happens for the objects whose [branching parameter](#branching-parameter) has a given value.

- Branch condition: the operator and the value(s) of the branching parameter this branch covers. The branches are checked in their order; the first that matches is used.
- The fallback branch (Not meet criteria) covers every object that matches no other branch, and objects with an empty value.
- Branch action setup: Action Frequency Default uses the action type and outcome of the action; Custom Branch Action sets its own action type and outcome (Work Order template or Maintenance Plan) for this branch.

The plan's branches are copied onto every action, where a branch can get its own action setup; a single item can also get its own branches. A change to a plan branch goes onto the actions' copies and removes the items' own branches. When an object is enrolled, its matching branch decides the outcome of each of its lines.

## Actions {#actions}

### Action Frequency {#action-action-frequency}

Defines how often the action repeats. Enter a number and select the unit - for example, 2 and Month(s) means the action runs every 2 months.

- Week(s) - you can additionally select the days of the week on which the action should fall.
- Month(s) - you can additionally select the days of the month, including the last day of the month.
- Custom - the action has no repeating schedule. You add each occurrence manually as a separate item, and only these items can be deleted individually.

For Day(s), Quarter(s) and Year(s) the first occurrence can be shifted using the Schedule Offset. For Week(s) and Month(s) the selected days determine the placement instead, so the offset does not apply.

### Schedule Offset Days {#action-schedule-offset}

Allows you to shift the start of the first planned action. By default (0), the first action is scheduled at the end of the initial frequency period. For example, if the action frequency is monthly and the offset is 0, the first action will occur at the end of the first month.

If the offset is set to a positive number of days, the first action will be scheduled that many days after the end of the first period. All subsequent actions will follow this adjusted schedule. If the offset is a negative number of days, the first action will be moved earlier within the period, up to the earliest allowable point (the first day of that period). Subsequent actions will follow this shifted schedule.

### Execute All Actions at Plan Activation {#action-act-instantly}

When enabled (Yes), all action outcomes for the entire duration of the plan are generated immediately at the moment the plan is activated.

When disabled (No), each action executes its outcome only when its scheduled date is reached.

This behavior can also be adjusted using the Action Offset.

### Default Action Offset Days {#action-action-offset}

Allows you to shift the action's execution date so it occurs earlier or later than the scheduled date. For example, if a Work Order's Start/End date is scheduled for the end of the month, applying an offset will create the Work Order the selected number of days before or after that reference (start/end) date (depending on whether a positive or negative offset is used).

### Default Asset Action Type {#action-type}

Sets the default action type for the generated action template. This can still be adjusted later for each individual action after the template is created.

### Default Location Action Type (Locations) {#action-type-location}

What the action does for the location itself (location plans):

- Create Pipeline - the action creates a pipeline from the [Default Pipeline Template](#default-pipeline-template) on the action date.
- No Action - nothing is created for the location; only the actions of its assets run.

The assets at the location follow their own action type ([Default Asset Action Type](#action-type)). It is the default for all generated items and can still be changed on each item.

### Default Pipeline Template (Locations) {#default-pipeline-template}

The pipeline template used when the location action type is Create Pipeline. Each action of the location creates a pipeline from it on the action date.

- Required when the location action type is Create Pipeline.
- It is the default for all items of the action; a single item or enrollment line can use another template.
- Changing it on the action updates the items that still use the action's template.

### Work Order Template {#outcome-create-wo}

Select the default Work Order (WO) template to apply to all actions of type “Create WO.” This selection can be modified later for individual actions.

### Maintenance Plan {#outcome-handover-to-mp}

Select the default Maintenance Plan (MP) to associate with all actions of type “Handover to another MP.” This can be adjusted later for individual actions in the generated template.

### Work Order Date Reference {#action-date-type}

Indicates whether the Action's scheduled date should be used as the Start Date or End Date in the Work Order generated from this Action.

### Pipeline Date Reference (Locations) {#action-date-type-location}

Indicates whether the action's scheduled date is used as the Start Date or the End Date of the pipeline created by the action. The [Action Offset](#action-action-offset) then moves the moment the pipeline is created before or after that date.

### Automatic Reschedule {#automatic-reschedule}

When enabled, the schedule automatically adjusts if delays occur during Work Order execution. A delay is detected when the actual End Date extends beyond the expected End Date, and the next planned actions are shifted forward by the same amount of delay.

### Sliding Window Expansion Mode {#expansion-behavior}

Defines how the sliding window extends the schedule:

- Follow the Template - Reproduces the full Action template, including all action-level customizations.
- Copy Last Action - Extends the plan by duplicating only the last scheduled original action.
- Copy Default Action - Extends the plan using only the default action settings, ignoring any customized action templates.

### Restrict Schedule Overlapping {#restrict-schedule-overlapping}

Prevents actions of different frequencies from being planned in the same calendar period. When several frequencies fall in one period, only the action of the least frequent schedule is kept and the others are removed.

The period is the one of the more frequent action: a yearly action planned on 9 September removes the quarterly action of that quarter, the monthly actions of that September, the weekly actions of the week containing 9 September and the daily actions of 9 September itself.

- In a plan based on a calendar date all objects share the same dates, so the overlaps are resolved immediately on the schedule itself.
- In a plan based on a parameter date every object has its own dates, so the same check is applied to each object at the moment it is enrolled.
- Custom schedules are never affected.
- At least two non-custom frequencies must exist before the option becomes available.
- The option is applied immediately. Removed items cannot be restored, and any frequency added later is checked in the same way.
- Once the option has removed items it can no longer be switched off; until then it can be switched off again.
- On an activated plan it is changed in a draft and applies when the draft is published.

### Items {#items}

Items are the planned occurrences of an action – the template from which every enrolled object gets its lines.

- The page generates them from the [action frequency](#action-action-frequency) and the trigger duration: on a calendar-date plan each item has a date; on a parameter-date plan a day counted from each object's own date; on a recurring-event plan a parameter value.
- An item can change its date or day, Execute Instantly, the [Action Offset](#action-action-offset), the action type and the outcome (or pipeline template) - for example one inspection a year that needs another Work Order template.
- Custom actions have no repeating schedule: you add, edit and delete their items by hand.
- A change to the action frequency deletes the action's items (with the changes made on single items and their [own branches](#branches)) and generates them again.
- With [Restrict Schedule Overlapping](#restrict-schedule-overlapping) on, items of a more frequent action that fall in the same period as an item of a less frequent action are removed.

## Enrollment Setup {#enrollment-setup-section}

### Enrollment (Assets) {#enrollment-setup}

Defines how assets enter the Maintenance Plan:

- Allow manual enrollment - whether assets can be added to the plan by hand after it is activated.
- Enroll existing - whether all assets that currently meet the trigger conditions are enrolled when the plan is activated.
- Enroll new - whether assets that start meeting the trigger conditions later are enrolled automatically.

These options stay editable until the enrollment setup is locked.

### Enrollment (Locations) {#enrollment-setup-location}

Defines how locations enter the Maintenance Plan:

- Allow manual enrollment - whether locations can be added to the plan by hand after it is activated.
- Enroll existing - whether all locations that currently meet the trigger conditions are enrolled when the plan is activated.
- Enroll new - whether locations that start meeting the trigger conditions later are enrolled automatically.

These options stay editable until the enrollment setup is locked.

### Enrollment (Locations – Assets) {#enrollment-setup-location-assets}

Defines how the assets placed in the enrolled locations enter the Maintenance Plan:

- Allow manual enrollment - whether such assets can be added to the plan by hand after it is activated.
- Enroll existing - whether the assets already located there that meet the asset conditions are enrolled when the plan is activated.
- Enroll new - whether assets that are moved into those locations later, or that start meeting the asset conditions, are enrolled automatically.

These options stay editable until the enrollment setup is locked.

### Re-Enrollment (Assets) {#re-enrollment}

Defines how assets can be enrolled into the same Maintenance Plan again after they have left it:

- Allow manual re-enrollment - whether an asset that was un-enrolled earlier, manually or automatically, can be added back to the same plan by hand.
- Automatic re-enrollment - whether an asset is enrolled again automatically once the last Action of its current enrollment cycle is completed, starting a new cycle.

### Re-Enrollment (Locations) {#re-enrollment-location}

Defines how locations can be enrolled into the same Maintenance Plan again after they have left it:

- Allow manual re-enrollment - whether a location that was un-enrolled earlier, manually or automatically, can be added back to the same plan by hand.
- Automatic re-enrollment - whether a location is enrolled again automatically once the last Action of its current enrollment cycle is completed, starting a new cycle.

### Re-Enrollment (Locations – Assets) {#re-enrollment-location-assets}

Defines how the assets placed in the enrolled locations can be enrolled again after they have left the plan:

- Allow manual re-enrollment - whether such an asset, un-enrolled earlier manually or automatically, can be added back to the same plan by hand.
- Automatic re-enrollment - whether the asset is enrolled again automatically once the last Action of its current enrollment cycle is completed, starting a new cycle.

### Un-Enrollment (Assets) {#un-enrollment}

Defines how assets leave the Maintenance Plan:

- Allow manual un-enrollment - whether an enrolled asset can be removed from the plan by hand. All of its Actions that have not started yet are canceled.
- Trigger conditions are no longer met - whether an enrolled asset is removed automatically as soon as its data stops meeting the trigger conditions. On an event plan this happens with the change itself (for example, Condition back to Operational after Faulty): the asset's work orders from the plan that are still Created are canceled, with the reason; work orders already planned, scheduled or in progress stay.

### Un-Enrollment (Locations) {#un-enrollment-location}

Defines how locations leave the Maintenance Plan:

- Allow manual un-enrollment - whether an enrolled location can be removed from the plan by hand. All of its Actions that have not started yet are canceled.
- Trigger conditions are no longer met - whether an enrolled location is removed automatically as soon as its data stops meeting the trigger conditions.

### Un-Enrollment (Locations – Assets) {#un-enrollment-location-assets}

Defines how the assets placed in the enrolled locations leave the Maintenance Plan:

- Allow manual un-enrollment - whether such an enrolled asset can be removed from the plan by hand. All of its Actions that have not started yet are canceled.
- Trigger conditions are no longer met - whether the asset is removed automatically as soon as it stops meeting the asset conditions, for example after it is moved to a location that is not covered by the plan.

## Exclusion List {#excluded-objects}

### Exclusion List {#exclusion-list}

The plan's Exclusion List: assets or locations the plan never enrolls by itself, even when they meet the [trigger conditions](#conditions). The list belongs to the plan, not to a version.

- Existed at activation - activating a scheduled plan with Enroll existing off and Enroll new on puts every object that meets the conditions then on the list, so the daily check doesn't take them as new.
- Excluded by hand - Add here, Exclude on the Enrollments tab (an enrolled one is un-enrolled first) or Exclude in the trigger's Preview.
- Un-enrolled - Un-Enroll with "Also put it on the exclusion list" (ticked when Automatic re-enrollment is on).

The daily check, activation, Publish and events never enroll an object on the list; the list itself never un-enrolls anything. The counts before Activate and Publish say how many matching objects stay out.

- Remove from list - the plan may enroll the object again: with Enroll new on, the next daily check enrolls it when it meets the conditions.
- Enrolling an object by hand (after a warning) also takes it off the list.
- Location plans have Locations and Assets tabs: activation lists locations only (their assets join through an enrolled location); assets can be listed by hand.
- Save As starts with an empty list; the [Excel export and import](#excel) don't carry it.

Columns: those of the Add panel, plus Reason, Excluded on and Excluded by; Edit columns, Edit filters and the Excluded on and Reason chips work as in the other lists.

## Enrollments {#enrollments}

### Enrollment lines {#enrollment-lines}

The lines of an enrollment are the object's own planned actions, made from the plan's items when it is enrolled.

- Status: Draft and Waiting for Approval are not ready yet; Queued lines run on their date (the date moved by the [Action Offset](#action-action-offset), or at once with [Execute Instantly](#action-act-instantly)); Created means the Work Order or pipeline exists; then In Progress, Completed - or Canceled.
- Only lines that have not started (Draft, Waiting for Approval, Queued) can be edited or canceled; their outcome is created when they run.
- Execute runs a due line now.
- A line can be added by hand (on scheduled plans for a [Custom action frequency](#action-action-frequency)); it is marked Manually Added.
- On a location plan, a location line has the lines of its assets under it: they follow its date and run with it.

### Eligible assets {#eligible-assets}

Eligible assets – on the Enrollments tab of an Activated event plan: the active assets that meet the plan's [trigger conditions](#conditions) and that the plan enrolls when its event comes ([trigger type](#event-trigger-type)).

- Not listed: assets already in the plan (Created or Enrolled), assets on the plan's [exclusion list](#exclusion-list) and inactive assets.
- Location plans: the assets at the locations the location trigger selects.
- The count says how many there are; the list shows the first 50 by name, a page at a time. Search, the column filters, Edit columns and Edit filters cover all of them.
- Exclude (the row's ⋯ menu): puts the asset on the plan's exclusion list – the event doesn't enroll it, and it leaves this list. Remove it from the exclusion list to make it eligible again.
- Double-click a row to open the asset.

## Guides {#guides}

- [Maintenance plans guide](../guides/maintenance-plans/index.md){#maintenance-plan-maintenance-plans-guide}
