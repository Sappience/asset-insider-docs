---
title: Service requests
keys: [ai_servicerequest, ai_bpf_servicerequest, ai_servicecategory, ai_problemtype]
area: service-requests
order: 10
---

A service request reports a problem or asks for a service – usually for an asset. Open service requests from **Actions → Service
Requests**.

## What it is for {#purpose}

A service request is the front door of maintenance. The people who use the assets say what is wrong, in one place and with the details
the maintenance team needs. The team assesses the request and turns it into a [work order](ai_workorder.md), and the person who
raised it can follow it until the work is done.

Without it, problems arrive by phone, by mail or not at all. Nobody can say which ones are waiting, and the asset's history doesn't
show how often it failed.

## When to use it {#use-cases}

- **Something is broken** – an employee sees that the printer on the second floor jams. They raise a request with the asset, a short
  description and a photo. A maintenance agent creates the work order from it, with the details already filled in.
- **A failure that must be handled at once** – a server reports a hardware fault. The request carries the failure type, and an event
  [maintenance plan](maintenance-plan.md#plan-type) for that failure creates the work order without anyone having to assess it.
- **A service without an asset** – a meeting room needs another power socket. The request is raised without an asset. The team adds
  the asset later, when it is known which one the work is for.
- **Checking what is waiting** – every morning the maintenance manager opens the submitted requests, starts with the most urgent
  and cancels the ones raised twice.

Use something else when you already know the work and may plan it yourself ([work order](ai_workorder.md)), when the asset goes out to
a service provider for repair ([service order](ai_serviceorder.md)), or when you want a new asset
([asset request](ai_assetrequest.md)).

How to do it, step by step: [Service requests guide](../guides/service-requests/index.md).

## How it works {#how-it-works}

A request is written, submitted, assessed and then follows its work order to the end. You use the buttons **Submit**, **Create Work
Order** and **Cancel**; the status and the stage follow by themselves.

### Raising a request {#create}

Anyone with access to Asset Insider can raise a request. Until it is submitted, only a draft exists: you can still change everything,
and the maintenance team doesn't work on it yet.

Step by step: [Report a problem](../guides/service-requests/index.md#report).

### Submit {#submit}

**Submit** is available to the person who raised the request, and to a System Administrator, while the request is *Created*. It
sets **Submitted on** and hands the request over to the maintenance team. From then on, the details can't be changed. When a failure
type is filled in, a failure report is created for the asset at the same time.

Step by step: [Submit](../guides/service-requests/index.md#submit).

### From request to work order {#work-order}

Maintenance agents and managers assess submitted requests. A submitted request becomes a work order in one of two ways:

- **By a person** – for a request with an asset, **Create Work Order** opens a new work order. The asset, priority, description,
  failure type and failure report are taken over from the request, and can be changed. Once the work order is saved, the request is
  linked to it and goes *In Progress*. If the new work order is closed without saving, the request stays *Submitted*.
- **By a maintenance plan** – when the failure type and the asset match an active event
  [maintenance plan](maintenance-plan.md#plan-type) for reported failures, the plan creates the work order from the failure report.
  The request goes *In Progress* with that work order.

Step by step: [What happens next](../guides/service-requests/index.md#next).

### Statuses and stages {#stages}

| Service Request Status | Stage | Means |
|---|---|---|
| **Created** | Initiation, then Submission once the form has been opened | being written |
| **Submitted** | Assessment | waiting for the maintenance team |
| **In Progress** | In Progress | a work order has been created |
| **Completed** | Completed | the work order is completed |
| **Canceled** | Canceled | canceled, with a reason |

The stages move by themselves; they can't be moved by hand.

### Cancel {#cancel}

**Cancel** stops a created or submitted request, for example one that was raised twice. It asks for the **Reason for cancellation**.
The person who raised it, maintenance agents and maintenance managers can cancel, and so can a System Administrator. Once a work order
exists, the request is canceled by canceling the work order. When that work order was *Missed*, **Cancel** is there again on the request.

Step by step: [Cancel a request](../guides/service-requests/index.md#cancel).

## What it changes {#effects}

A request on its own changes nothing on the asset: the asset isn't reserved, and its condition and availability stay as they are.
What it changes are the records of the failure and of the work:

- **On submit**, with a **Failure Type** – a failure report is created for the asset, with the asset's category. It is part of the
  asset's failure history and can start a maintenance plan.
- **On Create Work Order** – the work order and the request name each other.

### When the work order closes {#work-order-closes}

You don't close a request by hand. It follows its work order:

| The work order is | The request |
|---|---|
| *Completed* | *Completed*; **Completed On** is filled in |
| *Canceled* | *Canceled*, with the work order's **Reason for cancellation** |
| *Missed* | stays *In Progress* and linked to the missed work order: the work wasn't done, so the need is still there. **Create Work Order** and **Cancel** are available again on the request |

A completed or canceled request becomes inactive and moves out of the open requests.

## Who does what {#roles}

| Who | Does |
|---|---|
| Everyone with the **AI - Asset Insider Baseline User** role | raises requests, submits and cancels their own, and sees only their own |
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | assess the submitted requests of their business unit, create the work orders, cancel requests |
| **AI - Asset Manager** | raises and changes requests in the own business unit and the units below it |
| **AI - Asset Insider Manager** | raises and changes requests of the whole organization |
| **AI - Read-only** | sees the requests of the own business unit |
| Asset Insider | creates the failure report, moves the stages, and completes or cancels the request with its work order |

The buttons have their own rule: **Submit** is for the owner of the request, **Create Work Order** for maintenance agents and
maintenance managers, **Cancel** for all of these. A System Administrator can use all three.

A request with an asset belongs to the asset's business unit. So it reaches the maintenance team that looks after the asset, even
when the person who raised it works elsewhere.

## In detail: the request {#details}

### Asset {#asset}

The asset the problem is about. It isn't required, but a work order can only be created once it is filled in. An empty **Asset** is
the only detail that can still be filled in after submitting.

Fill it in before you submit when you can: the failure report takes the asset at that moment, and only a failure report with an asset
can start a maintenance plan.

### Priority {#priority}

How urgent the request is for you: *Low*, *Medium*, *Important* or *High*. It helps the team decide what to handle first, and becomes
the **Work Order Priority** of the new work order. It sets no deadline.

### Service Category and Service Sub-Category {#category-fields}

What kind of service is needed. Both are required. The sub-categories offered depend on the category, and the failure types offered
depend on the sub-category. Changing the category clears the sub-category and failure type; changing the sub-category clears the
failure type.

### Failure Type {#failure-type}

What went wrong, for a failure – for example *Paper jam*. Leave it empty when nothing has failed and you ask for a service. It does
more than describe the problem:

- it creates the failure report when you submit;
- it can start an event maintenance plan for that failure;
- it is taken over by the work order, so you can see later which failures happen most often.

### Description and Photo {#description}

**Description** says in your own words what you see, where and since when. It becomes the **Work Order Description**. **Photo** shows
the problem, so the team can bring the right parts. The photo stays on the request.

### Gallery {#gallery}

More pictures of the problem. They show in the gallery of the asset and of the request's failure report too. The tab appears once the
request has an **Asset**; when the request is completed or canceled, its pictures can't be changed any more. More in
[Images Gallery](images-gallery.md).

### Failure Report {#failure-report}

The failure report created on submit. It shows only when there is one. The cause and the action are added there once they are known
([failure reports](ai_workorder.md#failure-reports)).

### Work Order {#work-order-field}

The work order that handles the request. It shows only once there is one, and can't be changed by hand.

### Submitted on, Completed On and Reason for cancellation {#dates}

**Submitted on** is when the request was handed over. **Completed On** is when it was completed or canceled. Together they show how
long the request took. **Reason for cancellation** shows only on a canceled request; it is the reason you entered, or the one of the
canceled work order.

## In detail: categories and views {#setup-views}

### Service categories {#categories}

Service categories and their sub-categories are set up in the maintenance settings: **Settings → Maintenance → Service Categories** and
**Service Sub-Categories**. Each **Service Category** has its **Service Sub-Categories**, and each sub-category lists the failure
types that fit it. Requesters can only choose a sub-category of the chosen category, and a failure type of the chosen sub-category.
See also [Failure types, causes and actions](ai_workordertype.md#failures).

For example, the category *IT equipment* has the sub-categories *Printing* and *Network*, and *Printing* offers the failure types
*Paper jam* and *Poor print quality*. Keep the lists short and in the words of the people who raise requests. A **Description** on
each helps them choose.

**AI - Asset Insider Manager**, **AI - Asset Manager**, **AI - Maintenance Manager** and **AI - Master Data Manager** can create and
change them.

### Views {#views}

- **Open Service Requests** (default) – everything that isn't completed or canceled.
- **Pending Assessment Service Requests** – submitted, waiting for the maintenance team. Use it as the team's inbox: Asset Insider
  doesn't send a message when a request is submitted.
- **In Progress Service Requests** – with a work order that isn't finished.
- **Open Urgent Service Requests** – in progress with the priority *High*. A submitted request without a work order isn't in it.
- **Service Requests with Work Orders** – of any status.
- **Completed**, **Canceled** and **All Service Requests**.

## Guides {#guides}

- [Service requests guide](../guides/service-requests/index.md){#ai-servicerequest-service-requests-guide}
